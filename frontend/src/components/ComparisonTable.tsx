import { Check, Minus, X } from "lucide-react";

type Tone = "good" | "mid" | "bad";
type Cell = { tone: Tone; text: string };
type Row = { label: string; lamsa: Cell; salon: Cell; cheap: Cell };

const rows: Row[] = [
  {
    label: "Votre budget dans la durée",
    lamsa: { tone: "good", text: "Une routine qui se répète — vous économisez les salons du mois" },
    salon: { tone: "bad", text: "Une nouvelle facture dès que vos cheveux fatiguent" },
    cheap: { tone: "mid", text: "Bon marché… puis abandonné après quelques semaines" },
  },
  {
    label: "Votre intimité et votre confort",
    lamsa: { tone: "good", text: "Chez vous · à votre rythme · y compris sous le voile" },
    salon: { tone: "mid", text: "Rendez-vous · trajet · attente · regards" },
    cheap: { tone: "mid", text: "À la maison… mais avec une qualité aléatoire" },
  },
  {
    label: "Certificats et confiance à la livraison",
    lamsa: { tone: "good", text: "ISO 22716 · GMPC · MSDS · COA" },
    salon: { tone: "mid", text: "Dépend du lieu et des produits utilisés" },
    cheap: { tone: "bad", text: "Souvent sans aucun certificat réel" },
  },
  {
    label: "Le résultat que vous ressentez",
    lamsa: { tone: "good", text: "Douceur et fraîcheur qui s'installent avec la régularité" },
    salon: { tone: "good", text: "Immédiat et professionnel… jusqu'à la prochaine visite" },
    cheap: { tone: "bad", text: "Tenue faible… et doute dès le premier lavage" },
  },
  {
    label: "Revenez-vous au même soin ?",
    lamsa: { tone: "good", text: "Masque + brume + gummies = une habitude mensuelle" },
    salon: { tone: "bad", text: "Vous payez à nouveau à chaque fois" },
    cheap: { tone: "mid", text: "Aucune marque à laquelle vous faire confiance pour recommander" },
  },
  {
    label: "Le risque est-il pour vous ?",
    lamsa: { tone: "good", text: "Paiement à la livraison + garantie 30 jours" },
    salon: { tone: "mid", text: "Paiement d'avance · garantie peu claire" },
    cheap: { tone: "bad", text: "Virement d'abord · déception ensuite" },
  },
];

function ToneIcon({ tone }: { tone: Tone }) {
  if (tone === "good")
    return (
      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ui-success/15">
        <Check className="h-4 w-4 text-ui-success" />
      </span>
    );
  if (tone === "mid")
    return (
      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-gold/20">
        <Minus className="h-4 w-4 text-brand-gold" />
      </span>
    );
  return (
    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ui-error/10">
      <X className="h-4 w-4 text-ui-error/70" />
    </span>
  );
}

function ValueCell({ cell, highlight = false }: { cell: Cell; highlight?: boolean }) {
  return (
    <div className={`flex items-start gap-2 p-3 ${highlight ? "bg-brand-rose/15" : ""}`}>
      <ToneIcon tone={cell.tone} />
      <span className={`text-[13px] leading-snug ${highlight ? "font-semibold text-brand-plum" : "text-brand-ink/80"}`}>
        {cell.text}
      </span>
    </div>
  );
}

export function ComparisonTable() {
  return (
    <div className="mx-auto max-w-4xl">
      <div className="overflow-x-auto rounded-3xl border border-brand-rose/50 bg-white shadow-card">
        <div className="min-w-[620px]">
          <div className="grid grid-cols-[1.1fr_1.3fr_1fr_1fr] items-stretch">
            <div className="bg-brand-plum p-3" />
            <div className="bg-gradient-to-b from-brand-primary to-brand-primaryDark p-3 text-center text-white ring-2 ring-brand-gold/60">
              <div className="pill-gold mx-auto mb-1 !bg-white/20 !text-white">Maison de soin certifiée</div>
              <div className="text-sm font-extrabold sm:text-base">Lamsa Glow</div>
              <div className="text-[11px] text-white/85">Certificats · actifs · COD</div>
            </div>
            <div className="bg-brand-plum p-3 text-center text-brand-cream">
              <div className="text-sm font-bold">Salon chaque semaine</div>
              <div className="text-[11px] text-brand-cream/70">Coûteux et répétitif</div>
            </div>
            <div className="bg-brand-plum p-3 text-center text-brand-cream">
              <div className="text-sm font-bold">Pot vu sur TikTok</div>
              <div className="text-[11px] text-brand-cream/70">Bon marché, sans preuve</div>
            </div>
          </div>

          <div className="divide-y divide-brand-rose/40">
            {rows.map((r) => (
              <div key={r.label} className="grid grid-cols-[1.1fr_1.3fr_1fr_1fr] items-stretch">
                <div className="flex items-center bg-brand-cream/40 p-3 text-[13px] font-bold text-brand-plum">
                  {r.label}
                </div>
                <ValueCell cell={r.lamsa} highlight />
                <ValueCell cell={r.salon} />
                <ValueCell cell={r.cheap} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-3 text-center text-xs text-ui-muted">
        Comparaison illustrative — le salon reste excellent pour un résultat immédiat ; Lamsa Glow s&apos;adresse à vous si vous souhaitez le même ressenti, en routine, auprès d&apos;une maison de soin que vous possédez, avec certificats et paiement à la livraison.
      </p>
    </div>
  );
}
