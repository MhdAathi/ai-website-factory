# website-factory plugin (DevForge)

Seven agents, nine skills, the gated workflow and the guardrails of DevForge (AI-Powered Development System), packaged to run in **the client folder you have open**, not in the factory repository.

Run `/website-factory:start` first in every session. How it is built, tested and what it cannot enforce: `documentation/workflow/plugin.md` in the factory repository.

Everything except `.claude-plugin/plugin.json`, `hooks/hooks.json`, `skills/start/SKILL.md` and this file is **generated**. Edit the factory sources, then run `python3 -I documentation/workflow/build-plugin.py`.
