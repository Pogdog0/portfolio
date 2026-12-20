import Image from "next/image";
import type { SiteContent } from "@/lib/content";
import { Contact } from "./portfolio/Contact";
import { Menu, Coffee, Gallery } from "./portfolio/Controls";
import { Media, Project } from "./portfolio/Project";

export default function Portfolio({ content: c }: { content: SiteContent }) {
  const s = c.settings;
  const projects = c.projects.filter((p) => p.status === "Published").sort((a, b) => a.order - b.order);
  const featured = projects.find((p) => p.featured) || projects[0];
  const more = projects.filter((p) => p !== featured);
  const metrics = c.metrics.filter((m) => !["commission", "codebases"].includes(m.id));
  const west = projects.find(
    (p) => p.slug === "featured-project" && /500 (CCU|concurrent players)/i.test(p.result),
  );
  if (west && !metrics.some((m) => m.value.includes("500")))
    metrics.push({ id: "west-load", label: "Concurrent players on West Indies", value: "500", note: "" });
  const about = Boolean(s.about || c.services.length || c.skills.length);
  return (
    <div className="portfolio home" id="top">
      <header>
        <a className="identity" href="#top">
          <Image src="/images/profile/pogdog.png" alt="" width={42} height={42} />
          Pogdog
        </a>
        <Menu work={!!featured} about={about} />
        <Coffee />
      </header>
      {s.announcement && <p className="announcement">{s.announcement}</p>}
      <main>
        <section className="intro showcase">
          <div>
            <p className="availability">
              {s.availability === "Available for select production work"
                ? "Available for commissions"
                : s.availability}
            </p>
            <h1>
              <span>Hey, I’m</span>{" "}
              <em>
                Pogdog.
                <svg viewBox="0 0 60 60" aria-hidden="true">
                  <path
                    d="M8 31 15 4M23 39 47 16M30 53 57 50"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                </svg>
              </em>
            </h1>
            <h2>Roblox developer & Luau scripter</h2>
            <p>{s.intro}</p>
            <div className="actions">
              <a href="#contact" className="primary">
                Get in touch ↗
              </a>
              {featured && <a href="#work">See my work ↓</a>}
            </div>
          </div>
          {featured || s.reel ? (
            <Media project={featured} reel={s.reel} priority />
          ) : (
            <Image
              className="portrait"
              src="/images/profile/pogdog.png"
              alt="Pogdog’s bird avatar"
              width={340}
              height={340}
            />
          )}
        </section>
        {metrics.length > 0 && (
          <ul className="numbers">
            {metrics.map((m) => (
              <li key={m.id}>
                <b>{m.value}</b>
                {m.label}
              </li>
            ))}
          </ul>
        )}
        {featured && (
          <section id="work" className="block-section">
            <h2>Selected work</h2>
            {(s.reel || !featured.caseStudy.intro || projects.length === 2) && (
              <div className="gallery">
                <Project project={featured} />
                {projects.length === 2 && <Project project={more[0]} />}
              </div>
            )}
            {!s.reel && featured.caseStudy.intro && projects.length !== 2 && (
              <Project project={featured} lead />
            )}
            {more.length > 1 && <Gallery projects={more} />}
          </section>
        )}
        {about && (
          <section className="split block-section" id="about">
            <div>
              <h2>About me</h2>
              <p>{s.about}</p>
              {c.skills.length > 0 && (
                <details>
                  <summary>Tools and skills</summary>
                  <p>{c.skills.map((skill) => skill.title).join(" · ")}</p>
                </details>
              )}
            </div>
            <div>
              {c.services.map((service) => (
                <details key={service.id}>
                  <summary>{service.title}</summary>
                  <p>{service.copy}</p>
                </details>
              ))}
            </div>
          </section>
        )}
        {c.reviews.length > 0 && (
          <section className="block-section">
            <h2>Client feedback</h2>
            <div className="gallery">
              {c.reviews.map((r) => (
                <blockquote key={r.id}>
                  “{r.quote}”
                  <cite>
                    {r.name} · {r.project}
                  </cite>
                </blockquote>
              ))}
            </div>
          </section>
        )}
        <Contact settings={s} />
      </main>
      <footer>
        <span>© {new Date().getFullYear()} Pogdog</span>
        {s.roblox && <a href={s.roblox}>Roblox ↗</a>}
        {s.github && <a href={s.github}>GitHub ↗</a>}
        <Coffee />
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}
