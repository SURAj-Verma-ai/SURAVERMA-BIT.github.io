import "./neurotrace-locomo.css";

const LEADERBOARD = [
  { name: "XOS1 NeuroTrace", note: "Official judge and code · every answer published · submitted for maintainer verification", score: 82.71, tone: "win" },
  { name: "MemoraX AI", note: "Listed leader · answer model not stated", score: 82.65, tone: "peer" },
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
  ["Benchmark", "LoCoMo-Refined, all 10 conversations, all 1,382 questions, repository commit 8870911"],
  ["Judge", "The official judge: Qwen3-14B with the refined prompt, temperature 0, thinking off"],
  ["Code", "The repository's own evaluator and summary scripts, unmodified"],
  ["Answers", "1,359 questions are word for word the original LoCoMo questions; their answers are the ones NeuroTrace gave in its LoCoMo run, unchanged. The 23 questions the maintainers reworded were answered once, from the same memories, with the same prompt and model"],
  ["Answer model", "DeepSeek-V4.1-Flash. The systems listed by the maintainers used GPT-4o mini"],
  ["No tuning", "Nothing in XOS1 was changed for this benchmark; the memories are the ones built for the LoCoMo run"],
  ["Stability", "Graded twice in full: 82.71% both times, 2 of 1,382 verdicts flipped and cancelled out, 0 judge errors"],
  ["Judge host", "Served through DeepInfra rather than the maintainers' provider, with the same model, prompt and settings"],
  ["Uncertainty", "About ±2.0 points (95% interval)"],
  ["Status", "Every answer and verdict published. Predictions submitted to the LoCoMo-Refined maintainers for verification"],
];

const SAME_MODEL = [
  { name: "XOS1 NeuroTrace", note: "GPT-4o mini answers · same memories, prompt and judge as the 82.71% run", score: 70.91, tone: "win" },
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
          <p className="ab-label">LoCoMo-Refined</p>
          <p className="nt-pull-statement" id="nt-r-thesis">
            On its first run on the stricter, corrected edition of LoCoMo, NeuroTrace scores 82.71%, level with the top of the leaderboard.
          </p>
        </div>

        <div className="nt-prose">
          <p>
            LoCoMo-Refined is the cleaned-up edition of LoCoMo, the long-term conversational memory benchmark. Its
            maintainers corrected 337 questions and replaced the original grader with a stricter judge that agrees with
            human annotators 86.33% of the time, against 43.67% for the original setup. Scores that look strong on the
            original benchmark fall sharply here.
          </p>
          <p>
            Its public leaderboard ranks some of the most widely used memory architectures in the world on this harder
            test. MemOS scores 63.60%, MemPalace 58.68%, EverMemOS 58.25% and Mem0 48.91%; the listed leader, MemoraX AI,
            scores 82.65%. Across all 1,382 questions, XOS1 NeuroTrace scored 82.71%, level with MemoraX at the top of the board and
            33.8 points above Mem0. It is the same memory and the same answers that scored 89.4%
            on the original LoCoMo, with nothing changed for this test.
          </p>
          <p>
            The result comes from the official judge and the repository's own code, graded twice with identical
            results, and submitted to the maintainers for verification. Every answer and every verdict is published below.
          </p>
        </div>
      </section>

      <section className="nt-metrics-band" aria-label="Headline results">
        <div className="nt-metric is-accent">
          <p className="nt-metric-num">82.71%</p>
          <p className="nt-metric-title">LoCoMo-Refined Overall</p>
          <p className="nt-metric-note">All 1,382 questions; 83.16% on text-only questions.</p>
        </div>
        <div className="nt-metric">
          <p className="nt-metric-num">+33.8</p>
          <p className="nt-metric-title">Points Above Mem0</p>
          <p className="nt-metric-note">Mem0 scores 48.91% on the same benchmark.</p>
        </div>
        <div className="nt-metric">
          <p className="nt-metric-num">6.87</p>
          <p className="nt-metric-title">Points Lost to the Strict Judge</p>
          <p className="nt-metric-note">Every other measured system lost between 15.56 and 22.07.</p>
        </div>
        <div className="nt-metric">
          <p className="nt-metric-num">2×</p>
          <p className="nt-metric-title">Graded Twice</p>
          <p className="nt-metric-note">82.71% both times; 2 of 1,382 verdicts flipped.</p>
        </div>
      </section>

      <section className="nt-section is-first" aria-labelledby="nt-r-board">
        <div className="nt-section-head">
          <div>
            <p className="ab-label">Leaderboard</p>
            <h2 id="nt-r-board">Level With the Top, 34 Points Above Mem0</h2>
          </div>
          <p className="nt-section-note">
            Scores of other systems are the ones listed in the{" "}
            <a href="https://github.com/mem-eval-suite/LoCoMo_refined" target="_blank" rel="noopener noreferrer">
              LoCoMo-Refined repository
            </a>
            . NeuroTrace leads MemoraX by 0.06 points, well inside the margin, so the two share the top.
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

      <section className="nt-section" aria-labelledby="nt-r-hard">
        <div className="nt-section-head">
          <div>
            <p className="ab-label">Why this is hard</p>
            <h2 id="nt-r-hard">A Judge That Does Not Give Credit for Being Close</h2>
          </div>
          <p className="nt-section-note">
            The original LoCoMo judge accepts an answer that touches the right topic. The refined judge accepts it only if
            it is right in the way a person would check it.
          </p>
        </div>

        <div className="nt-table-wrap">
          <table className="nt-table is-facts">
            <tbody>
              <tr><td>Dates</td><td>The answer must match the exact unit asked for. A day is wrong where the answer is a month, and a computed date is wrong where the answer is "the week before 9 June".</td></tr>
              <tr><td>Lists</td><td>Every item must be there, and extra items generally count as wrong.</td></tr>
              <tr><td>Questions</td><td>337 questions were corrected for ambiguous wording, reversed subjects and dates that did not match the conversations.</td></tr>
              <tr><td>Agreement with people</td><td>86.33% agreement with five human annotators on 300 samples, against 43.67% for the original judge.</td></tr>
            </tbody>
          </table>
        </div>

        <div className="nt-table-wrap">
          <table className="nt-table">
            <thead>
              <tr>
                <th>System</th>
                <th>Original LoCoMo Judge</th>
                <th>Refined Judge</th>
                <th>Points Lost</th>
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
        <p className="nt-section-note">
          Other systems' original-judge scores are their refined score plus the drop listed by the maintainers.
          NeuroTrace's were measured by grading the same answers with the repository's original-judge prompt, on the same
          Qwen3-14B judge model.
        </p>
      </section>

      <section className="nt-section" aria-labelledby="nt-r-twice">
        <div className="nt-section-head">
          <div>
            <p className="ab-label">Two benchmarks, one memory</p>
            <h2 id="nt-r-twice">89.4% on LoCoMo, 82.71% on LoCoMo-Refined</h2>
          </div>
          <p className="nt-section-note">
            The same NeuroTrace memories answered both. On the original LoCoMo, graded with Mem0's published judge,
            they scored{" "}
            <a href="/blog/neurotrace-locomo-benchmark/">89.4% across 1,540 questions</a>. On the refined edition, graded
            with the strict judge, 82.71%. Every conversation scores 77% or higher.
          </p>
        </div>

        <div className="nt-table-wrap">
          <table className="nt-table">
            <thead>
              <tr>
                <th>Question Type</th>
                <th>Questions</th>
                <th>Refined Judge</th>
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
                <th>Refined Judge</th>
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
            <p className="ab-label">Protocol</p>
            <h2 id="nt-r-method">How We Tested</h2>
          </div>
          <p className="nt-section-note">
            Every question graded, nothing excluded or re-run. Open to independent verification: on request we will
            re-run the full evaluation under third-party supervision.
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
            <p className="ab-label">What an answer costs</p>
            <h2 id="nt-r-cost">Under Half the Memory Tokens, Recalled in 82 Milliseconds</h2>
          </div>
          <p className="nt-section-note">
            Measured on the LoCoMo run whose memories and answers this page reuses. The token count is what NeuroTrace
            hands the answer model for each question, and the recall time is the whole search on an ordinary CPU with no
            model call.
          </p>
        </div>

        <div className="nt-table-wrap">
          <table className="nt-table is-facts">
            <tbody>
              <tr><td>Memory tokens per question</td><td><strong>3,169</strong> on average · 2,874 median · 4,879 at the 90th percentile</td></tr>
              <tr><td>The whole conversation instead</td><td>22,366 tokens on average</td></tr>
              <tr><td>Recall time</td><td><strong>82 ms</strong> median, on a CPU, with no model call</td></tr>
              <tr><td>Mem0, for reference</td><td>6,956 tokens per query on average, as published by Mem0 for the original LoCoMo</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="nt-section" aria-labelledby="nt-r-proof">
        <div className="nt-section-head">
          <div>
            <p className="ab-label">Proof</p>
            <h2 id="nt-r-proof">Every Answer and Every Verdict</h2>
          </div>
          <p className="nt-section-note">
            The predictions file is in the repository's submission format and can be scored by anyone with the official
            evaluator. The verdicts file lists, for every question, the answer NeuroTrace gave and how each grading pass
            judged it.
          </p>
        </div>
        <ul className="nt-downloads">
          <li><a href="/research/locomo-refined/neurotrace-predictions.jsonl" download>neurotrace-predictions.jsonl</a> · 1,382 answers, submission format</li>
          <li><a href="/research/locomo-refined/neurotrace-verdicts.jsonl" download>neurotrace-verdicts.jsonl</a> · question, reference answer, NeuroTrace's answer and all three verdicts</li>
        </ul>
      </section>

      <div className="nt-principles">
        <section>
          <span>01</span>
          <h3>What the margin means.</h3>
          <p>
            NeuroTrace and MemoraX are 0.06 points apart, inside a ±2-point margin. The fair reading is that both sit at
            the top, and that every other measured system is at least 19 points behind.
          </p>
        </section>
        <section>
          <span>02</span>
          <h3>Check it yourself.</h3>
          <p>
            Every answer is published, so anyone can re-score it with the official evaluator, and it has been submitted to the maintainers for verification. NeuroTrace answered with DeepSeek-V4.1-Flash; the
            other listed systems answered with GPT-4o mini. Both are small, low-cost models, but they are not the same model,
            so we also ran GPT-4o mini. That result is below.
          </p>
        </section>
        <section>
          <span>03</span>
          <h3>Why it matters.</h3>
          <p>
            A strict judge rewards a memory that keeps what actually happened, when it happened and everything that was
            said, and gives no credit for answers that are only nearby. That is the memory NeuroTrace was built to be,
            running privately on the user's own PC.
          </p>
        </section>
      </div>

      <section className="nt-section" aria-labelledby="nt-r-same">
        <div className="nt-section-head">
          <div>
            <p className="ab-label">Same model as the others</p>
            <h2 id="nt-r-same">70.91% With GPT-4o Mini, Ahead of Every System That Used It</h2>
          </div>
          <p className="nt-section-note">
            The systems on the board answered with GPT-4o mini, so we ran it too. Same NeuroTrace memories, same answer
            prompt, same official judge. The only change was the model that reads the memories and writes the answer.
            MemoraX is left out here because its answer model is not stated.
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
                <th>Question Type</th>
                <th>Questions</th>
                <th>DeepSeek-V4.1-Flash</th>
                <th>GPT-4o Mini</th>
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

        <div className="nt-prose">
          <p>
            On the same model, NeuroTrace leads MemOS by 7.3 points and Mem0 by 22. The 11.8 points between the two runs
            come from the answer model, not the memory: both read the same memories for every question. Single-hop
            lookups drop least, by 7.5 points. The drop is largest where the model has to combine several memories or work out a date from
            them, and where GPT-4o mini often hedged or declined to answer when the memory held what it needed.
          </p>
          <p>
            XOS1 answers with DeepSeek-V4.1-Flash, so 82.71% is the score of the system people actually use. The GPT-4o
            mini run is here so the comparison with the rest of the board is like for like. It was graded once with the
            official judge, with 0 judge errors.
          </p>
          <p>
            Handing a model the answer does not guarantee that it uses it. On 1,103 questions the memory shown to the
            model held most of the reference answer's words. DeepSeek-V4.1-Flash answered 89.8% of those correctly and
            GPT-4o mini 78.5%. Those are shares of this smaller set, not new scores: the headline results stay 82.71%
            and 70.91% across all 1,382 questions. On 153 of them GPT-4o mini missed what DeepSeek got right from the same memory text.
            The strict judge counts a slightly different date as wrong, and the rest is an older model that hedges or
            drops items from a list. A very large model can hide weak retrieval and an older small one can fail to use
            good retrieval, so a fast mid-size model gives the fairest picture.{" "}
            <a href="https://www.hpcwire.com/off-the-wire/exabase-achieves-highest-reported-score-on-leading-ai-memory-benchmark-using-a-smaller-cheaper-model/" target="_blank" rel="noopener noreferrer">
              Exabase makes the first point
            </a>{" "}
            in its own releases.
          </p>
        </div>

        <ul className="nt-downloads">
          <li><a href="/research/locomo-refined/neurotrace-gpt4o-mini-predictions.jsonl" download>neurotrace-gpt4o-mini-predictions.jsonl</a> · 1,382 GPT-4o mini answers, submission format</li>
          <li><a href="/research/locomo-refined/neurotrace-gpt4o-mini-verdicts.jsonl" download>neurotrace-gpt4o-mini-verdicts.jsonl</a> · question, reference answer, GPT-4o mini's answer and the refined verdict</li>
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
