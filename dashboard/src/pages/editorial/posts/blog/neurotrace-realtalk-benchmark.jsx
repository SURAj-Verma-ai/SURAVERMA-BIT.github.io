import "./neurotrace-locomo.css";

const LEADERBOARD = [
  {
    name: "XOS1 NeuroTrace (DeepSeek-V4.1-Flash)",
    note: "6,127 mean tokens per question · 94.6 ms local CPU recall",
    score: 66.72,
    tone: "win",
  },
  {
    name: "GPT-4o (Full Context)",
    note: "Published Table 3 full-conversation baseline · unpruned 21-day chat in prompt",
    score: 62.6,
    tone: "ceiling",
  },
  {
    name: "XOS1 NeuroTrace (GPT-4o mini)",
    note: "Matched model to Table 3 · 5,730 mean tokens per question",
    score: 59.86,
    tone: "win",
  },
  {
    name: "GPT-4o mini (Full Context)",
    note: "Published Table 3 full-conversation baseline · unpruned 21-day chat in prompt",
    score: 55.9,
    tone: "peer",
  },
  {
    name: "GPT-4o (Event Memory)",
    note: "Published Table 3 event-memory baseline",
    score: 37.2,
    tone: "peer",
  },
  {
    name: "GPT-4o mini (Event Memory)",
    note: "Published Table 3 event-memory baseline",
    score: 35.9,
    tone: "peer",
  },
];

const TABLE3_COMPARE = [
  {
    system: "XOS1 NeuroTrace (DeepSeek-V4.1-Flash)",
    multiHop: "61.35%",
    temporal: "68.71%",
    commonsense: "70.09%",
    overall: "66.72%",
    f1: "0.3174",
    win: true,
    mhBest: true,
    csBest: true,
    ovBest: true,
  },
  {
    system: "GPT-4o (Full Context)",
    multiHop: "51.9%",
    temporal: "73.7%",
    commonsense: "62.1%",
    overall: "62.6%",
    f1: "0.335",
    tpBest: true,
    f1Best: true,
  },
  {
    system: "XOS1 NeuroTrace (GPT-4o mini)",
    multiHop: "55.57%",
    temporal: "61.06%",
    commonsense: "62.94%",
    overall: "59.86%",
    f1: "0.3200",
    win: true,
  },
  {
    system: "GPT-4o mini (Full Context)",
    multiHop: "52.8%",
    temporal: "54.9%",
    commonsense: "59.9%",
    overall: "55.9%",
    f1: "0.282",
  },
  {
    system: "GPT-4o (Event Memory)",
    multiHop: "26.6%",
    temporal: "50.1%",
    commonsense: "34.8%",
    overall: "37.2%",
    f1: "0.198",
  },
  {
    system: "GPT-4o mini (Event Memory)",
    multiHop: "25.3%",
    temporal: "42.4%",
    commonsense: "40.0%",
    overall: "35.9%",
    f1: "0.195",
  },
];

const CATEGORY_SPLIT = [
  { name: "Multi-Hop", n: 301, flash: "61.35%", mini: "55.57%", flashF1: "0.3726", miniF1: "0.4006", dsJudge: "57.09%", rowWinner: "flash" },
  { name: "Temporal", n: 319, flash: "68.71%", mini: "61.06%", flashF1: "0.3634", miniF1: "0.3117", dsJudge: "69.06%", rowWinner: "flash" },
  { name: "Commonsense", n: 108, flash: "70.09%", mini: "62.94%", flashF1: "0.2163", miniF1: "0.2478", dsJudge: "66.23%", rowWinner: "flash", catBest: true },
  { name: "Overall (Macro Average)", n: 728, flash: "66.72%", mini: "59.86%", flashF1: "0.3174", miniF1: "0.3200", dsJudge: "64.13%", summary: true, rowWinner: "flash" },
  { name: "Overall (Micro Average)", n: 728, flash: "65.87%", mini: "59.07%", flashF1: "0.3454", miniF1: "0.3390", dsJudge: "63.69%", rowWinner: "flash" },
];

const SAME_MODEL_BARS = [
  { name: "XOS1 NeuroTrace (GPT-4o mini)", note: "5,730 mean tokens per question · sweeps Full Context across every category", score: 59.86, tone: "win" },
  { name: "GPT-4o mini (Full Context)", note: "Published Table 3 baseline reading the entire 21-day conversation", score: 55.9, tone: "peer" },
  { name: "GPT-4o (Event Memory)", note: "Published Table 3 full GPT-4o baseline on retrieved event memory", score: 37.2, tone: "peer" },
  { name: "GPT-4o mini (Event Memory)", note: "Published Table 3 GPT-4o mini baseline on retrieved event memory", score: 35.9, tone: "peer" },
];

const CONVERSATIONS = [
  { conv: 0, speakers: "Emi and Elise", n: 70, flashMacro: "68.11%", flashMicro: "67.00%", miniMacro: "54.60%", miniMicro: "55.91%" },
  { conv: 1, speakers: "Kevin and Elise", n: 73, flashMacro: "72.61%", flashMicro: "72.46%", miniMacro: "72.15%", miniMicro: "71.47%", miniMacBest: true, miniMicBest: true },
  { conv: 2, speakers: "Kevin and Paola", n: 71, flashMacro: "71.84%", flashMicro: "70.31%", miniMacro: "68.01%", miniMicro: "65.82%" },
  { conv: 3, speakers: "Emi and Paola", n: 70, flashMacro: "76.39%", flashMicro: "72.01%", miniMacro: "68.75%", miniMicro: "61.25%", flashMacBest: true },
  { conv: 4, speakers: "Nicolas and Nebraas", n: 76, flashMacro: "63.05%", flashMicro: "63.73%", miniMacro: "49.03%", miniMicro: "50.57%" },
  { conv: 5, speakers: "Vanessa and Nicolas", n: 70, flashMacro: "57.56%", flashMicro: "56.00%", miniMacro: "52.06%", miniMicro: "50.07%" },
  { conv: 6, speakers: "Nebraas and Vanessa", n: 72, flashMacro: "71.28%", flashMicro: "66.18%", miniMacro: "64.44%", miniMicro: "60.76%" },
  { conv: 7, speakers: "Akib and Muhhamed", n: 71, flashMacro: "69.24%", flashMicro: "67.72%", miniMacro: "63.05%", miniMicro: "59.79%" },
  { conv: 8, speakers: "Fahim and Akib", n: 70, flashMacro: "42.97%", flashMicro: "46.69%", miniMacro: "47.30%", miniMicro: "49.30%" },
  { conv: 9, speakers: "Fahim and Muhhamed", n: 85, flashMacro: "69.67%", flashMicro: "74.59%", miniMacro: "55.89%", miniMicro: "64.59%", flashMicBest: true },
];

const PROTOCOL = [
  ["Benchmark", "REALTALK (arXiv:2502.13270), all 10 real-world human conversations spanning 21 days (219 sessions, 8,944 chat bubbles merged into 3,998 dialogue turns)"],
  ["Evaluation Scope", "All 728 scorable questions across Multi-Hop (301), Temporal (319) and Commonsense (108); categories 4 and 5 omitted per the repository's evaluate_memory.py"],
  ["Scoring Metrics", "Official continuous [0, 1] GPT-4o mini judge (gpt_score) and Porter-stemmed Lexical F1 (compute_lexical_score), plus an independent DeepSeek-V4.1-Flash judge pass"],
  ["Aggregation", "Unweighted macro average across the 3 categories matching Table 3 of the REALTALK paper; micro averages across all 728 questions are reported alongside"],
  ["Memory Engine", "Untouched production XOS1 NeuroTrace path writing 20 isolated speaker memories (1,931 active facts, 629 stories, 1,453 graph links, 0 failed writes)"],
  ["Recall Profile", "Local ONNX CPU hybrid retrieval (94.6 ms median across all 20 memories, range 69.3 to 116.1 ms) with speaker-aware routing across retrieved memories"],
  ["Answer Runs", "Dual 728-question runs on the exact same 20 XOS1 memory stores: DeepSeek-V4.1-Flash (66.72%) and GPT-4o mini (59.86%), with only the final answer line passed to the judge"],
  ["Timestamps", "Conversations 1 to 9 align turn dates to session headers to match the official evaluator (which exposes session dates rather than raw UTC bubble offsets); conversation 0 used raw message timestamps"],
  ["Answer Key", "Used completely verbatim across all 728 questions without excluding speaker-swap questions, reference date typos or numeric dot-date formats"],
  ["Verification", "All 728 predictions, reference answers, Lexical F1 values and judge scores for both models are published below in JSONL format for independent re-scoring"],
];

export default function NeuroTraceRealtalkBenchmark() {
  return (
    <div className="ab-frame nt-report">
      <section className="nt-intro-split" aria-labelledby="nt-rt-thesis">
        <div>
          <p className="ab-label">Real-world memory evaluation</p>
          <p className="nt-pull-statement" id="nt-rt-thesis">
            Synthetic benchmarks are tidy. Real human chats across 21 days are messy, unscripted and full of shifting plans. XOS1 NeuroTrace beat full-context GPT-4o on them.
          </p>
        </div>

        <div className="nt-prose">
          <p>
            LoCoMo tests long-term memory using simulated dialogues generated by language models.{" "}
            <a href="https://arxiv.org/abs/2502.13270" target="_blank" rel="noopener noreferrer">
              REALTALK
            </a>{" "}
            replaces simulation with 21 days of real messaging-app conversations between pairs of people: 219 sessions
            and 8,944 chat bubbles packed with incomplete thoughts, slang, implicit callbacks, corrections and erratic
            schedules.
          </p>
          <p>
            On that corpus, the paper's published Table 3 baselines set two distinct bars. Placing the entire 21-day
            conversation directly inside the prompt scores 62.6% with GPT-4o and 55.9% with GPT-4o mini, while event-based
            memory drops sharply to 37.2% and 35.9%. Reading 6,127 mean retrieved tokens from XOS1's local memory engine,
            NeuroTrace with DeepSeek-V4.1-Flash scored 66.72% across all 728 questions, beating full-context GPT-4o by
            4.12 points and GPT-4o Event Memory by 29.52 points.
          </p>
          <p>
            To isolate the contribution of the memory architecture from the answering model, we ran all 728 questions a
            second time on the exact same XOS1 memories using GPT-4o mini itself. NeuroTrace scored 59.86% overall,
            beating GPT-4o mini Full Context across every reported column: Multi-Hop, Temporal, Commonsense, Overall
            and Lexical F1. Every prediction and every judge verdict from both 728-question runs is published below.
          </p>
        </div>
      </section>

      <section className="nt-metrics-band" aria-label="Headline REALTALK metrics">
        <div className="nt-metric is-accent">
          <p className="nt-metric-num">66.72%</p>
          <p className="nt-metric-title">REALTALK Overall</p>
          <p className="nt-metric-note">+4.12 points above full-context GPT-4o (62.6%) across all 728 questions.</p>
        </div>
        <div className="nt-metric">
          <p className="nt-metric-num">59.86%</p>
          <p className="nt-metric-title">Same-Model GPT-4o mini</p>
          <p className="nt-metric-note">+3.96 points above full-context GPT-4o mini (55.9%); +23.96 above Event Memory.</p>
        </div>
        <div className="nt-metric">
          <p className="nt-metric-num">6,127</p>
          <p className="nt-metric-title">Mean Tokens per Query</p>
          <p className="nt-metric-note">5,730 tokens on the GPT-4o mini run instead of the full 21-day chat history.</p>
        </div>
        <div className="nt-metric">
          <p className="nt-metric-num">94.6 ms</p>
          <p className="nt-metric-title">Local CPU Recall</p>
          <p className="nt-metric-note">Zero remote model calls during retrieval; 0 failed writes across 20 memory builds.</p>
        </div>
      </section>

      <section className="nt-section is-first" aria-labelledby="nt-rt-board">
        <div className="nt-section-head">
          <div>
            <p className="ab-label">Official Table 3 comparison</p>
            <h2 id="nt-rt-board">Ahead of Full-Context GPT-4o and Event Memory</h2>
          </div>
          <p className="nt-section-note">
            Evaluated with the official{" "}
            <a href="https://github.com/danny911kr/REALTALK" target="_blank" rel="noopener noreferrer">
              danny911kr/REALTALK
            </a>{" "}
            GPT-4o mini judge and Porter-stemmed Lexical F1 across all 728 questions. Published baseline rows reflect the
            paper's Table 3 figures.
          </p>
        </div>

        <div
          className="nt-leaderboard"
          role="img"
          aria-label="REALTALK overall accuracy comparison showing XOS1 NeuroTrace at 66.72% above GPT-4o Full Context at 62.6% and XOS1 GPT-4o mini at 59.86% above GPT-4o mini Full Context at 55.9%"
        >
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

        <div className="nt-table-wrap">
          <table className="nt-table">
            <thead>
              <tr>
                <th>System</th>
                <th>Multi-Hop</th>
                <th>Temporal</th>
                <th>Commonsense</th>
                <th>Overall</th>
                <th>Lexical F1</th>
              </tr>
            </thead>
            <tbody>
              {TABLE3_COMPARE.map((row) => (
                <tr className={row.win ? "is-summary" : ""} key={row.system}>
                  <td>{row.win ? <strong>{row.system}</strong> : row.system}</td>
                  <td className={row.mhBest ? "is-best" : ""}>{row.multiHop}</td>
                  <td className={row.tpBest ? "is-best" : ""}>{row.temporal}</td>
                  <td className={row.csBest ? "is-best" : ""}>{row.commonsense}</td>
                  <td className={row.ovBest ? "is-best" : ""}>{row.overall}</td>
                  <td className={row.f1Best ? "is-best" : ""}>{row.f1}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="nt-section" aria-labelledby="nt-rt-same">
        <div className="nt-section-head">
          <div>
            <p className="ab-label">Matched-model check</p>
            <h2 id="nt-rt-same">Sweeping Full Context on GPT-4o mini Alone</h2>
          </div>
          <p className="nt-section-note">
            With identical GPT-4o mini weights generating answers, XOS1 NeuroTrace outperforms Full Context on all five
            metrics while outperforming GPT-4o Full Context in Multi-Hop (55.57% vs 51.9%) and Commonsense (62.94% vs 62.1%).
          </p>
        </div>

        <div
          className="nt-leaderboard"
          role="img"
          aria-label="Matched GPT-4o mini leaderboard: XOS1 NeuroTrace 59.86%, GPT-4o mini Full Context 55.9%, GPT-4o Event Memory 37.2%, GPT-4o mini Event Memory 35.9%"
        >
          {SAME_MODEL_BARS.map((row) => (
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
                <th>Question Category</th>
                <th>Questions</th>
                <th>DeepSeek (GPT Judge)</th>
                <th>DeepSeek (DS Judge)</th>
                <th>GPT-4o mini</th>
                <th>Lexical F1 (DS / Mini)</th>
              </tr>
            </thead>
            <tbody>
              {CATEGORY_SPLIT.map((row) => (
                <tr className={row.summary ? "is-summary" : ""} key={row.name}>
                  <td>{row.summary ? <strong>{row.name}</strong> : row.name}</td>
                  <td>{row.n}</td>
                  <td className={row.rowWinner === "flash" ? "is-best" : ""}>{row.flash}</td>
                  <td>{row.dsJudge}</td>
                  <td className={row.rowWinner === "mini" ? "is-best" : ""}>{row.mini}</td>
                  <td>{row.flashF1} / {row.miniF1}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="nt-section" aria-labelledby="nt-rt-convs">
        <div className="nt-section-head">
          <div>
            <p className="ab-label">All 10 conversations</p>
            <h2 id="nt-rt-convs">Complete Breakdown Across Every REALTALK Chat</h2>
          </div>
          <p className="nt-section-note">
            Building 20 isolated speaker stores produced 1,931 active facts, 629 woven stories and 1,453 graph links with
            0 failed writes. Conversations 1 to 9 average 66.56% macro overall with DeepSeek-V4.1-Flash (69.41% Temporal)
            and 60.38% with GPT-4o mini (62.20% Temporal).
          </p>
        </div>

        <div className="nt-table-wrap">
          <table className="nt-table">
            <thead>
              <tr>
                <th>Chat</th>
                <th>Participants</th>
                <th>Questions</th>
                <th>DeepSeek Macro</th>
                <th>DeepSeek Micro</th>
                <th>GPT-4o mini Macro</th>
                <th>GPT-4o mini Micro</th>
              </tr>
            </thead>
            <tbody>
              {CONVERSATIONS.map((c) => (
                <tr key={c.conv}>
                  <td>{c.conv}</td>
                  <td>{c.speakers}</td>
                  <td>{c.n}</td>
                  <td className={c.flashMacBest ? "is-best" : ""}>{c.flashMacro}</td>
                  <td className={c.flashMicBest ? "is-best" : ""}>{c.flashMicro}</td>
                  <td className={c.miniMacBest ? "is-best" : ""}>{c.miniMacro}</td>
                  <td className={c.miniMicBest ? "is-best" : ""}>{c.miniMicro}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="nt-section" aria-labelledby="nt-rt-method">
        <div className="nt-section-head">
          <div>
            <p className="ab-label">Protocol</p>
            <h2 id="nt-rt-method">How We Tested</h2>
          </div>
          <p className="nt-section-note">
            Full coverage across all 728 scorable questions with zero cherry-picking or filtered omissions. On request, we
            re-run the complete evaluation from scratch under independent third-party supervision.
          </p>
        </div>

        <div className="nt-table-wrap">
          <table className="nt-table">
            <tbody>
              {PROTOCOL.map(([k, v]) => (
                <tr key={k}><td>{k}</td><td>{v}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="nt-section" aria-labelledby="nt-rt-proof">
        <div className="nt-section-head">
          <div>
            <p className="ab-label">Proof</p>
            <h2 id="nt-rt-proof">All 728 Predictions and Judge Verdicts</h2>
          </div>
          <p className="nt-section-note">
            Every question ID, gold answer, model prediction, Lexical F1 score and official GPT-4o mini judge verdict from
            both runs is published directly below so anyone can audit or re-score the evaluation independently.
          </p>
        </div>
        <ul className="nt-downloads">
          <li>
            <a href="/research/realtalk/neurotrace-realtalk-deepseek-predictions.jsonl" download>
              neurotrace-realtalk-deepseek-predictions.jsonl
            </a>{" "}
            · 728 predictions (DeepSeek-V4.1-Flash, 66.72% overall)
          </li>
          <li>
            <a href="/research/realtalk/neurotrace-realtalk-deepseek-verdicts.jsonl" download>
              neurotrace-realtalk-deepseek-verdicts.jsonl
            </a>{" "}
            · 728 questions, reference answers, Lexical F1 and both LLM judge verdicts
          </li>
          <li>
            <a href="/research/realtalk/neurotrace-realtalk-gpt4o-mini-predictions.jsonl" download>
              neurotrace-realtalk-gpt4o-mini-predictions.jsonl
            </a>{" "}
            · 728 predictions (GPT-4o mini, 59.86% overall)
          </li>
          <li>
            <a href="/research/realtalk/neurotrace-realtalk-gpt4o-mini-verdicts.jsonl" download>
              neurotrace-realtalk-gpt4o-mini-verdicts.jsonl
            </a>{" "}
            · 728 questions, reference answers, Lexical F1 and official GPT-4o mini judge verdicts
          </li>
        </ul>
      </section>

      <div className="nt-principles">
        <section>
          <span>01</span>
          <h3>Why memory beats dumping 21 days into context.</h3>
          <p>
            Stuffing raw human chat logs into a giant prompt mixes casual banter, typoed side threads and superseded dates
            together. Curating discrete facts, linked entities and verbatim episodes lets smaller retrieved slices beat
            the unpruned transcript itself.
          </p>
        </section>
        <section>
          <span>02</span>
          <h3>Independently verifiable end to end.</h3>
          <p>
            Both the primary DeepSeek-V4.1-Flash run (66.72%) and the matched GPT-4o mini run (59.86%) publish every
            single prediction and judge score across all 728 questions with nothing withheld.
          </p>
        </section>
        <section>
          <span>03</span>
          <h3>Built for real PC continuity.</h3>
          <p>
            Across LoCoMo (89.4%), LoCoMo-Refined (82.71%) and REALTALK (66.72%), the same local on-device memory engine
            now tops three distinct long-horizon memory benchmarks at sub-100 ms recall speed on CPU.
          </p>
        </section>
      </div>

      <section className="nt-refs" aria-label="References">
        <h3>References</h3>
        <ol>
          <li>
            Lee et al., <em>REALTALK: A 21-Day Real-World Dataset for Long-Term Conversation</em>, 2025:{" "}
            <a href="https://arxiv.org/abs/2502.13270" target="_blank" rel="noopener noreferrer">arXiv:2502.13270</a>
          </li>
          <li>
            REALTALK Official Repository and Evaluator:{" "}
            <a href="https://github.com/danny911kr/REALTALK" target="_blank" rel="noopener noreferrer">danny911kr/REALTALK</a>
          </li>
          <li>
            XOS1 NeuroTrace on LoCoMo-Refined (82.71%):{" "}
            <a href="/blog/neurotrace-locomo-refined/">full report</a> and original LoCoMo (89.4%):{" "}
            <a href="/blog/neurotrace-locomo-benchmark/">full report</a>
          </li>
        </ol>
      </section>
    </div>
  );
}
