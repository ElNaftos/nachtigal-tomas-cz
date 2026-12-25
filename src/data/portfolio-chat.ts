import { domains } from "@/data/domains";
import { projects } from "@/data/projects";

export const portfolioChatContext = JSON.stringify(
  {
    person: {
      name: "Tomáš Nachtigal",
      focus:
        "Navrhuje a staví weby, e-shopy, katalogy a datové nástroje pro firmy i vlastní projekty.",
      collaboration: "Spolupráce napříč Českou republikou.",
      contact: {
        email: "spoluprace@nachtigal-tomas.cz",
        phone: "+420 721 419 183",
        linkedin: "https://www.linkedin.com/in/tomasnachtigal/",
        instagram: "https://www.instagram.com/naftos/",
      },
    },
    process: [
      "Úvodní rozhovor",
      "Audit a nabídka",
      "Strategie a struktura",
      "Obsah",
      "Tvorba",
      "Testování",
      "Spuštění a podpora",
    ],
    projects: projects.map(
      ({ name, url, meta, tagline, description, stats, tags }) => ({
        name,
        url,
        meta,
        tagline,
        description,
        stats,
        tags,
      }),
    ),
    domains: domains.map(({ name, aliases, description, project }) => ({
      name,
      aliases,
      description,
      activeProject: project,
      saleOptions: project
        ? "Na prodej s aktivním projektem i bez něj."
        : undefined,
    })),
  },
  null,
  2,
);
