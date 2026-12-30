import { memo } from "react";
import {
  AudioLines,
  Phone,
  Languages,
  Check,
  CalendarDays,
  MessageCircle,
  Mic,
} from "lucide-react";
import { chapter } from "@/lib/work";

// Two banks of fine lines, out of phase, with tapered ends.
const ribbons = Array.from({ length: 32 }, (_, i) => {
  const t = i / 31;
  const path = Array.from({ length: 101 }, (_, n) => {
    const x = n / 100;
    const y =
      Math.sin(x * Math.PI) *
      (Math.sin(x * 10 - t * 3.8) * 32 +
        Math.cos(x * 18 + t * 5.4) * 18 +
        Math.sin(x * 5 + t * 3) * 21);
    return (n ? "L" : "M") + n * 3 + " " + (80 + y).toFixed(1);
  }).join("");
  return (
    <path
      key={i}
      d={path}
      stroke={i < 16 ? "#8eefff" : "#f8daff"}
      opacity={0.36 + Math.abs(t - 0.5) * 0.7}
      style={{ "--phase": -i * 49 + "ms" }}
    />
  );
});
const Wave = memo(function Wave() {
  return (
    <svg
      className="ribbons"
      viewBox="0 0 300 160"
      fill="none"
      preserveAspectRatio="none"
    >
      {ribbons}
    </svg>
  );
});

export default function Voice({ step, elapsed, choice, project }) {
  const time = project.choices[choice];
  const seconds = Math.min(15, Math.floor((step * chapter + elapsed) / 1000));
  const messages = [
    <>
      <span lang="te">నమస్తే!</span> How can I help?
    </>,
    <>
      <span lang="te">రేపు {choice + 3} గంటలకు డెమో కావాలి.</span>
      <small>Demo tomorrow at {time}.</small>
    </>,
    <>Tomorrow at {time}. Send details on WhatsApp?</>,
    <>Yes, please.</>,
  ];
  return (
    <>
      <div className="call-grid">
        <div className="call-panel">
          <small>
            <Phone /> {step === 3 ? "Call ended" : "Demo call"}
          </small>
          <Wave />
          <div className="call-clock">
            00:{String(seconds).padStart(2, "0")}
          </div>
          <span>
            <Languages /> Telugu + English
          </span>
          {step === 3 && (
            <div className="draft cue">
              <small>
                <MessageCircle /> WhatsApp draft
              </small>
              <div>
                Thanks for calling! Your demo is set for tomorrow at{" "}
                <b>{time}</b>.
              </div>
              <span>
                <CalendarDays /> Tomorrow · {time}
              </span>
            </div>
          )}
        </div>
        <div className="transcript">
          <small>
            <AudioLines /> Transcript
          </small>
          {messages.slice(0, step + 1).map((msg, i) => (
            <div key={i} className={"bubble " + (i === step ? "cue" : "")}>
              {msg}
            </div>
          ))}
          {step < 3 && (
            <span className="listening">
              <i />
              <i />
              <i />
            </span>
          )}
        </div>
      </div>
      <div className="call-foot">
        {step === 3 ? <Check /> : <Mic />}
        {
          [
            "Listening for a request",
            "Demo requested",
            "Awaiting confirmation",
            "Ready for review",
          ][step]
        }
        {step > 0 && (
          <span className={step === 1 ? "cue" : ""}>
            <CalendarDays />
            Tomorrow · {time}
          </span>
        )}
      </div>
    </>
  );
}
