import Link from "next/link";
import { Banknote, Headset, ShieldCheck, Truck } from "lucide-react";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { Logo } from "@/components/Logo";
import { ReviewCard } from "@/components/ReviewCard";
import { messages } from "@/lib/i18n/messages";
import { getLocale } from "@/lib/i18n/server";
import { CONTACT_EMAIL } from "@/lib/site";
import { LpMarquee } from "./_components/LpMarquee";

const trustIcons = [Banknote, Truck, ShieldCheck, Headset];

const reviewNames = ["Salma", "Imane", "Kenza", "Yasmine", "Nadia", "Amal"];
const reviewStars = [5, 5, 4.5, 5, 4.8, 5];

export default function LandingSoftPage() {
  const locale = getLocale();
  const lp = messages[locale].lp;
  const rights = messages[locale].footer.rights;

  return (
    <div className="min-h-screen bg-brand-cream">
      <header className="border-b border-brand-rose/50 bg-brand-cream">
        <div className="container-lg flex items-center justify-between py-4">
          <span className="w-24" aria-hidden />
          <Logo />
          <LanguageSwitch />
        </div>
      </header>

      <section className="container-lg py-12 text-center sm:py-16">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-rose/40 px-3 py-1 text-xs font-bold text-brand-plum">
          {lp.badge}
        </span>
        <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight text-brand-plum sm:text-4xl">
          {lp.title}
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-brand-ink/80">{lp.lead}</p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Link href="/shop" className="btn-primary">
            {lp.cta}
          </Link>
        </div>
      </section>

      <LpMarquee />

      <section className="container-lg py-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {lp.trust.map((label, i) => {
            const Icon = trustIcons[i];
            return (
              <div
                key={label}
                className="flex items-center gap-3 rounded-2xl border border-brand-rose/40 bg-white p-4 shadow-card"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-primary/10 text-brand-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-sm font-semibold text-brand-plum">{label}</span>
              </div>
            );
          })}
        </div>
      </section>

      <section className="container-lg py-10">
        <h2 className="text-center font-display text-2xl font-bold text-brand-plum">{lp.reviewsTitle}</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {lp.reviews.map((r, i) => (
            <ReviewCard
              key={i}
              review={{
                name: reviewNames[i],
                city: r.city,
                stars: reviewStars[i],
                verified: true,
                text: r.text,
              }}
            />
          ))}
        </div>
      </section>

      <footer className="mt-4 border-t border-brand-rose/40 bg-brand-plum py-8 text-brand-cream">
        <div className="container-lg flex flex-col items-center gap-3 text-center">
          <div className="rounded-2xl bg-brand-cream/95 p-2 [width:fit-content]">
            <Logo />
          </div>
          <p className="text-xs text-brand-cream/70">{rights}</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-xs text-brand-cream/70 hover:text-brand-gold" dir="ltr">
            {CONTACT_EMAIL}
          </a>
        </div>
      </footer>
    </div>
  );
}
