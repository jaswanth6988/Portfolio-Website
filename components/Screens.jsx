import { memo } from "react";
import { AudioLines, Activity, BriefcaseBusiness, Layers3 } from "lucide-react";
import Voice from "./demos/Voice";
import Market, { signalSummary } from "./demos/Market";
import Jobs, { roles } from "./demos/Jobs";
import Document, { questions } from "./demos/Document";
import { chapter, duration } from "@/lib/work";

const screens = {
  relay: [Voice, AudioLines, "Voice studio"],
  algo: [Market, Activity, "Paper replay"],
  job: [Jobs, BriefcaseBusiness, "My workspace"],
  query: [Document, Layers3, "Research library"],
};

export function Mark({ id }) {
  const Icon = screens[id][1];
  return (
    <span className={"product-mark mark-" + id}>
      <Icon />
    </span>
  );
}

// Gallery covers, playback and the interactive examples use the same scenes.
// All timed effects are sampled from the player's clock, including on scrub.
function Screen({ project, step, elapsed = 4000, choice = 0, children }) {
  const [Content, , mode] = screens[project.id];
  return (
    <div
      className={"stage " + project.id}
      data-step={step}
      style={{
        "--scene": elapsed + "ms",
        "--duration": duration + "ms",
        "--local": step * chapter + elapsed + "ms",
      }}
    >
      <div className="screen" aria-hidden="true">
        <div className="appbar">
          <b>
            <Mark id={project.id} />
            {project.name}
          </b>
          <span>{project.kind}</span>
          <small>{mode}</small>
        </div>
        <Content
          step={step}
          elapsed={elapsed}
          choice={choice}
          project={project}
        />
      </div>
      {children}
    </div>
  );
}

export default memo(Screen);

export function feedback(project, choice) {
  switch (project.id) {
    case "relay":
      return "WhatsApp draft ready for tomorrow at " + project.choices[choice];
    case "algo":
      return signalSummary(project.choices[choice]);
    case "job":
      return (
        roles[choice][0] +
        ", saved " +
        roles[choice][3] +
        ", applied " +
        roles[choice][4]
      );
    case "query":
      return questions[choice][1] + ", page 18";
  }
}
