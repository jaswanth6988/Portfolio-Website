"use client";
import { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";
import { drawField } from "@/lib/field";

const forms = ["Flux", "Helix", "Orbit"];
export default function Sculpture() {
  const canvas = useRef(null);
  const [form, setForm] = useState(0);
  const [paused, pause] = useState(null);
  const [reduced, reduce] = useState(true);
  const t = useRef(0);
  const still = paused ?? reduced;
  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => {
      reduce(query.matches);
      pause(null);
    };
    change();
    query.addEventListener("change", change);
    return () => query.removeEventListener("change", change);
  }, []);
  useEffect(() => {
    const el = canvas.current,
      ctx = el.getContext("2d");
    if (!ctx) return;
    let raf,
      last = 0,
      active = false,
      x = 0,
      y = 0,
      targetX = 0,
      targetY = 0;
    function draw() {
      drawField(
        ctx,
        form,
        t.current,
        x,
        y,
        document.documentElement.classList.contains("light"),
      );
    }
    function resize() {
      const size = Math.min(
        1480,
        Math.round(el.clientWidth * Math.max(1.5, window.devicePixelRatio)),
      );
      if (!size) return;
      el.width = el.height = size;
      draw();
    }
    function frame(now) {
      if (!active || still) return;
      if (now - last >= 32 && !document.querySelector("dialog[open]")) {
        t.current += Math.min(60, now - last) / 1000;
        last = now;
        x += (targetX - x) * 0.08;
        y += (targetY - y) * 0.08;
        draw();
      }
      raf = requestAnimationFrame(frame);
    }
    const watch = new IntersectionObserver(([e]) => {
      active = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (active && !still) raf = requestAnimationFrame(frame);
    });
    const resizeWatch = new ResizeObserver(resize);
    const themeWatch = new MutationObserver(draw);
    themeWatch.observe(document.documentElement, {
      attributeFilter: ["class"],
    });
    function tilt(e) {
      if (e.pointerType === "touch") return;
      const r = el.getBoundingClientRect();
      targetX = (e.clientX - r.left) / r.width - 0.5;
      targetY = (e.clientY - r.top) / r.height - 0.5;
    }
    function reset() {
      targetX = targetY = 0;
    }
    resize();
    resizeWatch.observe(el);
    watch.observe(el);
    el.addEventListener("pointermove", tilt);
    el.addEventListener("pointerleave", reset);
    return () => {
      watch.disconnect();
      resizeWatch.disconnect();
      themeWatch.disconnect();
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", tilt);
      el.removeEventListener("pointerleave", reset);
    };
  }, [form, still]);
  return (
    <figure className={"art form" + form}>
      <canvas ref={canvas} aria-hidden="true" />
      <figcaption>
        <span className="micro" aria-live="polite">
          Fig. 0{form + 1} <i /> {forms[form]}
        </span>
        <button
          className="icon"
          aria-label="Previous sculpture"
          onClick={() => setForm((form + 2) % 3)}
        >
          <ChevronLeft size={16} />
        </button>
        <button
          className="icon"
          aria-label={still ? "Play sculpture" : "Pause sculpture"}
          onClick={() => pause(!still)}
        >
          {still ? (
            <Play fill="currentColor" size={12} />
          ) : (
            <Pause fill="currentColor" size={12} />
          )}
        </button>
        <button
          className="icon"
          aria-label="Next sculpture"
          onClick={() => setForm((form + 1) % 3)}
        >
          <ChevronRight size={16} />
        </button>
      </figcaption>
    </figure>
  );
}
