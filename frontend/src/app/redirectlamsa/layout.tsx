import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Redirects · Lamsa Glow",
  description: "Ad short-link manager",
  robots: { index: false, follow: false },
};

export default function RedirectAdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div lang="en" dir="ltr" className="min-h-screen bg-brand-cream">
      {children}
    </div>
  );
}
