"use client";
import { useEffect, useState, useRef } from "react";
import { Copy, Check, ArrowUpRight, ArrowUp, X, Mail } from "lucide-react";
import { contactDetails, socialLinks } from "@/lib/data";

const filaments = Array.from({ length: 48 }, (_, i) => {
  const y = i * 3.8;
  return (
    <path
      key={i}
      style={{ animationDelay: -i * 0.07 + "s" }}
      d={`M-10 ${265 + y * 0.34} C185 ${340 - y * 1.5} 218 ${-140 + y * 2.9} 470 ${123 + y * 0.72} S750 ${440 - y * 2.6} 975 ${60 + y * 0.4}`}
    />
  );
});

export default function Contact() {
  const composer = useRef(null);
  function compose(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(
      data.get("subject").trim() || "Portfolio inquiry",
    );
    const body = encodeURIComponent(data.get("message").trim());
    window.location.href =
      "mailto:" +
      contactDetails.email +
      "?subject=" +
      subject +
      "&body=" +
      body;
  }
  const [status, report] = useState("");
  useEffect(() => {
    if (!status) return;
    const id = setTimeout(() => report(""), 3200);
    return () => clearTimeout(id);
  }, [status]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(contactDetails.email);
      report("Email copied");
    } catch {
      report("Select the address to copy it.");
    }
  }
  return (
    <footer id="contact">
      <svg
        className="waves"
        viewBox="0 0 900 450"
        fill="none"
        stroke="currentColor"
        aria-hidden="true"
      >
        <g>{filaments}</g>
      </svg>
      <div className="wrap">
        <h2>
          <button
            aria-haspopup="dialog"
            onClick={() => composer.current.showModal()}
          >
            Let’s talk <ArrowUpRight />
          </button>
        </h2>
        <dialog
          ref={composer}
          className="composer"
          aria-labelledby="compose-title"
          onClick={(e) => {
            if (e.target === composer.current) composer.current.close();
          }}
        >
          <form onSubmit={compose}>
            <div className="player-head">
              <h3 id="compose-title">Write a message</h3>
              <button
                type="button"
                className="icon"
                aria-label="Close message"
                onClick={() => composer.current.close()}
              >
                <X size={20} />
              </button>
            </div>
            <p>To {contactDetails.email}</p>
            <label>
              Subject
              <input
                name="subject"
                placeholder="Portfolio inquiry"
                maxLength={100}
              />
            </label>
            <label>
              Message
              <textarea
                name="message"
                rows="5"
                required
                maxLength={1200}
                placeholder="Hi Jaswanth, …"
              />
            </label>
            <p>You’ll review and send this in your email app.</p>
            <button type="submit" className="btn primary">
              <Mail size={17} />
              Open email draft
            </button>
          </form>
        </dialog>
        <div className="email">
          <a href={"mailto:" + contactDetails.email}>{contactDetails.email}</a>
          <button
            className="icon"
            onClick={copy}
            aria-label="Copy email address"
          >
            {status === "Email copied" ? (
              <Check size={17} />
            ) : (
              <Copy size={17} />
            )}
          </button>
          <span role="status">{status}</span>
        </div>
        <div className="bottom">
          <span>© {new Date().getFullYear()} Jaswanth Srighakollapu</span>
          {socialLinks.slice(0, 3).map((s) => (
            <a href={s.url} key={s.name} target="_blank" rel="noreferrer">
              {s.name === "Twitter" ? "X" : s.name}
              <ArrowUpRight size={15} />
            </a>
          ))}
          <a className="icon" aria-label="Back to top" href="#home">
            <ArrowUp size={19} />
          </a>
        </div>
      </div>
    </footer>
  );
}
