import type { Metadata } from "next";
import Link from "next/link";
import { BadgeCheck, FlaskConical, Heart, Lock } from "lucide-react";
import { Authority } from "@/components/Authority";
import { GuaranteeBand } from "@/components/GuaranteeBand";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { StatBar } from "@/components/StatBar";
import { TrustBar } from "@/components/TrustBar";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Lamsa Glow — la maison de soin certifiée, livrée chez vous. Actifs clairement nommés, certificats ISO · GMP, et paiement à la livraison.",
};

const values = [
  {
    icon: BadgeCheck,
    t: "L'autorité des normes",
    d: "ISO 22716 · GMPC · MSDS · COA · GMP — une preuve avant la vente, pas après. Comme les marques auxquelles vous faites confiance.",
  },
  {
    icon: FlaskConical,
    t: "La clarté de l'actif",
    d: "Nous nommons la kératine, le collagène, l'argan et la biotine — et nous expliquons leur rôle avec sincérité, sans magie vide.",
  },
  {
    icon: Lock,
    t: "L'intimité du soin",
    d: "Votre routine chez vous, y compris sous le voile — sans rendez-vous de salon ni gêne.",
  },
  {
    icon: Heart,
    t: "Une confiance durable",
    d: "COD + garantie 30 jours — nous voulons que vous reveniez à la routine de la maison, pas une vente unique.",
  },
];

const brandStats = [
  { value: "+25 000", label: "clientes au Maroc" },
  { value: "4,9/5", label: "note moyenne" },
  { value: "3", label: "piliers de la routine" },
  { value: "30 jours", label: "de garantie de retour" },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-mesh">
        <span className="blob end-0 top-0 h-64 w-64 bg-brand-primary/20" />
        <div className="container-lg relative py-14 text-center sm:py-20">
          <p className="font-display text-2xl font-bold text-brand-plum sm:text-3xl">Lamsa Glow</p>
          <p className="mt-1 text-sm font-bold text-brand-primary">La maison de soin certifiée, livrée chez vous</p>
          <h1 className="mx-auto mt-3 max-w-3xl text-3xl font-extrabold sm:text-4xl">
            Une identité construite sur la confiance et le prestige…{" "}
            <span className="gradient-text">pas sur le bruit</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-brand-ink/85">
            Nous sommes partis d&apos;un quotidien que connaissent de nombreuses femmes au Maroc : des cheveux fatigués sous le voile, une occasion qui approche, un salon coûteux, et des produits bon marché en ligne qui ne rassurent pas. Lamsa Glow = une maison de soin cosmétique : réparation topique, fraîcheur sous le voile, et soutien de l&apos;intérieur — avec des normes internationales claires
            et une identité dont vous pouvez être fière.
          </p>
        </div>
      </section>

      <TrustBar />

      <section className="section">
        <div className="container-lg">
          <StatBar stats={brandStats} />
        </div>
      </section>

      <section className="section">
        <div className="container-lg space-y-14">
          <Section
            imageLabel="Notre vision"
            imageSrc="/images/about-vision.jpg?v=2"
            aspect="wide"
            imageFit="cover"
            eyebrow="Pourquoi existons-nous ?"
            title="Être la maison de soin à laquelle vous revenez en confiance"
          >
            <p className="text-lg">
              Nous voulons que chaque fois que vous pensez « je veux quelque chose qui soigne mes cheveux… et en qui j&apos;ai confiance comme dans les grandes marques », votre réponse soit Lamsa Glow — pas un rendez-vous de salon précipité, ni un pot sans certificat. Nous réunissons le soin topique et les compléments beauté sous un même toit : normes, actifs, et sincérité
              dans les allégations.
            </p>
          </Section>
          <Section
            imageLabel="Critères de sélection"
            imageSrc="/images/about-standards.jpg?v=1"
            aspect="wide"
            imageFit="cover"
            eyebrow="Comment choisissons-nous ?"
            title="Nous ne vendons que ce dont nous pouvons prouver la qualité"
            reverse
          >
            <p className="text-lg">
              Des produits avec certificats ISO 22716/GMPC pour le soin topique, et GMP/ISO 22000/HACCP pour les gummies, avec COA et MSDS. Nous refusons les promesses de calvitie,
              de repousse et de médecine. Nous vendons un résultat cosmétique sincère — et vous payez après avoir vu la commande à votre porte.
            </p>
          </Section>
        </div>
      </section>

      <section className="section bg-white/50">
        <div className="container-lg">
          <SectionHeading eyebrow="Sur quoi nous tenons ?" title="Les piliers de notre identité" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, t, d }) => (
              <div key={t} className="card p-6 text-center lift">
                <div className="mx-auto mb-3 grid h-14 w-14 place-items-center rounded-full bg-brand-rose/60">
                  <Icon className="h-7 w-7 text-brand-primary" />
                </div>
                <h3 className="font-bold">{t}</h3>
                <p className="mt-1 text-sm text-brand-ink/80">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Authority />
      <GuaranteeBand />

      <section className="section">
        <div className="container-lg text-center">
          <Link href="/shop" className="btn-primary text-lg">
            Découvrir la routine
          </Link>
        </div>
      </section>
    </>
  );
}
