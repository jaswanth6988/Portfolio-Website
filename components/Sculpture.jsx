"use client";
import { useState, useRef, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Box,
  Layers,
} from "lucide-react";
import { drawField } from "@/lib/field";
import { createCrystal } from "@/lib/crystal";

const forms = ["Flux", "Helix", "Orbit"];
export default function Sculpture() {
  const canvas = useRef(null);
  const backup = useRef(null);
  const [wire, setWire] = useState(false);
  const [available, setAvailable] = useState(false);
  const [form, setForm] = useState(0);
  const [paused, pause] = useState(null);
  const [reduced, reduce] = useState(true);
  const still = paused ?? reduced;
  const controls = useRef({});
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
      fallback = backup.current;
    let crystal = createCrystal(el);
    setAvailable(!!crystal);
    let lines = false;
    const ctx = fallback.getContext("2d");
    let density = Math.min(2, Math.max(1.4, devicePixelRatio)),
      slowFrames = 0;
    let raf,
      last = 0,
      time = 0,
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
        y = pitch + tiltY;
      if (crystal && !lines) {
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
      } else if (ctx) drawField(ctx, mode, time, -x / 0.84, y / 0.73, light);
    }
    function resize() {
      const size = Math.min(1280, Math.round(el.clientWidth * density));
      if (!size) return;
      const target = crystal && !lines ? el : fallback;
      if (target.width !== size) target.width = target.height = size;
      fallback.hidden = target !== fallback;
      el.style.opacity = target === el ? "1" : "0";
      draw();
    }
    function frame(now) {
      if (!active || stopped || document.querySelector("dialog[open]")) return;
      raf = requestAnimationFrame(frame);
      const dt = Math.min(64, now - last) * 0.001;
      if (dt < (crystal && !lines ? 0.014 : 0.03)) return;
      // Reduce raster size on devices that cannot sustain the animation.
      if (dt > 0.043 && density > 0.86 && ++slowFrames === 8) {
        density *= 0.8;
        slowFrames = 0;
        resize();
      } else if (dt <= 0.043) slowFrames = 0;
      last = now;
      if (!drag) time += dt;
      const ease = 1 - Math.exp(-dt * 6);
      tiltX += (dx - tiltX) * ease;
      tiltY += (dy - tiltY) * ease;
      for (let i = 0; i < 3; i++)
        mix[i] += ((i === mode ? 1 : 0) - mix[i]) * ease;
      draw();
    }
    function resume() {
      cancelAnimationFrame(raf);
      if (active && !stopped) raf = requestAnimationFrame(frame);
    }
    controls.current = {
      update(index, freeze, wireframe) {
        const switching = lines !== wireframe;
        lines = wireframe;
        if (freeze && mode !== index)
          mix.forEach((_, i) => (mix[i] = +(index === i)));
        mode = index;
        stopped = freeze;
        if (switching) resize();
        else draw();
        resume();
      },
      rotate(angle) {
        setYaw(angle);
        draw();
      },
    };
    function setYaw(angle) {
      yaw = angle;
      const degrees = Math.round((angle * 180) / Math.PI);
      el.setAttribute("aria-valuenow", String(((degrees % 360) + 360) % 360));
    }
    function down(e) {
      if (!e.isPrimary || e.button !== 0) return;
      drag = { x: e.clientX, y: e.clientY, yaw, pitch };
      el.setPointerCapture(e.pointerId);
    }
    function move(e) {
      if (!e.isPrimary) return;
      if (drag) {
        setYaw(drag.yaw + ((e.clientX - drag.x) * 5) / el.clientWidth);
        pitch = drag.pitch - ((e.clientY - drag.y) * 5) / el.clientWidth;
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
      setAvailable(false);
      resize();
    }
    function restore() {
      crystal = createCrystal(el);
      setAvailable(!!crystal);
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
      cancelAnimationFrame(raf);
      crystal?.dispose();
      for (const [type, fn] of Object.entries(events))
        el.removeEventListener(type, fn);
    };
  }, []);
  useEffect(
    () => controls.current.update(form, still, wire),
    [form, still, wire],
  );
  return (
    <figure className={"art form" + form}>
      <canvas ref={backup} className="fallback" aria-hidden="true" hidden />
      <canvas
        ref={canvas}
        role="slider"
        aria-label="Rotate sculpture"
        title="Drag to rotate"
        aria-valuemin="0"
        aria-valuemax="359"
        aria-valuenow="0"
        tabIndex={0}
        onKeyDown={(e) => {
          const current = Number(e.currentTarget.getAttribute("aria-valuenow"));
          const values = {
            ArrowLeft: current - 15,
            ArrowRight: current + 15,
            ArrowDown: current - 15,
            ArrowUp: current + 15,
            Home: 0,
            End: 359,
          };
          if (Object.hasOwn(values, e.key)) {
            e.preventDefault();
            controls.current.rotate((values[e.key] * Math.PI) / 180);
          }
        }}
      />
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
        {available && (
          <button
            className="icon material"
            aria-label="Wireframe view"
            aria-pressed={wire}
            title={wire ? "Show solid surface" : "Show wireframe"}
            onClick={() => setWire(!wire)}
          >
            {wire ? <Box size={16} /> : <Layers size={16} />}
          </button>
        )}
      </figcaption>
    </figure>
  );
}
