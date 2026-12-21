import { Award, BadgeCheck, Banknote, ShieldCheck, Truck } from "lucide-react";

const items = [
  { icon: BadgeCheck, label: "ISO 22716 · GMPC · GMP · MSDS · COA" },
  { icon: Banknote, label: "Payez après réception et vérification" },
  { icon: ShieldCheck, label: "Garantie 30 jours — le risque est pour nous" },
  { icon: Truck, label: "Livraison 24–72 h dans les grandes villes" },
  { icon: Award, label: "+25 000 clientes au Maroc · ⭐ 4,9" },
];

export function TrustBar() {
  return (
    <div className="border-y border-brand-rose/50 bg-white/60">
      <div className="container-lg flex flex-wrap items-center justify-center gap-x-6 gap-y-2 py-3 text-sm font-semibold text-brand-plum">
        {items.map(({ icon: Icon, label }) => (
          <span key={label} className="inline-flex items-center gap-1.5">
            <Icon className="h-4 w-4 text-brand-gold" />
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
