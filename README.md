# The new Forest Therapeutics house, drawn before it is built

A static, single-page plan for rebuilding ForestTherapeutics.us on Wix, prepared by Santiago for Telu'an Veyar. It shows:

- **The rooms.** A floor plan of the public house. Each room names the native Wix feature that holds it up, the furniture the owner moves without code, its doorway and its phase. Garden paths lead to WithMe (the inner house) and SkillSpring (the classroom), with Stripe as the gate.
- **The first five minutes.** A visitor's path through four feelings: safe, grounded, remembered, connected. It branches into Learn, Be guided or Gather.
- **The menu.** Six items, each a real page, plus two doors out. Today's site has sixteen items, four of which open to "#".
- **Small things the move will mend**, as read on the public pages on November 18, 2026.
- **The knowledge catalog.** Twelve offerings with:
  - published prices;
  - where public pages disagree;
  - structured data (JSON-LD) for each;
  - five drafted answers;
  - an llms.txt draft.
- **A converter from an AzureGreen file to Wix Stores CSV.** It runs in the browser and nothing is uploaded.
- **The four phases**, as the brief groups them. No prices and no timeline appear on this page.

## Run it

No build step. Serve the folder with any static server, for example `npx serve .`, and open the page. On Vercel, import the folder as is. `vercel.json` sends `X-Robots-Tag: noindex, nofollow`, and the page carries a matching robots meta tag.

## Files

- `index.html`, `style.css`, `app.mjs`: the page.
- `engine/`: the same converter, catalog and plan modules the tests check. They are copied from `src/engine` in the kit.
- `data/results.json`: the measurements the page quotes.
- `data/structured-data.json`: all 15 JSON-LD drafts.
- `data/llms-draft.txt`: the llms.txt draft.
- `data/supplier-sample.csv`: 14 invented supplier rows with typical faults.
- `fonts/`: IM Fell English and Alegreya, both under the SIL Open Font License (licence files included).

## Measured

- **Unit tests:** 35 of 35 pass.
- **Planted bugs:** 26 of 26 caught by those tests.
- **Structured data:** 15 drafts type-check against schema.org types (schema-dts with TypeScript 7.0.2). Four planted mistakes are rejected.
- **Large supplier file:** a generated 12,345-row file with known faults became 12,120 products in three Wix files of 5,000, 5,000 and 2,120 rows. This took under a second (0.3–0.7 s across runs) on the build machine.
  - Every output row was read back and re-checked against the import rules: 0 broken.
  - The 117 repeated SKUs and 108 unpriced rows were reported exactly.
- **Round trip:** 2,000 of 2,000 random rows of awkward text came back unchanged after writing and reading.
- **This page in headless Chromium:** 39 of 39 checks pass, with 0 axe-core violations at 1360 px and 390 px. There is no sideways scroll on a phone.

## Not measured

- **Live Wix import:** none tried yet. Columns and limits come from Wix's help article; a ten-product test import comes first.
- **Real AzureGreen file:** none tested. The sample rows are invented, and columns are matched by name and can be corrected.
- **Automatic AzureGreen order routing:** not confirmed for her plan. Inventory Source or a similar app may do it from Wix.
- **llms.txt:** not confirmed that Wix offers it on her plan.
- **AI visibility:** no score yet. The AI Visibility Overview needs a Premium site.
- **Google indexing of the current site:** needs Search Console access.
- **Speed of the new Wix site:** not built yet.
- **Wording:** every summary and answer is a draft written from public pages, not her words.
