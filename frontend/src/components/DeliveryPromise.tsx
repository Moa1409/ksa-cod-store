import { PackageCheck, PhoneCall, Truck } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";

const steps = [
  {
    icon: PhoneCall,
    n: "1",
    t: "Nous confirmons votre commande rapidement",
    d: "Un message ou un appel pour valider l'adresse et la commande — sans paiement préalable et sans surprise.",
  },
  {
    icon: Truck,
    n: "2",
    t: "Nous préparons et expédions avec soin",
    d: "Un emballage qui protège le produit · livraison dans toutes les villes du Maroc : 24 à 72 heures dans les grandes villes, 3 à 5 jours ailleurs.",
  },
  {
    icon: PackageCheck,
    n: "3",
    t: "Vous recevez · vous vérifiez · vous payez",
    d: "Ouvrez à la porte, assurez-vous que tout est en ordre, puis payez le livreur en espèces.",
  },
];

export function DeliveryPromise() {
  return (
    <section className="section bg-mesh">
      <div className="container-lg">
        <SectionHeading
          eyebrow="De la commande à votre porte"
          title="Comment votre commande arrive, en toute sérénité"
          subtitle="Nous avons conçu le parcours pour réduire le doute à chaque étape — surtout si c'est votre première commande en ligne avec paiement à la livraison."
        />
        <div className="grid gap-4 sm:grid-cols-3">
          {steps.map(({ icon: Icon, n, t, d }) => (
            <div key={t} className="card relative p-6 text-center lift">
              <span className="absolute end-4 top-4 font-display text-4xl font-extrabold text-brand-rose/60">
                {n}
              </span>
              <div className="mx-auto mb-3 grid h-14 w-14 place-items-center rounded-full bg-brand-rose/40">
                <Icon className="h-7 w-7 text-brand-primary" />
              </div>
              <h3 className="text-lg font-bold text-brand-plum">{t}</h3>
              <p className="mt-1 text-sm text-brand-ink/80">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
