"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, Stethoscope } from "lucide-react";

export function FloatingActions() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin") || pathname.startsWith("/book")) return null;

  return (
    <div className="pointer-events-none fixed inset-x-3 bottom-3 z-40 flex justify-end gap-2 sm:inset-x-auto sm:bottom-7 sm:right-5 sm:flex-col sm:items-end">
      <Link
        href="/book"
        data-cursor="hover"
        className="btn-press pointer-events-auto inline-flex h-11 items-center gap-2 rounded-full bg-gold px-4 text-sm font-medium text-ink shadow-glow hover:bg-[#d4b36a] sm:h-12"
      >
        <CalendarDays className="h-4 w-4" aria-hidden />
        <span className="sm:hidden">Book</span>
        <span className="hidden sm:inline">Book appointment</span>
      </Link>
      <Link
        href="/treatments"
        data-cursor="hover"
        className="btn-press pointer-events-auto inline-flex h-11 items-center gap-2 rounded-full border border-gold/40 bg-ivory/95 px-4 text-sm font-medium text-ink shadow-lift backdrop-blur-sm hover:bg-sage sm:h-12"
      >
        <Stethoscope className="h-4 w-4" aria-hidden />
        <span className="sm:hidden">Treatments</span>
        <span className="hidden sm:inline">Explore treatments</span>
      </Link>
    </div>
  );
}
