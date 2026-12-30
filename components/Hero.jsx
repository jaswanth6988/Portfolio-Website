import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react";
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
          <strong>Software engineer</strong> building secure full-stack apps and
          cloud AI services that turn company data into answers.
        </p>
        <div className="actions">
          <a href="#projects" className="btn primary">
            View work <ArrowDown size={18} />
          </a>
          <a
            href={personalDetails.resumeUrl}
            className="btn resume"
            download="Jaswanth-Srighakollapu.pdf"
          >
            Résumé <Download size={17} />
          </a>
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
        </div>
      </div>
      <Sculpture />
    </section>
  );
}
