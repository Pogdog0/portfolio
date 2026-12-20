import type { SiteContent } from "@/lib/content";

const paths: Record<string, string> = {
  "production-fixes": "M4 20l6-6m-3-4a7 7 0 1 0 7-7l-3 3 4 4 3-3",
  "existing-code": "M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18",
  gameplay: "M7 6h10c3 0 4 3 5 10s-5 1-6-1H8c-1 2-7 8-6 1S4 6 7 6ZM6 11h4M8 9v4M16 11h.1M19 9h.1",
  vehicles: "M3 11l3-6h12l3 6v7H3zM3 11h18M6 14h2m8 0h2M5 18v2m14-2v2",
  performance: "M3 18a10 10 0 1 1 18 0ZM12 14l5-6M6 12h1M12 6v1",
  ui: "M2 4h20v16H2zM2 9h20M9 9v11",
};
export function Expertise({ content: c }: { content: SiteContent }) {
  return (
    <>
      {c.services.length > 0 && (
        <section className="block-section" id="services">
          <h2>What I can help with</h2>
          <div className="services">
            {c.services.map((s) => (
              <article key={s.id}>
                <svg
                  aria-hidden="true"
                  width="36"
                  height="36"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                >
                  <path d={paths[s.id] || paths["existing-code"]} />
                </svg>
                <h3>{s.title}</h3>
                <p>{s.copy}</p>
              </article>
            ))}
          </div>
        </section>
      )}
      {(c.settings.about || c.skills.length > 0) && (
        <section className="split block-section" id="about">
          <div>
            <h2>About me</h2>
            <p>{c.settings.about}</p>
            <p>{c.settings.location}</p>
            <a className="inline" href="#contact">
              Discuss your project ↗
            </a>
          </div>
          {c.skills.length > 0 && (
            <div>
              <h3>Tools & skills</h3>
              <ul className="tools">
                {c.skills.map((skill) => (
                  <li key={skill.id}>
                    {skill.title}
                    <span>{skill.type}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}
      <section className="block-section split questions">
        <h2>Before we start</h2>
        <div>
          <details open>
            <summary>What should I send with a bug report?</summary>
            <p>
              Tell me what you expected, what happened instead, and how to trigger it. A short clip and any
              errors from Studio’s Output window help me narrow it down.
            </p>
          </details>
          <details>
            <summary>Can you work on an existing game?</summary>
            <p>
              Yes. Tell me which part of the game needs work, what changed recently, and what should stay the
              same. You can start with a description or a public game link.
            </p>
          </details>
          <details>
            <summary>What do you need to estimate a commission?</summary>
            <p>
              Describe what players should be able to do, which devices you support and what’s already built.
              Include any budget range or deadline so we can agree on the scope.
            </p>
          </details>
          <details>
            <summary>Where will you reply?</summary>
            <p>
              Use the form below with your email address or Discord username. I’ll use the contact you
              provide. {c.settings.responseTime}.
            </p>
          </details>
        </div>
      </section>
    </>
  );
}
