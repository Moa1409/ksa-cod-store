import Link from "next/link";
import { SearchX } from "lucide-react";
import { messages } from "@/lib/i18n/messages";
import { getLocale } from "@/lib/i18n/server";

export default function NotFound() {
  const m = messages[getLocale()].notFound;
  return (
    <section className="section">
      <div className="container-lg mx-auto max-w-md text-center">
        <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-brand-rose/40">
          <SearchX className="h-10 w-10 text-brand-primary" />
        </div>
        <h1 className="mt-4 text-2xl font-extrabold">{m.title}</h1>
        <p className="mt-2 text-brand-ink/80">{m.body}</p>
        <Link href="/" className="btn-primary mt-6">{m.home}</Link>
      </div>
    </section>
  );
}
