import { Artwork } from "./Artwork";
import Link from "next/link";
import Image from "next/image";
import type { PortfolioProject } from "@/lib/content";
export function Media({
  project: p,
  reel = "",
  priority = false,
}: {
  project?: PortfolioProject;
  reel?: string;
  priority?: boolean;
}) {
  const url = reel || p?.videoUrl || "";
  const video = /\.(mp4|webm|og[gv])($|[?#])/i.test(url);
  const image = p?.image;
  const study = p?.caseStudy.intro ? "/work/" + p.slug : p?.caseStudy.gameUrl;
  const href = url && !video ? url : study;
  const visual = image ? (
    <Image unoptimized fill priority={priority} src={image} alt={p?.title + " cover artwork"} />
  ) : null;
  if (!visual && !url) return null;
  return (
    <figure>
      {video ? (
        <video
          controls
          playsInline
          muted
          preload="none"
          aria-label={reel ? "Gameplay reel" : p?.title + " gameplay"}
          poster={reel ? undefined : image}
          src={url}
        />
      ) : href ? (
        <a className="cover-link" href={href}>
          {visual && <span className="cover">{visual}</span>}
          <span className="caption">
            <b>{reel ? "Gameplay reel" : p?.title}</b>
            <span>{url ? "Watch video" : p?.caseStudy.intro ? "Read case study" : "Play on Roblox"} ↗</span>
          </span>
        </a>
      ) : (
        <span className="cover">{visual}</span>
      )}
    </figure>
  );
}
export function Project({ project: p, lead = false }: { project: PortfolioProject; lead?: boolean }) {
  return (
    <article className={lead ? "lead-project" : ""}>
      {lead && p.image === "/images/projects/west-indies-roblox.png" && !p.videoUrl ? (
        <Artwork />
      ) : (
        <Media project={p} />
      )}
      <div>
        <small>
          {p.category}
          {p.period && " · " + p.period}
        </small>
        <h3>{p.title}</h3>
        {p.role && <p>{p.role}</p>}
        <p>{p.description}</p>
        {p.result && p.result !== p.description && <p className="result">{p.result}</p>}
        <div className="links">
          {p.caseStudy.intro && (
            <Link className={lead ? "primary" : undefined} href={"/work/" + p.slug}>
              Read case study ↗
            </Link>
          )}
          {p.caseStudy.gameUrl && (
            <a href={p.caseStudy.gameUrl} target="_blank" rel="noreferrer">
              Play on Roblox ↗
            </a>
          )}
        </div>
        {p.tags.length > 0 && <small>{p.tags.join(" · ")}</small>}
      </div>
    </article>
  );
}
