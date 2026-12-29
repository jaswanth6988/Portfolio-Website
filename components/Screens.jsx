import { memo, useId } from "react";
import {
  AudioLines,
  Phone,
  Check,
  Activity,
  BriefcaseBusiness,
  Bookmark,
  Search,
  FileText,
  Layers3,
  ArrowUp,
  MousePointer2,
} from "lucide-react";

const bars = Array.from({ length: 63 }, (_, i) =>
  Math.round(9 + Math.abs(Math.sin(i * 0.28) * Math.cos(i * 0.91)) * 82),
);
function Voice({ step }) {
  return (
    <>
      <div className="appbar">
        <b>
          <AudioLines />
          RelayyDesk
        </b>
        <small>Voice studio</small>
      </div>
      <div className="voicebody">
        <div className="calling">
          <small>
            <Phone /> {step === 3 ? "Call completed" : "Demo call"}{" "}
          </small>
          <div className="wave">
            {bars.map((h, i) => (
              <i
                key={i}
                style={{ height: h + "%", "--beat": -i * 0.09 + "s" }}
              />
            ))}
          </div>
          <span>
            {["00:03", "00:09", "00:16", "00:21"][step]} &nbsp; / &nbsp; Telugu
          </span>
        </div>
        <div className="chat">
          <small>Transcript</small>
          <div>
            <span lang="te">నమస్తే!</span> How can I help?
          </div>
          {step > 0 && <div lang="te">రేపు 3 గంటలకు డెమో కావాలి.</div>}
          {step > 1 && <div>Tomorrow at 3 pm. Send details on WhatsApp?</div>}
          {step > 2 && <div>Yes, please.</div>}
        </div>
      </div>
      <div className="strip">
        <Check />
        {
          [
            "Agent connected",
            "Request captured",
            "Confirming details",
            "WhatsApp draft ready · Demo tomorrow at 3 pm",
          ][step]
        }
      </div>
    </>
  );
}
const prices = [
  120, 125, 108, 112, 90, 102, 87, 76, 79, 64, 73, 63, 86, 88, 104, 85, 80, 63,
  68, 56, 48, 61, 65, 41, 49, 36, 32, 40, 48, 44, 54, 52, 43, 37, 30, 33, 19,
  23, 15, 25, 37, 32, 28, 35, 42, 52, 46, 31, 37, 24, 22,
];
function Market({ step }) {
  const grid = useId();
  const length = [22, 23, 34, 50][step];
  return (
    <>
      <div className="appbar">
        <b>
          <Activity />
          AlgoBot
        </b>
        <small>Paper mode</small>
      </div>
      <div className="ticker">
        <b>NIFTY 50</b> <span>1 min</span> <span>Replay</span>
      </div>
      <svg viewBox="0 0 464 150" className="plot">
        <defs>
          <pattern
            id={grid}
            width="46"
            height="30"
            patternUnits="userSpaceOnUse"
          >
            <path d="M46 0H0V30" fill="none" stroke="#27343f" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={"url(#" + grid + ")"} />
        <path
          d="M0 44H464"
          stroke="#ffca72"
          strokeDasharray="4 4"
          opacity=".8"
        />
        <g>
          {prices.slice(1, length + 1).map((p, i) => {
            const prev = prices[i],
              color = p < prev ? "#49e6b9" : "#ff807e";
            return (
              <g
                className={i >= [0, 22, 23, 34][step] ? "candle" : ""}
                key={i}
                style={{
                  "--delay":
                    Math.max(0, i - [0, 22, 23, 34][step]) *
                      [132, 0, 230, 165][step] +
                    "ms",
                }}
                stroke={color}
              >
                <path
                  d={
                    "M" +
                    (8 + 9 * i) +
                    " " +
                    (Math.min(p, prev) - 5 - (i % 6)) +
                    "V" +
                    (Math.max(p, prev) + 5 + (i % 7))
                  }
                />
                <path
                  d={"M" + (8 + 9 * i) + " " + prev + "V" + p}
                  strokeWidth="5.5"
                />
              </g>
            );
          })}
        </g>
        {step > 0 && (
          <circle
            cx="206"
            cy="41"
            r="7"
            fill="none"
            stroke="#ffca72"
            strokeWidth="2"
          />
        )}
        {step > 1 && <path d="M215 56l-6 11h12z" fill="#78aaff" />}
        {step > 2 && <path d="M449 14l-6-11h12z" fill="#ff9562" />}
      </svg>
      <div className="times">
        <span>09:15</span>
        <span>09:30</span>
        <span>09:45</span>
        <span>10:00</span>
      </div>
      <div className="strip">
        <Activity />
        {
          [
            "Watching · Sample session",
            "Threshold crossed · 09:37",
            "Paper entry · 09:38",
            "Journal saved · 10:04",
          ][step]
        }
      </div>
    </>
  );
}
function Jobs({ step }) {
  return (
    <>
      <div className="appbar">
        <b>
          <BriefcaseBusiness />
          OneJob
        </b>
        <small>My workspace</small>
      </div>
      <div className="search">
        <Search /> <span>Engineer &nbsp; · &nbsp; Hyderabad</span>
      </div>
      {step === 0 ? (
        <div className="searching">Finding roles…</div>
      ) : (
        ["Product Engineer", "Frontend Engineer", "Data Engineer"].map(
          (role, i) => (
            <div className="jobrow" key={role}>
              <b>{["F", "N", "R"][i]}</b>
              <div>
                {role}
                <small>
                  {
                    [
                      "Forma   /   React, Python",
                      "North   /   TypeScript",
                      "Rio   /   SQL, Spark",
                    ][i]
                  }
                </small>
              </div>
              {step === 3 && !i ? (
                <small>✓ Applied</small>
              ) : (
                <Bookmark fill={step >= 2 && !i ? "currentColor" : "none"} />
              )}
            </div>
          ),
        )
      )}
    </>
  );
}
function Document({ step }) {
  return (
    <>
      <div className="appbar">
        <b>
          <Layers3 />
          Contextual
        </b>
        <small>Research library</small>
      </div>
      <div className="pages">
        <div>
          <small>
            <FileText /> Field report.pdf
          </small>
          <div className="page">
            <b>04 / Materials</b>
            <i />
            <i />
            <i />
            <span className={step > 1 ? "marked" : ""}>
              The exterior frame uses recycled aluminium.
            </span>
            <i />
            <i />
            <small>18</small>
          </div>
        </div>
        <div className="qa">
          <small>{step ? "Ask the report" : "Indexing pages…"}</small>
          {step > 0 && <p>What material is the exterior frame made of?</p>}
          {step > 1 && <small>1 source · Page 18</small>}
          {step > 2 && <b>Recycled aluminium.</b>}
          <div>
            Ask a question <ArrowUp />
          </div>
        </div>
      </div>
    </>
  );
}
const screens = { relay: Voice, algo: Market, job: Jobs, query: Document };
function Screen({ project, step, children }) {
  const Content = screens[project.id];
  return (
    <div className={"stage " + project.id} data-step={step}>
      <div className="screen" aria-hidden="true">
        <Content step={step} />
        {project.id === "job" && (
          <MousePointer2 className="pointer" fill="#14121c" stroke="white" />
        )}
      </div>
      {children}
    </div>
  );
}

export default memo(Screen);
