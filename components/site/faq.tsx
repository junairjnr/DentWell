"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Reveal } from "./motion";

const items = [
  {
    q: "How do I book an appointment?",
    a: "Book online, call the clinic, or send a WhatsApp message. An online request stays pending until the clinic confirms the time.",
  },
  {
    q: "What treatments are listed?",
    a: "The care list includes root canal treatment, single-sitting and re-root canal care, crowns and bridges, implants, whitening, laser dentistry, clear aligners, smile design, cleaning, fillings, surgical extractions, and maxillofacial procedures. Suitability is decided after an examination.",
  },
  {
    q: "What are the clinic hours?",
    a: "The published listing says Monday to Saturday, 9:00 AM to 7:30 PM, and Sunday, 10:00 AM to 1:00 PM. The admin desk can change these hours.",
  },
  {
    q: "How do I reschedule or cancel?",
    a: "Use the manage page with the booking reference and the mobile number given at booking, or call the clinic.",
  },
  {
    q: "Does a chosen time stay reserved?",
    a: "Yes. A pending booking holds that slot so another patient cannot take the same time.",
  },
  {
    q: "Are doctor degrees shown on this site?",
    a: "Degrees and years in practice are added only when the clinic publishes them. The doctors named here are the ones mentioned in public Google reviews.",
  },
];

export function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="bg-paper" id="faq">
      <div className="mx-auto max-w-page section-pad">
        <Reveal className="max-w-2xl">
          <h2 className="display-title">Questions before a visit.</h2>
          <p className="mt-5 text-[16px] leading-relaxed text-[#3f3832]">
            Short answers from the clinic listing, the booking rules, and what this site actually
            publishes.
          </p>
        </Reveal>
        <div className="mt-10 divide-y divide-gold/20 overflow-hidden rounded-[1.5rem] bg-ivory shadow-lift ring-1 ring-gold/15">
          {items.map((item, index) => {
            const expanded = open === index;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-7"
                  aria-expanded={expanded}
                  onClick={() => setOpen(expanded ? -1 : index)}
                >
                  <span className="text-sm font-medium text-ink sm:text-base">{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-gold-deep transition ${expanded ? "rotate-180" : ""}`}
                    aria-hidden
                  />
                </button>
                {expanded ? (
                  <p className="px-5 pb-5 text-sm leading-relaxed text-[#3f3832] sm:px-7">{item.a}</p>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
