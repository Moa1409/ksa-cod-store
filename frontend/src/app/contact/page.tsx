import type { Metadata } from "next";
import { Clock, Mail, MessageCircle, Truck } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { CONTACT_EMAIL } from "@/lib/site";
export const metadata: Metadata = {
  title: "Contactez-nous",
  description: "L'équipe Lamsa Glow est prête à vous aider — écrivez-nous par e-mail ou via le formulaire.",
};

export default function ContactPage() {
  return (
    <section className="section">
      <div className="container-lg grid gap-8 md:grid-cols-2">
        <div>
          <h1 className="text-3xl font-extrabold sm:text-4xl">Contactez-nous</h1>
          <p className="mt-3 text-brand-ink/85">
            Une question sur un produit ou une commande ? Notre équipe sera heureuse de vous aider.
          </p>
          <div className="mt-6 space-y-4">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-rose/40">
                <Mail className="h-5 w-5 text-brand-primary" />
              </span>
              <div>
                <div className="font-bold text-brand-plum">Adresse e-mail</div>
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-sm text-brand-primary" dir="ltr">{CONTACT_EMAIL}</a>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-rose/40">
                <Clock className="h-5 w-5 text-brand-primary" />
              </span>
              <div>
                <div className="font-bold text-brand-plum">Horaires</div>
                <div className="text-sm text-brand-ink/80">Tous les jours, 9 h – 21 h (heure du Maroc)</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-rose/40">
                <Truck className="h-5 w-5 text-brand-primary" />
              </span>
              <div>
                <div className="font-bold text-brand-plum">Suivi de commande</div>
                <div className="text-sm text-brand-ink/80">Écrivez-nous avec votre numéro de téléphone et nous vous indiquerons l&apos;état de votre commande.</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-rose/40">
                <MessageCircle className="h-5 w-5 text-brand-primary" />
              </span>
              <div>
                <div className="font-bold text-brand-plum">Délai de réponse</div>
                <div className="text-sm text-brand-ink/80">En général dans les quelques heures, les jours ouvrés.</div>
              </div>
            </div>
          </div>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
