export const work = [
  {
    id: "relay",
    name: "RelayyDesk",
    kind: "Voice AI",
    stack: "React · FastAPI · PostgreSQL",
    summary: "A multilingual voice agent that turns calls into follow-ups.",
    detail:
      "A caller can switch languages or change their mind halfway through a call. This prototype keeps the transcript and the next action side by side so an operator can check both before sending a message.",
    scenes: [
      [
        "Start a call",
        "A customer calls to arrange a product walkthrough. The agent opens in Telugu.",
      ],
      [
        "Capture a request",
        "The caller asks for a demo tomorrow at 3 pm. The transcript keeps the original wording.",
      ],
      [
        "Confirm the time",
        "The agent repeats the time and asks whether to send the details on WhatsApp.",
      ],
      [
        "Review the follow-up",
        "The caller agrees. A draft with the confirmed time is ready for review.",
      ],
    ],
  },
  {
    id: "algo",
    name: "AlgoBot",
    kind: "Market research",
    repo: "AlgoBot",
    stack: "Python · C++ · Node.js",
    summary: "A paper-trading desk for replaying NIFTY futures and options.",
    detail:
      "A signal can look convincing until execution costs enter the picture. The desk pairs a price replay with a paper journal so I can trace what triggered each decision. This example uses synthetic prices and places no orders.",
    scenes: [
      [
        "Load a session",
        "Start a simulated NIFTY session. The dotted line marks a sample price threshold.",
      ],
      [
        "Spot the crossing",
        "The replay flags the first close above the threshold for review.",
      ],
      [
        "Record a paper entry",
        "The journal records a simulated entry on the next bar, separate from the signal.",
      ],
      [
        "Close the replay",
        "The session ends. Entry and exit markers stay on the chart for comparison.",
      ],
    ],
  },
  {
    id: "job",
    name: "OneJob",
    kind: "Job search",
    repo: "OneJob",
    stack: "React · FastAPI · MongoDB",
    summary: "A job search workspace that keeps applications in one place.",
    detail:
      "I wanted to find a role, save it and remember what happened next without maintaining a separate spreadsheet. Search, bookmarks and manual tracking work even without an AI provider.",
    scenes: [
      ["Set a target", "Search for engineering roles in Hyderabad."],
      [
        "Compare results",
        "Review the location and skills for each opening before leaving the search page.",
      ],
      [
        "Save an opening",
        "Bookmark the product engineer role for a closer look.",
      ],
      [
        "Track progress",
        "After applying on the employer’s site, mark the saved opening as applied.",
      ],
    ],
  },
  {
    id: "query",
    name: "Contextual",
    kind: "Document search",
    repo: "Contextual-Query-Engine-RAG-",
    stack: "React · Python · pgvector",
    summary: "A PDF search engine that links answers to the source page.",
    detail:
      "An answer is only useful if a reader can check it. The workspace keeps the document in view and highlights the passage behind each citation. This walkthrough uses a fictional field report.",
    scenes: [
      [
        "Index a document",
        "Split a short field report into searchable passages with page references.",
      ],
      [
        "Ask a question",
        "Ask which material the team used for the exterior frame.",
      ],
      [
        "Retrieve evidence",
        "Find the relevant passage on page 18 and highlight the source sentence.",
      ],
      [
        "Check the answer",
        "Read the answer alongside its citation and compare it with the original text.",
      ],
    ],
  },
];
