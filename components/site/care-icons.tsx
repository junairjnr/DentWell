import type { ReactNode } from "react";

const molar =
  "M40 12c-13 0-20 9-20 20 0 10 4.2 16 6.4 26 1.4 6.6 4.2 11.4 8.4 11.4 3 0 4-5.4 4-11 0 5.6 1 11 4 11 4.2 0 7-4.8 8.4-11.4 2.2-10 6.4-16 6.4-26 0-11-7-20-20-20Z";

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 80 80"
      className="h-[5.6rem] w-[5.6rem] text-gold-deep sm:h-[6.4rem] sm:w-[6.4rem]"
      fill="none"
      aria-hidden
    >
      {children}
    </svg>
  );
}

function Molar({ d = molar }: { d?: string }) {
  return (
    <path
      d={d}
      fill="#FFF8EE"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinejoin="round"
      strokeLinecap="round"
    />
  );
}

function RootCanalIcon() {
  return (
    <Icon>
      <ellipse cx="40" cy="72" rx="20" ry="3.4" fill="#EFE6D8" />
      <Molar />
      <path
        d="M32 28c2 2.5 6 3.4 8 3.4s6-.9 8-3.4c-1.4 8-.6 16 .2 26M36 34c.4 8 .2 16 .8 24M44 34c-.4 8-.2 16-.8 24"
        stroke="#C6A66B"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path d="M24 10 46 54" stroke="#8C6E32" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M20.5 6.5h9l-1.6 6.2h-9z" fill="#8C6E32" />
      <path d="M22 9.2h6.2" stroke="#F8F6F2" strokeWidth="1.1" />
    </Icon>
  );
}

function SingleSittingIcon() {
  return (
    <Icon>
      <Molar />
      <path
        d="M32 30c2 8 1.4 16 2.2 24M48 30c-2 8-1.4 16-2.2 24"
        stroke="#C6A66B"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="58" cy="20" r="11" fill="#F8F6F2" stroke="#8C6E32" strokeWidth="2.2" />
      <path d="M58 14.5V20l4 2.6" stroke="#8C6E32" strokeWidth="2" strokeLinecap="round" />
      <path d="M58 11.2v1.6M66.2 20h-1.6" stroke="#8C6E32" strokeWidth="1.6" strokeLinecap="round" />
    </Icon>
  );
}

function ReRootIcon() {
  return (
    <Icon>
      <Molar />
      <path
        d="M32 31c1.8 8 1.4 16 2 24M48 31c-1.8 8-1.4 16-2 24"
        stroke="#C6A66B"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path d="M56 16.5a12 12 0 1 1-8.5 3.2" stroke="#8C6E32" strokeWidth="2.3" strokeLinecap="round" />
      <path d="M56.5 11.5 55.2 17.2l5.6.2" stroke="#8C6E32" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
    </Icon>
  );
}

function CrownIcon() {
  return (
    <Icon>
      <path
        d="M22 26c2.5-10 9-15 18-15s15.5 5 18 15c-5 4-12 6-18 6s-13-2-18-6Z"
        fill="#FFF8EE"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path d="M24.5 28.5h31" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path
        d="M26 33c1.4 9 2.8 16 5.2 23 1.2 4 3.2 7 6.4 7 2.2 0 3-3.8 3-7.4 0 3.6.8 7.4 3 7.4 3.2 0 5.2-3 6.4-7 2.4-7 3.8-14 5.2-23"
        fill="#FFF8EE"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path d="M18 34h-4M18.5 39.5 14 42M62 34h4M61.5 39.5 66 42" stroke="#8C6E32" strokeWidth="2.2" strokeLinecap="round" />
    </Icon>
  );
}

function ImplantIcon() {
  return (
    <Icon>
      <path
        d="M40 8c-13.5 0-20 8.4-20 17.5 0 7.6 3.6 12 9.5 15h21c5.9-3 9.5-7.4 9.5-15C60 16.4 53.5 8 40 8Z"
        fill="#FFF8EE"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path d="M23 27c10 4 24 4 34 0" stroke="currentColor" strokeWidth="1.8" />
      <path d="M31 16c3 4 6 5.5 9 5.5" stroke="#C6A66B" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="25" y="43" width="30" height="8" rx="2.2" fill="#FFF8EE" stroke="currentColor" strokeWidth="2.3" />
      <rect x="28.5" y="52.5" width="23" height="7.2" rx="2" fill="#FFF8EE" stroke="currentColor" strokeWidth="2.3" />
      <rect x="32" y="61.2" width="16" height="6.6" rx="1.8" fill="#FFF8EE" stroke="currentColor" strokeWidth="2.3" />
      <rect x="35.5" y="69.2" width="9" height="5.4" rx="1.6" fill="#FFF8EE" stroke="currentColor" strokeWidth="2.3" />
    </Icon>
  );
}

function WhiteningIcon() {
  return (
    <Icon>
      <Molar />
      <path d="M30 34c2-1.4 4.2-1.4 6.2 0M44 34c2-1.4 4.2-1.4 6.2 0" stroke="#8C6E32" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M32 42c3 3.4 13 3.4 16 0" stroke="#8C6E32" strokeWidth="2" strokeLinecap="round" />
      <circle cx="31.5" cy="39" r="2.4" fill="#F0D0CB" />
      <circle cx="48.5" cy="39" r="2.4" fill="#F0D0CB" />
      <path
        d="M56 12.5 58.6 18l5.8.5-4.3 3.9 1.2 5.7-5.3-2.8-5.3 2.8 1.2-5.7-4.3-3.9 5.8-.5Z"
        fill="#FFF8EE"
        stroke="#8C6E32"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M50 10v5.2M47.4 12.6h5.2" stroke="#8C6E32" strokeWidth="1.6" strokeLinecap="round" />
    </Icon>
  );
}

function LaserIcon() {
  return (
    <Icon>
      <path
        d="M28 26c-10 0-15 7.2-15 15.6 0 8.2 3.6 13 5.6 21.4 1.2 5.8 3.6 10 7.4 10 2.6 0 3.4-4.6 3.4-9.2 0 4.6.8 9.2 3.4 9.2 3.8 0 6.2-4.2 7.4-10 1.2-5.6 3.2-9.4 4.6-14"
        fill="#FFF8EE"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path d="M42 46 66 16" stroke="#8C6E32" strokeWidth="4" strokeLinecap="round" />
      <rect
        x="56"
        y="10"
        width="16"
        height="10"
        rx="2"
        transform="rotate(-40 64 15)"
        fill="#FFF8EE"
        stroke="#8C6E32"
        strokeWidth="2.2"
      />
      <path d="M38 36h6M40 31.5l4.2 2.6M45.5 39.5l3.2 2.6" stroke="#C6A66B" strokeWidth="2" strokeLinecap="round" />
    </Icon>
  );
}

function AlignersIcon() {
  return (
    <Icon>
      <path
        d="M10 50c2.4-14 7.5-22 13-22 3.2 0 4.6 4 5.6 8.2C31 28 35 23 40 23s9 5 11.4 13.2C52.4 32 53.8 28 57 28c5.5 0 10.6 8 13 22"
        fill="#FFF8EE"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M16 48c1.8-8 4.4-13 8-13 2.6 0 3.6 3.2 4.4 6.8" stroke="currentColor" strokeWidth="2" />
      <path d="M30.5 42c2-8 5.2-12 9.5-12s7.5 4 9.5 12" stroke="currentColor" strokeWidth="2" />
      <path d="M51.6 41.8c.8-3.6 1.8-6.8 4.4-6.8 3.6 0 6.2 5 8 13" stroke="currentColor" strokeWidth="2" />
      <path d="M12 52c9 7.5 18 10 28 10s19-2.5 28-10" stroke="#C6A66B" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M18 54.5c7 4.2 14 5.8 22 5.8s15-1.6 22-5.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </Icon>
  );
}

function SmileIcon() {
  return (
    <Icon>
      <ellipse cx="40" cy="72" rx="20" ry="3.2" fill="#EFE6D8" />
      <Molar />
      <path d="M28 32c3-2.6 6.4-1.8 8 .4M44 32.4c1.8-2.2 5.2-2.8 8-.2" stroke="#8C6E32" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="34" cy="37" r="1.7" fill="#8C6E32" />
      <circle cx="46" cy="37" r="1.7" fill="#8C6E32" />
      <path d="M30.5 43.5c3.4 6.4 15.6 6.4 19 0-2.8 2.8-16.2 2.8-19 0Z" fill="#8C6E32" />
      <path d="M33 45.2c2.4 2 11.6 2 14 0" stroke="#FFF8EE" strokeWidth="1.2" />
    </Icon>
  );
}

function CleaningIcon() {
  return (
    <Icon>
      <Molar />
      <path d="M48 16 66 34" stroke="#8C6E32" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M60 12.5 69.5 22" stroke="#8C6E32" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M54 30c3.2 1.6 5.6 4 6.8 7.2" stroke="#C6A66B" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M29 44c3.4 1.8 7 1.8 10.4 0M41 44c3.4 1.8 7 1.8 10.4 0" stroke="#C6A66B" strokeWidth="1.7" strokeLinecap="round" />
    </Icon>
  );
}

function FillingIcon() {
  return (
    <Icon>
      <Molar />
      <path
        d="M26.5 28c4.2-1.6 8.2.2 8.6 4.2.4 3-2.2 5-5.6 4.6-3.2-.3-5.2-2.8-3-8.8Z"
        fill="#E7C98A"
        stroke="#8C6E32"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M29 30.5h4.2M29.4 33.4h3.2" stroke="#FFF8EE" strokeWidth="1.2" strokeLinecap="round" />
    </Icon>
  );
}

function ExtractionIcon() {
  return (
    <Icon>
      <path
        d="M32 32c-9.2 0-13.6 6.6-13.6 14.4 0 7.4 3 11.8 4.8 19.2 1 4.8 3.2 8.2 6.2 8.2 2.2 0 2.8-4 2.8-8 0 4 .7 8 2.8 8 3 0 5.2-3.4 6.2-8.2.8-3.6 2.2-6.6 3.4-9.6"
        fill="#FFF8EE"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M44 20c5.5-8 13.5-10 18.5-4.5" stroke="#8C6E32" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M46 29c6.5-2.6 12-1.2 16 4" stroke="#8C6E32" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M42 16.5 37.5 30" stroke="#8C6E32" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M52 13.5 47 29" stroke="#8C6E32" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="48.5" cy="24" r="1.8" fill="#8C6E32" />
    </Icon>
  );
}

function JawIcon() {
  return (
    <Icon>
      <path
        d="M18 30c2.4-11 10-17 22-17s19.6 6 22 17c2.4 9-1.2 15-5 20-2.4 3.6-3.4 9.4-3.4 14.5H26.4c0-5.1-1-10.9-3.4-14.5-3.8-5-7.4-11-5-20Z"
        fill="#FFF8EE"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path d="M26 42c4.2 2.6 9 3.8 14 3.8s9.8-1.2 14-3.8" stroke="currentColor" strokeWidth="2" />
      <path d="M28 47c3 6.4 6.4 10 12 10s9-3.6 12-10" stroke="#C6A66B" strokeWidth="2" />
      <path d="M32 38.5v5.5M40 37.5v6.5M48 38.5v5.5" stroke="#8C6E32" strokeWidth="2" strokeLinecap="round" />
      <path d="M30 34.5c2.4-1 5-.8 6.6.8M43.4 35.3c1.6-1.6 4.2-1.8 6.6-.8" stroke="#C6A66B" strokeWidth="1.6" strokeLinecap="round" />
    </Icon>
  );
}

function DefaultIcon() {
  return (
    <Icon>
      <Molar />
    </Icon>
  );
}

const icons: Record<string, () => ReactNode> = {
  "root-canal": RootCanalIcon,
  "single-sitting-root-canal": SingleSittingIcon,
  "re-root-canal": ReRootIcon,
  "crowns-and-bridges": CrownIcon,
  "dental-implants": ImplantIcon,
  "teeth-whitening": WhiteningIcon,
  "laser-dentistry": LaserIcon,
  "clear-aligners": AlignersIcon,
  "smile-design": SmileIcon,
  "cleaning-and-scaling": CleaningIcon,
  "dental-fillings": FillingIcon,
  "surgical-extractions": ExtractionIcon,
  maxillofacial: JawIcon,
};

export function CareIcon({ slug }: { slug: string }) {
  const Glyph = icons[slug] ?? DefaultIcon;
  return <Glyph />;
}
