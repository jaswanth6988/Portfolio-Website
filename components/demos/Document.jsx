import { memo } from "react";
import {
  FileText,
  Search,
  Sparkles,
  ArrowUp,
  BookOpen,
  Check,
} from "lucide-react";

export const questions = [
  [
    "What is the exterior frame made of?",
    "Recycled aluminium",
    "Exterior frame",
  ],
  ["Which material covers the roof?", "Tempered glass", "Roof panels"],
  ["What flooring was installed?", "White oak", "Flooring"],
];

// An axonometric detail drawn directly on the sample report.
const Pavilion = memo(function Pavilion({ highlight }) {
  return (
    <svg
      className="pavilion"
      viewBox="0 0 300 109"
      fill="none"
      stroke="#587291"
      strokeWidth=".9"
      strokeLinejoin="round"
    >
      <path fill="#dbe4f2" stroke="none" d="M21 77 176 36 284 61 121 108Z" />
      <path
        fill={highlight === 2 ? "#ffd76f" : "#f8f4eb"}
        d="M36 71 174 33 262 56 124 96Z"
      />
      <path fill="#dbeafa" fillOpacity=".86" d="M125 92V49L247 16V59Z" />
      <path fill="#b7d3ed" fillOpacity=".86" d="M54 72V29L125 49V92Z" />
      <g
        stroke={highlight === 0 ? "#1e54bf" : "#587291"}
        strokeWidth={highlight === 0 ? 2 : 1}
      >
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} d={`M${125 + i * 15.25} ${49 - i * 4.125}v43`} />
        ))}
        {Array.from({ length: 5 }, (_, i) => (
          <path key={i} d={`M${54 + i * 14.2} ${29 + i * 4}v43`} />
        ))}
        <path d="M54 42 125 62 247 29M54 69 125 89 247 56" />
      </g>
      <path
        fill={highlight === 1 ? "#ffe58a" : "#eff6ff"}
        d="M40 29 179 1 260 15 125 51Z"
      />
      {Array.from({ length: 9 }, (_, i) => (
        <path
          key={i}
          d={`M${40 + i * 15.44} ${29 - i * 3.11}L${125 + i * 15} ${51 - i * 4}`}
        />
      ))}
      <path d="M82 40 220 8M40 29v4l85 22 135-36v-4L125 51Z" fill="#f0f5ff" />
      <path strokeDasharray="3 3" d="M34 31H8V76H44M260 20h24v39h-30" />
    </svg>
  );
});
export default function Document({ step, elapsed, choice }) {
  const [question, answer] = questions[choice];
  return (
    <div className="reading">
      <div className="report">
        <small>
          <FileText /> Pavilion study.pdf
        </small>
        <div className="paper">
          <b>04 &nbsp; / &nbsp; Materials</b>
          <Pavilion highlight={step >= 2 ? choice : -1} />
          {questions.map(([, material, label], i) => (
            <div
              key={label}
              className={step >= 2 && i === choice ? "evidence" : ""}
            >
              <span>{label}</span>
              <b>{material}</b>
            </div>
          ))}
          <small>
            Field report <span>18</span>
          </small>
        </div>
      </div>
      <div className="research">
        <small>
          <Sparkles /> Ask the report
        </small>
        {step === 0 ? (
          <div className="indexer">
            <BookOpen />
            <b>{elapsed >= 3200 ? "Ready to search" : "Indexing report…"}</b>
            <div>
              <i />
            </div>
            <span>
              {Math.min(24, 1 + Math.floor(elapsed / 138))} / 24 pages
            </span>
          </div>
        ) : (
          <>
            <div className="question">
              {step === 1
                ? question.slice(0, 1 + Math.floor(elapsed / 65))
                : question}
            </div>
            {step === 1 && elapsed > 2500 && (
              <small className="cue">
                <Search /> Searching 24 pages
              </small>
            )}
            {step >= 2 && (
              <small className="found">
                <Check /> Source found · p. 18
              </small>
            )}
            {step === 3 && (
              <div className="reply cue">
                <b>{answer}.</b>
                <span>
                  <BookOpen /> Page 18 · Materials
                </span>
              </div>
            )}
          </>
        )}
        <div className="ask-field">
          Ask a question <ArrowUp />
        </div>
      </div>
    </div>
  );
}
