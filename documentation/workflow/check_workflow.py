"""Consistency check for the agent workflow: agents, skills, rules, ownership map, gates, templates.
Standard library only. Run from anywhere: python3 -I documentation/workflow/check_workflow.py
The skill size check lives elsewhere; this one checks the workflow documents against the agent files,
CLAUDE.md, the two templates and the deployment skill. Exit code 1 means a failure."""
import re, sys, hashlib, fnmatch
from pathlib import Path
R = Path(__file__).resolve().parents[2]  # factory root
fails, passes = [], []
def check(name, ok, detail=""):
    (passes if ok else fails).append(name + (f": {detail}" if detail and not ok else ""))

doc = (R/"documentation/agent-workflow.md").read_text()
agents = {}
for f in sorted((R/".claude/agents").glob("*.md")):
    t = f.read_text(); fm = t.split("---")[1]
    name = re.search(r"^name: (.+)$", fm, re.M).group(1)
    model = re.search(r"^model: (.+)$", fm, re.M).group(1)
    skills = re.findall(r"^  - (.+)$", fm.split("skills:")[1], re.M) if "skills:" in fm else []
    tools = re.search(r"^tools: (.+)$", fm, re.M).group(1)
    agents[name] = dict(model=model, skills=skills, tools=tools, text=t)
skills_on_disk = {p.name for p in (R/".claude/skills").iterdir() if p.is_dir()}

# A. cards table matches agent files (model and skills)
cards = {}
for m in re.finditer(r"^\| \*\*([a-z-]+)\*\* \((\w+)\) \|(.*)$", doc, re.M):
    cols = [c.strip() for c in m.group(3).split("|")]
    cards[m.group(1)] = (m.group(2), cols)
check("A1 every agent has a card, no extra cards", set(cards) == set(agents), f"{set(agents)^set(cards)}")
for a, d in agents.items():
    if a in cards:
        check(f"A2 {a} model matches", cards[a][0] == d["model"], f"card={cards[a][0]} file={d['model']}")
        card_skills = re.sub(r"\(.*?\)", "", cards[a][1][3]); got = {s for s in skills_on_disk if s in card_skills}
        check(f"A3 {a} skills match frontmatter", got == set(d["skills"]), f"card={got} file={set(d['skills'])}")
# B. every skill named in doc exists
named = set(re.findall(r"\b(client-discovery|website-planning|ui-ux-design|nextjs-development|backend-development|responsive-testing|seo-optimization|deployment|copywriting)\b", doc))
check("B skills named in the workflow all exist", named <= skills_on_disk, f"{named - skills_on_disk}")
# C. stage table vs CLAUDE.md
cm = (R/"CLAUDE.md").read_text()
claude_stages = {int(n): s.strip() for n, s in re.findall(r"^\| (\d+) \| ([^|]+) \|", cm, re.M)}
doc_stages = {int(n) for n in re.findall(r"^\| (\d+)[a-z]? \|", doc, re.M)}  # 7a to 7d count as stage 7
check("C1 doc covers CLAUDE.md stages 1-11", set(claude_stages) <= doc_stages and len(claude_stages) == 11, f"{set(claude_stages)-doc_stages}")
check("C2 gates at 6 and 10 in both", "Human approval" in claude_stages[6] and "Final approval" in claude_stages[10] and "Gate G1" in doc and "Gate G3" in doc)
# D. ownership map resolves every template file to exactly one owner
block = re.search(r"```ownership\n(.*?)```", doc, re.S).group(1)
rules = []
for line in block.strip().splitlines():
    owner, pats = line.split(":", 1)
    for p in [x.strip() for x in pats.split(",")]:
        if p and not p.startswith("("): rules.append((p, owner.strip()))
valid_owners = set(agents) | {"shared", "main-session"}
check("D1 ownership owners are real agents", {o for _, o in rules} <= valid_owners, f"{ {o for _, o in rules} - valid_owners }")
def rx(p):
    out = ""; i = 0
    while i < len(p):
        if p.startswith("**/", i): out += "(?:.*/)?"; i += 3
        elif p.startswith("**", i): out += ".*"; i += 2
        elif p[i] == "*": out += "[^/]*"; i += 1
        else: out += re.escape(p[i]); i += 1
    return re.compile("^" + out + "$")
def rank(p):
    last = p.split("/")[-1]; prefix = re.split(r"[*]", p)[0]
    return (0 if "*" in last else 1, len(prefix))
def owner_of(path):
    hits = [(rank(p), p, o) for p, o in rules if rx(p).match(path)]
    if not hits: return None, []
    hits.sort(reverse=True); top = [h for h in hits if h[0] == hits[0][0]]
    return (top[0][2] if len({h[2] for h in top}) == 1 else "AMBIGUOUS"), hits
unowned, ambiguous, counts = [], [], {}
for t in ("corporate-website", "web-application"):
    base = R/"templates"/t
    for f in base.rglob("*"):
        if not f.is_file() or f.name == ".DS_Store" or "node_modules" in f.parts: continue
        rel = f.relative_to(base).as_posix()
        o, _ = owner_of(rel); counts[o] = counts.get(o, 0) + 1
        if o is None: unowned.append(f"{t}/{rel}")
        elif o == "AMBIGUOUS": ambiguous.append(f"{t}/{rel}")
check("D2 every template file has an owner", not unowned, f"{len(unowned)} unowned e.g. {unowned[:4]}")
check("D3 no template file has two equal owners", not ambiguous, f"{ambiguous[:4]}")
# E. agent files agree with the map and the rules
fe, be, seo, qa, pm = (agents[a]["text"] for a in ("frontend-developer","backend-developer","seo-specialist","qa-engineer","project-manager"))
check("E1 frontend file excludes Server Action files", "actions.ts" in fe)
check("E2 backend file claims Server Action files", "actions.ts" in be)
check("E3 seo file owns json-ld helper", "json-ld" in seo)
check("E4 qa tests the 4 required widths (design rules and responsive-testing skill)", "1536" in qa)
check("E5 PM file gates scope changes", re.search(r"scope change", pm, re.I) is not None and "G2" in pm)
check("E6 PM file points to the workflow doc", "agent-workflow.md" in pm)
check("E7 every ownership claim line points at the map", all("agent-workflow.md" in agents[a]["text"] for a in ("frontend-developer","backend-developer","seo-specialist")))
# F. gates, templates, deployment
for t in ("corporate-website", "web-application"):
    tt = (R/"templates"/t/"docs/plan/tasks.md").read_text()
    check(f"F1 {t} tasks.md has 11 stages", len(re.findall(r"^\| (?:[1-9]|10|11) \|", tt, re.M)) == 11)
    check(f"F2 {t} tasks.md has task table and change log, and no gate record", all(h in tt for h in ("Change log", "| ID |")) and "Gate record" not in tt, "")
    ap = (R/"templates"/t/"docs/plan/approvals.md").read_text()
    check(f"F2b {t} approvals.md has the gate record and says only the main session writes it", "Gate record" in ap and "Written only by the main session" in ap, "")
dep = (R/".claude/skills/deployment/SKILL.md").read_text()
check("F3 /deployment still user-only", "disable-model-invocation: true" in dep)
check("F4 deployment skill file unchanged", hashlib.sha256(dep.encode()).hexdigest() == "4f019b603655ebae2a55bed09b546a34c28b376a7fde75c53a60e23e8a1dcb3c")  # update this hash only when /deployment is changed on purpose
check("F5 no agent preloads deployment, copywriting or runs deploy commands", not any(("deployment" in d["skills"] or "copywriting" in d["skills"]) for d in agents.values()) and not any(re.search(r"vercel (deploy|--prod)|git push", line) and "never" not in line.lower() for d in agents.values() for line in d["text"].splitlines()))
check("F6 no agent has the Skill tool or web tools", not any(re.search(r"\b(Skill|WebFetch|WebSearch)\b", d["tools"]) for d in agents.values()))
check("F7 approval record rule is explicit (agents never record)", "Nothing is recorded by an agent" in (R/"documentation/workflow/approval-gates.md").read_text())
# G. links resolve
for f in [R/"documentation/agent-workflow.md", *(R/"documentation/workflow").glob("*.md")]:
    for link in re.findall(r"\]\(([^)#]+)\)", f.read_text()):
        if link.startswith("http"): continue
        check(f"G link {f.name} -> {link}", (f.parent/link).resolve().exists())

# H. each stage's output is writable by the agent the workflow assigns to it
stage_outputs = [
 ("project-manager","docs/plan/brief.md"),("project-manager","docs/plan/requirements.md"),("project-manager","docs/plan/sitemap.md"),("project-manager","docs/plan/tasks.md"),
 ("project-manager","docs/plan/research.md"),("project-manager","docs/plan/architecture.md"),("project-manager","docs/plan/copy.md"),  # main session writes these three under the PM's folder
 ("ui-ux-designer","docs/design/design-system.md"),("ui-ux-designer","docs/design/wireframes/home.md"),("ui-ux-designer","docs/design/accessibility.md"),
 ("backend-developer","docs/api/contracts.md"),("backend-developer","supabase/migrations/001.sql"),("backend-developer","src/app/contact/actions.ts"),("backend-developer","src/server/auth.ts"),("backend-developer",".env.example"),
 ("frontend-developer","src/app/page.tsx"),("frontend-developer","src/components/ui/button.tsx"),("frontend-developer","src/content/services.ts"),("frontend-developer","src/app/globals.css"),
 ("qa-engineer","tests/e2e/home.spec.ts"),("qa-engineer","playwright.config.ts"),("qa-engineer","docs/qa/report.md"),("qa-engineer","docs/qa/bugs.md"),
 ("seo-specialist","docs/seo/audit.md"),("seo-specialist","src/app/sitemap.ts"),("seo-specialist","src/app/robots.ts"),("seo-specialist","src/lib/json-ld.ts"),
]
for agent, path in stage_outputs:
    o,_ = owner_of(path)
    check(f"H {agent} may write {path}", o == agent, f"map says {o}")
check("H code-reviewer owns nothing", all(o != "code-reviewer" for _, o in rules))
# H. enforcement files (H-1, H-2)
import json as _json, os as _os
st = R/".claude/settings.json"
check("H1 .claude/settings.json exists and is valid JSON", st.is_file() and bool(_json.loads(st.read_text())))
if st.is_file():
    perm = _json.loads(st.read_text())["permissions"]
    allow, ask, deny = perm.get("allow", []), perm.get("ask", []), perm.get("deny", [])
    check("H2 settings deny sudo, npm publish, global installs and force pushes", all(any(x in r for r in deny) for x in ("sudo", "npm publish", "install -g", "--force")))
    check("H2b settings deny reading and editing every common .env variant", all(f"{t}(**/{e})" in deny for t in ("Read", "Edit") for e in (".env", ".env.local", ".env.development", ".env.test", ".env.production", ".env.staging")))
    check("H3 settings ask before push, commit, rm, gh and vercel", all(any(r.startswith(x) for r in ask) for x in ("Bash(git push", "Bash(git commit", "Bash(rm", "Bash(gh", "Bash(vercel")))
    check("H4 settings ask on every write to approvals.md", any("approvals.md" in r and r.startswith("Edit(") for r in ask))
    check("H5 settings never allow push, deploy, publish or approvals.md", not any(x in r for r in allow for x in ("git push", "vercel", "publish", "approvals.md", "sudo")))
    check("H6 bypass permission mode is disabled", perm.get("disableBypassPermissionsMode") == "disable")
hook = R/".claude/hooks/protect-records.sh"
check("H7 protect-records hook exists and is executable", hook.is_file() and _os.access(hook, _os.X_OK))
check("H8 settings register the hook for Write, Edit and Bash", st.is_file() and "protect-records.sh" in st.read_text() and "Bash" in st.read_text())
check("H9 permissions-and-enforcement.md exists and states the limits", (R/"documentation/workflow/permissions-and-enforcement.md").is_file() and "not a security boundary" in (R/"documentation/workflow/permissions-and-enforcement.md").read_text().lower())

# P. plugin (plugins/website-factory), generated from the sources above
import json as _j, subprocess as _sp
PL = R/"plugins/website-factory"
chk = _sp.run([sys.executable, "-I", str(R/"documentation/workflow/build-plugin.py"), "--check"], capture_output=True, text=True)
check("P1 plugin is up to date with its sources (build-plugin.py --check)", chk.returncode == 0, chk.stdout.strip()[:200])
pj = _j.loads((PL/".claude-plugin/plugin.json").read_text())
check("P2 plugin manifest names website-factory", pj.get("name") == "website-factory")
pa = sorted(f.stem for f in (PL/"agents").glob("*.md"))
check("P3 plugin has the same 7 agents as the factory", pa == sorted(agents), str(pa))
ps = sorted(d.name for d in (PL/"skills").iterdir() if d.is_dir())
check("P4 plugin has the 9 factory skills plus start", ps == sorted(skills_on_disk | {"start"}), str(ps))
hj = _j.loads((PL/"hooks/hooks.json").read_text())
hcmd = hj["hooks"]["PreToolUse"][0]["hooks"][0]["command"]
check("P5 plugin registers protect-records.sh for Write, Edit and Bash, and it is executable", "protect-records.sh" in hcmd and "Bash" in hj["hooks"]["PreToolUse"][0]["matcher"] and _os.access(PL/"hooks/protect-records.sh", _os.X_OK))
check("P6 plugin hook is identical to the factory hook", (PL/"hooks/protect-records.sh").read_bytes() == (R/".claude/hooks/protect-records.sh").read_bytes())
ptext = {f.stem: f.read_text() for f in (PL/"agents").glob("*.md")}
check("P7 no plugin agent uses frontmatter that plugins ignore (hooks, permissionMode, mcpServers)", not any(re.search(r"^(hooks|permissionMode|mcpServers):", t.split("---")[1], re.M) for t in ptext.values()))
check("P8 project-manager allowlist names the namespaced agents", "Agent(website-factory:ui-ux-designer" in ptext["project-manager"] and "Agent(ui-ux-designer" not in ptext["project-manager"])
check("P9 no plugin agent may write into the plugin folder", not any("Write only to" in l and "CLAUDE_PLUGIN_ROOT" in l for t in ptext.values() for l in t.splitlines()))
check("P10 plugin keeps /deployment and /start user-triggered only", all("disable-model-invocation: true" in (PL/"skills"/n/"SKILL.md").read_text() for n in ("deployment", "start")))
check("P11 plugin keeps the pinned copywriting skill byte-identical", (PL/"skills/copywriting/SKILL.md").read_bytes() == (R/".claude/skills/copywriting/SKILL.md").read_bytes())
sk = _sp.run([sys.executable, "-I", str(R/"documentation/workflow/check_skills.py"), *[str(PL/"skills"/n) for n in ps]], capture_output=True, text=True)
check("P12 every plugin skill passes the skill validator", sk.returncode == 0, sk.stdout[-200:])
check("P13 marketplace lists the plugin", _j.loads((R/".claude-plugin/marketplace.json").read_text())["plugins"][0]["name"] == "website-factory")
check("P14 plugin ships no settings.json (a plugin cannot enforce permission rules; start merges them)", not (PL/"settings.json").exists())

print(f"PASS {len(passes)}   FAIL {len(fails)}")
for x in fails: print("  FAIL", x)
print("owner counts:", counts)
sys.exit(1 if fails else 0)
