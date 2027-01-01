"use client";

import { useEffect } from "react";

/**
 * Prohlížeče uvnitř aplikací (Instagram, Facebook, Messenger) při scrollu schovávají
 * vlastní lišty a mění tím i svh, takže by sekce poskočily. Na dotykových zařízeních
 * výšku zamkneme do --svh a znovu ji změříme jen po změně šířky (otočení telefonu).
 */
export function useSteadyViewport() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: coarse)").matches) return;

    const root = document.documentElement;
    const probe = document.createElement("div");
    probe.setAttribute("aria-hidden", "true");
    probe.style.cssText =
      "position:fixed;top:0;left:0;width:0;height:100svh;visibility:hidden;pointer-events:none";
    document.body.append(probe);

    let width = 0;
    const measure = () => {
      const height = probe.offsetHeight;
      if (!height || root.clientWidth === width) return;
      width = root.clientWidth;
      root.style.setProperty("--svh", `${height / 100}px`);
    };

    measure();
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("resize", measure);
      probe.remove();
      root.style.removeProperty("--svh");
    };
  }, []);
}
