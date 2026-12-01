#!/bin/bash
# Claude Code PreToolUse hook. Registered in .claude/settings.json for Write, Edit, NotebookEdit and Bash.
#
# Purpose: stop SUBAGENTS (and sessions started with --agent) from writing
#   1. the approval records (docs/plan/approvals.md in any project), or
#   2. DevForge's control files: everything under .claude/ and .git/, and the root CLAUDE.md.
# The main session is never hard-blocked (it is the only writer of approvals.md). Its Write/Edit calls are covered by an
# `ask` permission rule; its Bash commands that write a protected path get a forced prompt from this hook.
#
# How it knows who is calling: Claude Code adds "agent_id" / "agent_type" to the hook input inside subagents.
# Limits (also in documentation/workflow/permissions-and-enforcement.md):
#   - It reads the JSON with sed (no jq needed) and compares paths as text after removing . and .. segments.
#     It does not resolve symlinks. Paths are compared case-insensitively because macOS volumes usually are.
#   - For Bash it only blocks commands that mention a protected path together with a write-like word. Obfuscated
#     commands (variables, globs, encoded text) can get past it. It is a guardrail, not a security boundary.
#   - It fails OPEN: if it cannot understand the input it allows, because it only ever adds blocks.
input=$(cat)

case "$input" in
  *'"agent_id"'*|*'"agent_type"'*) is_agent=1 ;;   # a subagent or --agent session
  *) is_agent=0 ;;                                  # the main session
esac

deny() {
  printf '{"hookSpecificOutput":{"hookEventName":"PreToolUse","permissionDecision":"deny","permissionDecisionReason":"%s"}}\n' \
    "Blocked: agents must not write approval records or DevForge control files. Report the need to the project manager or main session."
  exit 0
}

ask() {   # main session: force a prompt even in acceptEdits mode (an `ask` permission rule does not cover Bash redirects)
  printf '{"hookSpecificOutput":{"hookEventName":"PreToolUse","permissionDecision":"ask","permissionDecisionReason":"%s"}}\n' \
    "This command writes an approval record or a DevForge control file. Confirm it is what you want."
  exit 0
}

field() { printf '%s' "$input" | sed -n "s/.*\"$1\"[[:space:]]*:[[:space:]]*\"\\([^\"]*\\)\".*/\\1/p" | head -1; }
lower() { printf '%s' "$1" | tr '[:upper:]' '[:lower:]'; }

root="${CLAUDE_PROJECT_DIR:-$(field cwd)}"
[ -n "$root" ] || root=$(pwd)

# Absolute path without "." and ".." segments, lower-case.
normalize() {
  local p="$1" out="" seg
  case "$p" in /*) ;; *) p="$root/$p" ;; esac
  local oldifs="$IFS"; IFS=/; set -f
  for seg in $p; do
    case "$seg" in
      ''|.) ;;
      ..) out="${out%/*}" ;;
      *) out="$out/$seg" ;;
    esac
  done
  set +f; IFS="$oldifs"
  [ -n "$out" ] || out=/
  lower "$out"
}

# Scope: act only inside a DevForge-managed folder, so the hook is safe to enable globally as a plugin.
#   - a client project folder that has docs/plan/ (plugin mode), or
#   - the DevForge root itself (.claude/agents and documentation/workflow both exist).
# Anywhere else it does nothing, whoever the agent is.
if [ ! -d "$root/docs/plan" ] && { [ ! -d "$root/.claude/agents" ] || [ ! -d "$root/documentation/workflow" ]; }; then
  exit 0
fi

nroot=$(normalize "$root")
protected_path() {   # $1 = already normalised absolute path
  case "$1" in
    */docs/plan/approvals.md) return 0 ;;
    "$nroot"/.claude|"$nroot"/.claude/*) return 0 ;;
    "$nroot"/.git|"$nroot"/.git/*) return 0 ;;
    "$nroot"/claude.md) return 0 ;;
  esac
  return 1
}

tool=$(field tool_name)
case "$tool" in
  Write|Edit|NotebookEdit|MultiEdit)
    [ "$is_agent" = 1 ] || exit 0   # main session: covered by the Edit(...) ask rule
    path=$(field file_path); [ -n "$path" ] || path=$(field notebook_path)
    [ -n "$path" ] || exit 0
    protected_path "$(normalize "$path")" && deny
    ;;
  Bash)
    # Look at the tool input only. The hook input also carries transcript_path (under ~/.claude/), cwd and ids, which must not count.
    cmd=$(printf '%s' "$input" | sed 's/"transcript_path"[[:space:]]*:[[:space:]]*"[^"]*"//')
    cmd=${cmd#*'"tool_input"'}; cmd=${cmd%%'"tool_use_id"'*}
    cmd=$(lower "$cmd")
    # harmless redirects must not look like writes
    cmd=${cmd//2>&1/}; cmd=${cmd//>\/dev\/null/}; cmd=${cmd//&>\/dev\/null/}
    # a protected name AND a word that writes, moves or rewrites files (word boundaries, so "cp" at the start counts)
    re='(>|<<|(^|[^a-z0-9_])(tee|mv|cp|rm|dd|ln|chmod|ed|install|truncate|python3?|node|perl|ruby)([^a-z0-9_]|$)|sed[[:space:]]+-[a-z]*i)'
    if [[ "$cmd" == *approvals.md* || "$cmd" == *".claude/"* || "$cmd" == *".git/"* ]] && [[ "$cmd" =~ $re ]]; then
      [ "$is_agent" = 1 ] && deny
      ask
    fi
    ;;
esac
exit 0
