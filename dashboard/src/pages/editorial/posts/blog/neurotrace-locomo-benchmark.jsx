import "./neurotrace-locomo.css";

const LEADERBOARD = [
  { name: "Full-context ceiling (same answer model)", note: "Whole 22,366-token conversation transcript placed directly in prompt", score: 96.4, tone: "ceiling" },
  { name: "Mem0 (published research baseline)", note: "GPT-5 answer model reading 6,956 retrieved tokens per question", score: 92.5, tone: "peer" },
  { name: "Hindsight (arXiv 2512.12818)", note: "Gemini-3 answer model", score: 89.61, tone: "peer" },
  { name: "XOS1 NeuroTrace (All 10 Conversations)", note: "DeepSeek-V4.1-Flash · 3,169 tokens per question · 82 ms local CPU recall", score: 89.4, tone: "win" },
  { name: "XOS1 NeuroTrace (Held-Out Conv 1 to 9)", note: "Never inspected during tuning · 1,388 questions", score: 89.0, tone: "win" },
  { name: "Dakera (published benchmark)", note: "Methodology and Recall@20 reference", score: 88.2, tone: "peer" },
  { name: "Memori (GitHub README / arXiv paper)", note: "87.0% repository README · 81.95% paper (GPT-4.1-mini)", score: 87.0, tone: "peer" },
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
  { conv: 0, speakers: "Caroline and Melanie (dev split)", n: 152, judge: "92.8%", strict: "88.8%", ceiling: "98.7%", ceilBest: true },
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

const ERROR_BUCKETS = [
  { cause: "Small conversational detail filtered out rather than saved", n: 42, share: "~2.7 pts" },
  { cause: "Saved in memory, displaced during recall by dominant topics or date mismatch", n: 30, share: "~1.9 pts" },
  { cause: "Retrieved accurately, answered incorrectly by the lightweight Flash model", n: 30, share: "~1.9 pts" },
  { cause: "Stored exclusively inside the other speaker's isolated owner profile", n: 11, share: "~0.7 pts" },
  { cause: "Visual detail inside a shared photo caption not retained", n: 8, share: "~0.5 pts" },
  { cause: "Detail spoken by the other participant not written to this speaker", n: 3, share: "~0.2 pts" },
  { cause: "Short answer outside automated word-overlap classification", n: 2, share: "~0.1 pts" },
];

export default function NeuroTraceLoCoMoBenchmark() {
  return (
    <div className="ab-frame nt-report">
      <section className="nt-intro-split" aria-labelledby="nt-thesis-title">
        <div>
          <p className="ab-label">Personal memory architecture</p>
          <p className="nt-pull-statement" id="nt-thesis-title">
            Most AI forgets you the moment a window closes. NeuroTrace was built so your computer remembers a lifetime, privately on your own hardware.
          </p>
        </div>

        <div className="nt-prose">
          <p>
            Re-sending entire chat histories to the cloud on every turn collapses over five years of real life, and
            shallow snippet retrieval misses how moments connect across time. NeuroTrace solves memory at the operating
            layer: uniting live session awareness, a 104-domain structured life model, and conflict-safe truth curation
            in one local system built specifically for multi-year continuity around a single user. We designed it as one
            of the world's best memory architectures for personal AI, and this is the first time we have put it to a
            public test.
          </p>
          <p>
            To measure how far a complete personal memory architecture travels on a standard benchmark, we ran XOS1's
            production memory path against LoCoMo using DeepSeek-V4.1-Flash rather than heavier models like GPT-5 or
            Gemini-3. Development used conversation 0 only; conversations 1 to 9 were never inspected before the scored
            run. Across all 1,540 questions in categories 1 to 4, NeuroTrace scored 89.4%, within three points of Mem0's
            published 92.5% on GPT-5, and held 89.0% on the 1,388 held-out questions.
          </p>
          <p>
            We chose a fast mid-size model on purpose. A very large model can cover for weak retrieval by reading a pile
            of noisy context and still finding the answer, which makes a memory look better than it is.{" "}
            <a href="https://www.hpcwire.com/off-the-wire/exabase-achieves-highest-reported-score-on-leading-ai-memory-benchmark-using-a-smaller-cheaper-model/" target="_blank" rel="noopener noreferrer">
              Exabase makes the same argument
            </a>{" "}
            in its own releases. A fast model like DeepSeek-V4.1-Flash gives a truer reading of what the memory itself
            retrieves, and it is the model XOS1 uses.
          </p>
          <p>
            Reading the whole 22,366-token transcript at once scored 96.4% on the same Flash model. NeuroTrace delivered
            92.7% of that full-context accuracy from an average of just 3,169 tokens (less than half of Mem0's 6,956),
            running search locally on CPU in 82 ms with zero remote calls. A memory engineered for a real human life
            already sits among the leading published systems.
          </p>
        </div>
      </section>

      <section className="nt-metrics-band" aria-label="Headline evaluation metrics">
        <div className="nt-metric is-accent">
          <p className="nt-metric-num">89.4%</p>
          <p className="nt-metric-title">LoCoMo Overall Score</p>
          <p className="nt-metric-note">On a small model; 89.0% on held-out conversations 1 to 9.</p>
        </div>
        <div className="nt-metric">
          <p className="nt-metric-num">94.0%</p>
          <p className="nt-metric-title">Multi-Hop Reasoning</p>
          <p className="nt-metric-note">Within 2.8 points of the full-transcript ceiling; 91.6% on temporal queries.</p>
        </div>
        <div className="nt-metric">
          <p className="nt-metric-num">3,169</p>
          <p className="nt-metric-title">Mean Context Tokens</p>
          <p className="nt-metric-note">14% of the raw conversation and under half of Mem0's 6,956 tokens per query.</p>
        </div>
        <div className="nt-metric">
          <p className="nt-metric-num">82 ms</p>
          <p className="nt-metric-title">Local CPU Recall</p>
          <p className="nt-metric-note">Zero remote model calls to search; the whole recall runs on the PC.</p>
        </div>
      </section>

      <section className="nt-section is-first" aria-labelledby="nt-leaderboard-title">
        <div className="nt-section-head">
          <div>
            <p className="ab-label">Published landscape</p>
            <h2 id="nt-leaderboard-title">Where NeuroTrace Stands</h2>
          </div>
          <p className="nt-section-note">
            Measured with the answer prompt and judge of the open{" "}
            <a href="https://github.com/mem0ai/memory-benchmarks" target="_blank" rel="noopener noreferrer">
              mem0ai/memory-benchmarks
            </a>{" "}
            harness, used verbatim, across all 1,540 questions. Other rows are a selection of published systems, each cited
            from its own team on its own answering model. Some other systems publish higher LoCoMo scores, so this table shows where NeuroTrace sits and does not claim a rank.
          </p>
        </div>

        <div className="nt-leaderboard" role="img" aria-label="LoCoMo overall accuracy leaderboard comparing XOS1 89.4% with published memory architectures">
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
              <img src="/media/editorial/locomo-fig1_overall.webp" alt="LoCoMo overall accuracy chart comparing XOS1 NeuroTrace against Mem0, Hindsight, Dakera, Memori and the full-context ceiling" loading="lazy" decoding="async" />
            </div>
            <figcaption>
              <strong>Figure 1.</strong> Overall LoCoMo accuracy across categories 1 to 4 versus published memory systems
              and the full-transcript ceiling on the same DeepSeek-V4.1-Flash model.
            </figcaption>
          </figure>
          <figure className="nt-chart-plate">
            <div className="nt-chart-frame">
              <img src="/media/editorial/locomo-fig5_accuracy_vs_context.webp" alt="Scatter plot of accuracy vs context tokens showing NeuroTrace at 89.4% with 3,169 tokens compared to Mem0 at 6,956" loading="lazy" decoding="async" />
            </div>
            <figcaption>
              <strong>Figure 2.</strong> Accuracy relative to context passed per question: 3,169 mean tokens for XOS1
              compared against 6,956 for Mem0 and 22,366 for the unpruned full conversation.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="nt-section" aria-labelledby="nt-categories-title">
        <div className="nt-section-head">
          <div>
            <p className="ab-label">Breakdown and held-out check</p>
            <h2 id="nt-categories-title">94.0% Multi-Hop and 91.6% Temporal Accuracy</h2>
          </div>
          <p className="nt-section-note">
            Running all 20 speaker memories produced 1,840 structured facts, 941 first-person stories, and 615 graph
            links with zero failed writes across all 20 memory builds. Multi-hop synthesis trails the full-transcript ceiling
            by only 2.8 points.
          </p>
        </div>

        <div className="nt-table-wrap">
          <table className="nt-table">
            <thead>
              <tr>
                <th>Question Type</th>
                <th>Questions</th>
                <th>Mem0 Judge</th>
                <th>Strict Exact Judge</th>
                <th>Token F1</th>
                <th>Full-Context Ceiling</th>
                <th>Gap to Ceiling</th>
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
                <th>Generalisation Check</th>
                <th>Conv 0 (n)</th>
                <th>Conv 0 Score</th>
                <th>Held-Out Conv 1 to 9 (n)</th>
                <th>Held-Out Score</th>
                <th>Held-Out Ceiling</th>
              </tr>
            </thead>
            <tbody>
              {HELDOUT_COMPARE.map((r) => (
                <tr className={r.summary ? "is-summary" : ""} key={r.name}>
                  <td>{r.summary ? <strong>{r.name}</strong> : r.name}</td>
                  <td>{r.conv0N}</td>
                  <td className={r.c0Best ? "is-best" : ""}>{r.conv0}</td>
                  <td>{r.heldoutN}</td>
                  <td className={r.heldBest ? "is-best" : ""}>{r.heldout}</td>
                  <td>{r.ceiling}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="nt-charts-grid is-ratio-2">
          <figure className="nt-chart-plate">
            <div className="nt-chart-frame">
              <img src="/media/editorial/locomo-fig2_question_types.webp" alt="Accuracy comparison by question category against the full-context ceiling" loading="lazy" decoding="async" />
            </div>
            <figcaption>
              <strong>Figure 3.</strong> Category performance across all 1,540 questions. Multi-hop (94.0%) and
              temporal reasoning (91.6%) lead; single-hop largely reflects intentional filtering of casual passing remarks.
            </figcaption>
          </figure>
          <figure className="nt-chart-plate">
            <div className="nt-chart-frame">
              <img src="/media/editorial/locomo-fig7_development_history.webp" alt="Development history progression on Conversation 0 from 88.2% to 93.4%" loading="lazy" decoding="async" />
            </div>
            <figcaption>
              <strong>Figure 4.</strong> Pre-freeze development progression on Conversation 0 (88.2% to 93.4%) before
              locking prompts and running held-out conversations 1 to 9 once.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="nt-section" aria-labelledby="nt-error-title">
        <div className="nt-section-head">
          <div>
            <p className="ab-label">Open error accounting</p>
            <h2 id="nt-error-title">Every Missed Question Mapped Across 10 Conversations</h2>
          </div>
          <p className="nt-section-note">
            Out of 1,540 questions, 164 missed: 38 were also missed when the entire 22,366-token transcript sat inside the
            prompt, while XOS1 answered 18 right where full context failed, leaving 126 true memory gaps.
          </p>
        </div>

        <div className="nt-table-wrap">
          <table className="nt-table">
            <thead>
              <tr>
                <th>Root Cause of the 126 True Memory Gaps</th>
                <th>Questions</th>
                <th>Share of 7.0-pt Ceiling Gap</th>
              </tr>
            </thead>
            <tbody>
              {ERROR_BUCKETS.map((b) => (
                <tr key={b.cause}>
                  <td>{b.cause}</td>
                  <td>{b.n}</td>
                  <td>{b.share}</td>
                </tr>
              ))}
              <tr className="is-summary">
                <td>All memory gaps (7.0-pt net gap after the 18 questions NeuroTrace won where full context failed)</td>
                <td>126</td>
                <td>~8.2 gross / 7.0 net</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="nt-charts-grid">
          <figure className="nt-chart-plate is-wide">
            <div className="nt-chart-frame">
              <img src="/media/editorial/locomo-fig4_where_misses_were_lost.webp" alt="Full root-cause breakdown of all 164 missed benchmark answers" loading="lazy" decoding="async" />
            </div>
            <figcaption>
              <strong>Figure 5.</strong> Complete accounting of all 164 misses. The largest losses trace back to strict
              lifelong write filtering on small details (42 questions) and dominant-topic crowding inside fixed recall
              slots (30 questions).
            </figcaption>
          </figure>
        </div>

        <div className="nt-table-wrap" style={{ marginTop: "56px" }}>
          <table className="nt-table">
            <thead>
              <tr>
                <th>Conversation</th>
                <th>Speakers</th>
                <th>Questions</th>
                <th>XOS1 (Mem0 Judge)</th>
                <th>XOS1 (Strict)</th>
                <th>Full-Context Ceiling</th>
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

      <figure className="nt-arch-split" aria-label="NeuroTrace three-tier architecture">
        <div className="nt-arch-photo">
          <img
            src="/media/editorial/architecture-1200.webp"
            srcSet="/media/editorial/architecture-480.webp 480w, /media/editorial/architecture-1200.webp 1200w"
            sizes="(max-width: 960px) 100vw, 55vw"
            alt="Geometric architectural façade representing NeuroTrace structured three-tier memory"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="nt-arch-copy">
          <p className="ab-label">Three-tier architecture</p>
          <h3>Recall that never leaves the PC.</h3>
          <p>
            NeuroTrace separates working session context (Active Cortex), 104 structured life domains (WonderCore
            Memory), and curated truth updates with entity collision checks (NeuroWeave). Retrieval executes
            locally on the user's PC with zero cloud vector lookups: 82 ms per question in this run.
          </p>
          <dl className="nt-arch-specs">
            <div>
              <dt>Recall Time</dt>
              <dd>82 ms local</dd>
            </div>
            <div>
              <dt>Context per Answer</dt>
              <dd>3,169 tokens</dd>
            </div>
            <div>
              <dt>Recall Calls</dt>
              <dd>Zero remote</dd>
            </div>
          </dl>
        </div>
      </figure>

      <section className="nt-section" aria-labelledby="nt-method-title">
        <div className="nt-section-head">
          <div>
            <p className="ab-label">Protocol</p>
            <h2 id="nt-method-title">How We Tested</h2>
          </div>
          <p className="nt-section-note">
            One complete run, every question graded, nothing excluded or re-run. Open to independent verification: on
            request we will re-run the full evaluation under third-party supervision, with a fresh memory build and the
            same published harness.
          </p>
        </div>

        <div className="nt-table-wrap">
          <table className="nt-table">
            <tbody>
              <tr><td>Benchmark</td><td>LoCoMo, all 10 conversations, categories 1 to 4: 1,540 questions</td></tr>
              <tr><td>Harness</td><td>Mem0's published answer prompt and judge (mem0ai/memory-benchmarks), used verbatim</td></tr>
              <tr><td>Model</td><td>DeepSeek-V4.1-Flash for every answer and every grade</td></tr>
              <tr><td>Grading</td><td>Mem0's judge (headline), plus a stricter judge (83.4%) and token F1, all published per question</td></tr>
              <tr><td>Control</td><td>The same model reading each full transcript: 96.4%</td></tr>
              <tr><td>Held-out split</td><td>Development on conversation 0 only; conversations 1 to 9 unseen until the scored run (89.0%)</td></tr>
              <tr><td>Memory build</td><td>XOS1's own write path with the original timestamps, one memory per speaker; 0 failed writes across all 20 memory builds</td></tr>
              <tr><td>Recall settings</td><td>A wider recall budget than the desktop default (lower relevance floor, more stories per answer)</td></tr>
              <tr><td>Uncertainty</td><td>About ±1.5 points (95% interval); separate memory builds vary by 2 to 3 points per conversation</td></tr>
              <tr><td>Answer key</td><td>Used as published, including the ~6.4% of reference answers Penfield Labs found to be wrong</td></tr>
              <tr><td>Code</td><td>One pinned XOS1 snapshot, unchanged for the whole run</td></tr>
              <tr><td>Cost</td><td>₹260.64 in total: building memories, answering, grading and the full-context control</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="nt-principles">
        <section>
          <span>01</span>
          <h3>Closing the remaining misses.</h3>
          <p>
            The miss audit isolates two practical bottlenecks: 42 small conversational details dropped at write time and 30
            stored memories pushed out of context slots by dominant topics or unresolved date references. Work on both is
            underway.
          </p>
        </section>
        <section>
          <span>02</span>
          <h3>Scope and caveats.</h3>
          <p>
            Numbers above cover one complete 10-conversation run. Other systems' scores are their own, measured on their
            own answer models, so the comparison is indicative rather than head-to-head. Full protocol and disclosures
            are listed under How We Tested.
          </p>
        </section>
        <section>
          <span>03</span>
          <h3>What this breakthrough unlocks.</h3>
          <p>
            For XiteAI Technologies, NeuroTrace redefines what software can remember: persistent cognitive continuity
            living privately on the user's own PC rather than a remote log of old prompts. Scoring 89.4% on its first
            full run is an early milestone, not the ceiling.
          </p>
        </section>
      </div>

      <section className="nt-refs" aria-label="References and artifacts">
        <h3>References</h3>
        <ol>
          <li>
            Maharana et al., <em>Evaluating Very Long-Term Conversational Memory of LLM Agents</em> (LoCoMo), 2024:{" "}
            <a href="https://arxiv.org/abs/2402.17753" target="_blank" rel="noopener noreferrer">arXiv:2402.17753</a>
          </li>
          <li>
            Mem0 Research and Benchmark Harness:{" "}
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
            Dakera Benchmark, and Penfield Labs LoCoMo Audit (<a href="https://penfieldlabs.substack.com/p/we-audited-locomo-64-of-the-answer" target="_blank" rel="noopener noreferrer">~6.4% answer key analysis</a>).
          </li>
        </ol>
      </section>
    </div>
  );
}
