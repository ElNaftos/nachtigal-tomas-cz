import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  Instrument_Serif,
  Inter,
  JetBrains_Mono,
} from "next/font/google";
import { Providers } from "@/components/Providers";
import { CookieConsent } from "@/components/CookieConsent";
import { RouteTransition } from "@/components/RouteTransition";
import "./globals.css";
import "./immersive-home.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin", "latin-ext"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const SITE_URL = "https://www.nachtigal-tomas.cz";
const SITE_DESCRIPTION =
  "Web musí dobře vypadat, dobře fungovat a nakonec i prodávat. Tomáš Nachtigal tvoří nové weby a redesignuje ty, které už nestačí.";

export const metadata: Metadata = {
  title: {
    default: "Tomáš Nachtigal — tvorba webů a redesign",
    template: "%s — Tomáš Nachtigal",
  },
  description: SITE_DESCRIPTION,
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  authors: [{ name: "Tomáš Nachtigal", url: SITE_URL }],
  creator: "Tomáš Nachtigal",
  keywords: [
    "tvorba webů",
    "webový vývojář Písek",
    "Next.js vývojář",
    "datové projekty",
    "Tomáš Nachtigal",
    "OSVČ web developer",
  ],
  openGraph: {
    title: "Tomáš Nachtigal — tvorba webů a redesign",
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: "Tomáš Nachtigal",
    type: "website",
    locale: "cs_CZ",
    images: [
      {
        url: "/og-nachtigal-2026.jpg",
        width: 1200,
        height: 630,
        alt: "Tomáš Nachtigal — tvorba webů a redesign",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tomáš Nachtigal — tvorba webů a redesign",
    description: SITE_DESCRIPTION,
    images: ["/og-nachtigal-2026.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

const routeTransitionScript = `
(() => {
  const overlay = document.getElementById("tn-route-transition");
  if (!overlay) return;

  const copy = {
    toCv: {
      from: "Portfolio",
      to: "CV",
      message: "Přesměrování na stránku se životopisem..",
      destination: "/cv"
    },
    toHome: {
      from: "CV",
      to: "Portfolio",
      message: "Přesměrování na stránku portfolia..",
      destination: "/"
    }
  };
  let navigationTimer = 0;
  let revealTimer = 0;

  const normalize = (value) => {
    const path = value.toLowerCase().replace(/\\/+$/, "");
    return path || "/";
  };

  const clearSavedTransition = () => {
    try {
      sessionStorage.removeItem("tn-route-transition");
    } catch {}
  };

  const reset = () => {
    if (navigationTimer) {
      clearTimeout(navigationTimer);
      navigationTimer = 0;
    }
    if (revealTimer) {
      clearTimeout(revealTimer);
      revealTimer = 0;
    }
    overlay.hidden = true;
    overlay.dataset.phase = "idle";
    overlay.setAttribute("aria-hidden", "true");
    overlay.setAttribute("aria-busy", "false");
    document.documentElement.style.overflow = "";
  };

  const prepare = (direction, phase) => {
    const content = copy[direction];
    overlay.hidden = false;
    overlay.dataset.direction = direction;
    overlay.dataset.phase = phase;
    overlay.setAttribute("aria-hidden", "false");
    overlay.setAttribute("aria-busy", "true");
    overlay.querySelectorAll("[data-transition-from]").forEach((node) => {
      node.textContent = content.from;
    });
    overlay.querySelectorAll("[data-transition-to]").forEach((node) => {
      node.textContent = content.to;
    });
    const message = overlay.querySelector("[data-transition-message]");
    if (message) message.textContent = content.message;
    document.documentElement.style.overflow = "hidden";
  };

  try {
    const saved = JSON.parse(sessionStorage.getItem("tn-route-transition") || "null");
    if (
      saved &&
      copy[saved.direction] &&
      normalize(location.pathname) === copy[saved.direction].destination &&
      Date.now() - saved.startedAt < 10000
    ) {
      clearSavedTransition();
      prepare(saved.direction, "arrival");
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          overlay.dataset.phase = "reveal";
          revealTimer = window.setTimeout(reset, 720);
        });
      });
    } else {
      clearSavedTransition();
      reset();
    }
  } catch {
    clearSavedTransition();
    reset();
  }

  window.addEventListener("pagehide", reset);
  window.addEventListener("pageshow", (event) => {
    if (!event.persisted) return;
    clearSavedTransition();
    reset();
  });
  window.addEventListener("popstate", () => {
    clearSavedTransition();
    reset();
  });

  document.addEventListener("click", (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) return;

    const anchor = event.target instanceof Element
      ? event.target.closest("a[href]")
      : null;
    if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;

    const url = new URL(anchor.href, location.href);
    if (url.origin !== location.origin) return;

    const current = normalize(location.pathname);
    const target = normalize(url.pathname);
    const direction =
      current === "/" && target === "/cv"
        ? "toCv"
        : current === "/cv" && target === "/"
          ? "toHome"
          : null;
    if (!direction) return;

    event.preventDefault();
    event.stopImmediatePropagation();
    if (!overlay.hidden) return;
    prepare(direction, "cover");

    try {
      sessionStorage.setItem(
        "tn-route-transition",
        JSON.stringify({ direction, startedAt: Date.now() })
      );
    } catch {}

    const delay = matchMedia("(prefers-reduced-motion: reduce)").matches ? 500 : 3450;
    navigationTimer = window.setTimeout(() => {
      navigationTimer = 0;
      location.assign(url.pathname + url.search + url.hash);
    }, delay);
  }, true);
})();
`;

/** Globální strukturovaná data — Person + WebSite, dostupná na všech stránkách. */
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Tomáš Nachtigal",
      url: SITE_URL,
      image: `${SITE_URL}/tomas.webp`,
      jobTitle: "Tvůrce webů, e-shopů a digitálních nástrojů",
      description:
        "Tomáš Nachtigal navrhuje a staví weby, e-shopy, portfolio stránky a digitální nástroje pro firmy, podnikatele a nové projekty.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Písek",
        addressCountry: "CZ",
      },
      email: "mailto:spoluprace@nachtigal-tomas.cz",
      telephone: "+420721419183",
      knowsAbout: [
        "tvorba webů",
        "tvorba e-shopů",
        "Shoptet",
        "SEO",
        "GEO optimalizace",
        "UX",
        "AI automatizace",
        "digitální produkty",
      ],
      sameAs: [
        "https://github.com/ElNaftos",
        "https://www.linkedin.com/in/tomasnachtigal/",
        "https://www.instagram.com/naftos/",
      ],
      makesOffer: {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Tvorba webů, e-shopů a systémů na míru",
          areaServed: "CZ",
        },
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Tomáš Nachtigal",
      description: SITE_DESCRIPTION,
      inLanguage: "cs-CZ",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="cs"
      data-scroll-behavior="smooth"
      className={`${instrumentSerif.variable} ${inter.variable} ${jetbrainsMono.variable} ${geistSans.variable} ${geistMono.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <Providers>
          <RouteTransition>{children}</RouteTransition>
        </Providers>
        <script dangerouslySetInnerHTML={{ __html: routeTransitionScript }} />
        <CookieConsent gaId={GA_ID} />
      </body>
    </html>
  );
}
