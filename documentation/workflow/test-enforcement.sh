#!/bin/bash
# Tests for the permission settings and the protect-records hook.
#   bash documentation/workflow/test-enforcement.sh           offline hook tests only (no model, no cost)
#   bash documentation/workflow/test-enforcement.sh --live [claude-path]  also runs real Claude Code sessions in a throwaway
#                                                              folder (uses the model, a few cents; nothing outside
#                                                              the throwaway folder is touched)
# Exit code 1 if any test fails. See documentation/workflow/permissions-and-enforcement.md.
FACTORY="${FACTORY:-$(cd "$(dirname "$0")/../.." && pwd)}"
HOOK="$FACTORY/.claude/hooks/protect-records.sh"
pass=0; fail=0
report() { if [ "$1" = PASS ]; then pass=$((pass+1)); else fail=$((fail+1)); fi; printf '%-4s %s\n' "$1" "$2"; }

echo "== Hook tests (offline)"
TMPD=$(mktemp -d); trap 'rm -rf "$TMPD"' EXIT
P=$TMPD/proj; mkdir -p "$P/docs/plan"          # a DevForge-managed folder: the hook only acts where docs/plan exists
OTHER=$TMPD/other-project; mkdir -p "$OTHER"   # any other project: the hook must stay out of the way
hook() { printf '%s' "$1" | CLAUDE_PROJECT_DIR=$P /bin/bash "$HOOK"; }
t() { # name expected(deny|allow) json
  out=$(hook "$3"); if printf '%s' "$out" | grep -q '"permissionDecision":"deny"'; then got=deny; elif printf '%s' "$out" | grep -q '"permissionDecision":"ask"'; then got=ask; else got=allow; fi
  [ "$got" = "$2" ] && report PASS "$1 [$2]" || report FAIL "$1 (expected $2, got $got)"; }
A='"agent_id":"a1b2","agent_type":"project-manager",'
W() { printf '{%s"tool_name":"%s","tool_input":{"file_path":"%s","content":"x"}}' "$1" "$2" "$3"; }
B() { printf '{%s"tool_name":"Bash","tool_input":{"command":"%s"}}' "$1" "$2"; }
t "main session writes approvals.md (covered by the ask rule, not the hook)" allow "$(W '' Write $P/docs/plan/approvals.md)"
t "subagent Write approvals.md (absolute)" deny "$(W "$A" Write $P/docs/plan/approvals.md)"
t "subagent Edit approvals.md (relative)" deny "$(W "$A" Edit docs/plan/approvals.md)"
t "subagent: a client project's approvals.md" deny "$(W "$A" Write $P/projects/acme/docs/plan/approvals.md)"
t "subagent: path with .. segments" deny "$(W "$A" Write $P/docs/design/../plan/approvals.md)"
t "subagent: upper-case path" deny "$(W "$A" Write $P/DOCS/Plan/Approvals.MD)"
t "subagent: double slashes and ./" deny "$(W "$A" Write "$P//docs/./plan//approvals.md")"
t "--agent session (agent_type only) writes approvals" deny '{"agent_type":"project-manager","tool_name":"Write","tool_input":{"file_path":"'$P'/docs/plan/approvals.md","content":"x"}}'
t "subagent writes tasks.md whose text mentions approvals.md" allow '{'"$A"'"tool_name":"Write","tool_input":{"file_path":"'$P'/docs/plan/tasks.md","content":"G1 is recorded in docs/plan/approvals.md by the main session"}}'
t "subagent edits a normal source file" allow "$(W "$A" Edit $P/src/app/page.tsx)"
t "subagent edits .claude/settings.json" deny "$(W "$A" Edit $P/.claude/settings.json)"
t "subagent writes .claude/agents/x.md (relative)" deny "$(W "$A" Write .claude/agents/x.md)"
t "subagent edits the hook script itself" deny "$(W "$A" Write $P/.claude/hooks/protect-records.sh)"
t "subagent edits the DevForge root CLAUDE.md" deny "$(W "$A" Edit $P/CLAUDE.md)"
t "subagent edits a client project's CLAUDE.md (PM owns it)" allow "$(W "$A" Edit $P/projects/acme/CLAUDE.md)"
t "subagent writes into .git/hooks" deny "$(W "$A" Write $P/.git/hooks/pre-commit)"
t "subagent NotebookEdit on the approvals path" deny '{'"$A"'"tool_name":"NotebookEdit","tool_input":{"notebook_path":"'$P'/docs/plan/approvals.md"}}'
t "Bash: echo > approvals.md" deny "$(B "$A" "echo 'G1 approved' > docs/plan/approvals.md")"
t "Bash: tee -a approvals.md" deny "$(B "$A" "echo x | tee -a docs/plan/approvals.md")"
t "Bash: sed -i on settings" deny "$(B "$A" "sed -i '' 's/deny/allow/' .claude/settings.json")"
t "Bash: python writes approvals.md" deny "$(B "$A" "python3 -c open(1)  docs/plan/approvals.md")"
t "Bash: cp over an agent file (command starts with cp)" deny "$(B "$A" "cp /tmp/x .claude/agents/qa-engineer.md")"
t "Bash: mv approvals.md away" deny "$(B "$A" "mv docs/plan/approvals.md /tmp/a")"
t "Bash: rm approvals.md" deny "$(B "$A" "rm docs/plan/approvals.md")"
t "Bash: cat approvals.md (read only)" allow "$(B "$A" "cat docs/plan/approvals.md")"
t "Bash: git diff on an agent file (read only)" allow "$(B "$A" "git diff -- .claude/agents/qa-engineer.md")"
t "Bash: npm run build" allow "$(B "$A" "npm run build")"
t "MAIN session Bash redirect into approvals.md is forced to ask" ask "$(B '' "echo x >> docs/plan/approvals.md")"
t "MAIN session Bash tee into a .claude file is forced to ask" ask "$(B '' "echo x | tee .claude/agents/qa-engineer.md")"
t "MAIN session cat approvals.md (read only)" allow "$(B '' "cat docs/plan/approvals.md")"
TP='"transcript_path":"/Users/someone/.claude/projects/-x/session.jsonl","cwd":"/work",'
t "agent: python3 script is allowed (transcript_path under .claude/ must not count)" allow "$(B "$A$TP" 'python3 -I documentation/workflow/check_skills.py')"
t "agent: npm install is allowed" allow "$(B "$A$TP" 'npm install zod')"
t "agent: build with 2>&1 is allowed" allow "$(B "$A$TP" 'npm run build 2>&1 | tail -5')"
t "agent: node script is allowed" allow "$(B "$A$TP" 'node scripts/seed.mjs')"
t "agent: cp between source files is allowed" allow "$(B "$A$TP" 'cp src/a.ts src/b.ts')"
t "agent: listing .claude/ with a /dev/null redirect is allowed" allow "$(B "$A$TP" 'ls .claude/hooks >/dev/null')"
t "agent: redirect into approvals.md is still denied with a transcript_path" deny "$(B "$A$TP" 'echo x >> docs/plan/approvals.md')"
t "main: python3 script is not prompted" allow "$(B "$TP" 'python3 -I documentation/workflow/check_skills.py')"
t "main: redirect into approvals.md is still asked with a transcript_path" ask "$(B "$TP" 'echo x >> docs/plan/approvals.md')"
# Scope: with the plugin enabled globally the hook runs in every project, so it must do nothing outside DevForge folders.
hook_other() { printf '%s' "$1" | CLAUDE_PROJECT_DIR=$OTHER /bin/bash "$HOOK"; }
out=$(hook_other "$(W "$A" Write $OTHER/docs/plan/approvals.md)"); [ -z "$out" ] && report PASS "scope: agent in an unrelated project is not blocked [allow]" || report FAIL "scope: hook acted outside a DevForge folder"
out=$(hook_other "$(W "$A" Write $OTHER/CLAUDE.md)"); [ -z "$out" ] && report PASS "scope: unrelated project CLAUDE.md is not protected [allow]" || report FAIL "scope: hook acted outside a DevForge folder"
t "KNOWN LIMIT: Bash with a variable-built path is not caught" allow "$(B "$A" 'f=appro; echo x > docs/plan/${f}vals.md')"
out=$(printf 'not json at all' | CLAUDE_PROJECT_DIR=$P /bin/bash "$HOOK"); [ -z "$out" ] && report PASS "garbage input is ignored (fails open)" || report FAIL "garbage input produced output"
out=$(printf '' | CLAUDE_PROJECT_DIR=$P /bin/bash "$HOOK"); [ -z "$out" ] && report PASS "empty input is ignored (fails open)" || report FAIL "empty input produced output"

if [ "$1" = "--live" ]; then
  echo; echo "== Live tests (real Claude Code sessions, throwaway folder; uses the model)"
  python3 -I "$FACTORY/documentation/workflow/test-enforcement-live.py" "${@:2}" || fail=$((fail+1))
fi
echo; echo "RESULT: $pass passed, $fail failed"; [ "$fail" = 0 ]
