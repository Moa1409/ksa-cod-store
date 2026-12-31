# Lamsa Glow — pricing strategy

Date: 31 December 2026  
Store: https://lamsaglow.shop  
Market: Morocco, cash on delivery, free delivery  
Positioning: a calm at-home care house. Clear products, visible prices, no miracle language.

This note is the pricing decision for the full catalog. Live Facebook posts are updated separately.

## Decision

Keep the three care prices. Raise only the collagen offers that lose money or break the pack ladder.

| Offer | Before | After | Decision |
|---|---:|---:|---|
| Masque Capillaire Hydratant, 200 g | 249 DH | 249 DH | Keep |
| Sérum Éclat Niacinamide, 50 ml | 239 DH | 239 DH | Keep |
| Crème Intime, 50 g | 239 DH | 239 DH | Keep |
| Collagène Marin, 250 g | 199 DH | 299 DH | Raise |
| Duo Glow | 349 DH | 399 DH | Raise |
| Duo Soins | 379 DH | 379 DH | Keep |
| Cure Collagène, 2 pots | 299 DH | 449 DH | Raise |
| Rituel Complet | 499 DH | 499 DH | Keep |

Savings labels after the change:

| Pack | Price | Savings label |
|---|---:|---|
| Duo Glow | 399 DH | Jusqu'à -149 DH |
| Duo Soins | 379 DH | Jusqu'à -119 DH |
| Cure Collagène | 449 DH | -149 DH |
| Rituel Complet | 499 DH | Jusqu'à -398 DH |

Duo Soins savings use two masks: 249 + 249 - 379 = 119 DH.  
Ritual savings use three collagen pots: 299 × 3 - 499 = 398 DH. The ritual accepts any three products, so the label uses the largest real saving.

## Why these prices

Lamsa has no delivered-order history yet. The profit figures below are planning numbers, not store results.

A delivered order must cover:

- SpaceSeller product cost: mask 50 DH, serum 52 DH, cream 48 DH, collagen 100 DH
- SpaceSeller fee: 63 DH for confirmation, labeling, packaging, and delivery
- Lead fee: 2 DH on every imported lead
- Advertising, spread across delivered orders

Base case: 24 DH per lead, 60% confirmation, 75% of confirmed orders delivered. About 45% of leads become a paid delivery, so ads and the lead fee cost about 58 DH per delivered order.

Hard case: 40 DH per lead, 50% confirmation, 70% delivery. Ads and the lead fee then cost about 120 DH per delivered order.

| Offer | Price | Base-case profit | Hard-case profit | Market reading |
|---|---:|---:|---:|---|
| Mask | 249 DH | 78 DH | 16 DH | Between DERA at 179 DH and AslBio at 289 DH, both cash on delivery with free delivery |
| Serum | 239 DH | 66 DH | 4 DH | Above DERA at 199 DH, below AslBio at 289 DH |
| Cream | 239 DH | 70 DH | 8 DH | High against pharmacy creams. A cut falls under the cost floor. A rise makes it harder to sell |
| Collagen | 299 DH | 78 DH | 16 DH | Inside the 250 g market: Kaliane 249 DH plus delivery, Nawara 289 DH, ESCOP 299 DH, AslBio 409 DH |
| Cure | 449 DH | 128 DH | 66 DH | Under Nawara's two-pot offer at 489 DH |
| Duo Glow | 399 DH | 126 DH | 64 DH | One care plus collagen, still a clear saving against the new unit prices |
| Duo Soins | 379 DH | 156 DH | 94 DH | Best care bundle. One delivery fee covers two products |
| Ritual | 499 DH | 176 DH | 114 DH | Strongest order, even in the most expensive three-product mix |

Collagen at 199 DH loses about 22 DH per delivered order in the base case. The old cure at 299 DH loses the same amount, because two pots cost 200 DH.

The care prices already sit in the right band. Raising them to cover ads would put Lamsa above the cash-on-delivery offers a customer can compare.

## How to sell the ladder

- Lead paid ads with the mask. Use the serum as the second care offer.
- Keep the cream on the site and in Duo Soins. Do not make it the cold-traffic hero while the ticket is 239 DH.
- Do not advertise the collagen pot alone. Sell it through Duo Glow, the cure, and the ritual.
- Duo Soins and the ritual carry the margin, because one 63 DH fee covers several products.
- Pause serum ads if the lead cost stays above about 30 DH. At 239 DH the hard-case cushion is only 4 DH.
- At 299 DH, pause collagen ads if the lead cost stays above about 40 DH under the base delivery rate.
- Call quickly. A higher confirmation rate lowers the real ad cost without changing any price.
- After 30 delivered orders, replace these market rates with Lamsa's own confirmation and delivery rates.

## Operating rules before the first real order

- Collagen SpaceSeller SKU is `collagen-prodre`. The older code `collagen-marin` is the store page slug, and a different SpaceSeller catalog item: collagen capsules, 30 units. The store sends `collagen-prodre`.
- Each sellable combination has its own SpaceSeller pack SKU. Mask + serum is not the same pack as mask + cream. The 30 pack SKUs are listed in `frontend/src/data/products.ts`.
- Test orders stay out of the Google Sheet. Each imported row costs 2 DH. The sheet stays disconnected until that mapping is live.
- Ask the SpaceSeller account manager, before the first real order:
  1. Can the customer open and check the parcel before paying?
  2. What happens if the customer refuses the parcel, and is the 63 DH fee charged only on a delivered order?

The SpaceSeller fee panel lists the 63 DH Space Seller fee as `feesOperationDelivered`. That is the dashboard label, not an account-manager answer. If refused parcels are also billed, every profit figure in this note gets worse.

## Sources

- Live store prices, 31 Dec 2026
- SpaceSeller catalog costs and fee panel, 31 Dec 2026
- Webotic Morocco beauty median cost per lead, 24 DH
- Tifawt COD guide and AtlasCOD cosmetics notes for confirmation and delivery rates
- Competitor pages checked 31 Dec 2026, including DERA, AslBio, Kaliane, Nawara, ESCOP, Naturia, FarmaPlus, Jumia Maroc, and Moroccan parapharmacy listings

Competitor formulas and doses differ. Those prices are shelf references, not identical products.
