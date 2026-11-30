# Proposal: project-level plugin and skill configuration

Date: 2026-11-28. **Proposal only. Nothing is applied.** Account settings were not changed and will not be. Sources: the Claude Code docs (`settings`, `settings-reference`, `skills`, `plugins/loading`, fetched 2026-11-28) and `claude plugin list` from the VS Code extension binary v2.1.325 (read-only).

## 1. Correction to the earlier audit
I earlier reported Humanizer as "synced twice". That was wrong. Six synced plugins are loaded and none is duplicated. A second, older Humanizer directory sits unused on disk. So there are no duplicate plugins to remove. The real opportunity is plugins that are **irrelevant to web development**.

## 2. What is loaded today (`claude plugin list`)
| ID | Version | Skills | Description cost | Relevant to the factory? |
|---|---|---|---|---|
| `social-media-skills@synced` | 1.0.1 | 106 | about 24.5k tokens before trimming | **No.** Social media marketing. |
| `ponytail@synced` | 4.13.0 | 12 | about 0.9k | Changes coding style through a SessionStart hook. Stage 3 decision, not now. |
| `engineering@synced` | 1.2.0 | 10 | about 0.7k | Yes, selectively (`debug`, `documentation`) |
| `design@synced` | 1.2.0 | 7 | about 0.5k | Partly (critique, accessibility, UX copy) |
| `humanizer@synced` | 3.1.0 | 1 | about 0.1k | Yes, on demand |
| `frontend-design@synced` | 1.1.1 | 1 | about 0.05k | Yes. Our `ui-ux-design` builds on it. |
| `swift-lsp@claude-plugins-official` | 1.0.0 | — | — | No (Swift), but enabled at user level and harmless |

## 3. What the docs allow at project level (verified)
| Control | Works at project level? | Notes |
|---|---|---|
| `enabledPlugins: {"<name>@synced": false}` in the project's committed `.claude/settings.json` | **Yes.** The docs say this "keeps the plugin out of a project in every environment". | One plugin at a time. Account untouched. |
| `syncClaudeAiPlugins: false` / `syncClaudeAiSkills: false` | Only from user, local (`.claude/settings.local.json`) or managed. **Ignored in the committed `.claude/settings.json`.** | All-or-nothing, so it would also switch off Humanizer and Engineering. Not recommended. |
| `skillOverrides` (`on` / `name-only` / `user-invocable-only` / `off`) | Any settings file. | **Not for plugin skills.** Applies to personal and project skills only. |
| `skillListingBudgetFraction`, `skillListingMaxDescChars` | Any settings file. | Tuning knobs. Leave alone. |

## 4. Recommended configuration (Option A, minimal)
One file, `.claude/settings.json` in the factory repo (it doesn't exist today):
```json
{
  "enabledPlugins": {
    "social-media-skills@synced": false
  }
}
```
- **Effect:** the 106 social-media skills no longer load in factory sessions. All other plugins are unchanged. Account settings are untouched.
- **Why only this:** it's the only loaded plugin that is clearly off-topic, and it's 90% of the listed description text. Everything else is cheap and either useful or a Stage 3 decision.
- **Reversible:** delete the key or the file.
- **Real saving needs measuring.** Claude Code caps the listing at a budget (1% of the context window), so the 24.5k is the *uncapped* cost. The real benefit is more budget for relevant skills and fewer wrong triggers. Measure with `/context` (the Skills row) and `/doctor`, before and after.
- **Client projects:** the factory's `templates/` would carry the same file, so each client project inherits it.

## 5. Optional extras (need a test first, not recommended yet)
- **Option B, `skillOverrides: "name-only"`** for off-topic personal synced skills (for example the `anthropic-skills:3dim-*`, `morning`, `google-workspace` group). I could not verify from the docs that `skillOverrides` reaches skills synced into `~/.claude/skills/synced/`. Test with one skill and `/skills` before relying on it.
- **Option C, `.claude/settings.local.json` with `syncClaudeAiPlugins: false`** plus an explicit allow-list. Heavy, and per machine. Not recommended.

## 6. Not touched
- Ponytail: your decision at Stage 3 (it changes style globally).
- Deployment restrictions: unaffected. No setting here changes permissions or hooks.
- Agents and skills in the repo: unchanged.

## 7. Apply and verify (after your approval)
1. Create `.claude/settings.json` with the JSON above.
2. Start a fresh session in the factory folder. Run `claude plugin list` and confirm `social-media-skills@synced` shows as disabled.
3. Run `/context` and `/doctor` to compare the Skills row with today's.
4. Confirm the factory skills and `/deployment` still appear in `/skills`.

## Update 2026-11-28: Claude account changed
The session moved to a different claude.ai account. Findings above that depend on **synced plugins describe the previous account**. Under the current account, `claude plugin list` shows only `swift-lsp`:
- Not loaded: `engineering` (so `engineering:debug` and `documentation` are **not** available), `humanizer`, `design`, `frontend-design`, `ponytail`, `social-media-skills`.
- `skill-creator` is no longer synced. A copy remains in the official marketplace folder, not enabled.
- The proposal to disable `social-media-skills` for this project has nothing to disable here. It applies only if the previous account is used again.
- The factory's own agents, skills and rules are in the repo and are unaffected.

**Lesson:** the factory must not depend on account-synced plugins. Anything it needs has to be in the repo or declared in project settings.
