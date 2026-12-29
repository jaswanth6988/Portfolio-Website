import { SkillBackdrop, SkillList } from "./Skills";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { workExperience, blogPosts, certificates, platforms } from "@/lib/data";

const links = [
  ...certificates.map((c) => [c.title, c.url]),
  ...platforms.map((p) => [p.name, p.url]),
  ["Writing on Medium", blogPosts[0].url],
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
              I’m Jaswanth Srighakollapu. I build software that helps people{" "}
              <em>work with complex data.</em>
            </p>
            <p>
              I graduated from Lovely Professional University with a B.Tech in
              Computer Science and Engineering. At MAQ Software, I built a chat
              interface that let teams query company data in plain English. I
              used retrieval-augmented generation (RAG) to ground answers in
              internal documents and Azure DevOps to automate deployments.
            </p>
            <p>
              Today, I work with freelance clients to automate repetitive tasks
              and build tools for their day-to-day operations. I take projects
              from the first Figma prototype through development, testing and
              cloud deployment.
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
          {workExperience.map((job) => (
            <article className="role" key={job.title}>
              <div>
                <h3>{job.company}</h3>
                <span>{job.duration}</span>
              </div>
              <strong>
                {job.title} · {job.type}
              </strong>
              <p>{job.description}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
