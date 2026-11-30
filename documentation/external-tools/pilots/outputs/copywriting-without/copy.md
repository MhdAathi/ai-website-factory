# Rosa's Bakery: copy for Home and Cake order pages

Draft v1 · 2026-11-28 · Sources: brief.md, requirements.md only.

## Read first: assumptions and placeholders

Nothing below invents a fact the inputs don't give. Where a fact is missing, the copy uses a `{{placeholder}}` or avoids the claim. Each item needs Rosa's answer before launch.

| # | Assumption / placeholder | Why | Affects |
|---|---|---|---|
| A1 | Cake order is a **request**: staff confirm it. No payment taken online. | Requirements assumption: "orders are confirmed by bakery staff, not guaranteed capacity". FR-12 (online payment) is P2 and unresolved. | Form, confirmation, buttons ("Send order request", not "Buy"). If Rosa confirms online payment, change button and add payment line. |
| A2 | Form = choose a cake from the range + optional notes box (message, flavour, allergy notes). | Open question: fixed list vs custom. Notes box covers both. | Fields, helper text. Remove notes helper wording if cakes are fixed-only. |
| A3 | `{{lead_time}}` = minimum days' notice, e.g. "3 days". | FR-03: lead time is set by Rosa, not given. | Date helper and date error. |
| A4 | `{{shop_hq_address}}`, `{{shop_cc_address}}`, opening hours, phone numbers not used in copy; shown from contact data. | Not supplied. | Shop selector shows names only. |
| A5 | Shop names: "Headingley" and "City centre" (brief: "Leeds city centre"). | Brief wording. | Shop selector, labels. |
| A6 | Customer phone is required, email is required. | FR-04 needs email for confirmation; FR-05 needs phone for the shop. | Field labels. |
| A7 | Collection only, no delivery. | Out of scope list. | Stated once on the order page. |
| A8 | Specials on the home page are Rosa-edited content. Copy below is the frame; the specials text itself is hers. | FR-06/07. | Specials section. |
| A9 | Allergen wording is a safe generic note; Rosa/legal to confirm exact text. | FR-09 marked assumption; allergen info supplier unknown. | Gluten-free note, form notes helper. |
| A10 | No claims about ingredients, years trading, awards, "freshly baked daily", or "made from scratch". | Not in sources. Add only if Rosa supplies them. | Whole site. |
| A11 | Instagram handle not supplied: `{{instagram_url}}`. | FR-13. | Footer/home link. |

**Tone applied:** warm but modern, not twee. Plain words, short sentences, no "lovingly handcrafted", no puns, no exclamation marks. Priority order follows the brief: celebration cakes, then gluten-free, then weekly specials, then menu.

---

## 1. Home page

### 1.1 Page metadata (for the SEO pass to refine)

- **Title tag:** Rosa's Bakery | Celebration cakes in Leeds
- **Meta description:** Order a celebration cake online and collect it from Headingley or Leeds city centre. Gluten-free range and weekly specials too.

### 1.2 Navigation labels

Cakes · Gluten-free · Specials · Menu · Shops · **Order a cake** (button-style, last item)

(Order of nav follows the brief's priority. "Shops" is the contact page, FR-10.)

### 1.3 Hero

- **Eyebrow:** Family-run bakery · Headingley and Leeds city centre
- **H1:** Cakes for the days worth celebrating.
- **Subhead:** Choose your cake, pick a collection day and a shop, and order online. No phone call needed.
- **Primary button:** Order a cake
- **Secondary link:** See the cakes
- **Support line under buttons:** Collection only, from either shop.

*Alternates for H1 (test or pick):*
- Order your celebration cake online.
- Your celebration cake, ready when you are.

### 1.4 Celebration cakes (priority 1)

- **H2:** Celebration cakes
- **Intro:** Birthdays, family get-togethers, a reason to bring something good to the table. Pick one from the range, then choose when and where to collect it.
- **Card pattern (name, description, photo come from Rosa):**
  - Card button/link: **Order this cake**
  - Card fallback if no description: *Ask us about this one in the notes when you order.*
- **Section button:** See all cakes
- **Link under section:** How ordering works  → anchors to the three steps below

### 1.5 How ordering works (supports the 6-step / 2-minute goal)

- **H2:** Order in three steps
  1. **Pick your cake.** Browse the range and choose the one you want.
  2. **Choose a day and a shop.** Collect from Headingley or Leeds city centre.
  3. **Send your order.** We confirm it with you by email.
- **Note:** We confirm every order by hand, so your cake is booked once you hear from us. *(A1)*
- **Button:** Start your order

### 1.6 Gluten-free (priority 2)

- **H2:** Gluten-free, easy to find
- **Body:** We bake a gluten-free range, and you shouldn't have to hunt for it. Everything on that page is gluten-free, and each item carries an allergen note.
- **Button:** See the gluten-free range
- **Small print:** Allergen information is shown on each product. If you have a serious allergy, check with the shop when you order. *(A9)*

### 1.7 Weekly specials (priority 3)

- **H2:** This week's specials
- **Intro:** What's new in the shops right now. Changes every week.
- **Special card (content from Rosa):** title · description · optional photo
- **Empty state (no live specials; FR-07 says expired ones must not show):**
  - Heading: No specials this week
  - Body: Check back soon, or see what's on our menu in the meantime.
  - Link: Browse the menu
- **Follow link:** Follow us on Instagram for the first look  → `{{instagram_url}}`

### 1.8 Menu (priority 4)

- **H2:** The full menu
- **Body:** Breads, bakes and everyday favourites, sorted by category. *(Replace with Rosa's real categories; "breads" is a placeholder, not a confirmed product.)*
- **Button:** Browse the menu

### 1.9 Two shops

- **H2:** Two shops, one bakery
- **Intro:** Collect your order from whichever is easier for you.
- **Shop cards:** **Headingley** · **Leeds city centre**
  - Each shows address, hours, phone (tap to call), map link, from contact data (FR-10, A4)
  - Card link: Get directions
  - Phone link label: Call {{shop name}}
- **Section link:** Shop details and opening hours

### 1.10 Closing band

- **H2:** Got a date in mind?
- **Body:** Order your cake online and we'll take it from there.
- **Button:** Order a cake

### 1.11 Footer

- **Tagline:** Rosa's Bakery. Family-run, in Leeds.
- **Links:** Cakes · Gluten-free · Specials · Menu · Shops · Instagram · Privacy notice · Cookie settings
- **Cookie banner (NFR-04):**
  - Text: We use essential cookies to make the site work. With your OK, we'd also use optional ones to understand how it's used.
  - Buttons: **Accept all** · **Essential only** · Manage choices
  - (Equal visual weight for the first two.)

---

## 2. Cake order page

### 2.1 Page metadata

- **Title tag:** Order a celebration cake | Rosa's Bakery
- **Meta description:** Choose your cake, pick a collection date and a shop, and send your order. Collect from Headingley or Leeds city centre.

### 2.2 Page header

- **H1:** Order a cake
- **Subhead:** Tell us which cake, when you need it and where you'll collect it. It takes about two minutes.
- **Info line (A7, A3):** Collection only, from Headingley or Leeds city centre. We need at least {{lead_time}} notice.
- **Trust line (A1):** We'll confirm your order by email. Your cake is booked once we do.

### 2.3 Form: step headings and fields

Single page, four short groups (cake, collection, your details, notes). Labels sit above fields. Required fields marked in the label text, not by colour or asterisk alone. Top-of-form note: **All fields are required unless marked optional.**

**Group 1: Your cake**
- **Group heading:** 1. Choose your cake
- **Label:** Cake
- **Control:** Choose a cake (placeholder option, not selectable)
- **Helper:** Not sure? See the cakes. *(link opens range in same tab; form state kept if possible)*
- **Error (empty):** Choose a cake to continue.

**Group 2: Collection**
- **Group heading:** 2. When and where
- **Label:** Collection date
- **Helper:** The earliest date we can take is {{earliest_date}}. We need {{lead_time}} notice.
- **Error (empty):** Choose a collection date.
- **Error (too soon, FR-03):** We need at least {{lead_time}} notice. The earliest date available is {{earliest_date}}. Please choose that day or later.
- **Error (blocked date, FR-14):** We can't take orders for that day. Please choose another date.
- **Label:** Collection shop (radio buttons)
  - Headingley
  - Leeds city centre
- **Helper:** Opening hours and addresses are on the shops page. *(link)*
- **Error (none chosen):** Choose a shop to collect from.

**Group 3: Your details**
- **Group heading:** 3. Your details
- **Label:** Full name
  - Error: Enter your name.
- **Label:** Phone number
  - Helper: The shop may call if there's a question about your order.
  - Error (empty): Enter a phone number.
  - Error (invalid): Check your phone number. It should be a UK number like 0113 000 0000. *(Placeholder number, change to a clearly fake one in build.)*
- **Label:** Email address
  - Helper: We'll send your order confirmation here.
  - Error (empty): Enter your email address.
  - Error (invalid): Check your email address. It should look like name@example.com.

**Group 4: Notes**
- **Group heading:** 4. Anything we should know? (optional)
- **Label:** Notes (optional)
- **Helper (A2, A9):** Message for the cake, flavour preference, or any allergies. For allergies, please also tell the shop when you collect.
- **Character hint (if limit applies):** {{n}} characters left

### 2.4 Consent and privacy line (NFR-04)

- **Text under submit button:** We use your details only to prepare and confirm your order. See our privacy notice. *(link)*

### 2.5 Buttons

- **Submit (A1):** Send order request
- **Submit, in progress:** Sending…
- **Secondary, top of page:** Back to cakes
- **If online payment is later added (FR-12), swap to:** Continue to payment

### 2.6 Form-level errors

- **Summary heading, shown above form on failed submit, focus moved to it:** Please fix {{n}} thing(s) to send your order
- **Summary items:** each is a link to the field, using the field's error text.
- **Server/network failure:** Your order didn't go through. Nothing has been sent. Please try again, or call your chosen shop on {{shop_phone}}.
- **Submission blocked for a double-click:** We're already sending your order. Please wait a moment.

### 2.7 On-screen confirmation (FR-04)

- **H1:** Thanks, {{first_name}}. We've got your order.
- **Subhead:** We're checking it now and will confirm by email.
- **Order summary block (labels):**
  - Cake: {{cake_name}}
  - Collect on: {{date}}
  - Collect from: {{shop}}
  - Name: {{name}}
  - Phone: {{phone}}
  - Notes: {{notes or "None"}}
- **What happens next:**
  1. A confirmation email is on its way to {{email}}. Can't see it? Check your spam folder.
  2. The shop will confirm your order. If anything is a problem, they'll call you on {{phone}}.
  3. Collect from {{shop}} on {{date}}.
- **Buttons:** Order another cake · Back to home
- **Link:** Shop address and opening hours

*(Do not state "within 5 minutes" in the UI unless build guarantees it; AC target is 5 minutes. Safe wording used above.)*

### 2.8 Confirmation email (customer)

- **Subject:** Your order with Rosa's Bakery: {{cake_name}} on {{date}}
- **Body:**
  > Hi {{first_name}},
  >
  > Thanks for your order. Here's what you asked for:
  >
  > Cake: {{cake_name}}
  > Collect on: {{date}}
  > Collect from: {{shop}}, {{shop_address}}
  > Notes: {{notes}}
  >
  > The shop will confirm your order. If there's a problem, they'll call you on {{phone}}.
  >
  > Need to change something? Call {{shop}} on {{shop_phone}}.
  >
  > Rosa's Bakery

(No payment line; A1. Change requests go by phone because customer accounts and order editing are out of scope.)

### 2.9 Shop notification email (FR-05, internal)

- **Subject:** New cake order: {{cake_name}}, {{date}}
- **Body fields, in this order:** Cake · Collection date · Customer name · Phone · Email · Notes

---

## 3. Content gaps to close before build

1. Real cake names, descriptions, photos, and any sizes or prices (FR-01).
2. Lead time, daily order limits, blocked dates (A3, FR-14).
3. Payment decision: none, deposit, full (A1). Drives button label and confirmation copy.
4. Fixed cakes only, or custom allowed (A2). Drives the notes helper text.
5. Addresses, hours, phones, map links for both shops (A4).
6. Approved allergen wording (A9) and Instagram URL (A11).
7. Confirm the nickname "Leeds city centre" vs "City centre" for the radio label (A5).
