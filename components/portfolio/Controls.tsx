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
function Cup() {
  return (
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
  );
}
const supportUrl = "https://buymeacoffee.com/pogdog";

// Same iframe as the dashboard widget, without a second floating launcher.
const widgetUrl =
  "https://www.buymeacoffee.com/widget/page/Pogdog?description=Support%20me%20on%20Buy%20me%20a%20coffee!&color=%23FF813F";

export function Coffee() {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  function openSupport() {
    ref.current?.showModal();
    setOpen(true);
  }
  function dismiss() {
    const dialog = ref.current;
    if (!dialog?.open || dialog.dataset.closing) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      dialog.close();
      return;
    }
    dialog.dataset.closing = "true";
    const exit = dialog.animate(
      [
        { opacity: 1, translate: "0 0" },
        { opacity: 0, translate: "0 10px" },
      ],
      { duration: 150, easing: "ease-in" },
    );
    exit.onfinish = exit.oncancel = () => {
      delete dialog.dataset.closing;
      dialog.close();
    };
  }
  return (
    <>
      <button type="button" className="coffee-button" aria-haspopup="dialog" onClick={openSupport}>
        <Cup />
        Buy me a coffee
      </button>
      <dialog
        ref={ref}
        className="support-dialog"
        onClose={() => setOpen(false)}
        aria-label="Support Pogdog"
        onCancel={(e) => {
          e.preventDefault();
          dismiss();
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) dismiss();
        }}
      >
        <section>
          <button type="button" className="support-close" aria-label="Close support window" onClick={dismiss}>
            ×
          </button>
          <h2>Support Pogdog</h2>
          <a href={supportUrl} target="_blank" rel="noopener noreferrer">
            Form blocked? Open Buy Me a Coffee ↗
          </a>
        </section>
        {open && (
          <iframe
            title="Support Pogdog on Buy Me a Coffee"
            src={widgetUrl}
            allow="payment; publickey-credentials-get"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        )}
      </dialog>
    </>
  );
}
