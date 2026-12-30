"use client";
import { useState, useRef } from "react";
import { ArrowUpRight, LayoutGrid, List, Play } from "lucide-react";
import Player, { Reel } from "./Player";
import { work } from "@/lib/work";
import Screen from "./Screens";
import { projects } from "@/lib/data";

function tilt(event) {
  if (event.pointerType !== "mouse") return;
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  card.style.setProperty("--tilt-x", -y * 10 + "deg");
  card.style.setProperty("--tilt-y", x * 12 + "deg");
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
        <Reel />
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
            onPointerMove={list ? undefined : tilt}
            onClick={(e) => {
              trigger.current = e.currentTarget;
              select(p);
            }}
            aria-haspopup="dialog"
          >
            {!list ? (
              <Screen project={p} step={[2, 3, 1, 3][i]}>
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
      {selected && <Player playlist={[selected]} close={close} />}
    </section>
  );
}
