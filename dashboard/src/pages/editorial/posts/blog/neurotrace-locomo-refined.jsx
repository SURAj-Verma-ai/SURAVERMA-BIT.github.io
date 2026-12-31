import "./neurotrace-locomo.css";

const LEADERBOARD = [
  { name: "XOS1 NeuroTrace", note: "DeepSeek-V4.1-Flash answers · submitted for maintainer verification", score: 82.71, tone: "win" },
  { name: "MemoraX AI", note: "Answer model not stated", score: 82.65, tone: "peer" },
  { name: "MemOS", note: "GPT-4o mini answers", score: 63.6, tone: "peer" },
  { name: "MemPalace", note: "GPT-4o mini answers", score: 58.68, tone: "peer" },
  { name: "EverMemOS", note: "GPT-4o mini answers", score: 58.25, tone: "peer" },
  { name: "Mem0", note: "GPT-4o mini answers", score: 48.91, tone: "peer" },
];

const DROPS = [
  { name: "XOS1 NeuroTrace", original: "89.58%", refined: "82.71%", drop: "6.87", win: true },
  { name: "MemOS", original: "80.90%", refined: "63.60%", drop: "17.30" },
  { name: "MemPalace", original: "74.46%", refined: "58.68%", drop: "15.78" },
  { name: "Mem0", original: "64.47%", refined: "48.91%", drop: "15.56" },
  { name: "EverMemOS", original: "80.32%", refined: "58.25%", drop: "22.07" },
];

const CATEGORIES = [
  { name: "Category 1 (multi-hop)", n: 213, score: "76.53%" },
  { name: "Category 2 (temporal)", n: 299, score: "84.95%", best: true },
  { name: "Category 3 (open-domain)", n: 68, score: "69.12%" },
  { name: "Category 4 (single-hop)", n: 802, score: "84.66%" },
  { name: "Text-only questions", n: 861, score: "83.16%" },
  { name: "Questions with an image in the evidence", n: 521, score: "81.96%" },
  { name: "All questions", n: 1382, score: "82.71%", summary: true },
];

const CONVERSATIONS = [
  { conv: 0, speakers: "Caroline and Melanie", n: 138, score: "81.9%" },
  { conv: 1, speakers: "Jon and Gina", n: 72, score: "80.6%" },
  { conv: 2, speakers: "John and Maria", n: 136, score: "90.4%", best: true },
  { conv: 3, speakers: "Joanna and Nate", n: 179, score: "81.0%" },
  { conv: 4, speakers: "Tim and John", n: 162, score: "80.9%" },
  { conv: 5, speakers: "Audrey and Andrew", n: 114, score: "81.6%" },
  { conv: 6, speakers: "James and John", n: 137, score: "86.1%" },
  { conv: 7, speakers: "Deborah and Jolene", n: 165, score: "81.2%" },
  { conv: 8, speakers: "Evan and Sam", n: 135, score: "77.0%" },
  { conv: 9, speakers: "Calvin and Dave", n: 144, score: "86.1%" },
];

const PROTOCOL = [
  ["Benchmark", "LoCoMo-Refined, all ten conversations, all 1,382 questions, repository commit 8870911"],
  ["Judge", "The official judge, Qwen3-14B with the refined prompt, temperature 0 and thinking off"],
  ["Code", "The repository's own evaluator and summary scripts, used without changes"],
  ["Answers", "1,359 questions are identical to the original LoCoMo questions and use the answers from the LoCoMo evaluation. The 23 questions reworded by the maintainers were answered from the same memories with the same prompt and model"],
  ["Answer model", "DeepSeek-V4.1-Flash. The systems listed by the maintainers used GPT-4o mini, except MemoraX AI, whose answer model is not stated"],
  ["Configuration", "The memories and settings of the LoCoMo evaluation, with no changes for this benchmark"],
  ["Repeatability", "All answers were graded twice. Both passes scored 82.71% and agreed on 1,380 of 1,382 verdicts"],
  ["Judge hosting", "DeepInfra, with the same model, prompt and settings as the maintainers"],
  ["Confidence interval", "About ±2.0 points at 95%"],
  ["Verification", "Predictions submitted to the LoCoMo-Refined maintainers"],
];

const SAME_MODEL = [
  { name: "XOS1 NeuroTrace", note: "GPT-4o mini answers · same memories, prompt and judge", score: 70.91, tone: "win" },
  { name: "MemOS", note: "GPT-4o mini answers", score: 63.6, tone: "peer" },
  { name: "MemPalace", note: "GPT-4o mini answers", score: 58.68, tone: "peer" },
  { name: "EverMemOS", note: "GPT-4o mini answers", score: 58.25, tone: "peer" },
  { name: "Mem0", note: "GPT-4o mini answers", score: 48.91, tone: "peer" },
];

const MODEL_SPLIT = [
  { name: "Category 1 (multi-hop)", n: 213, flash: "76.53%", mini: "55.87%", best: "flash" },
  { name: "Category 2 (temporal)", n: 299, flash: "84.95%", mini: "67.56%", best: "flash" },
  { name: "Category 3 (open-domain)", n: 68, flash: "69.12%", mini: "58.82%", best: "flash" },
  { name: "Category 4 (single-hop)", n: 802, flash: "84.66%", mini: "77.18%", best: "flash" },
  { name: "All questions", n: 1382, flash: "82.71%", mini: "70.91%", best: "flash", summary: true },
];

export default function NeuroTraceLoCoMoRefined() {
  return (
    <div className="ab-frame nt-report">
      <section className="nt-intro-split" aria-labelledby="nt-r-thesis">
        <div>
          <p className="ab-label">Benchmark report</p>
          <p className="nt-pull-statement" id="nt-r-thesis">
            LoCoMo-Refined applies corrected questions and a stricter judge to the LoCoMo memory benchmark.
          </p>
        </div>

        <div className="nt-prose">
          <p>
            LoCoMo-Refined is a revised edition of LoCoMo, a public benchmark for long-term conversational memory. Its
            maintainers corrected 337 questions and introduced a judge that agrees with human annotators 86.33% of the
            time, compared with 43.67% for the original judge.
          </p>
          <p>
            XOS1 NeuroTrace scored 82.71% across all 1,382 questions, level with MemoraX AI, the highest entry on the
            public leaderboard at 82.65%. The other listed systems score between 48.91% and 63.60%.
          </p>
          <p>
            The evaluation used the official judge and the repository&rsquo;s own code, together with the memories built for
            the{" "}
            <a href="/blog/neurotrace-locomo-benchmark/">LoCoMo evaluation</a>, where NeuroTrace scored 89.4%. All answers
            and verdicts are published with this report and have been submitted to the maintainers for verification.
          </p>
        </div>
      </section>

      <section className="nt-metrics-band" aria-label="Main results">
        <div className="nt-metric is-accent">
          <p className="nt-metric-num">82.71%</p>
          <p className="nt-metric-title">LoCoMo-Refined Overall</p>
          <p className="nt-metric-note">All 1,382 questions. Text-only questions: 83.16%.</p>
        </div>
        <div className="nt-metric">
          <p className="nt-metric-num">+33.8</p>
          <p className="nt-metric-title">Points Above Mem0</p>
          <p className="nt-metric-note">Mem0 is listed at 48.91%.</p>
        </div>
        <div className="nt-metric">
          <p className="nt-metric-num">6.87</p>
          <p className="nt-metric-title">Points Below the Original Judge</p>
          <p className="nt-metric-note">Other listed systems: 15.56 to 22.07.</p>
        </div>
        <div className="nt-metric">
          <p className="nt-metric-num">70.91%</p>
          <p className="nt-metric-title">With GPT-4o Mini</p>
          <p className="nt-metric-note">The answer model used by four of the listed systems.</p>
        </div>
      </section>

      <section className="nt-section is-first" aria-labelledby="nt-r-board">
        <div className="nt-section-head">
          <div>
            <p className="ab-label">Overall results</p>
            <h2 id="nt-r-board">Comparison With Listed Systems</h2>
          </div>
          <p className="nt-section-note">
            Scores for other systems are those listed in the{" "}
            <a href="https://github.com/mem-eval-suite/LoCoMo_refined" target="_blank" rel="noopener noreferrer">
              LoCoMo-Refined repository
            </a>
            . The difference of 0.06 points between NeuroTrace and MemoraX AI is within the confidence interval, and the two
            results are level.
          </p>
        </div>

        <div className="nt-leaderboard" role="img" aria-label="LoCoMo-Refined leaderboard: NeuroTrace 82.71%, MemoraX 82.65%, MemOS 63.6%, MemPalace 58.68%, EverMemOS 58.25%, Mem0 48.91%">
          {LEADERBOARD.map((row) => (
            <div className={`nt-bar-row is-${row.tone}`} key={row.name}>
              <div className="nt-bar-name">
                {row.name}
                <span>{row.note}</span>
              </div>
              <div className="nt-bar-track">
                <div className="nt-bar-fill" style={{ width: `${row.score}%` }} />
              </div>
              <div className="nt-bar-score">{row.score.toFixed(2)}%</div>
            </div>
          ))}
        </div>
      </section>

      <section className="nt-section" aria-labelledby="nt-r-same">
        <div className="nt-section-head">
          <div>
            <p className="ab-label">Matched answer model</p>
            <h2 id="nt-r-same">Results With GPT-4o Mini</h2>
          </div>
          <p className="nt-section-note">
            Four of the listed systems used GPT-4o mini as the answer model. This section compares them with NeuroTrace
            using the same answer model. The memories, answer prompt and judge are those of the main evaluation.
          </p>
        </div>

        <div className="nt-leaderboard" role="img" aria-label="LoCoMo-Refined with GPT-4o mini answers: NeuroTrace 70.91%, MemOS 63.6%, MemPalace 58.68%, EverMemOS 58.25%, Mem0 48.91%">
          {SAME_MODEL.map((row) => (
            <div className={`nt-bar-row is-${row.tone}`} key={row.name}>
              <div className="nt-bar-name">
                {row.name}
                <span>{row.note}</span>
              </div>
              <div className="nt-bar-track">
                <div className="nt-bar-fill" style={{ width: `${row.score}%` }} />
              </div>
              <div className="nt-bar-score">{row.score.toFixed(2)}%</div>
            </div>
          ))}
        </div>

        <div className="nt-table-wrap">
          <table className="nt-table">
            <thead>
              <tr>
                <th>Question type</th>
                <th>Questions</th>
                <th>DeepSeek-V4.1-Flash</th>
                <th>GPT-4o mini</th>
              </tr>
            </thead>
            <tbody>
              {MODEL_SPLIT.map((r) => (
                <tr className={r.summary ? "is-summary" : ""} key={r.name}>
                  <td>{r.summary ? <strong>{r.name}</strong> : r.name}</td>
                  <td>{r.n.toLocaleString()}</td>
                  <td className={r.best === "flash" ? "is-best" : ""}>{r.flash}</td>
                  <td className={r.best === "mini" ? "is-best" : ""}>{r.mini}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="nt-prose" style={{ marginTop: "40px" }}>
          <p>
            With GPT-4o mini, NeuroTrace scored 7.3 points above MemOS and 22 points above Mem0. The run was graded once
            with the official judge.
          </p>
          <p>
            Both NeuroTrace runs supplied the same memories for every question, so the 11.8 points between them are
            attributable to the answer model. On the 1,103 questions where the supplied memories contained most of the words
            of the reference answer, DeepSeek-V4.1-Flash answered 89.8% correctly and GPT-4o mini 78.5%.
          </p>
        </div>
      </section>

      <section className="nt-section" aria-labelledby="nt-r-hard">
        <div className="nt-section-head">
          <div>
            <p className="ab-label">The benchmark</p>
            <h2 id="nt-r-hard">How the Refined Judge Differs</h2>
          </div>
          <p className="nt-section-note">
            The original judge accepts answers that address the correct topic. The refined judge also requires the correct
            level of detail and a complete answer.
          </p>
        </div>

        <div className="nt-table-wrap">
          <table className="nt-table is-facts">
            <tbody>
              <tr><td>Dates</td><td>The answer must be given in the unit requested. A day is not accepted where the answer is a month, and a calculated date is not accepted where the answer is "the week before 9 June".</td></tr>
              <tr><td>Lists</td><td>Every item must be present, and additional items are generally marked incorrect.</td></tr>
              <tr><td>Questions</td><td>337 questions were corrected for ambiguous wording, reversed subjects and dates that did not match the conversations.</td></tr>
              <tr><td>Human agreement</td><td>86.33% agreement with five human annotators on 300 samples, against 43.67% for the original judge.</td></tr>
            </tbody>
          </table>
        </div>

        <div className="nt-table-wrap">
          <table className="nt-table">
            <thead>
              <tr>
                <th>System</th>
                <th>Original judge</th>
                <th>Refined judge</th>
                <th>Difference in points</th>
              </tr>
            </thead>
            <tbody>
              {DROPS.map((r) => (
                <tr className={r.win ? "is-summary" : ""} key={r.name}>
                  <td>{r.win ? <strong>{r.name}</strong> : r.name}</td>
                  <td className={r.win ? "is-best" : ""}>{r.original}</td>
                  <td className={r.win ? "is-best" : ""}>{r.refined}</td>
                  <td className={r.win ? "is-best" : ""}>{r.drop}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="nt-section-note" style={{ marginTop: "28px" }}>
          For other systems, the original-judge score is the refined score plus the difference listed by the maintainers.
          For NeuroTrace, the same answers were graded with the repository&rsquo;s original-judge prompt on the same
          Qwen3-14B model.
        </p>
      </section>

      <section className="nt-section" aria-labelledby="nt-r-twice">
        <div className="nt-section-head">
          <div>
            <p className="ab-label">Detailed results</p>
            <h2 id="nt-r-twice">Results by Question Type and Conversation</h2>
          </div>
          <p className="nt-section-note">
            All results in this section use the refined judge and DeepSeek-V4.1-Flash. NeuroTrace scored 77% or higher on
            every conversation.
          </p>
        </div>

        <div className="nt-table-wrap">
          <table className="nt-table">
            <thead>
              <tr>
                <th>Question type</th>
                <th>Questions</th>
                <th>Refined judge</th>
              </tr>
            </thead>
            <tbody>
              {CATEGORIES.map((r) => (
                <tr className={r.summary ? "is-summary" : ""} key={r.name}>
                  <td>{r.summary ? <strong>{r.name}</strong> : r.name}</td>
                  <td>{r.n.toLocaleString()}</td>
                  <td className={r.best ? "is-best" : ""}>{r.score}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="nt-table-wrap">
          <table className="nt-table">
            <thead>
              <tr>
                <th>Conversation</th>
                <th>Speakers</th>
                <th>Questions</th>
                <th>Refined judge</th>
              </tr>
            </thead>
            <tbody>
              {CONVERSATIONS.map((r) => (
                <tr className={r.best ? "is-summary" : ""} key={r.conv}>
                  <td>{r.conv}</td>
                  <td>{r.speakers}</td>
                  <td>{r.n}</td>
                  <td className={r.best ? "is-best" : ""}>{r.score}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="nt-section" aria-labelledby="nt-r-method">
        <div className="nt-section-head">
          <div>
            <p className="ab-label">Method</p>
            <h2 id="nt-r-method">Evaluation Method</h2>
          </div>
          <p className="nt-section-note">
            All 1,382 questions were graded. On request, XiteAI will repeat the evaluation under independent supervision.
          </p>
        </div>

        <div className="nt-table-wrap">
          <table className="nt-table is-facts">
            <tbody>
              {PROTOCOL.map(([k, v]) => (
                <tr key={k}><td>{k}</td><td>{v}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="nt-section" aria-labelledby="nt-r-cost">
        <div className="nt-section-head">
          <div>
            <p className="ab-label">Efficiency</p>
            <h2 id="nt-r-cost">Context Size and Recall Time</h2>
          </div>
          <p className="nt-section-note">
            Measured in the LoCoMo evaluation, which used the same memories. The token count is the context supplied to
            the answer model for each question. Recall time covers the complete search.
          </p>
        </div>

        <div className="nt-table-wrap">
          <table className="nt-table is-facts">
            <tbody>
              <tr><td>Tokens per question</td><td><strong>3,169</strong> on average · 2,874 median · 4,879 at the 90th percentile</td></tr>
              <tr><td>Full conversation</td><td>22,366 tokens on average</td></tr>
              <tr><td>Recall time</td><td><strong>82 ms</strong> median, on a CPU, without model calls</td></tr>
              <tr><td>Mem0</td><td>6,956 tokens per question on average, as published by Mem0 for the original LoCoMo</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="nt-section" aria-labelledby="nt-r-proof">
        <div className="nt-section-head">
          <div>
            <p className="ab-label">Data</p>
            <h2 id="nt-r-proof">Result Files</h2>
          </div>
          <p className="nt-section-note">
            The predictions file follows the repository&rsquo;s submission format and can be scored with the official
            evaluator. The verdicts file lists the answer and the result of each grading pass for every question.
          </p>
        </div>
        <ul className="nt-downloads">
          <li><a href="/research/locomo-refined/neurotrace-predictions.jsonl" download>neurotrace-predictions.jsonl</a> · 1,382 answers, submission format</li>
          <li><a href="/research/locomo-refined/neurotrace-verdicts.jsonl" download>neurotrace-verdicts.jsonl</a> · questions, reference answers, NeuroTrace answers and all three verdicts</li>
          <li><a href="/research/locomo-refined/neurotrace-gpt4o-mini-predictions.jsonl" download>neurotrace-gpt4o-mini-predictions.jsonl</a> · 1,382 GPT-4o mini answers, submission format</li>
          <li><a href="/research/locomo-refined/neurotrace-gpt4o-mini-verdicts.jsonl" download>neurotrace-gpt4o-mini-verdicts.jsonl</a> · questions, reference answers, GPT-4o mini answers and refined verdicts</li>
        </ul>
      </section>

      <section className="nt-refs" aria-label="References">
        <h3>References</h3>
        <ol>
          <li>
            LoCoMo-Refined:{" "}
            <a href="https://github.com/mem-eval-suite/LoCoMo_refined" target="_blank" rel="noopener noreferrer">mem-eval-suite/LoCoMo_refined</a>
          </li>
          <li>
            Maharana et al., <em>Evaluating Very Long-Term Conversational Memory of LLM Agents</em> (LoCoMo), 2024:{" "}
            <a href="https://arxiv.org/abs/2402.17753" target="_blank" rel="noopener noreferrer">arXiv:2402.17753</a>
          </li>
          <li>
            XOS1 NeuroTrace on LoCoMo (89.4%):{" "}
            <a href="/blog/neurotrace-locomo-benchmark/">full report</a>
          </li>
        </ol>
      </section>
    </div>
  );
}
