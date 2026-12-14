# Threadwork v157 review

This branch adds `threadwork-157.js` beside the existing files. The demo uses the new filename. Both previous scripts are unchanged. The base is v156 at `c54f4b5`. The store has its own script tags. Merging code and activating a storefront release are separate decisions.

For a compact code review, compare the two versioned files from this branch.

```sh
git diff --no-index -- threadwork-156.js threadwork-157.js
```

## Inspect these names

| Font | Examples | Expected result |
|---|---|---|
| Boucherie | Cartex, Carter | No extra loop on the rise from e to x or a to r. The x keeps its crossing stroke. |
| Boucherie | Tzvi, Tziporah, Tzara, Bx, Wz, Anne-zara | The leading capital or punctuation survives shaping. The word and guide use the same runs. |
| Pacifico | Eli, Julia, Oliver, Billie, Philip | One upswing lands on the side of the i. The stem and dot stay intact. |
| Pacifico | Sofja | The j retains its stem and dot. |
| Petit | Felix, Alix, Carter | Give ix ten more design units. Keep the existing rt adjustment. |
| Damion | Cash, Sasha, Ashlee | The h reaches below the incoming join. |
| Sacramento | Claire, Mira | No additional short link below the loop of the r. |
| All six | Peter, Elizabeth, WMA | Same yarn setting and pitch across faces for the same spelling and viewport. Check actual readability at the slider extremes. |

The cleanup checks every half unit along a short path against one longer path. It leaves actual bridges, dots and uncovered tips alone. Pacifico only replaces a descending join when a sampled upswing stays in the printed ink. The same text now sets the thread scale across available faces. A common 1,220-pixel crop expands for safety when needed. Different names and viewports can still use different scales. This is a visual calibration.

The input normalizes accents, apostrophes and hyphens, waits for composition, and keeps invalid edits available for correction. Spaced capitals count only paid characters. Arabic and Hebrew use browser-shaped runs with device fallback fonts. A font download failure disables that face. A saved link that requests an unavailable face needs review.

## Save and checkout

* Save captures the approved design and starts its upload. Each add uses the captured bytes and text, selected merchandise variant, matching embroidery tier and quantity. After one failed upload it retries the same bytes. Two failures stop the add. This can add waiting time during an outage.
* Both lines keep the shared image reference. The fee also holds the personalization, reconstruction link, source and optional custom stitch settings. The client checks the pair after an add, on cart changes and before its own checkout shortcuts. An uncertain result points the shopper to the cart. There is no automatic cart POST retry.
* The studio skips optional metadata without explicit analytics permission and omits earlier name drafts. This change does not make marketing or storage decisions for other apps or the server. Saving still uploads a preview before purchase.
* The cart drawer, external payment buttons, checkout, final order, gallery permissions and retention are outside this script. A pair can change after the last client check. No conclusion about a specific order follows from these simulations.

## Local checks

Use Node 22 or newer and a local Chrome, Chromium or Edge. Set `CHROME_PATH` if needed. No dependency installation is required. The runner uses a loopback server, isolated browser profile, mock cart and upload routes, and blocked external connections. The geometry mode adds in-memory observations. The transaction mode uses the unmodified bundle.

```sh
node --check threadwork-157.js
node tests/regression.cjs
node tests/regression.cjs --geometry
node --test tools/inspect-order.test.cjs
```

The integration suite checks inputs, retry identity, delayed edits, a plain item, saved and direct flows, the lab, lost properties, partial and mismatched pairs, drawer failures, stale variant URLs, removal, unavailable fonts and restored links. The geometry sweep exercises 1,519 inputs per face. A passing run checks measured properties of those inputs. It cannot certify every possible spelling, browser, physical stitch or checkout provider.

## Optional order review

`tools/inspect-order.cjs` is a pure server-side helper. The embed does not run it. After authenticating an orders/create webhook, pass the parsed payload and a complete mapping of embroidery variant IDs to billable lengths. Use the returned review signal to flag the order for a person. The helper sends no messages and makes no mutations.

```js
const inspectOrder = require('./tools/inspect-order.cjs');
const { needsReview, findings } = inspectOrder(order, feeTiers);
// Each configured entry has the shape { variantId: '12345', letters: 3 }.
```

The fee ID remains detectable when every property disappears. If both the fee and every design reference disappear, the payload alone cannot establish that embroidery was intended.

## Before release

Check a private preview on mobile Safari and Android. Verify the approved image, actual price, line quantities, parent relationship, custom settings and order properties through a test checkout, including accelerated payment and both package-protection choices. Roll back a theme test by restoring both original script references. Keep private source, store templates, app settings and order data outside this public repository.
