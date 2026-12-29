"use client";

import { useState, useRef, useEffect } from "react";
import { drawField } from "@/lib/field";
import { createCrystal } from "@/lib/crystal";

const cycle = 2000;
const morph = 750;

export default function Sculpture() {
  const canvas = useRef(null);
  const backup = useRef(null);
  const controls = useRef({});
  const dragged = useRef(false);
  const [paused, pause] = useState(true);
  const [form, setForm] = useState(0);

  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => pause(query.matches);
    change();
    query.addEventListener("change", change);
    return () => query.removeEventListener("change", change);
  }, []);

  useEffect(() => {
    const el = canvas.current,
      fallback = backup.current;
    let crystal = createCrystal(el);
    const ctx = fallback.getContext("2d");
    let density = Math.min(2, Math.max(1.4, devicePixelRatio)),
      slowFrames = 0;
    let raf,
      last = null,
      elapsed = 0,
      active = false,
      stopped = true,
      mode = 0;
    let pitch = 0,
      yaw = 0,
      dx = 0,
      dy = 0,
      tiltX = 0,
      tiltY = 0,
      drag;
    const mix = [1, 0, 0];

    function draw() {
      const light = document.documentElement.classList.contains("light");
      const x = yaw + tiltX,
        y = pitch + tiltY,
        time = elapsed / 1000;
      if (crystal) {
        crystal.draw(
          mix,
          time,
          [
            0.32 + 0.22 * Math.sin(time * 0.42) + y,
            0.18 + 0.33 * Math.sin(time * 0.28) + x,
            -0.53 + 0.17 * Math.sin(time * 0.21),
          ],
          light,
        );
      } else if (ctx) drawField(ctx, mix, time, -x / 0.84, y / 0.73, light);
    }
    function resize() {
      const size = Math.min(1280, Math.round(el.clientWidth * density));
      if (!size) return;
      const target = crystal ? el : fallback;
      if (target.width !== size) target.width = target.height = size;
      fallback.hidden = !!crystal;
      el.style.opacity = crystal ? "1" : "0";
      draw();
    }
    function frame(now) {
      raf = requestAnimationFrame(frame);
      const delta = last === null ? 0 : now - last;
      if (last !== null && delta < (crystal ? 14 : 30)) return;
      last = now;
      // Reduce raster size on devices that cannot sustain the animation.
      if (delta > 43 && density > 0.86 && ++slowFrames === 8) {
        density *= 0.8;
        slowFrames = 0;
        resize();
      } else if (delta <= 43) slowFrames = 0;

      // Only count visible animation time. Hold the current shape during a drag.
      if (!drag) elapsed += delta;
      const phase = Math.floor(elapsed / cycle);
      const next = phase % mix.length;
      if (mode !== next) {
        mode = next;
        setForm(mode);
      }
      const progress = phase ? Math.min(1, (elapsed % cycle) / morph) : 1;
      const weight = progress * progress * (3 - 2 * progress);
      mix.fill(0);
      mix[(mode + mix.length - 1) % mix.length] = 1 - weight;
      mix[mode] = weight;

      const ease = 1 - Math.exp(-delta * 0.006);
      tiltX += (dx - tiltX) * ease;
      tiltY += (dy - tiltY) * ease;
      draw();
    }
    function resume() {
      cancelAnimationFrame(raf);
      last = null;
      if (
        active &&
        !stopped &&
        !document.hidden &&
        !document.querySelector("dialog[open]")
      )
        raf = requestAnimationFrame(frame);
    }
    controls.current = {
      freeze(value) {
        stopped = value;
        resume();
      },
      rotate(angle) {
        yaw += angle;
        draw();
      },
    };
    function down(e) {
      if (!e.isPrimary || e.button !== 0) return;
      dragged.current = false;
      drag = { x: e.clientX, y: e.clientY, yaw, pitch };
      el.setPointerCapture(e.pointerId);
    }
    function move(e) {
      if (!e.isPrimary) return;
      if (drag) {
        const x = e.clientX - drag.x,
          y = e.clientY - drag.y;
        if (!dragged.current && Math.hypot(x, y) < 6) return;
        dragged.current = true;
        yaw = drag.yaw + (x * 5) / el.clientWidth;
        pitch = drag.pitch - (y * 5) / el.clientWidth;
        if (stopped) {
          cancelAnimationFrame(raf);
          raf = requestAnimationFrame(draw);
        }
      } else if (e.pointerType === "mouse") {
        dx = (e.offsetX / el.clientWidth - 0.5) * 0.9;
        dy = (0.5 - e.offsetY / el.clientHeight) * 0.85;
      }
    }
    function reset() {
      drag = null;
      dx = dy = 0;
    }
    function lost(e) {
      e.preventDefault();
      crystal = null;
      resize();
    }
    function restore() {
      crystal = createCrystal(el);
      resize();
    }
    const watch = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      resume();
    });
    const resizeWatch = new ResizeObserver(resize);
    const themeWatch = new MutationObserver(draw);
    const dialogWatch = new MutationObserver(resume);
    dialogWatch.observe(document.body, { childList: true });
    themeWatch.observe(document.documentElement, {
      attributeFilter: ["class"],
    });
    document.addEventListener("visibilitychange", resume);
    resize();
    resizeWatch.observe(el);
    watch.observe(el);
    const events = {
      pointerdown: down,
      pointermove: move,
      lostpointercapture: reset,
      pointerleave: reset,
      webglcontextlost: lost,
      webglcontextrestored: restore,
    };
    for (const [type, fn] of Object.entries(events))
      el.addEventListener(type, fn);
    return () => {
      watch.disconnect();
      resizeWatch.disconnect();
      themeWatch.disconnect();
      dialogWatch.disconnect();
      document.removeEventListener("visibilitychange", resume);
      cancelAnimationFrame(raf);
      crystal?.dispose();
      for (const [type, fn] of Object.entries(events))
        el.removeEventListener(type, fn);
    };
  }, []);
  useEffect(() => controls.current.freeze(paused), [paused]);
  const label = paused
    ? "Resume sculpture animation"
    : "Pause sculpture animation";
  return (
    <div className={"art form" + form}>
      <button
        type="button"
        aria-label={label}
        title={label + " · Drag to rotate"}
        onClick={(e) => {
          if (!e.detail || !dragged.current) pause((value) => !value);
          dragged.current = false;
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.preventDefault();
            controls.current.rotate(
              e.key === "ArrowLeft" ? -Math.PI / 12 : Math.PI / 12,
            );
          }
        }}
      >
        <canvas ref={backup} className="fallback" aria-hidden="true" hidden />
        <canvas ref={canvas} aria-hidden="true" />
      </button>
    </div>
  );
}
