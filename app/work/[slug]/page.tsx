import {Motion} from "@/components/portfolio/Motion";
import { Media } from "@/components/portfolio/Project";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { getSiteContent } from "@/lib/content-store";

export const dynamic = "force-dynamic";

const socialImage = {
  url: "/images/social/pogdog-dark-v3.png",
  width: 1200,
  height: 630,
  alt: "Pogdog — Roblox Developer, with a blue illustrated brick",
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = (await getSiteContent()).projects.find(
    (item) => item.slug === slug && item.status === "Published" && item.caseStudy.intro,
  );
  if (!project) return { title: "Case study not found - Pogdog" };
  const title = `${project.title} - Roblox case study | Pogdog`;
  const description = project.caseStudy.intro || project.description;
  const url = `/work/${project.slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      siteName: "Pogdog Portfolio",
      locale: "en_US",
      type: "article",
      url,
      images: [socialImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [socialImage] },
  };
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = (await getSiteContent()).projects.find(
    (item) => item.slug === slug && item.status === "Published" && item.caseStudy.intro,
  );
  if (!project) notFound();
  const study = project.caseStudy;
  return (
    <div className="portfolio study" id="top">
      <Motion/>
      <header>
        <Link className="identity" href="/#work">
          ← Back to work
        </Link>
        <Link className="nav-contact" href="/#contact">
          Let’s talk ↗
        </Link>
      </header>
      <main>
        <section className="intro">
          <div>
            <small>{project.category}</small>
            <h1>{project.title}</h1>
            <p>{study.intro}</p>
            {study.gameUrl && (
              <a className="inline" href={study.gameUrl}>
                Play on Roblox ↗
              </a>
            )}
          </div>
          <Media project={{ ...project, caseStudy: { ...study, intro: "" } }} priority />
        </section>
        <section className="block-section split">
          <div>
            {[project.role, project.period, study.scope].map(
              (v, i) =>
                v && (
                  <p key={i}>
                    <b>{["Role", "Duration", "Scope"][i]}</b>
                    <br />
                    {v}
                  </p>
                ),
            )}
          </div>
          <div>
            {study.lead && <p>{study.lead}</p>}
            {[study.problem, study.investigation, study.solution, study.result || project.result].map(
              (v, i) =>
                v && (
                  <section key={i}>
                    <h3>{["What was happening", "How we investigated", "What changed", "Results"][i]}</h3>
                    <p>{v}</p>
                  </section>
                ),
            )}
          </div>
        </section>
      </main>
      <footer>
        Results reflect the team’s work.<Link href="/#contact">Discuss a project ↗</Link>
      </footer>
    </div>
  );
}
