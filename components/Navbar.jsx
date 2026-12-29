"use client";

import { useTheme } from "next-themes";
import { ArrowUpRight, Sun, Moon, Menu, X } from "lucide-react";
import { useState, useEffect, useRef } from "react";

const links = [
  ["Work", "projects"],
  ["About", "about"],
  ["Experience", "experience"],
];

export default function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const [active, setActive] = useState("");
  const [open, toggle] = useState(false);
  const menu = useRef(null);
  const bar = useRef(null);
  useEffect(() => {
    const sections = [...links, ["Contact", "contact"]].map(([, id]) =>
      document.getElementById(id),
    );
    function update() {
      const current = sections
        .filter((el) => el.getBoundingClientRect().top <= 140)
        .pop();
      const end =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      setActive(end ? "contact" : current?.id || "");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  useEffect(() => {
    if (!open) return;
    function close(e) {
      if (!bar.current.contains(e.target)) toggle(false);
    }
    function escape(e) {
      if (e.key === "Escape") {
        toggle(false);
        menu.current.focus();
      }
    }
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  return (
    <header ref={bar}>
      <div className="wrap top">
        <a
          className="brand"
          href="#home"
          onClick={() => toggle(false)}
          aria-label="Jaswanth Srighakollapu, home"
        >
          <svg aria-hidden viewBox="0 0 44 32" width="42" fill="currentColor">
            <path d="M15 2h8l-6 20q-2.5 8-11 8H0l2-7h5q2.2 0 3-3zM33 2h11l-2 7h-9l-1.2 4h4.8q6.4 0 4.4 6.3l-1 3.3q-2 7.4-10 7.4H18l2.1-7h10q1.8 0 2.6-4h-5.2q-6.2 0-4.1-6.6l1.2-4Q26.6 2 33 2Z" />
          </svg>
          <span>Jaswanth</span>
        </a>
        <div className="tools">
          <button
            aria-label="Toggle light and dark theme"
            className="theme icon"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
          >
            <Sun size={19} />
            <Moon size={19} />
          </button>
          <a className="btn talk" href="#contact" onClick={() => toggle(false)}>
            Let’s talk <ArrowUpRight size={17} />
          </a>
          <button
            ref={menu}
            className="icon menu"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="main-nav"
            onClick={() => toggle(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav id="main-nav" className={open ? "open" : ""} aria-label="Main">
          {links.map(([label, id]) => (
            <a
              key={id}
              aria-current={active === id ? "location" : undefined}
              href={"#" + id}
              onClick={() => toggle(false)}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
