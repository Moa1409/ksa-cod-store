import type { Metadata } from "next";
import { Clock, Mail, MessageCircle, Truck } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { messages } from "@/lib/i18n/messages";
import { getLocale } from "@/lib/i18n/server";
import { CONTACT_EMAIL } from "@/lib/site";

export function generateMetadata(): Metadata {
  const contact = messages[getLocale()].contact;
  return { title: contact.title, description: contact.description };
}

export default function ContactPage() {
  const m = messages[getLocale()].contact;
  return (
    <section className="section">
      <div className="container-lg grid gap-8 md:grid-cols-2">
        <div>
          <h1 className="font-display text-4xl font-medium sm:text-5xl">{m.h1}</h1>
          <p className="mt-3 text-brand-ink/85">{m.lead}</p>
          <div className="mt-6 space-y-4">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-rose/40">
                <Mail className="h-5 w-5 text-brand-primary" />
              </span>
              <div>
                <div className="font-bold text-brand-plum">{m.email}</div>
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-sm text-brand-primary" dir="ltr">{CONTACT_EMAIL}</a>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-rose/40">
                <Clock className="h-5 w-5 text-brand-primary" />
              </span>
              <div>
                <div className="font-bold text-brand-plum">{m.hours}</div>
                <div className="text-sm text-brand-ink/80">{m.hoursBody}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-rose/40">
                <Truck className="h-5 w-5 text-brand-primary" />
              </span>
              <div>
                <div className="font-bold text-brand-plum">{m.track}</div>
                <div className="text-sm text-brand-ink/80">{m.trackBody}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-rose/40">
                <MessageCircle className="h-5 w-5 text-brand-primary" />
              </span>
              <div>
                <div className="font-bold text-brand-plum">{m.reply}</div>
                <div className="text-sm text-brand-ink/80">{m.replyBody}</div>
              </div>
            </div>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
