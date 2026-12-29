import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react";
import { Reel } from "./Player";
import Sculpture from "./Sculpture";
import { personalDetails, socialLinks, contactDetails } from "@/lib/data";

export default function Hero() {
  return (
    <section className="wrap hero" id="home">
      <div className="intro">
        <div className="status micro">
          <span />
          Available for work
        </div>
        <h1>
          <span className="name">
            <span>Jaswanth</span>
          </span>{" "}
          <span className="name">
            <span>
              Srighakollapu<span className="dot">.</span>
            </span>
          </span>
        </h1>
        <p>
          <strong>Software engineer</strong> in Hyderabad, India. I build voice
          agents, search tools and data platforms.
        </p>
        <div className="actions">
          <a href="#projects" className="btn primary">
            View work <ArrowDown size={18} />
          </a>
          <Reel />
        </div>
        <div className="quick">
          <a
            aria-label="GitHub"
            href={socialLinks[0].url}
            target="_blank"
            rel="noreferrer"
          >
            <Github />
          </a>
          <a
            aria-label="LinkedIn"
            href={socialLinks[1].url}
            target="_blank"
            rel="noreferrer"
          >
            <Linkedin />
          </a>
          <a
            aria-label="Email Jaswanth"
            href={"mailto:" + contactDetails.email}
          >
            <Mail />
          </a>
          <a
            href={personalDetails.resumeUrl}
            className="resume"
            download="Jaswanth-Srighakollapu.pdf"
          >
            <Download size={17} /> Resume
          </a>
        </div>
      </div>
      <Sculpture />
    </section>
  );
}
