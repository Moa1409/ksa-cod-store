import Link from "next/link";
import { Banknote, Check, FlaskConical, Home, ShieldCheck, Star } from "lucide-react";
import { Authority } from "@/components/Authority";
import { ComparisonTable } from "@/components/ComparisonTable";
import { DeliveryPromise } from "@/components/DeliveryPromise";
import { ExpertQuote } from "@/components/ExpertQuote";
import { FAQ } from "@/components/FAQ";
import { GuaranteeBand } from "@/components/GuaranteeBand";
import { HowToRitualStrip } from "@/components/HowToUse";
import { Marquee } from "@/components/Marquee";
import { Media } from "@/components/Media";
import { ProductCard } from "@/components/ProductCard";
import { ReviewCard } from "@/components/ReviewCard";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { StatBar } from "@/components/StatBar";
import { TrustBar } from "@/components/TrustBar";
import { products } from "@/lib/products";

const pillars = [
  {
    icon: ShieldCheck,
    title: "Normes internationales établies",
    body: "ISO 22716 · GMPC · MSDS · COA · GMP — la même exigence que les grandes marques : le certificat avant le paiement.",
  },
  {
    icon: FlaskConical,
    title: "Actifs clairement nommés",
    body: "Kératine · collagène · argan · biotine — une clarté scientifique digne d'une maison de soin sérieuse.",
  },
  {
    icon: Home,
    title: "Un soin dans votre intimité",
    body: "Sous le voile, chez vous, à votre rythme — une routine raffinée que vous possédez, sans rendez-vous de salon chaque semaine.",
  },
  {
    icon: Banknote,
    title: "Confiance à la livraison",
    body: "Payez après réception et vérification + garantie 30 jours — le risque est pour nous, la fierté pour vous.",
  },
];

const brandStats = [
  { value: "+25 000", label: "femmes au Maroc nous ont fait confiance" },
  { value: "4,9/5", label: "d'avis authentiques" },
  { value: "ISO", label: "22716 · GMPC · GMP" },
  { value: "24–72 h", label: "dans les grandes villes" },
];

const homeReviews = [
  products[0].reviews[0],
  products[1].reviews[0],
  products[2].reviews[0],
  products[0].reviews[1],
];

const homeFaq = [
  {
    q: "Que signifie « maison de soin cosmétique » ? Êtes-vous une pharmacie ?",
    a: "Non — nous sommes une maison de soin cosmétique certifiée : soin topique + soutien beauté de l'intérieur, avec des actifs clairement nommés et des certificats que nous pouvons présenter (ISO · GMP). Ce n'est ni un traitement médical, ni une ordonnance.",
  },
  {
    q: "Comment payer ? Je veux m'assurer qu'il ne s'agit pas d'une arnaque",
    a: "Paiement à la livraison uniquement — vous ouvrez la commande, vous la vérifiez, puis vous payez le livreur. Aucun prélèvement avant que le colis n'arrive.",
  },
  {
    q: "Les produits sont-ils vraiment certifiés ?",
    a: "Oui — certificats ISO 22716/GMPC pour les cosmétiques, et GMP/ISO 22000/HACCP pour les gummies, avec COA et MSDS. Nous n'affichons que ce que nous détenons — sans badges fictifs.",
  },
  {
    q: "Et si le produit ne me convient pas ?",
    a: "Garantie de retour 30 jours. Essayez à votre rythme — si vous ne ressentez pas la différence attendue, vous pouvez le retourner.",
  },
  {
    q: "Les résultats sont-ils garantis à 100 % ?",
    a: "Soyons clairs : les résultats varient. Ce que nous proposons, c'est la science des actifs, des certificats et des avis de clientes au Maroc — sans promesses médicales excessives.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-mesh">
        <span className="blob end-0 top-0 h-80 w-80 bg-brand-primary/20" />
        <span className="blob start-10 bottom-0 h-72 w-72 bg-brand-gold/25" />
        <div className="container-lg relative grid items-center gap-8 py-14 sm:py-20 md:grid-cols-2">
          <div className="order-1">
            <Media
              label="Lamsa Glow — routine de la maison de soin"
              src="/images/hero.png"
              aspect="square"
              fit="cover"
              priority
              className="shadow-soft"
              sizes="(max-width: 768px) 100vw, 560px"
            />
          </div>
          <div className="order-2">
            <p className="font-display text-2xl font-bold tracking-tight text-brand-plum sm:text-3xl">
              Lamsa Glow
            </p>
            <p className="mt-1 text-sm font-bold tracking-wide text-brand-primary">
              La maison de soin certifiée… chez vous
            </p>
            <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-5xl">
              Un soin aux standards des marques auxquelles vous faites confiance —{" "}
              <span className="gradient-text">pas un pot vu sur TikTok</span>
            </h1>
            <p className="mt-4 text-lg text-brand-ink/85">
              Masque kératine collagène · parfum cheveux pour le voile · gummies beauté de l&apos;intérieur — une routine unique, de l&apos;extérieur et de l&apos;intérieur : actifs
              clairement nommés, certificats ISO · GMP, et une identité dont vous pouvez être fière à la livraison.
            </p>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {[
                "ISO 22716 · GMPC · MSDS · COA · GMP",
                "Kératine · collagène · argan · biotine",
                "Payez après réception et vérification",
                "+25 000 clientes · ⭐ 4,9 · garantie 30 jours",
              ].map((x) => (
                <li key={x} className="flex items-center gap-2 font-semibold text-brand-plum">
                  <Check className="h-4 w-4 shrink-0 text-ui-success" /> {x}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/shop" className="btn-primary text-lg">
                Découvrir la routine
              </Link>
              <Link href="#collection" className="btn-secondary text-lg">
                Voir les produits
              </Link>
            </div>
            <p className="mt-3 text-sm font-semibold text-brand-plum/80">
              Paiement à la livraison · 24–72 h dans les grandes villes · vérifiez avant de payer
            </p>
          </div>
        </div>
      </section>

      <TrustBar />

      <section className="section">
        <div className="container-lg">
          <StatBar stats={brandStats} />
        </div>
      </section>

      <section className="section bg-white/50">
        <div className="container-lg">
          <SectionHeading
            eyebrow="Pourquoi Lamsa Glow ?"
            title="Parce que votre beauté mérite une maison… pas du bruit"
            subtitle="Le même quotidien du voile, de la chaleur et de la coloration — avec le cadre d'une grande marque de soin : un actif clair, un certificat établi, et une identité dont vous êtes fière."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map(({ icon: Icon, title, body }) => (
              <div key={title} className="card p-6 text-center lift">
                <div className="mx-auto mb-3 grid h-14 w-14 place-items-center rounded-full bg-brand-rose/60">
                  <Icon className="h-7 w-7 text-brand-primary" />
                </div>
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="mt-1 text-sm text-brand-ink/80">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="collection" className="section">
        <div className="container-lg">
          <SectionHeading
            eyebrow="La routine Lamsa Glow"
            title="Trois piliers… un soin complet"
            subtitle="De l'extérieur (réparation) · sur les cheveux (fraîcheur) · de l'intérieur (soutien 30 jours) — choisissez un article ou prenez la routine complète."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      <HowToRitualStrip products={products} />

      <section className="section bg-white/50">
        <div className="container-lg">
          <SectionHeading
            eyebrow="Le bon calcul"
            title="Un salon chaque semaine ? Ou une routine que vous possédez ?"
            subtitle="Votre budget, votre temps, votre intimité et votre confiance à la livraison — voyez la différence."
          />
          <ComparisonTable />
        </div>
      </section>

      <section className="section">
        <div className="container-lg">
          <SectionHeading eyebrow="Notre histoire" title="Nous sommes partis d'une question que se pose chaque femme exigeante au Maroc" />
          <Section
            imageLabel="Notre histoire"
            imageSrc="/images/brand-story.jpg?v=3"
            aspect="wide"
            imageFit="cover"
            reverse
          >
            <p className="text-lg">
              « Pourquoi payer un salon trop souvent ? Et pourquoi les produits bon marché en ligne ne rassurent-ils pas ? » C&apos;est ainsi qu&apos;est née Lamsa Glow — une maison de soin cosmétique
              certifiée, à domicile : un masque certifié ISO, un parfum cheveux pensé pour le voile, et des gummies certifiés GMP. Nous nommons l&apos;actif clairement, nous présentons
              le certificat, et vous payez après réception.
            </p>
            <Link href="/about" className="btn-secondary mt-5">
              Découvrir notre identité
            </Link>
          </Section>
        </div>
      </section>

      <section className="section bg-white/50">
        <div className="container-lg">
          <SectionHeading
            eyebrow="L'avis des expertes"
            title="L'autorité de l'expertise… pas l'avis d'une publicité"
            subtitle="La même logique de soin que recommandent les professionnelles — à condition d'une usine aux normes et d'un engagement sincère."
          />
          <ExpertQuote expert={products[0].expert} />
        </div>
      </section>

      <Authority />

      <Marquee />
      <section className="section">
        <div className="container-lg">
          <SectionHeading
            eyebrow="Preuve sociale"
            title="Des clientes au Maroc ont confirmé parce que la preuve était claire"
            subtitle="Casablanca · Rabat · Marrakech · Fès — des avis de clientes qui ont reçu et payé à la livraison."
          />
          <div className="mb-6 flex flex-wrap items-center justify-center gap-2 text-sm font-bold text-brand-plum">
            <span className="inline-flex items-center gap-1 rounded-full bg-brand-gold/15 px-3 py-1">
              <Star className="h-4 w-4 fill-brand-gold text-brand-gold" /> 4,9/5 en moyenne
            </span>
            <span className="rounded-full bg-brand-rose/60 px-3 py-1">+25 000 clientes au Maroc</span>
            <span className="rounded-full bg-white px-3 py-1 ring-1 ring-brand-primary/20">
              Certificats + COD + garantie 30 jours
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {homeReviews.map((r, i) => (
              <ReviewCard key={i} review={r} />
            ))}
          </div>
        </div>
      </section>

      <DeliveryPromise />
      <GuaranteeBand />

      <section className="section bg-white/50">
        <div className="container-lg">
          <SectionHeading eyebrow="Nous répondons avec franchise" title="Chaque objection au moment de confirmer… nous y avons répondu" />
          <FAQ items={homeFaq} />
        </div>
      </section>

      <section className="section">
        <div className="container-lg">
          <div className="relative overflow-hidden rounded-3xl bg-brand-plum p-8 text-center text-brand-cream sm:p-14">
            <span className="blob end-10 top-0 h-52 w-52 bg-brand-primary/40" />
            <div className="relative">
              <p className="font-display text-xl font-bold text-brand-gold sm:text-2xl">Lamsa Glow</p>
              <h2 className="mt-2 text-2xl font-extrabold text-brand-cream sm:text-4xl">
                Prête pour une routine de soin auprès d&apos;une maison de confiance ?
              </h2>
              <p className="mt-3 text-brand-cream/85">
                Commencez par le masque, ou prenez la routine complète à 499 DH — recevez, vérifiez, et payez à la livraison.
              </p>
              <Link href="/shop" className="btn-primary mt-7 text-lg">
                Commander maintenant — paiement à la livraison
              </Link>
              <div className="mt-4 text-sm text-brand-cream/70">
                ISO 22716 · GMPC · MSDS · COA · GMP · garantie 30 jours · livraison 24–72 h dans les grandes villes
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
