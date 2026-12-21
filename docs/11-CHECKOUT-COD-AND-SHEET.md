# Checkout COD & Google Sheet — Maroc

Paiement à la livraison uniquement. **Pas de paiement en ligne, pas de compte.** La conversion = collecter **nom + mobile marocain + ville**, confirmer, envoyer en base + Google Sheet, déclencher Purchase. L'équipe de confirmation appelle ensuite la cliente.

## Checkout
- Champs : nom, téléphone `06XXXXXXXX` / `07XXXXXXXX`, ville (liste Maroc)
- Validation live côté navigateur, revalidation serveur (ne jamais faire confiance au client)
- Upsell 10–15 s à **99 DH**

## Validation téléphone Maroc
Mobiles Maroc : **06** ou **07** en local (`212 6` / `212 7` à l'international), puis **8 chiffres**.
- Entrées acceptées : `06XXXXXXXX`, `07XXXXXXXX`, `6XXXXXXXX`, `7XXXXXXXX`, `2126XXXXXXXX`, `+2126XXXXXXXX`, `002126XXXXXXXX`
- `normalizeMaPhone(raw) -> "2126XXXXXXXX"` / `"2127XXXXXXXX"` (sans `+`) — stockage, Meta & Snap CAPI
- `toE164(raw) -> "+2126XXXXXXXX"` — TikTok CAPI
- Affichage : `06 12 34 56 78`
- Backend : 422 si le numéro n'est pas un mobile marocain

## MaxMind
GeoIP2 Insights : commandes **Maroc uniquement** (`MA`), blocage VPN / proxy / Tor / hébergement. Variable : `MAXMIND_REQUIRE_MA=true`.

## Google Sheet
Colonnes : `date, order, country, name, phone, product, URL, sku, quantity, totalprice, currency, status`
- `date` = `DD/MM/YYYY` (Africa/Casablanca)
- `country` = toujours `MA`
- `phone` = `2126XXXXXXXX` / `2127XXXXXXXX` (sans `+`)
- `currency` = `MAD`

Redéployer `docs/assets/google-apps-script.gs` après toute modification du script.
