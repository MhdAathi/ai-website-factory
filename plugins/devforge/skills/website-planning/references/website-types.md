# Website types: what changes per type

Classify the project in stage 3 and record the type (or the mix) in `architecture.md` under "Site type". The universal rules in `.claude/rules/` apply to every type. This table says where emphasis, scope and extra checks differ, so one type's needs are never forced on another.

**Mandatory** = add to the plan unless the client declines in writing. **Typical** = include when the brief supports it.

| Type | Content and pages | Design emphasis | Backend and data | Extra QA, SEO and legal |
|---|---|---|---|---|
| Corporate / business / service | Home, services, about, proof (clients, results), contact. Mandatory: contact path in header and footer | Trust, clear value proposition, brand | None or one form action. Typical: CMS for news | Local SEO and `LocalBusiness` JSON-LD if it serves a place; cookie consent if analytics |
| Landing page | One page, one goal, one primary CTA | Single narrative, speed, conversion | Form action only | LCP is the key metric; test the form and the tracking; no more than one CTA goal |
| Portfolio / agency | Work, case studies, process, contact | Imagery, typography, a signature moment | None or CMS | Image weight and aspect ratios; motion budget; case-study structured data optional |
| E-commerce | Catalogue, product, cart, checkout, account, policies. Mandatory: tax, shipping, refund and returns pages | Product imagery, trust, checkout clarity, few steps | Orders, stock, payments through a hosted provider (never card data), webhooks, transactions | Checkout journey tests, payment test mode, order emails, `Product` JSON-LD, consumer-rights law |
| SaaS platform | Marketing site, pricing, docs, app, billing. Mandatory: sign-up, onboarding, account, billing | Clarity, product visuals, density in the app | Auth, multi-tenant RLS, subscriptions, webhooks, audit log | Two-user authorisation test, tenant isolation, uptime and error monitoring, terms and privacy |
| Full-stack web app | Task-based screens, not pages | Efficiency, state clarity, keyboard use | Auth, roles, CRUD, validation, pagination | Role tests, loading, empty and error states on every view |
| Admin dashboard | Lists, detail, forms, reports. Mandatory: roles, confirmation for destructive actions | Density, scan-ability, tables with a mobile pattern | Server-side permissions, pagination, filter and sort, export, audit log | Admin cannot be reached by customers (404), responsive tables, no secrets in exports |
| Community / organisation | News, events, membership, donate, contact | Warmth, readability, accessibility first (broad audience) | Optional accounts, events, forms | Plain language, high accessibility, privacy of members, payment and refund wording for donations |
| Educational | Courses, lessons, resources, progress | Readability, structure, progress feedback | Accounts, progress, content storage | Captions and transcripts for video, age-related rules for under-18s, `Course` JSON-LD optional |
| Booking / reservation | Services, availability, booking flow, confirmation, manage booking. Mandatory: cancellation and refund policy | Fast path to book, thumb-reachable actions, peak-end on the confirmation | Availability rules, double-booking prevention with a transaction or constraint, time zones stored in UTC, reminder emails | Concurrency test (two users, same slot), time zone and daylight saving test, email deliverability |
| Multilingual / multi-region (adds to any type) | Language switch, translated content, localised formats | Text expansion, right-to-left if needed | Locale routing, currency and date formatting, UTC storage | `hreflang`, per-locale sitemap and metadata, per-locale legal pages |

## Cross-cutting capabilities (decide in planning, record in `architecture.md`)
- **Search:** none, client-side filter, or database full-text search. Add search only when the content volume or the brief justifies it.
- **Notifications:** transactional email (needs SPF, DKIM, DMARC on the sending domain), in-app, or none.
- **Offline and network failure:** state what the user sees when a request fails or the network drops: retry action, kept input, no silent loss. A full offline app (service worker) is optional and needs the client's approval.
- **Third-party failure:** every integration (payments, email, maps, CRM) has a defined behaviour when it is down: timeout, retry limit, and a message that does not lose the user's work.
- **AI features:** only when the brief asks. Follow "AI features" in `security-rules.md`, and state who reviews the output.
- **Analytics and monitoring:** what is measured and why (consent applies), plus error and uptime monitoring before launch.
- **Data migration:** the source, mapping, dry run and rollback plan, when content or users move from an old system.
