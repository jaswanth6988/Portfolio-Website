import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import {
  workExperience,
  education,
  blogPosts,
  certificates,
  platforms,
} from "@/lib/data";

const links = [
  ...certificates.map((c) => [c.title, c.url]),
  ...platforms.map((p) => [p.name, p.url]),
  ["Writing on Medium", blogPosts[0].url],
];
const experience = [
  "Built a chat interface that turns questions into validated SQL queries. I also worked on a document processing engine and migrated more than 50 repositories to Snowflake.",
  "Shipped React and Python apps across five client engagements. I connected language models to business tools and automated browser tests.",
  "Studied data structures and algorithms, from graph traversal to dynamic programming.",
];

export default function About() {
  return (
    <>
      <section className="wrap block split" id="about">
        <div>
          <h2>About me</h2>
          <Image
            className="portrait"
            loading="eager"
            src={
              (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/images/profile.jpg"
            }
            width="154"
            height="154"
            alt="Jaswanth Srighakollapu"
          />
        </div>
        <div className="bio">
          <p>
            I’m Jaswanth. I like building tools that let people see <em>why</em>{" "}
            something happened.
          </p>
          <p>
            That might mean showing the sentence behind an AI answer or the
            exact moment a trading model made a decision. I work across the
            stack, from the data pipeline to the screen where someone checks the
            result.
          </p>
          <dl>
            <div>
              <dt>Interfaces</dt>
              <dd>React, Next.js, TypeScript, Figma</dd>
            </div>
            <div>
              <dt>Systems</dt>
              <dd>Python, FastAPI, Rust, C#, .NET</dd>
            </div>
            <div>
              <dt>Data & cloud</dt>
              <dd>PostgreSQL, Snowflake, Azure, Docker, Terraform</dd>
            </div>
          </dl>
          <div className="refs">
            {links.map(([name, url]) => (
              <a key={name} target="_blank" rel="noreferrer" href={url}>
                {name}
                <ArrowUpRight size={14} />
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap block split" id="experience">
        <h2>Experience</h2>
        <div className="timeline">
          {[...workExperience, ...education].map((job, i) => (
            <article className="role" key={job.title}>
              <div>
                <h3>{job.company || job.institution}</h3>
                <span>{job.duration}</span>
              </div>
              <strong>
                {job.title}
                {i === 0 ? " · Internship" : ""}
              </strong>
              <p>{experience[i] || job.description}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
