"use client";
import { useRef, useState } from "react";
import type { PortfolioProject } from "@/lib/content";
import { Project } from "./Project";
export function Menu({ work, about, services }: { work: boolean; services: boolean; about: boolean }) {
  const [open, set] = useState(false);
  return (
    <nav
      onKeyDown={(e) => {
        if (e.key === "Escape") set(false);
      }}
    >
      <button className="menu" aria-expanded={open} onClick={() => set(!open)}>
        {open ? "Close" : "Menu"}
      </button>
      <div className={open ? "opened" : ""} onClick={() => set(false)}>
        {work && <a href="#work">Work</a>}
        {services && <a href="#services">Services</a>}
        {about && <a href="#about">About</a>}
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}
export function Gallery({ projects }: { projects: PortfolioProject[] }) {
  const [filter, set] = useState("");
  const categories = Array.from(new Set(projects.map((p) => p.category)));
  return (
    <>
      {categories.length > 1 && (
        <div className="filters">
          {["", ...categories].map((c) => (
            <button key={c} aria-pressed={filter === c} onClick={() => set(c)}>
              {c || "All work"}
            </button>
          ))}
        </div>
      )}
      <div className="gallery">
        {projects
          .filter((p) => !filter || p.category === filter)
          .map((p) => (
            <Project key={p.id} project={p} />
          ))}
      </div>
    </>
  );
}
export function Coffee() {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, set] = useState(false);
  return (
    <>
      <button
        className="coffee-button"
        aria-haspopup="dialog"
        onClick={() => {
          set(true);
          ref.current?.showModal();
        }}
      >
        <svg
          viewBox="0 0 28 28"
          width="24"
          height="24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M4 10h16v5a8 8 0 0 1-16 0zM20 11h2a3.5 3.5 0 0 1 0 7h-2M3 25h19M8 6c2-2-2-2 0-5M14 6c2-2-2-2 0-5" />
        </svg>
        Buy me a coffee
      </button>
      <dialog
        ref={ref}
        onClose={() => set(false)}
        aria-label="Support Pogdog"
        onClick={(e) => {
          if (e.target === ref.current) ref.current.close();
        }}
      >
        <div>
          <a href="https://buymeacoffee.com/pogdog" target="_blank" rel="noreferrer">
            Open Buy Me a Coffee ↗
          </a>
          <button aria-label="Close support window" onClick={() => ref.current?.close()}>
            Close
          </button>
        </div>
        {open && (
          <iframe
            src="https://www.buymeacoffee.com/widget/page/pogdog?description=Support%20Pogdog%20with%20coffee&color=%23FFBD58"
            title="Support Pogdog on Buy Me a Coffee"
            allow="payment"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        )}
      </dialog>
    </>
  );
}
