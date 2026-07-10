"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Lightweight, dependency-free motion primitives. They deliberately honour
 * reduced-motion and avoid a continuously running animation frame. */
export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { node.classList.add("is-visible"); observer.unobserve(node); }
    }, { threshold: 0.12 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`reveal ${className}`}>{children}</div>;
}

export function SiteExperience() {
  useEffect(() => {
    const root = document.documentElement;
    const cursor = document.querySelector<HTMLElement>(".site-cursor");
    const finePointer = window.matchMedia("(pointer: fine)");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let target = window.scrollY;
    let current = target;
    let frame = 0;
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;
      target += event.deltaY;
      target = Math.max(0, Math.min(target, document.documentElement.scrollHeight - window.innerHeight));
      event.preventDefault();
    };
    const render = () => {
      current += (target - current) * 0.1;
      if (Math.abs(target - current) > 0.2) window.scrollTo(0, current);
      root.style.setProperty("--scroll-y", `${window.scrollY}px`);
      frame = requestAnimationFrame(render);
    };
    const onScroll = () => { if (Math.abs(window.scrollY - current) > 4) target = current = window.scrollY; };
    const onMove = (event: MouseEvent) => {
      if (!cursor || !finePointer.matches) return;
      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
    };
    const interactive = (active: boolean) => () => cursor?.classList.toggle("is-active", active);
    const targets = [...document.querySelectorAll("a, button")];
    targets.forEach((el) => { el.addEventListener("mouseenter", interactive(true)); el.addEventListener("mouseleave", interactive(false)); });
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMove, { passive: true });
    frame = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frame); window.removeEventListener("wheel", onWheel); window.removeEventListener("scroll", onScroll); window.removeEventListener("mousemove", onMove);
      targets.forEach((el) => { el.removeEventListener("mouseenter", interactive(true)); el.removeEventListener("mouseleave", interactive(false)); });
    };
  }, []);
  return <div className="site-cursor" aria-hidden="true" />;
}
