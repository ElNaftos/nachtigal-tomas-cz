import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Globálně vypneme Vercel image optimizer — webpy v public/ jsou
    // už pre-optimalizované (q85 ~ 22-92 KB), Vercel free tier má
    // měsíční limit na image transformations a po jeho překročení
    // optimizer vrací 402 a obrázky zmizí.
    unoptimized: true,
  },
  async redirects() {
    return [
      // Sjednocení názvu projektu na HerniCentro.cz — stará URL přesměruj.
      {
        source: "/projekty/hernicentrum-cz",
        destination: "/projekty/hernicentro-cz",
        permanent: true,
      },
      {
        source: "/projekty/hrs-sanitky",
        destination: "/projekty/hrs-sanitky-cz",
        permanent: true,
      },
      {
        source: "/projekty/hernicentro",
        destination: "/projekty/hernicentro-cz",
        permanent: true,
      },
      {
        source: "/projekty/racing-blood",
        destination: "/projekty/racingblood-eu",
        permanent: true,
      },
      {
        source: "/projekty/rephone",
        destination: "/projekty/rephone-cz",
        permanent: true,
      },
      {
        source: "/projekty/mapa-saun",
        destination: "/projekty/mapasaun-cz",
        permanent: true,
      },
      {
        source: "/projekty/chytre-sazeni",
        destination: "/projekty/chytresazeni-cz",
        permanent: true,
      },
      // Hra je z webu pryč, staré odkazy na ni vedou na úvod.
      {
        source: "/nuda",
        destination: "/",
        permanent: false,
      },
      // Pracovní návrhy vzhledu na webu už nejsou.
      ...[
        "/navrh-homepage",
        "/navrh-custom",
        "/navrh-lenis",
        "/navrhy-kontakt",
        "/navrhy-popup",
        "/navrhy-postup",
      ].map((source) => ({ source, destination: "/", permanent: false })),
    ];
  },
};

export default nextConfig;
