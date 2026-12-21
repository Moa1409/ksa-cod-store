import { CONTACT_EMAIL } from "@/lib/site";

export type Policy = { slug: string; title: string; body: { h?: string; p: string }[] };

export const policies: Policy[] = [
  {
    slug: "shipping",
    title: "Livraison",
    body: [
      { p: "Nous livrons dans toutes les villes du Maroc." },
      { h: "Délai de livraison", p: "En général 24 à 72 heures dans les grandes villes, et 3 à 5 jours ouvrés ailleurs, après confirmation téléphonique." },
      { h: "Frais de livraison", p: "Les détails de suivi vous sont communiqués après confirmation de la commande." },
      { h: "Paiement à la livraison", p: "Vous payez le livreur à la réception — aucun paiement à l'avance." },
    ],
  },
  {
    slug: "returns",
    title: "Retours et échanges",
    body: [
      { h: "Garantie 30 jours", p: "Si le produit ne vous convient pas, vous pouvez le retourner dans les 30 jours suivant la réception." },
      { h: "Conditions", p: "Le produit doit être dans son état d'origine, avec l'emballage et les accessoires." },
      { h: "Comment retourner ?", p: `Écrivez-nous à ${CONTACT_EMAIL} et nous organisons le retour avec vous.` },
      { p: "Note : les résultats peuvent varier d'une personne à l'autre." },
    ],
  },
  {
    slug: "privacy",
    title: "Politique de confidentialité",
    body: [
      { p: "Nous respectons votre vie privée. Vos données servent uniquement à traiter la commande et à vous contacter." },
      { h: "Données collectées", p: "Le nom, le numéro de téléphone et la ville, pour confirmer et livrer la commande." },
      { h: "Mesure publicitaire", p: "Nous utilisons des outils de mesure (Meta, TikTok et Snapchat) pour améliorer l'expérience et nos campagnes." },
      { h: "Vos droits", p: "Conformément à la loi marocaine 09-08, vous pouvez demander l'accès, la rectification ou la suppression de vos données." },
      { h: "Contact", p: `Pour toute question sur vos données : ${CONTACT_EMAIL}` },
    ],
  },
  {
    slug: "terms",
    title: "Conditions générales",
    body: [
      { p: "En utilisant le site et en passant commande, vous acceptez nos conditions." },
      { h: "Commandes", p: "Toutes les commandes sont en paiement à la livraison. Nous vous appelons pour confirmer avant l'expédition." },
      { h: "Prix", p: "Les prix sont en dirhams marocains (MAD) et incluent les offres affichées." },
      { h: "Produits", p: "Les photos sont illustratives. Les résultats peuvent varier d'une personne à l'autre." },
      { h: "Droit applicable", p: "Ces conditions sont régies par le droit marocain, notamment la loi 31-08 relative à la protection du consommateur." },
    ],
  },
];

export function getPolicy(slug: string): Policy | undefined {
  return policies.find((p) => p.slug === slug);
}
