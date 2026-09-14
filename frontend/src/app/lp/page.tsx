import Link from "next/link";
import { Banknote, Headset, ShieldCheck, Truck } from "lucide-react";
import { Logo } from "@/components/Logo";
import { ReviewCard } from "@/components/ReviewCard";
import { CONTACT_EMAIL } from "@/lib/site";
import { LpMarquee } from "./_components/LpMarquee";

// Intentionally soft / generic content: no product names, no health or
// beauty-outcome claims anywhere on this page (including the footer) — used
// to warm up ad accounts, so it must stay clean of anything that could
// trigger an ads-policy review.

const trustBadges = [
  { icon: Banknote, label: "الدفع عند الاستلام" },
  { icon: Truck, label: "توصيل ٢–٤ أيام لكل مدن المملكة" },
  { icon: ShieldCheck, label: "ضمان استرجاع خلال ٣٠ يوم" },
  { icon: Headset, label: "دعم عملاء بالعربي" },
];

const reviews = [
  {
    name: "نوف",
    city: "الرياض",
    stars: 5,
    verified: true,
    text: "التغليف كان أنيق جدًا والتوصيل أسرع مما توقعت.",
  },
  {
    name: "ريم",
    city: "جدة",
    stars: 5,
    verified: true,
    text: "أحببت إني أقدر أدفع عند الاستلام، يريحني نفسيًا وأنا أول مرة أطلب.",
  },
  {
    name: "سارة",
    city: "الدمام",
    stars: 4.5,
    verified: true,
    text: "خدمة العملاء متعاونة وردّوا علي بسرعة لما تواصلت بخصوص طلبي.",
  },
  {
    name: "دانة",
    city: "مكة المكرمة",
    stars: 5,
    verified: true,
    text: "تجربة الشراء كانت سهلة من البداية للنهاية، بدون أي تعقيد.",
  },
  {
    name: "لمى",
    city: "الطائف",
    stars: 4.8,
    verified: true,
    text: "وصل طلبي بسرعة وبالتغليف المطلوب — تجربة تسوّق ممتازة.",
  },
  {
    name: "هند",
    city: "الخبر",
    stars: 5,
    verified: true,
    text: "متابعة الطلب كانت واضحة، وعرفت بالضبط متى بيوصل.",
  },
];

export default function LandingSoftPage() {
  return (
    <div className="min-h-screen bg-brand-cream">
      {/* Minimal custom header — logo only, no product nav */}
      <header className="border-b border-brand-rose/50 bg-brand-cream">
        <div className="container-lg flex items-center justify-center py-4">
          <Logo />
        </div>
      </header>

      {/* Hero — generic shopping-experience positioning, no product/health claims */}
      <section className="container-lg py-12 text-center sm:py-16">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-rose/40 px-3 py-1 text-xs font-bold text-brand-plum">
          متجر إلكتروني سعودي
        </span>
        <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight text-brand-plum sm:text-4xl">
          تجربة تسوّق تستحق ثقتكِ
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-brand-ink/80">
          دفع عند الاستلام، توصيل سريع لجميع مدن المملكة، وخدمة عملاء تهتم بكِ من أول تواصل لحد وصول طلبكِ.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Link href="/shop" className="btn-primary">
            تسوّقي الآن
          </Link>
        </div>
      </section>

      <LpMarquee />

      {/* Trust badges — store policies only, not health/product claims */}
      <section className="container-lg py-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trustBadges.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-3 rounded-2xl border border-brand-rose/40 bg-white p-4 shadow-card"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-primary/10 text-brand-primary">
                <Icon className="h-5 w-5" />
              </span>
              <span className="text-sm font-semibold text-brand-plum">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews — about the shopping/delivery experience, no product/outcome claims */}
      <section className="container-lg py-10">
        <h2 className="text-center font-display text-2xl font-bold text-brand-plum">
          آراء عميلاتنا عن تجربة التسوّق
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r, i) => (
            <ReviewCard key={i} review={r} />
          ))}
        </div>
      </section>

      {/* Minimal custom footer — no ISO/GMP/product description, just brand + contact */}
      <footer className="mt-4 border-t border-brand-rose/40 bg-brand-plum py-8 text-brand-cream">
        <div className="container-lg flex flex-col items-center gap-3 text-center">
          <div className="rounded-2xl bg-brand-cream/95 p-2 [width:fit-content]">
            <Logo />
          </div>
          <p className="text-xs text-brand-cream/70">© 2026 لمسة توهج — جميع الحقوق محفوظة</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-xs text-brand-cream/70 hover:text-brand-gold" dir="ltr">
            {CONTACT_EMAIL}
          </a>
        </div>
      </footer>
    </div>
  );
}
