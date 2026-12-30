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
            <div className="portrait-frame">
              <Image
                className="portrait"
                loading="eager"
                src={
                  (process.env.NEXT_PUBLIC_BASE_PATH || "") +
                  "/images/profile.jpg"
                }
                width="240"
                height="240"
                alt="Jaswanth Srighakollapu"
              />
            </div>
          </div>
          <div className="bio">
            <p>
              I’m Jaswanth Srighakollapu. I build tools that help teams{" "}
              <em>ask better questions of their data.</em>
            </p>
            <p>
              I graduated from Lovely Professional University with a B.Tech in
              Computer Science and Engineering.
            </p>
            <p>
              At MAQ Software, I built full-stack web applications for
              enterprise clients and worked on data pipelines across Microsoft
              Fabric, Snowflake and Databricks. I deployed services to Azure
              using Azure DevOps and built AI agents and chatbots that used
              retrieval-augmented generation (RAG) to answer questions from
              internal documents.
            </p>
            <p>
              As a freelance developer, I help clients automate repetitive
              tasks. I design and build web applications around their teams’
              daily routines, test each workflow and deploy the software to the
              cloud.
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
              <dl className="outcomes">
                {job.results.map(([value, label]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
