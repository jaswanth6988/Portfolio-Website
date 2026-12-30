export const chapter = 4700;
export const duration = 4 * chapter;

export const work = [
  {
    id: "relay",
    name: "RelayyDesk",
    kind: "Voice AI",
    stack: "React · FastAPI · PostgreSQL",
    summary: "A multilingual voice agent that turns calls into follow-ups.",
    detail:
      "The operator can compare a draft with the original call before sending it. Change the requested time to see how it carries through from Telugu to English.",
    scenes: [
      [
        "Answer the call",
        "The agent greets a caller in Telugu and asks how it can help.",
      ],
      [
        "Catch the request",
        "The caller asks for a demo tomorrow at 3 pm. The original Telugu stays in the transcript.",
      ],
      [
        "Confirm the details",
        "The agent repeats the time and asks for permission to follow up on WhatsApp.",
      ],
      [
        "Review the draft",
        "The caller agrees. An operator can now check the message against the transcript before sending it.",
      ],
    ],
    prompt: "When should the demo start?",
    choices: ["3:00 pm", "4:00 pm", "5:00 pm"],
  },
  {
    id: "algo",
    name: "AlgoBot",
    kind: "Market research",
    repo: "AlgoBot",
    stack: "Python · C++ · Node.js",
    summary: "A paper-trading desk for replaying NIFTY futures and options.",
    detail:
      "Change the level to compare signal times on the same synthetic price series. The paper journal separates the signal from the next candle’s open. No orders are placed.",
    scenes: [
      [
        "Replay the market",
        "Watch one-minute NIFTY candles form against a threshold of 22,400 in a simulated session.",
      ],
      [
        "Detect a breakout",
        "At 09:37 the first candle closes above the threshold. A signal is logged, with no order placed.",
      ],
      [
        "Log a paper entry",
        "The simulated entry uses the next candle’s opening price at 09:38.",
      ],
      [
        "Inspect the journal",
        "At 10:04 the replay ends. Compare the first crossing, paper entry and session close.",
      ],
    ],
    prompt: "Set a price threshold",
    choices: ["22,400", "22,350", "22,450"],
  },
  {
    id: "job",
    name: "OneJob",
    kind: "Job search",
    repo: "OneJob",
    stack: "React · FastAPI · MongoDB",
    summary: "A job search workspace that keeps applications in one place.",
    detail:
      "Choose an opening to preview its application history. The tracker records updates manually, so it works even when applications happen on different employer websites.",
    scenes: [
      [
        "Find remote work",
        "Search for engineering roles and narrow the results to remote positions.",
      ],
      [
        "Compare the roles",
        "Scan each team’s tech stack. Forma is looking for experience with React and Python.",
      ],
      [
        "Save a shortlist",
        "Bookmark the product engineer opening. The role is now in the tracker.",
      ],
      [
        "Track the application",
        "After applying on Forma’s site, mark the role as applied. The tracker keeps both dates.",
      ],
    ],
    prompt: "Open an application history",
    choices: ["Product Engineer", "Frontend Engineer", "Data Engineer"],
  },
  {
    id: "query",
    name: "Contextual",
    kind: "Document search",
    repo: "Contextual-Query-Engine-RAG-",
    stack: "React · Python · pgvector",
    summary: "A PDF search engine that links answers to the source page.",
    detail:
      "Pick a question about this sample building report. Compare the answer with the highlighted line on the page, without leaving the document.",
    scenes: [
      [
        "Index the report",
        "The library splits a building report into searchable passages and preserves the page numbers.",
      ],
      [
        "Ask in plain English",
        "A reader wants to know what the exterior frame is made of.",
      ],
      [
        "Locate the evidence",
        "The search finds the material specification on page 18 and highlights the relevant line.",
      ],
      [
        "Verify the answer",
        "The answer cites page 18. Read the highlighted text to confirm it says recycled aluminium.",
      ],
    ],
    prompt: "Ask the report about…",
    choices: ["Exterior frame", "Roof panels", "Flooring"],
  },
];
