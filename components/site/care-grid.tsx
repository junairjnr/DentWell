import Link from "next/link";
import type { Treatment } from "@/lib/types";
import { CareIcon } from "./care-icons";
import { Reveal } from "./motion";

export function CareGrid({ treatments }: { treatments: Treatment[] }) {
  return (
    <section className="bg-ivory" id="care">
      <div className="mx-auto max-w-page section-pad">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="display-title">Care at DENTWELL.</h2>
          <p className="mt-5 text-[16px] leading-relaxed text-[#3f3832]">
            Choose a treatment to read what the visit involves. Every plan starts with an examination
            at the clinic in Thalakkadathur.
          </p>
        </Reveal>
        <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-6">
          {treatments.map((treatment, index) => (
            <Reveal as="li" key={treatment.slug} delay={(index % 6) * 0.04}>
              <Link
                href={`/treatments/${treatment.slug}`}
                data-cursor="hover"
                className="group flex h-full min-h-[10.5rem] flex-col items-center justify-center rounded-2xl border border-gold/25 bg-paper px-2 py-5 text-center transition duration-300 hover:-translate-y-1 hover:border-gold/55 hover:bg-cream/70 sm:min-h-[12.25rem] sm:px-3"
              >
                <span className="flex h-[6.2rem] items-center justify-center sm:h-[7rem]">
                  <CareIcon slug={treatment.slug} />
                </span>
                <span className="mt-2 flex min-h-[2.6rem] items-start justify-center px-1 text-xs font-medium leading-snug text-ink sm:text-[13px]">
                  {treatment.name}
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
