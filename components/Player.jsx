"use client";

import { useRef, useState, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  ArrowUpRight,
  Pause,
  Play,
  RotateCcw,
  X,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";
import { work } from "@/lib/work";
import Screen from "./Screens";
import { socialLinks, contactDetails } from "@/lib/data";

const chapter = 4700;
const duration = work[0].scenes.length * chapter;

function clock(ms) {
  const seconds = Math.round(ms / 1000);
  return Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
}

export function Reel() {
  const [open, show] = useState(false);
  const trigger = useRef(null);
  return (
    <>
      <button
        ref={trigger}
        className="btn reel"
        aria-label="Play reel"
        title="Play all four project demos"
        aria-haspopup="dialog"
        onClick={() => show(true)}
      >
        <Play size={14} fill="currentColor" /> <span>Play reel</span>
      </button>
      {open && (
        <Player
          playlist={work}
          close={() => {
            show(false);
            requestAnimationFrame(() =>
              trigger.current?.focus({ preventScroll: true }),
            );
          }}
        />
      )}
    </>
  );
}

export default function Player({ playlist, close }) {
  const dialog = useRef(null);
  const offset = useRef(0);
  const [running, play] = useState(false);
  const [ms, seek] = useState(0);
  const length = playlist.length * duration;
  const index = Math.min(playlist.length - 1, Math.floor(ms / duration));
  const project = playlist[index];
  const local = ms - index * duration;
  const step = Math.min(project.scenes.length - 1, Math.floor(local / chapter));
  const [title, caption] = project.scenes[step];
  const elapsed = local - step * chapter;
  const progress = ms / length;
  const reel = playlist.length > 1;

  useEffect(() => {
    const node = dialog.current;
    node.showModal();
    play(!matchMedia("(prefers-reduced-motion: reduce)").matches);
    const hide = () => {
      if (document.hidden) play(false);
    };
    document.addEventListener("visibilitychange", hide);
    return () => {
      node.close();
      document.removeEventListener("visibilitychange", hide);
    };
  }, []);

  useEffect(() => {
    if (!running) return;
    // Chapter, scenes, camera and seek bar share one elapsed-time clock.
    const start = performance.now() - offset.current;
    let frame,
      last = 0;
    function tick(now) {
      if (now - last >= 30) {
        last = now;
        offset.current = Math.min(length, Math.max(0, Math.round(now - start)));
        seek(offset.current);
        if (offset.current >= length) {
          play(false);
          return;
        }
      }
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running, length]);

  function jump(to) {
    play(false);
    offset.current = Math.max(0, Math.min(length, to));
    seek(offset.current);
  }
  function toggle() {
    if (ms === length) jump(0);
    play(!running);
  }

  return createPortal(
    <dialog
      ref={dialog}
      aria-labelledby="demo-title"
      onCancel={close}
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
      onKeyDown={(e) => {
        if (e.target.tagName === "INPUT") return;
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          jump(ms + (e.key === "ArrowLeft" ? -2000 : 2000));
        }
      }}
    >
      <article className={"player " + (running ? "playing" : "")}>
        <div className="player-head">
          <h2 id="demo-title">{project.name}</h2>
          <span className="micro">Simulated demo</span>
          <button className="icon" aria-label="Close demo" onClick={close}>
            <X size={21} />
          </button>
        </div>
        <div
          className="cinema"
          style={{ "--scene": elapsed + "ms", "--local": local + "ms" }}
        >
          <Screen key={project.id} project={project} step={step} />
        </div>
        <div className="transport">
          <button
            className="icon"
            aria-label={
              running
                ? "Pause demo"
                : ms === length
                  ? "Replay demo"
                  : "Play demo"
            }
            onClick={toggle}
          >
            {running ? (
              <Pause size={17} fill="currentColor" />
            ) : ms === length ? (
              <RotateCcw size={18} />
            ) : (
              <Play size={17} fill="currentColor" />
            )}
          </button>
          <input
            aria-label="Demo timeline"
            type="range"
            min="0"
            max={length}
            step="100"
            style={{ "--progress": 100 * progress + "%" }}
            value={Math.floor(ms / 100) * 100}
            aria-valuetext={project.name + ", " + title + ", " + clock(ms)}
            onChange={(e) => jump(+e.target.value)}
          />
          <span className="time">
            {clock(ms)} / {clock(length)}
          </span>
          <button
            className="icon"
            aria-label="Previous step"
            disabled={!step && !index}
            onClick={() => jump(index * duration + (step - 1) * chapter + 3200)}
          >
            <ChevronLeft size={19} />
          </button>
          <button
            className="icon"
            aria-label="Next step"
            disabled={
              index === playlist.length - 1 &&
              step === project.scenes.length - 1
            }
            onClick={() => jump(index * duration + (step + 1) * chapter + 3200)}
          >
            <ChevronRight size={19} />
          </button>
        </div>
        {reel && (
          <div className="chapters" role="group" aria-label="Jump to project">
            {playlist.map((item, i) => (
              <button
                key={item.id}
                aria-pressed={i === index}
                onClick={() => {
                  jump(i * duration + (running ? 0 : 3200));
                  play(running);
                }}
              >
                {item.name}
              </button>
            ))}
          </div>
        )}
        <div className="caption" aria-live="polite" aria-atomic="true">
          <div key={title}>
            <strong>
              <span>0{step + 1} / 04</span> {title}
            </strong>
            <p>{caption}</p>
          </div>
        </div>
        <div className="detail">
          <p>{project.detail}</p>
          <div>
            <span>{project.stack}</span>
            {project.repo ? (
              <a
                href={socialLinks[0].url + project.repo}
                target="_blank"
                rel="noreferrer"
              >
                Source <ArrowUpRight size={15} />
              </a>
            ) : (
              <a
                href={"mailto:" + contactDetails.email + "?subject=RelayyDesk"}
              >
                Ask about it <ArrowUpRight size={15} />
              </a>
            )}
          </div>
        </div>
      </article>
    </dialog>,
    document.body,
  );
}
