# Spécification Produit, Pricing & Intégration SpaceSeller — Lamsa Glow (`lamsaglow.shop`)

## 1. Identité & Positionnement de la Marque
- **Nom de marque** : Lamsa Glow
- **Domaine** : `https://lamsaglow.shop`
- **Mission** : Bien-être et raffinement de la femme au Maroc.
- **Esthétique** : *Quiet Luxury* — minimalisme structuré, tons chauds et naturels (crème, sable, champagne, doré discret, brun profond), typographie élégante, beaucoup d'espace blanc.
- **Ton & Crédibilité** :
  - Sobre, rassurant, raffiné, zéro jargon « téléachat ».
  - **À supprimer / éviter** : faux compteurs agressifs (ex. « +25 000 clientes »), pop-ups de fausses commandes en direct, fausses promotions à -60 %, promesses médicales ou photos avant/après explicites.
  - **Livraison offerte** incluse sur toute la boutique (paiement à la livraison / COD partout au Maroc).

---

## 2. Catalogue Officiel (4 Produits — SKUs SpaceSeller)

> **IMPORTANT — Images produits vacantes :**
> Laisser tous les emplacements d'images produits **vacants avec des placeholders élégants et propres** (ratio 4:5, fond crème/sable minimaliste avec un libellé discret) et centraliser tous les chemins d'images dans un seul fichier de configuration (ex. `src/data/products.ts`) afin de pouvoir remplacer facilement chaque visuel par les mockups définitifs par la suite.

| # | Nom affiché sur le site | SKU SpaceSeller | Format | Prix unitaire (TTC, livraison offerte) | Placeholder Image |
| :---: | :--- | :--- | :--- | :---: | :--- |
| 1 | **Masque Capillaire Réparateur** | `masque-cheveux` | Pot | **249 DH** | `PLACEHOLDER_MASQUE_CHEVEUX` |
| 2 | **Sérum Éclat Niacinamide** | `niacinamide` | Flacon 50 ml *(mettre en avant le format généreux 50 ml)* | **239 DH** | `PLACEHOLDER_NIACINAMIDE` |
| 3 | **Crème Éclat Zones Délicates** | `eclat-zone-intime` | Tube / Crème *(wording sobre : aisselles, coudes, genoux, maillot)* | **239 DH** | `PLACEHOLDER_ZONES_DELICATES` |
| 4 | **Collagène Marin — Beauté Intérieure** | `collagen-marin` | 30 gélules | **199 DH** | `PLACEHOLDER_COLLAGENE_MARIN` |

### Mentions & Conformité obligatoires
- **Crème Éclat Zones Délicates** : utiliser un wording élégant et conforme aux politiques Meta/TikTok (*« soin unifiant et apaisant pour zones sensibles et de frottement : aisselles, coudes, genoux, maillot »*). Aucune promesse médicale.
- **Collagène Marin** : afficher clairement sur sa fiche : *« Complément alimentaire à base de collagène marin. Ne se substitue pas à une alimentation variée et équilibrée. Ce produit n'est pas un médicament. Tenir hors de portée des enfants. »*

---

## 3. Offres & Packs (Stratégie Panier Moyen)

Afficher des offres de packs propres et transparentes (remise réservée aux packs, jamais de fausses promos agressives sur l'unité) :

| Pack | Composition | Prix Pack (livraison offerte) | Économie affichée | SKU / Mapping SpaceSeller |
| :--- | :--- | :---: | :---: | :--- |
| **Duo Glow Intérieur & Extérieur** | 1 soin au choix (`masque-cheveux`, `niacinamide` ou `eclat-zone-intime`) + `collagen-marin` | **349 DH** | Jusqu'à -99 DH | Configurable via SKU Pack (`My Packs`) ou détail dans `note` |
| **Duo Soins au Choix** | 2 soins au choix parmi `masque-cheveux`, `niacinamide`, `eclat-zone-intime` | **379 DH** | Jusqu'à -109 DH | Configurable via SKU Pack (`My Packs`) |
| **Cure Collagène 2 Mois** | 2 × `collagen-marin` (60 gélules) | **299 DH** | -99 DH | `sku: collagen-marin`, `qte: 2`, `price: 299` |
| **Rituel Complet Lamsa Glow** | 3 produits au choix dans la gamme | **499 DH** | Jusqu'à -228 DH | Configurable via SKU Pack (`My Packs`) |

- Mettre un sélecteur de pack clair et fluide sur chaque fiche produit et sur la page d'accueil (afficher le prix unitaire visible sur chaque carte produit de la grille).
- Prévoir un champ `packSku` facilement éditable dans le fichier de configuration dès que les SKUs exacts des packs seront créés dans SpaceSeller (`My Packs`).

---

## 4. Synchronisation COD avec SpaceSeller (Google Sheets)

SpaceSeller synchronise automatiquement les commandes depuis un **Google Sheet** toutes les quelques minutes (compte de service partagé en édition : `drop-spaceseller@drop-spaceseller.iam.gserviceaccount.com`).

### Structure exacte des colonnes attendues (onglet `Orders`, ligne d'en-tête = 1, données à partir de la ligne 2)
1. `date_order` — Date/heure de la commande (`YYYY-MM-DD HH:mm:ss`, fuseau `Africa/Casablanca`)
2. `full_name` — Nom complet de la cliente
3. `phone` — Téléphone marocain nettoyé (10 chiffres commençant par `06` ou `07`)
4. `address` — Ville + adresse complète de livraison
5. `sku` — SKU exact SpaceSeller (`masque-cheveux`, `niacinamide`, `eclat-zone-intime`, `collagen-marin`, ou SKU du pack)
6. `qte` — Quantité (entier, ex. `1` ou `2`)
7. `price` — Montant total COD à encaisser en DH (nombre, ex. `349`)
8. `note` — Détails utiles pour la confirmation (ex. nom du pack et choix des produits)
9. `delivery_note` — Instructions de livraison éventuelles de la cliente

### Exigences techniques du formulaire COD (anti-pertes de leads)
Chaque lead importé dans SpaceSeller est facturé **2 DH**, même s'il est invalide ou en doublon. Le formulaire doit donc impérativement :
- **Valider le numéro marocain** : accepter `06...`, `07...`, `+2126...`, `+2127...` et normaliser en `06XXXXXXXX` / `07XXXXXXXX` avant envoi ; bloquer les numéros factices (`0600000000`, moins de 10 chiffres, etc.).
- **Bloquer les doubles soumissions** : désactiver le bouton pendant l'envoi + cooldown anti-doublon (ex. 5 minutes en `localStorage` pour le même téléphone + SKU).
- **Connecteur Google Sheets propre** : envoyer chaque commande validée via un endpoint backend (ou webhook Apps Script / Make configurable par variable d'environnement `GOOGLE_SHEETS_WEBHOOK_URL` ou identifiants Google Service Account) qui ajoute une ligne dans l'ordre exact des 9 colonnes ci-dessus.
- Afficher une **page / modale de confirmation élégante** récapitulant la commande et indiquant qu'une conseillère Lamsa Glow appellera sous peu pour confirmer la livraison.

---

## 5. UX, Conversion & Finitions
- **Mobile-first** : 85 %+ du trafic TikTok/Meta au Maroc est sur mobile ; bouton de commande rapide (*sticky CTA*) discret et élégant.
- **Bouton WhatsApp flottant** (numéro configurable via constante / variable d'environnement) pour répondre aux questions des clientes sans créer de faux leads dans le formulaire.
- **Langue** : Français soigné (architecture prête pour ajouter l'arabe / darija plus tard si besoin).
- **Domaine & SEO** : s'assurer que le site fonctionne proprement sur `https://lamsaglow.shop` (et prévoir la redirection `www` → apex côté DNS/Cloudflare).
