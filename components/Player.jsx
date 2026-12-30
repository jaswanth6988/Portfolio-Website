"use client";

import { useRef, useState, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  ArrowUpRight,
  SlidersHorizontal,
  Pause,
  Play,
  RotateCcw,
  X,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";
import { work, chapter, duration } from "@/lib/work";
import Screen, { Mark, feedback } from "./Screens";
import { socialLinks, contactDetails } from "@/lib/data";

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
  const start = useRef(0);
  const offset = useRef(0);
  const [explore, setExplore] = useState(false);
  const [choice, setChoice] = useState(0);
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
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) {
      offset.current = 3900;
      seek(offset.current);
    } else play(true);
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
    start.current = performance.now() - offset.current;
    let frame,
      last = 0;
    function tick(now) {
      if (now - last >= 30) {
        last = now;
        offset.current = Math.min(
          length,
          Math.max(0, Math.round(now - start.current)),
        );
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

  function jump(to, resume = false) {
    play(resume);
    offset.current = Math.max(0, Math.min(length, to));
    start.current = performance.now() - offset.current;
    seek(offset.current);
  }
  function toggle() {
    if (ms === length) jump(0);
    play(!running);
  }

  function flipMode() {
    if (explore && ms === length) jump(0);
    play(explore && !matchMedia("(prefers-reduced-motion: reduce)").matches);
    setChoice(0);
    setExplore(!explore);
  }

  return createPortal(
    <dialog
      ref={dialog}
      className={"demo-dialog demo-" + project.id}
      aria-labelledby="demo-title"
      onCancel={close}
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
      onKeyDown={(e) => {
        if (explore || e.target.tagName === "INPUT") return;
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          jump(ms + (e.key === "ArrowLeft" ? -2000 : 2000));
        }
      }}
    >
      <article className="player">
        <div className="player-head">
          <Mark id={project.id} />
          <h2 id="demo-title">{project.name}</h2>
          <small className="micro">Simulated demo</small>
          <button className="mode" onClick={flipMode}>
            {explore ? (
              <>
                <Play size={15} /> Watch
              </>
            ) : (
              <>
                <SlidersHorizontal size={15} /> Try it
              </>
            )}
          </button>
          <button className="icon" aria-label="Close demo" onClick={close}>
            <X size={21} />
          </button>
        </div>
        {reel && (
          <div className="chapters" role="group" aria-label="Jump to project">
            {playlist.map((item, i) => (
              <button
                key={item.id}
                aria-pressed={i === index}
                onClick={() => {
                  setChoice(0);
                  jump(i * duration + (running ? 0 : 3700), running);
                }}
              >
                {item.name}
              </button>
            ))}
          </div>
        )}
        <div className="studio">
          <div className="film">
            <div className="cinema">
              <Screen
                key={project.id}
                project={project}
                step={explore ? 3 : step}
                elapsed={explore ? chapter : elapsed}
                choice={explore ? choice : 0}
              />
            </div>
            {!explore && (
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
                  aria-valuetext={
                    project.name + ", " + title + ", " + clock(ms)
                  }
                  onChange={(e) => jump(+e.target.value)}
                />
                <span className="time">
                  {clock(ms)} / {clock(length)}
                </span>
                <button
                  className="icon"
                  aria-label="Previous step"
                  disabled={!step && !index}
                  onClick={() =>
                    jump(index * duration + (step - 1) * chapter + 3200)
                  }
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
                  onClick={() =>
                    jump(index * duration + (step + 1) * chapter + 3200)
                  }
                >
                  <ChevronRight size={19} />
                </button>
              </div>
            )}
          </div>
          <div className="story">
            {explore ? (
              <div className="experiment">
                <h3>{project.prompt}</h3>
                <div
                  className="choices"
                  role="group"
                  aria-label={project.prompt}
                >
                  {project.choices.map((option, i) => (
                    <button
                      key={option}
                      aria-pressed={choice === i}
                      onClick={() => setChoice(i)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
                <p>{project.detail}</p>
                <span className="sr-only" role="status">
                  {project.choices[choice]} · {feedback(project, choice)}
                </span>
              </div>
            ) : (
              <>
                <div className="micro">Walkthrough</div>
                <div
                  className="scene-list"
                  role="group"
                  aria-label="Jump to scene"
                >
                  {project.scenes.map(([name, description], i) => (
                    <button
                      key={name}
                      aria-pressed={i === step}
                      onClick={() =>
                        jump(
                          index * duration + i * chapter + (running ? 0 : 3900),
                          running,
                        )
                      }
                    >
                      <span>0{i + 1}</span>
                      <b>{name}</b>
                      {i === step && <p>{description}</p>}
                    </button>
                  ))}
                </div>
                <div className="caption" aria-live="polite" aria-atomic="true">
                  <strong>{title}</strong>
                  <p>{caption}</p>
                </div>
              </>
            )}
            <div className="detail">
              <span>
                <em>Simulated demo · </em>
                {project.stack}
              </span>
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
                  href={
                    "mailto:" + contactDetails.email + "?subject=RelayyDesk"
                  }
                >
                  Ask about it <ArrowUpRight size={15} />
                </a>
              )}
            </div>
          </div>
        </div>
      </article>
    </dialog>,
    document.body,
  );
}
