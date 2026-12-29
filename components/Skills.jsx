import { skills } from "@/lib/skills";
import { ChevronDown, Pause, Play } from "lucide-react";

function Tile({ item: [name, icon] }) {
  return (
    <span className="skill">
      <svg width="24" height="24" aria-hidden="true">
        <use
          href={
            (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/skills.svg#" + icon
          }
        />
      </svg>
      {name}
    </span>
  );
}

export function SkillBackdrop() {
  return (
    <div className="skill-wall" aria-hidden="true">
      {skills.map(([name, items], i) => (
        <div
          className="skill-track"
          key={name}
          style={{ "--speed": 65 + i * 5 + "s", "--offset": -i * 12 + "s" }}
        >
          {[0, 1].map((copy) => (
            <div className="skill-strip" key={copy}>
              {items.map((item) => (
                <Tile item={item} key={item[0]} />
              ))}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export function SkillList() {
  return (
    <div className="skill-index">
      <details>
        <summary>
          All skills{" "}
          <span>{skills.reduce((n, group) => n + group[1].length, 0)}</span>
          <ChevronDown size={16} />
        </summary>
        <div className="skill-catalog">
          {skills.map(([name, items]) => (
            <div key={name}>
              <h3>{name}</h3>
              <div>
                {items.map((item) => (
                  <Tile key={item[0]} item={item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </details>
      <label className="motion-toggle" title="Pause or resume scrolling skills">
        <input type="checkbox" aria-label="Pause scrolling skills" />
        <Pause size={14} />
        <Play size={14} />
      </label>
    </div>
  );
}
