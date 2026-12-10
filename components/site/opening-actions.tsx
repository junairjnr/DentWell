"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CalendarDays, Stethoscope, X } from "lucide-react";

const STORAGE_KEY = "dentwell-opening-actions";
const SHOW_AFTER_MS = 400;
const VISIBLE_MS = 6000;

function alreadySeen() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    window.localStorage.setItem(STORAGE_KEY, "1");
  } catch {
    /* private mode still hides for this view */
  }
}

export function OpeningActions() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const blocked = pathname.startsWith("/admin") || pathname.startsWith("/book");

  useEffect(() => {
    if (blocked || alreadySeen()) return;
    const show = window.setTimeout(() => setOpen(true), SHOW_AFTER_MS);
    return () => window.clearTimeout(show);
  }, [blocked]);

  useEffect(() => {
    if (!open) return;
    const hide = window.setTimeout(() => {
      markSeen();
      setOpen(false);
    }, VISIBLE_MS);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        markSeen();
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(hide);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function dismiss() {
    markSeen();
    setOpen(false);
  }

  if (blocked) return null;

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-ivory/35 p-4 backdrop-blur-[2px] sm:items-center"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? undefined : { opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
        >
          <motion.div
            className="relative w-full max-w-md rounded-[1.75rem] bg-ivory p-6 shadow-lift ring-1 ring-gold/25 sm:p-8"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: 12 }}
          >
            <button
              type="button"
              className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 text-ink hover:bg-ink/5"
              aria-label="Close booking shortcuts"
              onClick={dismiss}
            >
              <X className="h-4 w-4" />
            </button>
            <p id={titleId} className="pr-10 font-display text-2xl tracking-[-0.03em] text-ink">
              Start with a visit, or with the list.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#3f3832]">
              Book a time the clinic can confirm, or read the treatments first.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <Link
                href="/book"
                data-cursor="hover"
                onClick={dismiss}
                className="btn-press inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gold px-5 text-sm font-medium text-ink shadow-glow hover:bg-[#d4b36a]"
              >
                <CalendarDays className="h-4 w-4" aria-hidden />
                Book appointment
              </Link>
              <Link
                href="/treatments"
                data-cursor="hover"
                onClick={dismiss}
                className="btn-press inline-flex h-12 items-center justify-center gap-2 rounded-full border border-gold/40 bg-sage/70 px-5 text-sm font-medium text-ink hover:bg-sage"
              >
                <Stethoscope className="h-4 w-4" aria-hidden />
                Explore treatments
              </Link>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
