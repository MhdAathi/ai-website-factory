# Rosa's Bakery: copy for Home and Cake order

**Diagnosis: A (blank brief).** The inputs are a project brief and requirements with no draft copy, no cake names, no prices, no addresses and no hours. I had latitude on angle and none on facts. The angle: the order is the product. Pick a cake, a date and a shop, collect it in person.

**Voice:** warm but modern, not twee (from the brief). Plain sentences, first person plural ("we") for the shop, no baked-with-love language, no exclamation points.

## Assumptions (labelled, change if wrong)

| # | Assumption | Where it shows up |
|---|---|---|
| A1 | Rosa's team confirms each order; capacity is not guaranteed on submit (requirements, assumptions) | Confirmation screen wording |
| A2 | The order form is a fixed cake list plus date and shop; custom orders are an open question | Optional notes field is marked CONDITIONAL |
| A3 | No online payment at launch (FR-12 is P2) | No payment wording anywhere; the CTA is "Place my cake order" |
| A4 | Collection only (delivery is out of scope) | "Collected in person" line |
| A5 | Customers give an email, because FR-04 sends a confirmation email | Email field |

## Placeholders to fill

Square brackets in capitals are data the client has not supplied. Nothing has been invented to fill them.

`[LEAD_TIME]` minimum notice for a cake · `[EARLIEST_DATE]` computed from lead time · `[ADDRESS]`, `[HOURS]`, `[PHONE]` per shop · cake names, descriptions, photos · allergen wording

---

# HOME PAGE

## Meta
- **Title:** Celebration cakes in Leeds | Rosa's Bakery
- **Description:** Order a celebration cake online from Rosa's family bakery. Choose a collection date and pick it up in Headingley or Leeds city centre.

## Navigation labels
Cakes · Gluten-free · Specials · Menu · Shops · **Order a cake** (button)

## 1. Hero
- **Headline:** Order your celebration cake online. Pick it up in Headingley or the city centre.
- **Subhead:** Choose a cake, a collection date and a shop. Rosa's is a family-run bakery with two shops in Leeds.
- **Primary button:** Order a cake
- **Secondary link:** See the cakes
- **Image alt (placeholder):** `[NEED: photo of a cake from the range]`

**Alternatives**
- B: "Your celebration cake, collected from the shop you choose." Rationale: shorter, puts the choice first, but drops the two place names that make it ownable.
- C: "Celebration cakes from a family bakery in Leeds." Rationale: warmer and shorter, but says nothing about ordering online, which is the client's main goal.

**Button alternatives:** "Order a cake" (chosen; verb plus object, matches the page it opens) · "Start my cake order" · "Choose my cake"

## 2. Celebration cakes
- **Heading:** Celebration cakes
- **Body:** Pick a cake and we'll take you straight to the order form with it selected.
- **Card pattern (repeat per cake):** `[NEED: cake name]` / `[NEED: one-line description]` / `[NEED: photo]` / button **Order this cake**
- **Link below the cards:** See all celebration cakes

## 3. How ordering works
- **Heading:** How ordering works
- **Step 1, Choose your cake:** Browse the range and pick the one you want.
- **Step 2, Pick a date and a shop:** Collect from Headingley or Leeds city centre, from `[LEAD_TIME]` after you order.
- **Step 3, Check your inbox:** A confirmation email arrives with your cake, date and shop.
- **Line under the steps:** Cakes are collected in person from the shop you choose.
- **Button:** Start my order

## 4. This week's specials
(Dynamic section. Content comes from Rosa's admin; expired specials never show.)
- **Heading:** This week's specials
- **Subhead:** Rosa updates these every week, so the list changes.
- **Card pattern:** special title / description / optional photo
- **Empty state:** This week's specials are on their way. Check back soon, or find us on Instagram.
- **Link:** See more on Instagram

## 5. Gluten-free
- **Heading:** Looking for gluten-free?
- **Body:** The gluten-free range has its own page, one click from the menu bar. Each gluten-free product is labelled as such and comes with an allergen note.
- **Button:** See the gluten-free range
- **Flag:** `[NEED: allergen and cross-contamination statement from Rosa]`. Until she confirms how gluten-free items are made and kept apart, this section makes no "safe for coeliacs" or "made in a gluten-free kitchen" claim.

## 6. Shops
- **Heading:** Two shops to collect from
- **Subhead:** Choose the one that suits you when you order.
- **Card, Headingley:** `[ADDRESS]` / `[HOURS]` / `[PHONE]` (tap to call) / link **Get directions**
- **Card, Leeds city centre:** `[ADDRESS]` / `[HOURS]` / `[PHONE]` (tap to call) / link **Get directions**

## 7. Everyday menu
- **Heading:** The everyday menu
- **Body:** Browse the regular menu by category, from the cabinet to the counter. *(Cut "from the cabinet to the counter" if the menu does not fit that description. `[NEED: menu categories]`)*
- **Button:** Browse the menu

## 8. Closing call to action
- **Heading:** Ready to order a cake?
- **Body:** Choose a cake, a date and a shop.
- **Button:** Order a cake

## Footer
- Rosa's Bakery, Headingley and Leeds city centre
- Links: Cakes · Gluten-free · Menu · Shops · Instagram · Privacy notice
- Instagram link label: Follow along on Instagram

---

# CAKE-ORDER PAGE

## Meta
- **Title:** Order a celebration cake | Rosa's Bakery
- **Description:** Choose your cake, a collection date and a shop, and order online. Collect from Headingley or Leeds city centre.

## Page header
- **Headline:** Order a celebration cake
- **Subhead:** Choose your cake, then pick a collection date and shop. The shop confirms your order. *(A1)*
- **Notice above the form:** Cakes need at least `[LEAD_TIME]` notice. The earliest date you can pick is `[EARLIEST_DATE]`.
- **Side note:** Prefer to talk it through? Call Headingley on `[PHONE]` or the city centre shop on `[PHONE]`.

## Form

**Group 1 legend: Your cake**

| Element | Copy |
|---|---|
| Label | Cake |
| Select placeholder | Choose a cake |
| Error, empty | Choose a cake to continue. |
| Error, unavailable | That cake isn't available right now. Choose another, or call the shop. |

**Group 2 legend: Collection**

| Element | Copy |
|---|---|
| Date label | Collection date |
| Date help | Earliest date: `[EARLIEST_DATE]`. |
| Error, empty | Pick a collection date. |
| Error, too early | Cakes need `[LEAD_TIME]` notice. Pick `[EARLIEST_DATE]` or later. |
| Error, blocked day | We can't take collections on that day. Pick another date. |
| Error, unreadable | Enter the date as DD/MM/YYYY. |
| Shop label (radio group) | Collect from |
| Option 1 | Headingley, `[ADDRESS]` |
| Option 2 | Leeds city centre, `[ADDRESS]` |
| Error | Choose the shop you'll collect from. |

**Group 3 legend: Your details**

| Element | Copy |
|---|---|
| Name label | Your name |
| Name error | Enter your name. |
| Phone label | Phone number |
| Phone help | The shop will use this if they need to check your order. |
| Phone placeholder | 07700 900123 |
| Phone error | Enter a phone number the shop can call, like 07700 900123. |
| Email label | Email |
| Email help | Your confirmation goes here. |
| Email error | Enter an email address like name@example.com. |
| Notes label (CONDITIONAL, A2) | Anything the shop should know? (optional) |
| Notes help (CONDITIONAL) | For example, a message for the cake. `[NEED: do we take allergy notes here? Rosa to decide]` |

**Before the button**
- **Live summary (updates as they choose):** You're ordering `[cake]` for collection from `[shop]` on `[date]`.
- **Privacy line:** We use your details only to process this order. Read our privacy notice.
- **Submit button:** Place my cake order
- **Button while sending:** Sending your order

**Error summary (top of form, links to each field)**
- One problem: Fix 1 thing before you send your order.
- Several: Fix `[n]` things before you send your order.

**Send failure**
- Your order hasn't been sent. Check your connection and try again, or call `[PHONE]`.

## Confirmation (on screen after submit)
- **Headline:** Thanks, `[name]`. Your order is in.
- **Order summary labels:** Cake · Collection date · Collect from · Phone
- **Body:** We've emailed a confirmation to `[email]`. It should arrive within a few minutes, so check your spam folder if you can't see it. The `[shop]` team will check your order and call you on `[phone]` if anything needs to change. *(A1)*
- **Button:** Back to the home page
- **Link:** Order another cake

## Confirmation email
- **Subject:** Your Rosa's Bakery cake order for `[date]`
- **Body:** Hi `[name]`, thanks for your order. Here is what we have: `[cake]`, to collect from `[shop]` on `[date]`. The team will call you on `[phone]` if anything needs to change. Shop address and hours: `[ADDRESS]`, `[HOURS]`.

---

# Claims I did not write, and what unlocks them

| Claim | Why not written | Closest supported line | Evidence that unlocks it |
|---|---|---|---|
| "Handmade", "baked fresh daily", "baked to order" | The brief says family-run artisan. It does not describe how or when anything is baked. | "Family-run bakery with two shops in Leeds" | Rosa's own statement of how the cakes are made, in a sentence she approves |
| "Best cakes in Leeds", "award-winning", "loved by locals" | No reviews, awards or press supplied | None; left out | An export of Google or Facebook reviews, or the award name and year |
| "Order in under 2 minutes" | It is an acceptance target for the form, not a measured result | "Choose a cake, a date and a shop." | Timed usability test results on a live form |
| "Safe for coeliacs", "gluten-free kitchen" | No allergen or kitchen information | "Each gluten-free product is labelled, with an allergen note." (FR-09, still an assumption) | A written allergen policy from Rosa covering cross-contamination, ideally with any certification |
| "4,000 followers" or any follower count | The brief says "about 4k"; it will drift and is unverified | Plain Instagram link | A current screenshot or the live count at launch |
| "Pay online", "pay on collection", "deposit" | Payment is an open question (FR-12 is P2) | Nothing about payment | Rosa's answer on payment at order time |
| "Same-day cakes", "free delivery" | Lead time is unset; delivery is out of scope | "Cakes need `[LEAD_TIME]` notice." | A confirmed lead time from Rosa. Delivery stays out unless the scope changes |
| "Since [year]", "three generations" | No founding story supplied | Family-run only | Rosa's story, in her words |

# Open items that block final copy
1. Lead time and daily limits (drives `[LEAD_TIME]`, `[EARLIEST_DATE]`, date errors).
2. Fixed cake list or custom orders (drives the notes field).
3. Payment at order time (drives button label and step 3).
4. Shop addresses, hours and phone numbers.
5. Cake names, descriptions, photos; allergen wording.

# Self-check done
No em dashes, contrast reveals, negation lists, self-answered questions or colon reveals in the headlines, subheads or buttons. No exclamation points. One rhetorical question on the page, in the reader's voice ("Looking for gluten-free?"). Swap test: the hero names two real shops and the ordering action; the generic sections (How ordering works, Shops) are mostly structural and need Rosa's real details to feel owned.
