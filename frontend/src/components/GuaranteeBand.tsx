import { Banknote, PackageCheck, RotateCcw, ShieldCheck } from "lucide-react";

const items = [
  {
    icon: Banknote,
    t: "Paiement à la livraison",
    d: "Aucun prélèvement avant que la commande n'arrive chez vous — ouvrez, vérifiez, puis payez.",
  },
  {
    icon: PackageCheck,
    t: "Vérifiez avant de payer",
    d: "Vous avez le droit d'inspecter le produit auprès du livreur. Si quelque chose n'est pas clair, ne payez pas.",
  },
  {
    icon: ShieldCheck,
    t: "Garantie 30 jours",
    d: "Le produit ne vous convient pas ? Retournez-le sous 30 jours — le risque est pour nous, pas pour vous.",
  },
  {
    icon: RotateCcw,
    t: "Support en français",
    d: "Une équipe au Maroc suit la confirmation et la livraison, étape par étape.",
  },
];

export function GuaranteeBand() {
  return (
    <section className="section">
      <div className="container-lg">
        <div className="overflow-hidden rounded-3xl border border-brand-gold/30 bg-white p-6 shadow-card sm:p-10">
          <div className="mb-6 text-center">
            <div className="eyebrow mx-auto">La confiance de la maison de soin</div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              Vous hésitez face aux produits en ligne ? Notre identité a été construite pour rassurer
            </h2>
            <p className="mt-2 text-brand-ink/75">
              Certificats clairs · actifs nommés · paiement après réception · garantie 30 jours.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {items.map(({ icon: Icon, t, d }) => (
              <div key={t} className="flex items-start gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-gold/15">
                  <Icon className="h-5 w-5 text-brand-gold" />
                </span>
                <div>
                  <div className="font-bold text-brand-plum">{t}</div>
                  <div className="text-sm text-brand-ink/75">{d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
