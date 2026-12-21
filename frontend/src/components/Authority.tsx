import { BadgeCheck, FileCheck2, FlaskConical, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";

const badges = [
  {
    icon: ShieldCheck,
    title: "ISO 22716 / GMPC",
    body: "La norme mondiale de fabrication cosmétique — la même exigence que les grandes maisons de soin pour le masque kératine et le parfum cheveux.",
  },
  {
    icon: BadgeCheck,
    title: "MSDS pour chaque lot",
    body: "La fiche de sécurité des ingrédients fournie par l'usine — une transparence industrielle avant de confier le produit à vos cheveux.",
  },
  {
    icon: FlaskConical,
    title: "COA + actifs nommés",
    body: "Certificat d'analyse du lot + kératine · collagène · biotine · argan · jojoba — écrits clairement, sans slogans vides.",
  },
  {
    icon: FileCheck2,
    title: "GMP pour les gummies",
    body: "Gummies beauté avec certificats GMP / ISO 22000 / HACCP — un soutien interne avec transparence alimentaire, sans prétention médicale.",
  },
];

export function Authority() {
  return (
    <section className="section bg-mesh">
      <div className="container-lg">
        <SectionHeading
          eyebrow="Autorité et normes"
          title="Pourquoi Lamsa Glow se présente comme une maison de soin internationale ?"
          subtitle="Parce que la confiance se construit sur le certificat, l'actif et la norme — pas sur la pression publicitaire. C'est notre identité."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {badges.map(({ icon: Icon, title, body }) => (
            <div key={title} className="card p-6 text-center lift">
              <div className="mx-auto mb-3 grid h-14 w-14 place-items-center rounded-full bg-brand-gold/15">
                <Icon className="h-7 w-7 text-brand-gold" />
              </div>
              <h3 className="font-bold text-brand-plum">{title}</h3>
              <p className="mt-1 text-sm text-brand-ink/75">{body}</p>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-6 max-w-2xl text-center text-xs text-ui-muted">
          Nous n&apos;affichons que les certificats dont nous détenons une copie de l&apos;usine. Les résultats cosmétiques peuvent varier. Les compléments alimentaires ne sont pas un traitement médical —
          et nous ne sommes pas une pharmacie habilitée à délivrer des médicaments — nous sommes une maison de soin cosmétique certifiée.
        </p>
      </div>
    </section>
  );
}
