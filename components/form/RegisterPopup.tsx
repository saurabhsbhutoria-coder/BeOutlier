"use client";

import { useEffect, useRef, useState } from "react";
import { QUICK_DRAFT_KEY, QuickRegister } from "./QuickRegister";

/** Opens this long after the visitor lands, counted from the page request, so a slow phone does not add to it. */
const OPEN_AT_MS = 3000;
/** Every "Reserve my spot" button links here. An ad can too: /founders-workshop#reserve opens the form at once. */
const HASH = "#reserve";

/**
 * The Founders Workshop registration window (23 December 2026). It is the only form on the page: every
 * button opens it, and it opens by itself about 3 seconds after every landing, unless this browser has
 * already registered.
 */
export function RegisterPopup({ heading, line }: { heading: string; line: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    let t = 0;
    const open = () => {
      window.clearTimeout(t); // opened by hand first: do not open again after it is closed
      setMounted(true);
      const d = ref.current;
      if (d && !d.open) {
        d.showModal();
        document.documentElement.style.overflow = "hidden";
      }
    };

    const onClick = (e: MouseEvent) => {
      // #apply: the layout's "Skip to the form" link
      const a = (e.target as Element | null)?.closest?.(`a[href="${HASH}"], a[href="#apply"]`);
      if (!a) return;
      e.preventDefault();
      open();
    };
    document.addEventListener("click", onClick);

    let registered = false;
    let paying = false;
    try {
      registered = JSON.parse(sessionStorage.getItem("bo_last_lead") ?? "null")?.programId === "workshop";
      // Back from the UPI app and the phone reloaded the page: straight to the last button
      paying = JSON.parse(sessionStorage.getItem(QUICK_DRAFT_KEY) ?? "null")?.saved === true;
    } catch {
      /* storage blocked: still show it */
    }

    if (window.location.hash === HASH || paying) {
      if (window.location.hash === HASH) history.replaceState(history.state, "", window.location.pathname + window.location.search);
      t = window.setTimeout(open, 0);
    } else if (!registered) {
      t = window.setTimeout(open, Math.max(600, OPEN_AT_MS - performance.now()));
    }
    return () => {
      document.removeEventListener("click", onClick);
      window.clearTimeout(t);
      document.documentElement.style.overflow = "";
    };
  }, []);

  // The first open mounts the form, then shows it
  useEffect(() => {
    const d = ref.current;
    if (!mounted || !d || d.open) return;
    d.showModal();
    document.documentElement.style.overflow = "hidden";
  }, [mounted]);

  if (!mounted) return null;
  const close = () => {
    ref.current?.close();
    document.documentElement.style.overflow = "";
  };

  return (
    <dialog
      ref={ref}
      onClose={() => {
        document.documentElement.style.overflow = "";
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      aria-labelledby="register-title"
      className="lead-popup m-0 mt-auto max-h-[96svh] w-full max-w-none overflow-y-auto rounded-t-[22px] bg-sand p-0 text-ink backdrop:bg-ink/70 sm:m-auto sm:w-[min(560px,calc(100vw-2rem))] sm:rounded-[22px]"
    >
      <div className="relative px-3 pt-5 pb-3 sm:p-6">
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute top-3 right-3 grid size-10 place-items-center rounded-full bg-white/70 text-ink transition-colors hover:bg-white"
        >
          <svg viewBox="0 0 20 20" className="size-4" aria-hidden="true">
            <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
        <h2 id="register-title" className="display px-1 pr-12 text-4xl leading-[0.95] sm:text-5xl">
          {heading}
        </h2>
        <p className="mt-2 px-1 text-sm leading-snug sm:text-base">{line}</p>
        <div className="mt-4">
          <QuickRegister />
        </div>
      </div>
    </dialog>
  );
}
