import {
  Bookmark,
  Search,
  MousePointer2,
  Check,
  MapPin,
  Layers,
  Hexagon,
  Waves,
  CalendarDays,
  ExternalLink,
} from "lucide-react";

export const roles = [
  ["Forma", "React · Python", Layers, "12 Jun", "14 Jun"],
  ["North", "TypeScript · CSS", Hexagon, "15 Jun", "16 Jun"],
  ["Rio", "SQL · Spark", Waves, "17 Jun", "20 Jun"],
];

function Logo({ i }) {
  const Icon = roles[i][2];
  return (
    <span className={"employer employer-" + i}>
      <Icon />
    </span>
  );
}

export default function Jobs({ step, elapsed, project, choice }) {
  const searching = step === 0 && elapsed < 2600;
  const saved = step > 2 || (step === 2 && elapsed >= 750);
  const applied = step === 3 && elapsed >= 1450;
  const [company, stack, , from, to] = roles[choice];
  return (
    <>
      {step < 3 ? (
        <>
          <div className="job-search">
            <Search />
            <b>
              {step === 0
                ? "Engineer".slice(0, Math.floor(elapsed / 165) + 1)
                : "Engineer"}
            </b>
            <span className={step === 0 ? "cue" : ""}>
              <MapPin /> Remote
            </span>
          </div>
          <div className="results-bar">
            {searching ? "Searching…" : "3 results"}
            {saved ? (
              <span className="cue">
                <Check /> Saved to tracker
              </span>
            ) : (
              <span>
                <Bookmark /> Saved · 0
              </span>
            )}
          </div>
          {roles.map(([org, skills], i) => (
            <div
              key={org}
              className={
                "listing " + (searching ? "loading" : step === 0 ? "cue" : "")
              }
              style={{
                "--delay":
                  (step === 0 && !searching ? 2600 : 0) + i * 220 + "ms",
              }}
            >
              <Logo i={i} />
              <div>
                <strong>{project.choices[i]}</strong>
                <small>
                  {org} &nbsp;·&nbsp; {skills}
                </small>
              </div>
              <span className={saved && !i ? "bookmarked" : ""}>
                <Bookmark fill={saved && !i ? "currentColor" : "none"} />
              </span>
            </div>
          ))}
        </>
      ) : (
        <div className="tracker cue">
          <small>
            <CalendarDays /> Application tracker
          </small>
          <div className="role-summary">
            <Logo i={choice} />
            <div>
              <strong>{project.choices[choice]}</strong>
              <small>
                {company} · Remote · {stack}
              </small>
            </div>
          </div>
          <div className="job-path" data-applied={applied}>
            <div>
              <i>
                <Check />
              </i>
              Saved<small>{from}</small>
            </div>
            <div>
              <i>{applied ? <Check /> : "2"}</i>Applied
              <small>{applied ? to : "Pending"}</small>
            </div>
            <div>
              <i>3</i>Interview<small>Pending</small>
            </div>
          </div>
          <div className="update-job" data-applied={applied}>
            {applied ? (
              <>
                <Check /> Application recorded
              </>
            ) : (
              <>
                Mark as applied <ExternalLink />
              </>
            )}
          </div>
        </div>
      )}
      {(step === 2 || step === 3) && (
        <span className="demo-pointer">
          <i />
          <MousePointer2 fill="#171629" color="white" />
        </span>
      )}
    </>
  );
}
