import type { Metadata } from "next";

// Deliberately generic — no product names, no health/beauty-outcome claims.
// This page is used to warm up ad accounts, so its content + metadata must
// stay clean of anything that could trigger an ads-policy review.
export const metadata: Metadata = {
  title: "لمسة توهج | تسوّقي بثقة",
  description:
    "تجربة تسوّق سهلة وآمنة — الدفع عند الاستلام، توصيل سريع لجميع مدن المملكة، وخدمة عملاء تهتم بكِ.",
  openGraph: {
    title: "لمسة توهج | تسوّقي بثقة",
    description:
      "تجربة تسوّق سهلة وآمنة — الدفع عند الاستلام، توصيل سريع لجميع مدن المملكة، وخدمة عملاء تهتم بكِ.",
  },
  twitter: {
    title: "لمسة توهج | تسوّقي بثقة",
    description:
      "تجربة تسوّق سهلة وآمنة — الدفع عند الاستلام، توصيل سريع لجميع مدن المملكة، وخدمة عملاء تهتم بكِ.",
  },
  alternates: { canonical: "/lp" },
};

export default function LpLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
