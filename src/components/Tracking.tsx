"use client";

import { useEffect } from "react";
import { DEMO_URL } from "@/lib/demo";
import { decorate, readUtm, track } from "@/lib/track";

/**
 * Kliknutí na ukázku měří jeden posluchač pro celý web: hlavičku, mobilní menu,
 * podstránky i úvodní okno. Odkazy samy zůstávají obyčejné.
 */
export function Tracking() {
  useEffect(() => {
    readUtm();
    const onClick = (event: MouseEvent) => {
      if (event.type === "auxclick" && event.button !== 1) return;
      const anchor = event.target instanceof Element ? event.target.closest("a") : null;
      if (!anchor) return;
      if (new URL(anchor.href, window.location.href).pathname === "/poptavka" && anchor.host === window.location.host) {
        track("lead_cta_click", { misto: anchor.dataset.misto ?? "odkaz", stranka: window.location.pathname });
        return;
      }
      if (!anchor.href.startsWith(DEMO_URL)) return;

      if (anchor.closest("dialog")) {
        decorate(anchor, "popup");
        track("demo_popup_click", { prvek: anchor.getAttribute("aria-hidden") ? "nahled" : "tlacitko" });
      } else {
        decorate(anchor, anchor.dataset.misto ?? "menu");
        const misto = anchor.dataset.misto ?? (anchor.closest('[role="dialog"]') ? "mobilni_menu" : "hlavicka");
        track("demo_menu_click", { misto, stranka: window.location.pathname });
      }
    };
    document.addEventListener("click", onClick, true);
    document.addEventListener("auxclick", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("auxclick", onClick, true);
    };
  }, []);

  return null;
}
