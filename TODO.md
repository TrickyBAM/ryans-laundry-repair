# Ryan's Laundry Repair — Build Notes

## What shipped

Next.js 16 (app router) with Tailwind v4, deployed to Vercel. Six pages plus sitewide additions for conversion and SEO.

- `/` — Homepage: same-day stripe, hero with phone CTA, pricing grid with inline book-now, "What to expect when we arrive," brands, review strip, closing CTA
- `/residential` — Homeowner pricing, process, vent safety callout, brand list, FAQs (with FAQPage schema)
- `/commercial` — Industries, PMA tiers (Bronze/Silver/Gold), one-off commercial rates, trust signals, FAQs (with FAQPage schema)
- `/leasing` — Turnkey laundry leasing. Three tiers (Essentials / Standard / Premium), volume pricing bands for flat monthly and revenue share, how it works, FAQ
- `/about` — Family story, three owner profiles with full bios, values, service area
- `/contact` — Three owner contact cards, residential + commercial mailto forms, service area

Sitewide:
- Same-day service stripe at the very top on every page (gold pulse + phone)
- LocalBusiness JSON-LD on every page for Google rich results
- Retro touches: "Bay Area, family owned" pill badge on hero, subtle paper grain on cream sections, softer serif character on display headings, a small "Family Owned Bay Area" double-border seal under the closing CTA

## How Ashley updates the review strip

The homepage now has a three-card review strip. Bonnie M. fills slot one. Slots two and three show a friendly "New review coming soon" placeholder until real reviews are pasted in.

**To add a new Google or Yelp review:**

1. Open the file `src/lib/content.ts` in any code editor or right in GitHub.
2. Find the line `export const reviews: Review[] = [`.
3. Below that line you will see a block commented "START TEMPLATE" down to "END TEMPLATE." Copy everything between those two comments.
4. Paste the block directly under the opening `[` of the reviews list (so new reviews appear first).
5. Remove the `//` comment marks so the block becomes real code.
6. Fill in the five fields:
   - `quote`: paste the customer's review, in quotes.
   - `author`: first name, last initial with a period. Example: `"Jennifer T."`
   - `location`: city plus state. Example: `"San Mateo, California"`
   - `rating`: number 1 through 5.
   - `source`: one of `"Google"`, `"Yelp"`, `"Nextdoor"`, or `"Other"`.
   - `sourceUrl`: paste the link to the review if you have one, otherwise leave empty quotes.
7. Set `verified: true`.
8. Save the file. The site rebuilds and deploys automatically when the change is pushed.

**Rules to keep reviews legal and consistent:**
- Only paste real reviews that the customer actually wrote. Google terms require the quote to match what is on their review.
- Do not edit the customer's words beyond trimming for length. If you trim, use three periods `...` where you cut.
- Newest review goes at the top of the list. The site shows the top three verified reviews on the homepage.

## Leasing — what the owners need to sign off on before this page goes live

The `/leasing` page presents leasing as an **active service**. If RLR is not yet set up to run this as a product line, the page should be switched to "coming soon, join the waitlist" before launch. All of the following need owner input:

1. **Greenlight to offer leasing at all.** This is a new product line and a capital commitment. Do Ryan, Ashley, and Taylor want to be in this business? If yes, what size fleet do we cap new leases at while we ramp?
2. **Equipment sourcing.** To lease, we need to buy or partner on inventory. Are we going to buy Alliance (Speed Queen, Huebsch, UniMac) direct? Are we going through a regional distributor? This affects our cost basis and the pricing floor.
3. **Pricing confirmation.** Starting tier prices currently shown:
   - Essentials: $155 per machine per month (20 to 25 lb top load)
   - Standard: $285 per machine per month (25 to 40 lb front load, Most Popular)
   - Premium: $445 per machine per month (40 to 60 lb commercial)
   These sit in the industry $100 to $500 per machine per month range. Confirm they cover cost + margin for our actual buy rates.
4. **Volume bands.** Flat monthly volume discounts (0%, 10%, 15%) and revenue share splits (50/50, 60/40 property, 70/30 property) are my proposal based on industry norms. Confirm these make business sense given our real service cost per visit.
5. **Lease term default.** Shown as 5 year term with month to month available at a higher rate. Confirm.
6. **Financing / credit.** Leasing implicitly finances the machine cost. Do we need a credit check process for new lease clients? Who handles the paperwork? (Ashley is the natural fit on the site.)
7. **End of term behavior.** The FAQ says "Renew with a new machine, extend at reduced rate, or end the agreement." Confirm these three paths.
8. **Early termination.** FAQ says "prorated against remaining machine cost." Lock in the actual formula.
9. **Who collects the money.** FAQ says "You do by default, unless you ask us to collect." Confirm.
10. **Revenue share math.** Example on the page: 2 to 4 machines = 50/50, 5 to 9 = 60/40 property, 10+ = 70/30 property. If real math requires different splits, the table is one edit in `src/lib/content.ts` under `leasingVolumeBands`.

## Brands — expanded list

The homepage and residential brand lists now show **eleven names**. Ryan confirmed **Bosch** during the meeting. Additions beyond the original five:

- **Kenmore** — built on Whirlpool platforms, same parts and service approach
- **Amana** — Whirlpool owned
- **Frigidaire** — Electrolux owned, common in residential and multi family
- **Bosch** — confirmed with Ryan
- **Huebsch** — Alliance Laundry Systems sister brand to Speed Queen
- **UniMac** — Alliance commercial

Not serviced: **Samsung** and **combo machines** (called out explicitly in the footer, home brands section, and residential FAQ). If Ryan decides he does not actually want to quote Kenmore / Amana / Frigidaire / Huebsch / UniMac, one deletion in `src/lib/content.ts` (the `brandsServiced` array) removes that brand from every page.

## Questions for the owners at today's meeting

1. **Labor warranty.** Do we guarantee our work? For how long (30 days, 60 days, 90 days)? The "We stand by the work" card under "What to expect" currently reads "within the labor warranty window." Make that concrete.
2. **Certificate of insurance.** Do we carry general liability? Which carrier? Can we say "Fully insured" prominently in the footer?
3. **State contractor license number.** If Ryan holds one (or needs one for the scope of work we do), we should display the number in the footer. Legal signal that converts.
4. **BBB accreditation.** Are we accredited? If yes, add the BBB badge. If not, is it worth the annual fee? (Usually yes for a local trade.)
5. **Which Google and Yelp reviews to pull in first.** Ashley's campaign starts next week. Once the first 5 to 10 come in, we pick the best 3 for the homepage strip and use the rest on a future `/reviews` page.
6. **Individual service landing pages.** Worth building `/washer-repair`, `/dryer-repair`, `/vent-cleaning`, etc.? Each dedicated page helps Google rank us when someone searches "washer repair Palo Alto" specifically. Takes about an afternoon per page.
7. **Real founding year.** "6 years in the Bay Area" is implied but not on the site yet. When did the business officially open?
8. **Service area list.** Current cities are a Bay Area guess. Confirm the real boundary.

## Pricing on the site right now

All pricing based on live Bay Area market research.

### Residential

| Service | Price | Notes |
| --- | --- | --- |
| Diagnostic visit | **$95 flat** | Applied to repair if done same visit |
| Washer or dryer repair | **$245 plus parts** | Parts at cost, prepay on parts over $100 |
| Vent cleaning | **$189 per machine** | Full run, back of dryer to vent hood |

### Commercial, one off (no PMA)

| Service | Price | Notes |
| --- | --- | --- |
| Diagnostic visit | **$145 flat** | Applied to repair if done same visit |
| Repair labor | **$285 plus parts** | Digital service history per invoice |
| Emergency / after hours | **$450 plus parts** | Nights, weekends, rush |
| Commercial vent cleaning | **$245 per machine** | |

### Preventative Maintenance Agreements (PMAs)

| Tier | Price | Includes |
| --- | --- | --- |
| **Bronze** | **$195 per machine per year** | 1 annual visit, 5% labor discount, priority over non contract calls, annual inspection report |
| **Silver (Most Popular)** | **$395 per machine per year** | 4 quarterly visits, 10% labor discount, 48-hour response guarantee, parts at cost on emergency repairs, quarterly health reports |
| **Gold** | **$795 per machine per year** | 12 monthly visits, 20% labor discount, 24 business-hour response, priority queue, dedicated account contact |

## Other placeholders already marked in copy

- "6 years in the Bay Area" — implied from Ryan moving west, not a founded year.
- "COI on request" — phrased softly until we know the carrier.
- "Net 30 billing" — listed as available on PMAs; confirm this is a real offering.
- Service area cities — used a common Bay Area set.

## Things intentionally left out of v1

- No blog or resources section.
- No live Google map (static city list instead).
- No online booking / calendar widget.
- No live chat or popups.
- Contact forms open the visitor's email client via mailto. Works everywhere but is not a true backend. Easy upgrade to a Vercel function plus Resend when the owners want it.

## How to edit things

- Page content: `src/app/<page>/page.tsx`
- Shared data (owners, services, pricing, brands, reviews, FAQs, "What to expect" list): `src/lib/content.ts`
- Header, footer, same-day stripe, review cards: `src/components/`
- Colors and typography: `src/app/globals.css`

## Launching to production

When the owners say yes:

1. Push to GitHub (TrickyBAM)
2. In Vercel, promote the preview to `ryanslaundryrepair.com`
3. Point DNS. The current Wix site stays up until DNS flips.
