import Link from "next/link";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { clinic, whatsappHref } from "@/lib/clinic";
import { Reveal } from "./motion";

export function VisitStrip() {
  return (
    <section className="bg-cream-wash" aria-label="Clinic shortcuts">
      <div className="mx-auto grid max-w-page gap-3 px-4 py-6 sm:grid-cols-3 sm:gap-4 sm:px-6 sm:py-8">
        <Reveal>
          <a
            href={`tel:${clinic.phones[0].tel}`}
            data-cursor="hover"
            className="flex h-full items-center gap-4 rounded-[1.25rem] bg-ivory px-5 py-4 shadow-lift ring-1 ring-gold/15 transition hover:ring-gold/40"
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-gold/20 text-gold-deep">
              <Phone className="h-4 w-4" aria-hidden />
            </span>
            <span>
              <span className="block text-sm font-medium text-ink">Call the clinic</span>
              <span className="mt-0.5 block text-xs text-[#5c534c]">{clinic.phones[0].display}</span>
            </span>
          </a>
        </Reveal>
        <Reveal delay={0.06}>
          <a
            href={whatsappHref("Hello DENTWELL, I would like to ask about an appointment.")}
            data-cursor="hover"
            className="flex h-full items-center gap-4 rounded-[1.25rem] bg-ivory px-5 py-4 shadow-lift ring-1 ring-gold/15 transition hover:ring-gold/40"
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-sage text-gold-deep">
              <MessageCircle className="h-4 w-4" aria-hidden />
            </span>
            <span>
              <span className="block text-sm font-medium text-ink">WhatsApp</span>
              <span className="mt-0.5 block text-xs text-[#5c534c]">Ask about a visit</span>
            </span>
          </a>
        </Reveal>
        <Reveal delay={0.12}>
          <Link
            href="/contact"
            data-cursor="hover"
            className="flex h-full items-center gap-4 rounded-[1.25rem] bg-ivory px-5 py-4 shadow-lift ring-1 ring-gold/15 transition hover:ring-gold/40"
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-cream text-gold-deep">
              <MapPin className="h-4 w-4" aria-hidden />
            </span>
            <span>
              <span className="block text-sm font-medium text-ink">Find the clinic</span>
              <span className="mt-0.5 block text-xs text-[#5c534c]">Thalakkadathur, Tirur</span>
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
