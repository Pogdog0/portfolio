"use client";

import { useEffect, useRef } from "react";

const trailSize = 12;
const easing = "cubic-bezier(.18,.78,.18,1)";

function revealSections(root: HTMLElement) {
  if (!("IntersectionObserver" in window)) return;
  const running = new Set<Animation>();
  const observer = new IntersectionObserver(
    (entries) => {
      let index = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        const animation = entry.target.animate(
          [
            { opacity: 0.15, translate: "0 24px" },
            { opacity: 1, translate: "0 0" },
          ],
          { duration: 560, delay: Math.min(index++, 4) * 65, easing, fill: "backwards" },
        );
        running.add(animation);
        animation.onfinish = () => running.delete(animation);
      }
    },
    { rootMargin: "0px 0px -4% 0px" },
  );
  root
    .querySelectorAll(
      ".numbers li, .block-section > h2, .lead-project > *, .services article, #about > div, .tools li, .questions details, #contact > *, blockquote, .study .split section, footer",
    )
    .forEach((el) => {
      if (el.getBoundingClientRect().top >= window.innerHeight) observer.observe(el);
    });
  return () => {
    observer.disconnect();
    running.forEach((a) => a.cancel());
  };
}

function cursor(layer: HTMLDivElement) {
  const trail = Array.from(layer.querySelectorAll("i"), (el) => ({ el, x: 0, y: 0 }));
  const ring = layer.querySelector("b")!;
  const burst = layer.querySelector("u")!;
  let x = 0,
    y = 0,
    frame = 0,
    last = 0;
  let surface: HTMLElement | null = null;
  function resetSurface() {
    surface?.style.removeProperty("--rx");
    surface?.style.removeProperty("--ry");
    surface = null;
  }
  function hide() {
    cancelAnimationFrame(frame);
    frame = last = 0;
    layer.removeAttribute("data-mode");
    resetSurface();
  }
  function draw(now: number) {
    // Time-based interpolation keeps the tail short on high-refresh screens.
    const dt = last ? Math.min(48, now - last) : 16;
    last = now;
    let tx = x,
      ty = y;
    for (const [i, p] of trail.entries()) {
      const follow = 1 - Math.exp(-dt / (i === 0 ? 34 : 10));
      p.x += (tx - p.x) * follow;
      p.y += (ty - p.y) * follow;
      const distance = Math.hypot(tx - p.x, ty - p.y);
      const width = Math.min(38, distance + 3);
      p.el.style.transform =
        "translate3d(" +
        p.x +
        "px," +
        p.y +
        "px,0) rotate(" +
        Math.atan2(ty - p.y, tx - p.x) +
        "rad) scaleX(" +
        width +
        ")";
      p.el.style.opacity = String(Math.min(distance / 5, 1) * (1 - i / trailSize));
      tx = p.x;
      ty = p.y;
    }
    ring.style.transform = "translate3d(" + trail[0].x + "px," + trail[0].y + "px,0)";
    const moving = trail.some((p) => Math.abs(p.x - x) + Math.abs(p.y - y) > 0.15);
    frame = moving ? requestAnimationFrame(draw) : 0;
    if (!frame) last = 0;
  }
  function move(e: PointerEvent) {
    if (
      e.pointerType !== "mouse" ||
      !(e.target instanceof Element) ||
      e.target.closest("input, textarea, select, video, iframe, dialog")
    ) {
      hide();
      return;
    }
    x = e.clientX;
    y = e.clientY;
    if (!layer.dataset.mode)
      for (const p of trail) {
        p.x = x;
        p.y = y;
      }
    const mode = e.target.closest(".coffee-button")
      ? "coffee"
      : e.target.closest("a,button,summary")
        ? "link"
        : "idle";
    if (layer.dataset.mode !== mode) layer.dataset.mode = mode;
    const next = e.target.closest<HTMLElement>(".showcase figure:has(.cover),.artwork > img");
    if (next !== surface) {
      resetSurface();
      surface = next;
    }
    if (surface) {
      const r = surface.getBoundingClientRect();
      surface.style.setProperty("--rx", (0.5 - (y - r.top) / r.height) * 7 + "deg");
      surface.style.setProperty("--ry", ((x - r.left) / r.width - 0.5) * 9 + "deg");
    }
    if (!frame) frame = requestAnimationFrame(draw);
  }
  function press(e: PointerEvent) {
    if (!layer.dataset.mode || e.button !== 0 || e.pointerType !== "mouse") return;
    burst.parentElement!.style.transform = "translate3d(" + e.clientX + "px," + e.clientY + "px,0)";
    burst.getAnimations().forEach((a) => a.cancel());
    burst.animate(
      [
        { scale: "0.2", opacity: 1 },
        { scale: "1.5", opacity: 0 },
      ],
      { duration: 420, easing: "ease-out" },
    );
  }
  const controller = new AbortController();
  const options = { signal: controller.signal, passive: true };
  window.addEventListener("pointermove", move, options);
  window.addEventListener("pointerdown", press, options);
  window.addEventListener("blur", hide, options);
  window.addEventListener("scroll", hide, options);
  window.addEventListener("keydown", hide, options);
  document.documentElement.addEventListener("pointerleave", hide, options);
  return () => {
    controller.abort();
    hide();
    burst.getAnimations().forEach((a) => a.cancel());
  };
}

export function Motion() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const layer = ref.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const mouse = matchMedia("(hover: hover) and (pointer: fine)");
    let stopCursor: (() => void) | undefined;
    let stopReveal: (() => void) | undefined;
    function sync() {
      stopCursor?.();
      stopReveal?.();
      if (reduced.matches) return;
      stopReveal = revealSections(layer.parentElement!);
      if (mouse.matches) stopCursor = cursor(layer);
    }
    sync();
    reduced.addEventListener("change", sync);
    mouse.addEventListener("change", sync);
    return () => {
      stopCursor?.();
      stopReveal?.();
      reduced.removeEventListener("change", sync);
      mouse.removeEventListener("change", sync);
    };
  }, []);
  return (
    <div ref={ref} className="pointer-light" aria-hidden="true">
      {Array.from({ length: trailSize }, (_, i) => (
        <i key={i} />
      ))}
      <b />
      <span>
        <u />
      </span>
    </div>
  );
}
