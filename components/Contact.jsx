"use client";
import { useEffect, useState } from "react";
import { Copy, Check, ArrowUpRight, ArrowUp } from "lucide-react";
import { contactDetails, socialLinks } from "@/lib/data";

export default function Contact() {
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
      <div className="wrap">
        <div className="status micro">
          <span />
          Available for work
        </div>
        <h2>
          <a href={"mailto:" + contactDetails.email}>
            Let’s talk
            <ArrowUpRight />
          </a>
        </h2>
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
