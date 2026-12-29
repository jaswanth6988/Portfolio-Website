import { ArrowDown, Download } from "lucide-react";
import Sculpture from "./Sculpture";
import { personalDetails } from "@/lib/data";

export default function Hero() {
  return (
    <section className="wrap hero" id="home">
      <div className="intro">
        <div className="status micro">
          <span />
          Available for work
        </div>
        <h1>
          Jaswanth
          <br />
          Srighakollapu<span>.</span>
        </h1>
        <p>
          Software engineer based in Hyderabad, India. I build{" "}
          <strong>AI products</strong>, <strong>data tools</strong> and the
          systems behind them.
        </p>
        <div className="actions">
          <a href="#projects" className="btn primary">
            View work <ArrowDown size={18} />
          </a>
          <a
            href={personalDetails.resumeUrl}
            className="btn"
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
