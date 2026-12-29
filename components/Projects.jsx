"use client";

import { useRef, useState, useEffect } from "react";
import {
  ArrowUpRight,
  LayoutGrid,
  List,
  Pause,
  Play,
  RotateCcw,
  X,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";
import { work } from "@/lib/work";
import Screen from "./Screens";
import { projects, socialLinks, contactDetails } from "@/lib/data";

const chapter = 4700;
function Player({ project, close }) {
  const dialog = useRef(null);
  const offset = useRef(0);
  const [running, play] = useState(false);
  const [ms, seek] = useState(0);
  const length = project.scenes.length * chapter;
  const step = Math.min(project.scenes.length - 1, Math.floor(ms / chapter));
  const [title, caption] = project.scenes[step];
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
    // Measure elapsed time, so a slow frame never lengthens the demo.
    const start = performance.now() - offset.current;
    const timer = setInterval(() => {
      offset.current = Math.min(length, Math.round(performance.now() - start));
      seek(offset.current);
      if (offset.current >= length) play(false);
    }, 80);
    return () => clearInterval(timer);
  }, [running, length]);
  function jump(to) {
    play(false);
    offset.current = to;
    seek(to);
  }
  function toggle() {
    if (ms === length) {
      offset.current = 0;
      seek(0);
      play(true);
    } else play(!running);
  }
  return (
    <dialog
      ref={dialog}
      aria-labelledby="demo-title"
      onCancel={close}
      onClick={(e) => {
        if (e.target === dialog.current) close();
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
        <Screen project={project} step={step} />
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
            value={Math.floor(ms / 100) * 100}
            aria-valuetext={title}
            onChange={(e) => jump(+e.target.value)}
          />
          <button
            className="icon"
            aria-label="Previous step"
            disabled={!step}
            onClick={() => jump((step - 1) * chapter)}
          >
            <ChevronLeft size={19} />
          </button>
          <button
            className="icon"
            aria-label="Next step"
            disabled={step === project.scenes.length - 1}
            onClick={() => jump((step + 1) * chapter)}
          >
            <ChevronRight size={19} />
          </button>
        </div>
        <div className="caption" aria-live="polite" aria-atomic="true">
          <strong>
            <span>0{step + 1} / 04</span> {title}
          </strong>
          <p>{caption}</p>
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
    </dialog>
  );
}

export default function Projects() {
  const [list, setList] = useState(false);
  const [selected, select] = useState(null);
  const trigger = useRef(null);
  function close() {
    select(null);
    requestAnimationFrame(() =>
      trigger.current?.focus({ preventScroll: true }),
    );
  }
  return (
    <section className="wrap block" id="projects">
      <div className="section-head">
        <h2>
          Selected work<sup>04</sup>
        </h2>
        <div className="switch" role="group" aria-label="Project layout">
          <button
            className="icon"
            aria-label="Grid view"
            aria-pressed={!list}
            onClick={() => setList(false)}
          >
            <LayoutGrid size={17} />
          </button>
          <button
            className="icon"
            aria-label="List view"
            aria-pressed={list}
            onClick={() => setList(true)}
          >
            <List size={19} />
          </button>
        </div>
      </div>
      <div className={list ? "list" : "gallery"}>
        {work.map((p, i) => (
          <button
            className="card"
            key={p.id}
            onClick={(e) => {
              trigger.current = e.currentTarget;
              select(p);
            }}

            aria-haspopup="dialog"
          >
            {!list ? (
              <Screen project={p} step={[2, 3, 2, 3][i]}>
                <span className="badge">
                  <Play size={12} fill="currentColor" /> Play demo
                </span>
              </Screen>
            ) : (
              <span className="micro">
                0{i + 1}
                <span className="sr-only"> Play demo</span>
              </span>
            )}
            <div className="card-copy">
              <div>
                <h3>{p.name}</h3>
                <span>{p.kind}</span>
              </div>
              <p>{p.summary}</p>
            </div>
            <span className="open">
              {list ? <Play size={17} /> : <ArrowUpRight />}
            </span>
          </button>
        ))}
      </div>
      <div className="other">
        <span className="micro">More on GitHub</span>
        {projects.map((p) => (
          <a key={p.title} href={p.githubUrl} target="_blank" rel="noreferrer">
            {p.title}
            <ArrowUpRight size={15} />
          </a>
        ))}
      </div>
      {selected && <Player project={selected} close={close} />}
    </section>
  );
}
