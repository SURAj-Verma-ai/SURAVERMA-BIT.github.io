import { useState } from "react";

/** What a person sees before a connector changes anything: the card XOS1 shows for the example's "Add a book". */
export default function ApprovalCard() {
  const [answer, setAnswer] = useState("");
  return (
    <aside className="dx-card" aria-label="The approval card a person sees in XOS1">
      <header>
        <span className="dx-card-mark" aria-hidden="true">L</span>
        <span><strong>Local server</strong><small>wants your OK</small></span>
        {!answer && <i aria-hidden="true" />}
      </header>
      <p className="dx-card-title">Add a book</p>
      <dl><dt>Title</dt><dd>Emma</dd></dl>
      {answer
        ? <div className="dx-card-done" role="status">
            <span>{answer}</span><button type="button" onClick={() => setAnswer("")}>Show again</button>
          </div>
        : <div className="dx-card-actions">
            <button type="button" onClick={() => setAnswer("Nothing was changed.")}>Don’t Allow</button>
            <button type="button" onClick={() => setAnswer("Done in Local server.")}>Allow</button>
          </div>}
    </aside>
  );
}
