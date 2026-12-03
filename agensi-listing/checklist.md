# Pre-publish checklist: client-discovery

| Check | Result |
|---|---|
| ZIP contains only `SKILL.md` and text files (`.md`) | Pass: 7 entries, all `.md` or folders |
| ZIP under 5 MB | Pass: 6.9 KB |
| ZIP under 100 files | Pass: 7 files |
| No secrets (keys, tokens, passwords, private keys) | Pass: scanned, none found |
| No emails, URLs or phone-like numbers in the skill | Pass: none found |
| No references to DevForge, agents, rules, hooks, `projects/`, `CLAUDE.md` or the approval workflow | Pass: only the phrases "Workflow step 7" and "awaiting client approval", which are the skill's own |
| Every file the skill names exists in the ZIP | Pass: `references/questionnaire.md`, `assets/brief-template.md`, `assets/requirements-template.md` |
| Evals excluded | Pass: `evals/` (internal test fixtures, including scenario names) not included |
| Works with its own files only | Partly: static check only. A live run with a real call transcript is not done yet |
| Licence of content | Not applicable: no third-party text is in the skill. Questionnaire and templates are DevForge's own |
| Real client data | Pass: none included. Templates use placeholders only |

**Open before publishing:** run one live test with a made-up call transcript, and confirm the output has no DevForge references.

**Repo note:** `agensi-listing/` is untracked in the DevForge repo. Do not commit it there. Keep it out of `git add -A`.

ZIP location: `/Users/cubo2022/Documents/DevForge/agensi-listing/client-discovery.zip`

## Task 4 results (run on the extracted ZIP, 2026-12-03)

| Check | Result |
|---|---|
| Only SKILL.md and text files | Pass: 4 files, all `.md`. The ZIP also has folder entries (`client-discovery/`, `assets/`, `references/`) |
| Under 5 MB | Pass: 10,960 bytes uncompressed, 6,936 bytes zipped |
| Under 100 files | Pass: 4 files |
| No secrets (keys, tokens, private keys, passwords) | Pass: none found |
| No URLs, emails or phone numbers | Pass: none found |
| No DevForge, agent, rule, hook or workflow references | Pass: none found |
| Every referenced file present | Pass: all 3 resolve |
| Frontmatter (name, description) | Pass |
| Live run, standalone, Sonnet 5.5 (`claude-sonnet-5-5`) on fictional bakery call notes | Pass: 11 FR IDs, 7 NFR IDs, assumptions labelled, Out of scope and Open questions present, no internal references in outputs |
| Live run, Haiku 5.5 on the same notes | Fail: no FR IDs, no NFR numbers, no assumption labels. Output did not follow the templates |

**Before publishing**
1. **Set the recommended model in the listing.** Say "Use with Sonnet 5.5 or stronger. Haiku output did not follow the templates in testing." This is a real limit, not a footnote.
2. **Check the ZIP layout on Agensi's upload form.** Agensi's rules may want `SKILL.md` at the ZIP root, not inside `client-discovery/`. Repackage if needed.
3. **Re-run the Sonnet test on a second, different call** before listing, to check it is not a one-off.
4. **Test isolation was partial.** Setting `CLAUDE_CONFIG_DIR` to an empty folder broke login, so the run used the user's global config. The skill was tested with its own files, but global `CLAUDE.md` and plugins were present in the session.
5. **Confirm the price.** $5 is a starting assumption, not a tested number.

**Verdict:** ready to list after items 1 and 2. Items 3 to 5 are recommended.
