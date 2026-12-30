import { memo } from "react";
import { Radio, ArrowUpRight, Flag } from "lucide-react";

const closes = [
  22020, 21995, 22080, 22060, 22170, 22110, 22185, 22240, 22225, 22300, 22255,
  22305, 22190, 22180, 22100, 22195, 22220, 22305, 22280, 22340, 22380, 22315,
  22295, 22415, 22375, 22440, 22460, 22420, 22380, 22400, 22350, 22360, 22405,
  22435, 22470, 22455, 22525, 22505, 22545, 22495, 22435, 22460, 22480, 22445,
  22410, 22360, 22390, 22465, 22435, 22500, 22510,
];
const format = new Intl.NumberFormat("en-US");
const display = (n) => format.format(n);
function stamp(i) {
  const minutes = 15 + i;
  return minutes < 60
    ? "09:" + minutes
    : "10:" + String(minutes - 60).padStart(2, "0");
}
const x = (i) => 10 + i * 11.5;
const y = (price) => 24 + (22550 - price) * 0.23;
const candles = closes.slice(1).map((close, i) => {
  const open = closes[i],
    color = close > open ? "#45eac0" : "#ff7986";
  const top = Math.min(y(open), y(close)),
    bottom = Math.max(y(open), y(close));
  return (
    <g key={i} transform={"translate(" + x(i) + " 0)"} fill={color}>
      <path
        d={"M0 " + (top - 4 - (i % 6)) + "V" + (bottom + 5 + (i % 7))}
        stroke={color}
        strokeWidth="1.4"
      />
      <rect
        x="-3.6"
        width="7.2"
        y={top}
        height={Math.max(1, bottom - top)}
        rx="1"
      />
      <rect
        x="-3.6"
        width="7.2"
        y={201 - ((i * 31) % 19) - Math.abs(close - open) * 0.1}
        height={4 + ((i * 31) % 19) + Math.abs(close - open) * 0.1}
        opacity=".32"
      />
    </g>
  );
});

const Chart = memo(function Chart({ last, threshold, crossing }) {
  const current = y(closes[last + 1]),
    point = x(last);
  return (
    <svg viewBox="0 0 660 230" className="plot">
      {[22000, 22200, 22400, 22600].map((price) => (
        <g key={price}>
          <path d={"M0 " + y(price) + "H585"} stroke="#213542" />
          {Math.abs(y(price) - current) > 18 &&
            Math.abs(price - threshold) > 65 && (
              <text x="590" y={y(price) + 5}>
                {display(price)}
              </text>
            )}
        </g>
      ))}
      {[0, 15, 30, 45].map((i) => (
        <g key={i}>
          <path d={"M" + x(i) + " 6V205"} stroke="#213542" />
          <text x={x(i) - 7} y="226">
            {stamp(i)}
          </text>
        </g>
      ))}
      <path
        d={"M0 " + y(threshold) + "H585"}
        stroke="#fbd07e"
        strokeDasharray="5 5"
        strokeWidth="1.5"
      />
      <text x="8" y={y(threshold) - 7} style={{ fill: "#ffce74" }}>
        Level {display(threshold)}
      </text>
      {candles.slice(0, last + 1)}
      <path
        d={"M" + point + " 8V205M" + point + " " + current + "H589"}
        stroke="#89ffd9"
        strokeDasharray="2 3"
        opacity=".72"
      />
      <g transform={"translate(589 " + current + ")"}>
        <rect y="-11" width="71" height="22" rx="4" fill="#52f5c6" />
        <text x="3" y="5" style={{ fill: "#08241f", fontWeight: 700 }}>
          {display(closes[last + 1])}
        </text>
      </g>
      {last >= crossing && (
        <g
          transform={
            "translate(" + x(crossing) + " " + y(closes[crossing + 1]) + ")"
          }
        >
          <circle r="10" fill="#ffcd6622" stroke="#ffce74" strokeWidth="2" />
          <circle className="ping" r="11" stroke="#ffce74" fill="none" />
          <path d="M-8 -8l-18 -17h-8" fill="none" stroke="#ffce74" />
          <rect x="-111" y="-36" rx="5" width="79" height="23" fill="#ffce74" />
          <text x="-100" y="-20" style={{ fill: "#301d03", fontWeight: 700 }}>
            Signal
          </text>
        </g>
      )}
      {last > crossing && (
        <g
          transform={
            "translate(" +
            x(crossing + 1) +
            " " +
            (y(closes[crossing + 1]) + 32) +
            ")"
          }
        >
          <path d="M0 0l-7 11H7Z" fill="#89bdff" />
          <text x="-21" y="29" style={{ fill: "#a8d1ff" }}>
            Entry
          </text>
        </g>
      )}
      {last === 49 && (
        <circle
          cx={point}
          cy={current}
          r="7"
          stroke="white"
          fill="#0b1824"
          strokeWidth="2"
        />
      )}
    </svg>
  );
});
export function signalSummary(level) {
  const i = closes
    .slice(1)
    .findIndex((price) => price > Number(level.replace(",", "")));
  return (
    "Signal at " +
    stamp(i) +
    ", paper entry at " +
    stamp(i + 1) +
    ", close at 10:04."
  );
}
export default function Market({ step, elapsed, project, choice }) {
  const threshold = Number(project.choices[choice].replace(",", ""));
  const crossing = closes.slice(1).findIndex((price) => price > threshold);
  const last = [
    Math.min(21, 5 + Math.floor(elapsed / 235)),
    22,
    Math.min(34, 23 + Math.floor(elapsed / 320)),
    Math.min(49, 35 + Math.floor(elapsed / 197)),
  ][step];
  return (
    <>
      <div className="instrument">
        <b>NIFTY 50</b>
        <span>1 min</span>
        <strong>{display(closes[last + 1])}</strong>
        <time>{stamp(last)}</time>
      </div>
      <Chart last={last} threshold={threshold} crossing={crossing} />
      {step === 1 && (
        <div className="signal-card cue">
          <small>
            <Radio /> Threshold crossed
          </small>
          <strong>{display(closes[crossing + 1])}</strong>
          <span>+{closes[crossing + 1] - threshold} above level</span>
        </div>
      )}
      <div className="journal">
        {[
          [Radio, "Signal", crossing],
          [ArrowUpRight, "Entry", crossing + 1],
          [Flag, "Close", 49],
        ].map(([Icon, label, i]) => (
          <div key={label} className={last >= i ? "logged" : ""}>
            <Icon />
            {label}
            <time>{last >= i ? stamp(i) : "– –"}</time>
          </div>
        ))}
      </div>
    </>
  );
}
