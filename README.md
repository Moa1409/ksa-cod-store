# Lamsa Glow — Boutique COD Maroc

Boutique française (LTR), paiement à la livraison uniquement, pour le marché marocain.
Trafic = réseaux sociaux (TikTok / Snapchat / Meta). Suivi web + serveur (CAPI) dédupliqué.

- **Domaine :** `lamsaglow.shop` · **API :** `api.lamsaglow.shop`
- **Frontend :** Next.js 14 + TypeScript + Tailwind → [`frontend/`](./frontend)
- **Backend :** Python FastAPI + Postgres (migrations Alembic au démarrage) → [`backend/`](./backend)
- **Docs :** [`docs/`](./docs)
- **Sheet + modèles :** [`docs/assets/`](./docs/assets)

## Les 3 produits
`keratin-collagen-mask` (Masque Kératine Collagène) · `hair-perfume-mist` (Brume Parfum Cheveux) · `hair-skin-nails-gummies` (Gummies Beauté).
Offres : **1×219 / 2×329 / 3×499 DH**. Upsell post-commande : **99 DH**.

## Lancer en local
```bash
docker compose up --build
# frontend: http://localhost:3000   backend: http://localhost:8000/health
```
Ou lancer chaque app directement (voir `frontend/README.md` et `backend/README.md`).

## Parcours commande
`Pub → fiche produit → offre → panier → checkout (nom + mobile marocain 06/07 + ville)
→ upsell 10–15 s à 99 DH → merci → commande en base + Google Sheet + Purchase (pixel + CAPI)`

## Sécurité commandes
- Téléphones Maroc : `06XXXXXXXX` / `07XXXXXXXX` (normalisés `2126…` / `2127…`)
- MaxMind GeoIP2 Insights : Maroc uniquement, blocage VPN / proxy / hébergement
- Devise : MAD · fuseau : Africa/Casablanca

## Déploiement (EasyPanel + Docker)
Déployer **le backend d'abord** (`api.lamsaglow.shop`), puis **le frontend**
(`lamsaglow.shop`, avec `NEXT_PUBLIC_*` au build). Étapes + env :
[`docs/12-DEPLOYMENT-EASYPANEL-DOCKER.md`](./docs/12-DEPLOYMENT-EASYPANEL-DOCKER.md).

## Google Sheet (commandes)
Déployer [`docs/assets/google-apps-script.gs`](./docs/assets/google-apps-script.gs) en Web App,
aligner `SHEET_SHARED_SECRET`, coller l'URL `/exec` dans l'env backend. Colonnes :
[`docs/assets/orders-sheet-template.csv`](./docs/assets/orders-sheet-template.csv).
Pays `MA`, devise `MAD`, dates en heure du Maroc.
