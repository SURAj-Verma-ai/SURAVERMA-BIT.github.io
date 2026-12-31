import "./neurotrace-locomo.css";

const LEADERBOARD = [
  { name: "Full conversation in context", note: "DeepSeek-V4.1-Flash · 22,366 tokens per question", score: 96.4, tone: "ceiling" },
  { name: "Mem0", note: "GPT-5 · 6,956 tokens per question", score: 92.5, tone: "peer" },
  { name: "Hindsight", note: "Gemini-3 · arXiv:2512.12818", score: 89.61, tone: "peer" },
  { name: "XOS1 NeuroTrace", note: "DeepSeek-V4.1-Flash · 3,169 tokens per question", score: 89.4, tone: "win" },
  { name: "XOS1 NeuroTrace, held-out conversations", note: "Conversations 1 to 9 · 1,388 questions", score: 89.0, tone: "win" },
  { name: "Dakera", note: "Published benchmark result", score: 88.2, tone: "peer" },
  { name: "Memori", note: "Repository README · 81.95% in the paper with GPT-4.1-mini", score: 87.0, tone: "peer" },
];

const QUESTION_TYPES = [
  { name: "Multi-hop", n: 282, judge: "94.0%", strict: "79.8%", f1: "14.6", ceiling: "96.8%", gap: "-2.8", judgeBest: true, gapBest: true },
  { name: "Temporal", n: 321, judge: "91.6%", strict: "81.3%", f1: "18.8", ceiling: "96.9%", gap: "-5.3" },
  { name: "Single-hop", n: 841, judge: "88.7%", strict: "87.0%", f1: "23.0", ceiling: "97.5%", gap: "-8.8", strictBest: true, f1Best: true, ceilingBest: true },
  { name: "Open-domain", n: 96, judge: "74.0%", strict: "68.8%", f1: "10.3", ceiling: "83.3%", gap: "-9.3" },
  { name: "All 1,540 questions", n: 1540, judge: "89.4%", strict: "83.4%", f1: "19.8", ceiling: "96.4%", gap: "-7.0", summary: true },
];

const HELDOUT_COMPARE = [
  { name: "Multi-hop", conv0: "96.9%", conv0N: 32, heldout: "93.6%", heldoutN: 250, ceiling: "96.8%", heldBest: true, rowBest: "conv0" },
  { name: "Temporal", conv0: "97.3%", conv0N: 37, heldout: "90.8%", heldoutN: 284, ceiling: "96.5%", c0Best: true, rowBest: "conv0" },
  { name: "Single-hop", conv0: "88.6%", conv0N: 70, heldout: "88.7%", heldoutN: 771, ceiling: "97.4%", rowBest: "heldout" },
  { name: "Open-domain", conv0: "92.3%", conv0N: 13, heldout: "71.1%", heldoutN: 83, ceiling: "80.7%", rowBest: "conv0" },
  { name: "Overall", conv0: "92.8%", conv0N: 152, heldout: "89.0%", heldoutN: 1388, ceiling: "96.1%", summary: true, rowBest: "conv0" },
];

const CONVERSATIONS = [
  { conv: 0, speakers: "Caroline and Melanie", n: 152, judge: "92.8%", strict: "88.8%", ceiling: "98.7%", ceilBest: true },
  { conv: 1, speakers: "Jon and Gina", n: 81, judge: "88.9%", strict: "82.7%", ceiling: "97.5%" },
  { conv: 2, speakers: "John and Maria", n: 152, judge: "97.4%", strict: "92.8%", ceiling: "98.0%", best: true, judgeBest: true, strictBest: true },
  { conv: 3, speakers: "Joanna and Nate", n: 199, judge: "86.9%", strict: "79.9%", ceiling: "95.5%" },
  { conv: 4, speakers: "Tim and John", n: 178, judge: "88.2%", strict: "82.6%", ceiling: "94.4%" },
  { conv: 5, speakers: "Audrey and Andrew", n: 123, judge: "85.4%", strict: "79.7%", ceiling: "94.3%" },
  { conv: 6, speakers: "James and John", n: 150, judge: "92.0%", strict: "87.3%", ceiling: "98.0%" },
  { conv: 7, speakers: "Deborah and Jolene", n: 191, judge: "88.5%", strict: "81.7%", ceiling: "96.9%" },
  { conv: 8, speakers: "Evan and Sam", n: 156, judge: "84.6%", strict: "76.9%", ceiling: "96.2%" },
  { conv: 9, speakers: "Calvin and Dave", n: 158, judge: "89.2%", strict: "82.3%", ceiling: "94.9%" },
];

export default function NeuroTraceLoCoMoBenchmark() {
  return (
    <div className="ab-frame nt-report">
      <section className="nt-intro-split" aria-labelledby="nt-thesis-title">
        <div>
          <p className="ab-label">Benchmark report</p>
          <p className="nt-pull-statement" id="nt-thesis-title">
            NeuroTrace is the long-term memory system in XOS1. This report presents its results on LoCoMo.
          </p>
        </div>

        <div className="nt-prose">
          <p>
            LoCoMo is a public benchmark for long-term conversational memory. It consists of ten long conversations and a
            set of questions about what was said, when events took place and how they relate to one another. XiteAI
            evaluated NeuroTrace on all 1,540 questions in categories 1 to 4.
          </p>
          <p>
            With DeepSeek-V4.1-Flash as the answer model, NeuroTrace scored 89.4%. On conversations 1 to 9, which were held
            out from development, it scored 89.0% across 1,388 questions. Among published results, Mem0 reports 92.5% with
            GPT-5 and Hindsight reports 89.61% with Gemini-3.
          </p>
          <p>
            NeuroTrace supplied the answer model with an average of 3,169 tokens per question, 14% of the full
            conversation. Given the full conversation of 22,366 tokens, the same model scored 96.4%. Recall ran on a CPU in
            82 ms, without remote calls.
          </p>
          <p>
            A small, fast answer model was selected so that the score reflects the quality of the memory system rather than
            the ability of a larger model to find an answer in a large volume of text.
          </p>
        </div>
      </section>

      <section className="nt-metrics-band" aria-label="Main results">
        <div className="nt-metric is-accent">
          <p className="nt-metric-num">89.4%</p>
          <p className="nt-metric-title">LoCoMo Overall</p>
          <p className="nt-metric-note">All 1,540 questions. Held-out conversations: 89.0%.</p>
        </div>
        <div className="nt-metric">
          <p className="nt-metric-num">94.0%</p>
          <p className="nt-metric-title">Multi-Hop Questions</p>
          <p className="nt-metric-note">Temporal questions: 91.6%.</p>
        </div>
        <div className="nt-metric">
          <p className="nt-metric-num">3,169</p>
          <p className="nt-metric-title">Tokens per Question</p>
          <p className="nt-metric-note">14% of the full conversation. Mem0 reports 6,956.</p>
        </div>
        <div className="nt-metric">
          <p className="nt-metric-num">82 ms</p>
          <p className="nt-metric-title">Recall Time</p>
          <p className="nt-metric-note">On a CPU, without remote calls.</p>
        </div>
      </section>

      <section className="nt-section is-first" aria-labelledby="nt-leaderboard-title">
        <div className="nt-section-head">
          <div>
            <p className="ab-label">Overall results</p>
            <h2 id="nt-leaderboard-title">Comparison With Published Systems</h2>
          </div>
          <p className="nt-section-note">
            NeuroTrace was evaluated with the answer prompt and judge of the open{" "}
            <a href="https://github.com/mem0ai/memory-benchmarks" target="_blank" rel="noopener noreferrer">
              mem0ai/memory-benchmarks
            </a>{" "}
            harness, used without changes. The other rows are a selection of results published by each system&rsquo;s own
            team with its own answer model, and are not a ranking.
          </p>
        </div>

        <div className="nt-leaderboard" role="img" aria-label="LoCoMo overall accuracy: XOS1 NeuroTrace 89.4%, Mem0 92.5%, Hindsight 89.6%, Dakera 88.2%, Memori 87.0%, full conversation in context 96.4%">
          {LEADERBOARD.map((row) => (
            <div className={`nt-bar-row is-${row.tone}`} key={row.name}>
              <div className="nt-bar-name">
                {row.name}
                <span>{row.note}</span>
              </div>
              <div className="nt-bar-track">
                <div className="nt-bar-fill" style={{ width: `${row.score}%` }} />
              </div>
              <div className="nt-bar-score">{row.score.toFixed(1)}%</div>
            </div>
          ))}
        </div>

        <div className="nt-charts-grid is-ratio-1">
          <figure className="nt-chart-plate">
            <div className="nt-chart-frame">
              <img src="/media/editorial/locomo-fig1_overall.webp" alt="LoCoMo overall accuracy for XOS1 NeuroTrace, Mem0, Hindsight, Memori and the full conversation in context" loading="lazy" decoding="async" />
            </div>
            <figcaption>
              <strong>Figure 1.</strong> Overall accuracy on LoCoMo categories 1 to 4, compared with published systems and
              with the full conversation in context.
            </figcaption>
          </figure>
          <figure className="nt-chart-plate">
            <div className="nt-chart-frame">
              <img src="/media/editorial/locomo-fig5_accuracy_vs_context.webp" alt="Accuracy against tokens per question for XOS1 NeuroTrace, Mem0 and the full conversation in context" loading="lazy" decoding="async" />
            </div>
            <figcaption>
              <strong>Figure 2.</strong> Accuracy against the average number of tokens supplied per question: 3,169 for
              NeuroTrace, 6,956 for Mem0 and 22,366 for the full conversation.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="nt-section" aria-labelledby="nt-categories-title">
        <div className="nt-section-head">
          <div>
            <p className="ab-label">Detailed results</p>
            <h2 id="nt-categories-title">Results by Question Type</h2>
          </div>
          <p className="nt-section-note">
            Multi-hop questions combine facts from different parts of a conversation, and temporal questions depend on when
            events took place. The second table reports conversation 0, used in development, and the held-out conversations
            separately.
          </p>
        </div>

        <div className="nt-table-wrap">
          <table className="nt-table">
            <thead>
              <tr>
                <th>Question type</th>
                <th>Questions</th>
                <th>Mem0 judge</th>
                <th>Strict judge</th>
                <th>Token F1</th>
                <th>Full conversation</th>
                <th>Difference</th>
              </tr>
            </thead>
            <tbody>
              {QUESTION_TYPES.map((r) => (
                <tr className={r.summary ? "is-summary" : ""} key={r.name}>
                  <td>{r.summary ? <strong>{r.name}</strong> : r.name}</td>
                  <td>{r.n.toLocaleString()}</td>
                  <td className={r.judgeBest ? "is-best" : ""}>{r.judge}</td>
                  <td className={r.strictBest ? "is-best" : ""}>{r.strict}</td>
                  <td className={r.f1Best ? "is-best" : ""}>{r.f1}</td>
                  <td className={r.ceilingBest ? "is-best" : ""}>{r.ceiling}</td>
                  <td className={r.gapBest ? "is-best" : ""}>{r.gap}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="nt-table-wrap">
          <table className="nt-table">
            <thead>
              <tr>
                <th>Question type</th>
                <th>Conversation 0, questions</th>
                <th>Conversation 0, score</th>
                <th>Held-out, questions</th>
                <th>Held-out, score</th>
                <th>Held-out, full conversation</th>
              </tr>
            </thead>
            <tbody>
              {HELDOUT_COMPARE.map((r) => (
                <tr className={r.summary ? "is-summary" : ""} key={r.name}>
                  <td>{r.summary ? <strong>{r.name}</strong> : r.name}</td>
                  <td>{r.conv0N}</td>
                  <td className={r.c0Best ? "is-best" : ""}>{r.conv0}</td>
                  <td>{r.heldoutN.toLocaleString()}</td>
                  <td className={r.heldBest ? "is-best" : ""}>{r.heldout}</td>
                  <td>{r.ceiling}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="nt-charts-grid">
          <figure className="nt-chart-plate is-wide">
            <div className="nt-chart-frame">
              <img src="/media/editorial/locomo-fig2_question_types.webp" alt="Accuracy by question type for XOS1 NeuroTrace, Mem0 and the full conversation in context" loading="lazy" decoding="async" style={{ maxWidth: "820px", margin: "0 auto" }} />
            </div>
            <figcaption>
              <strong>Figure 3.</strong> Accuracy by question type across all 1,540 questions, compared with the published
              results of Mem0 and with the full conversation in context.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="nt-section" aria-labelledby="nt-conversations-title">
        <div className="nt-section-head">
          <div>
            <p className="ab-label">Detailed results</p>
            <h2 id="nt-conversations-title">Results by Conversation</h2>
          </div>
          <p className="nt-section-note">
            Each conversation takes place between two people and has its own set of questions. Conversation 0 was used in
            development.
          </p>
        </div>

        <div className="nt-table-wrap">
          <table className="nt-table">
            <thead>
              <tr>
                <th>Conversation</th>
                <th>Speakers</th>
                <th>Questions</th>
                <th>Mem0 judge</th>
                <th>Strict judge</th>
                <th>Full conversation</th>
              </tr>
            </thead>
            <tbody>
              {CONVERSATIONS.map((c) => (
                <tr className={c.best ? "is-summary" : ""} key={c.conv}>
                  <td>{c.best ? <strong>{c.conv}</strong> : c.conv}</td>
                  <td>{c.speakers}</td>
                  <td>{c.n}</td>
                  <td className={c.judgeBest ? "is-best" : ""}>{c.judge}</td>
                  <td className={c.strictBest ? "is-best" : ""}>{c.strict}</td>
                  <td className={c.ceilBest ? "is-best" : ""}>{c.ceiling}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <figure className="nt-arch-split" aria-label="About NeuroTrace">
        <div className="nt-arch-photo">
          <img
            src="/media/editorial/architecture-1200.webp"
            srcSet="/media/editorial/architecture-480.webp 480w, /media/editorial/architecture-1200.webp 1200w"
            sizes="(max-width: 960px) 100vw, 55vw"
            alt="Geometric façade of a modern building"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="nt-arch-copy">
          <p className="ab-label">About NeuroTrace</p>
          <h3>A Memory System for Personal AI</h3>
          <p>
            NeuroTrace is designed to serve one person over many years. It combines the context of the current session
            (Active Cortex), a structured record of 104 areas of life (WonderCore Memory) and the updating of facts as they
            change (NeuroWeave). In this evaluation, recall ran on a CPU without remote calls.
          </p>
          <dl className="nt-arch-specs">
            <div>
              <dt>Recall Time</dt>
              <dd>82 ms</dd>
            </div>
            <div>
              <dt>Context per Question</dt>
              <dd>3,169 tokens</dd>
            </div>
            <div>
              <dt>Remote Calls</dt>
              <dd>None</dd>
            </div>
          </dl>
        </div>
      </figure>

      <section className="nt-section" aria-labelledby="nt-method-title">
        <div className="nt-section-head">
          <div>
            <p className="ab-label">Method</p>
            <h2 id="nt-method-title">Evaluation Method</h2>
          </div>
          <p className="nt-section-note">
            All 1,540 questions were answered and graded in one complete run. On request, XiteAI will repeat the
            evaluation under independent supervision, with a new memory build and the same harness.
          </p>
        </div>

        <div className="nt-table-wrap">
          <table className="nt-table is-facts">
            <tbody>
              <tr><td>Benchmark</td><td>LoCoMo, all ten conversations, categories 1 to 4, 1,540 questions</td></tr>
              <tr><td>Harness</td><td>The answer prompt and judge published in mem0ai/memory-benchmarks, used without changes</td></tr>
              <tr><td>Model</td><td>DeepSeek-V4.1-Flash for answers and grading</td></tr>
              <tr><td>Grading</td><td>Mem0's judge for the main score. A stricter judge (83.4%) and token F1 are also reported</td></tr>
              <tr><td>Reference</td><td>The same model with the full conversation in context (96.4%)</td></tr>
              <tr><td>Held-out data</td><td>Development used conversation 0 only. Conversations 1 to 9 were not examined before the scored run (89.0%)</td></tr>
              <tr><td>Memory</td><td>Written by XOS1 with the original timestamps, with a separate memory for each speaker</td></tr>
              <tr><td>Recall settings</td><td>A larger recall budget than the default in the desktop application</td></tr>
              <tr><td>Confidence interval</td><td>About ±1.5 points at 95%. Separate memory builds vary by 2 to 3 points per conversation</td></tr>
              <tr><td>Answer key</td><td>Used as published</td></tr>
              <tr><td>Software</td><td>One fixed version of XOS1 for the full evaluation</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="nt-principles">
        <section>
          <span>01</span>
          <h3>Accuracy and context</h3>
          <p>
            NeuroTrace reached 92.7% of the accuracy obtained with the full conversation in context, using 14% of the
            tokens.
          </p>
        </section>
        <section>
          <span>02</span>
          <h3>Comparability</h3>
          <p>
            Scores for other systems were measured by their own teams with their own answer models. Comparisons between
            systems are therefore indicative.
          </p>
        </section>
        <section>
          <span>03</span>
          <h3>Related reports</h3>
          <p>
            NeuroTrace has also been evaluated on <a href="/blog/neurotrace-locomo-refined/">LoCoMo-Refined</a> (82.71%)
            and <a href="/blog/neurotrace-realtalk-benchmark/">REALTALK</a> (66.72%).
          </p>
        </section>
      </div>

      <section className="nt-refs" aria-label="References">
        <h3>References</h3>
        <ol>
          <li>
            Maharana et al., <em>Evaluating Very Long-Term Conversational Memory of LLM Agents</em> (LoCoMo), 2024:{" "}
            <a href="https://arxiv.org/abs/2402.17753" target="_blank" rel="noopener noreferrer">arXiv:2402.17753</a>
          </li>
          <li>
            Mem0 research and benchmark harness:{" "}
            <a href="https://github.com/mem0ai/memory-benchmarks" target="_blank" rel="noopener noreferrer">mem0ai/memory-benchmarks</a>,{" "}
            <a href="https://mem0.ai/research" target="_blank" rel="noopener noreferrer">mem0.ai/research</a>
          </li>
          <li>
            Chhikara et al., <em>Mem0: Building Production-Ready AI Agents with Scalable Long-Term Memory</em>:{" "}
            <a href="https://arxiv.org/abs/2504.19413" target="_blank" rel="noopener noreferrer">arXiv:2504.19413</a>
          </li>
          <li>
            Hindsight (<a href="https://arxiv.org/abs/2512.12818" target="_blank" rel="noopener noreferrer">arXiv:2512.12818</a>),
            Memori (<a href="https://arxiv.org/abs/2603.19935" target="_blank" rel="noopener noreferrer">arXiv:2603.19935</a>),
            and the published Dakera benchmark.
          </li>
        </ol>
      </section>
    </div>
  );
}
