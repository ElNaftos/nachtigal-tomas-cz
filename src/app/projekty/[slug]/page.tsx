import type { Metadata } from "next";
import { OG_IMAGES } from "@/lib/og";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/seo/PageShell";
import { DetailView } from "@/components/seo/DetailView";
import { StudyView } from "@/components/seo/StudyView";
import { cases } from "@/data/seo/cases";
import { studies } from "@/data/seo/studies";
import { DEMO_URL } from "@/lib/demo";
import { getProject } from "@/data/immersive-projects";
import { SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

function getCase(slug: string) {
  return cases.find((c) => c.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCase(slug);
  if (!study) return { title: "Projekt nenalezen" };
  const url = `${SITE_URL}/projekty/${study.slug}`;
  return {
    title: { absolute: study.title },
    description: study.description,
    alternates: { canonical: `/projekty/${study.slug}` },
    openGraph: {
      title: study.title,
      description: study.description,
      url,
      type: "article",
      images: OG_IMAGES,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCase(slug);
  if (!study) notFound();
  const project = getProject(study.slug);

  const url = `${SITE_URL}/projekty/${study.slug}`;
  const creativeWorkLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: study.h1,
    headline: study.h1,
    description: study.description,
    url,
    author: {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Tomáš Nachtigal",
    },
  };

  const crumbs = [
    { label: "Domů", href: "/" },
    { label: "Projekty", href: "/projekty" },
    { label: study.crumb, href: `/projekty/${study.slug}` },
  ];

  const detail = studies[study.slug];
  if (detail) {
    return (
      <PageShell crumbs={crumbs} width="wide">
        <StudyView
          page={study}
          study={detail}
          jsonLd={creativeWorkLd}
          live={
            project
              ? { href: project.href, label: `Otevřít ${project.slug === "archa" ? "Archu" : project.name}` }
              : { href: DEMO_URL, label: "Otevřít ukázku" }
          }
        />
      </PageShell>
    );
  }

  return (
    <PageShell crumbs={crumbs}>
      <DetailView
        page={study}
        label="Případová studie"
        jsonLd={creativeWorkLd}
        compactTitle
        heroImage={
          project
            ? {
                src: project.image,
                alt: `Náhled projektu ${project.name}`,
              }
            : undefined
        }
        externalCta={
          project && !project.closed
            ? {
                href: project.href,
                label: `Navštívit ${project.name}`,
                url: project.url,
              }
            : undefined
        }
      />
    </PageShell>
  );
}
