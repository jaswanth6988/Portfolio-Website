import { SkillBackdrop, SkillList } from "./Skills";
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
      <section id="about">
        <SkillBackdrop />
        <div className="wrap block split">
          <div>
            <h2>About me</h2>
            <Image
              className="portrait"
              loading="eager"
              src={
                (process.env.NEXT_PUBLIC_BASE_PATH || "") +
                "/images/profile.jpg"
              }
              width="154"
              height="154"
              alt="Jaswanth Srighakollapu"
            />
          </div>
          <div className="bio">
            <p>
              I’m Jaswanth, a software engineer in Hyderabad. I build AI tools
              around the way people <em>actually work.</em>
            </p>
            <p>
              At MAQ Software, I built a chat interface that let teams ask
              questions about their data in plain English. That project shaped
              how I design software. I want people to be able to check an
              answer, trace it back to its source and correct it when something
              looks off.
            </p>
            <p>
              My work spans interface design in Figma, frontend development in
              React and backend services in Python. Outside work, I practice
              security on TryHackMe, where I’ve ranked in the top 5% globally.
            </p>
            <SkillList />
            <div className="refs">
              {links.map(([name, url]) => (
                <a key={name} target="_blank" rel="noreferrer" href={url}>
                  {name}
                  <ArrowUpRight size={14} />
                </a>
              ))}
            </div>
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
