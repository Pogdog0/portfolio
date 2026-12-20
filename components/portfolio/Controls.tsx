"use client";
import Image from "next/image";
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

export function Coffee() {
  const ref = useRef<HTMLDialogElement>(null);
  function openSupport() {
    const width = Math.min(480, window.screen.availWidth);
    const height = Math.min(760, window.screen.availHeight - 80);
    const left = Math.round(window.screenX + (window.outerWidth - width) / 2);
    const top = Math.round(window.screenY + (window.outerHeight - height) / 2);
    // Open synchronously during the click. Detach the opener before loading the external page.
    const popup = window.open(
      "about:blank",
      "_blank",
      `popup=yes,width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes`,
    );
    if (!popup || popup.closed) {
      ref.current?.showModal();
      return;
    }
    popup.opener = null;
    popup.location.replace(supportUrl);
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
      <button
        type="button"
        className="coffee-button"
        aria-label="Buy me a coffee (opens a support window)"
        onClick={openSupport}
      >
        <Cup />
        Buy me a coffee
      </button>
      <dialog
        ref={ref}
        className="support-dialog"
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
          <Image src="/images/profile/pogdog.png" width={86} height={86} alt="" />
          <h2>Support Pogdog</h2>
          <p>Your browser blocked the support window. You can still open my Buy Me a Coffee page below.</p>
          <a className="coffee-button" href={supportUrl} target="_blank" rel="noopener noreferrer">
            <Cup />
            Buy me a coffee <span aria-hidden="true">↗</span>
          </a>
          <small>Opens buymeacoffee.com in a new tab</small>
        </section>
      </dialog>
    </>
  );
}
