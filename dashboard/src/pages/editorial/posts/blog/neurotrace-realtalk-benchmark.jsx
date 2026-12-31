import "./neurotrace-locomo.css";

const LEADERBOARD = [
  {
    name: "XOS1 NeuroTrace (DeepSeek-V4.1-Flash)",
    note: "6,127 tokens per question",
    score: 66.72,
    tone: "win",
  },
  {
    name: "GPT-4o (Full Context)",
    note: "Published baseline · full conversation in context",
    score: 62.6,
    tone: "ceiling",
  },
  {
    name: "XOS1 NeuroTrace (GPT-4o mini)",
    note: "5,730 tokens per question",
    score: 59.86,
    tone: "win",
  },
  {
    name: "GPT-4o mini (Full Context)",
    note: "Published baseline · full conversation in context",
    score: 55.9,
    tone: "peer",
  },
  {
    name: "GPT-4o (Event Memory)",
    note: "Published baseline · event memory",
    score: 37.2,
    tone: "peer",
  },
  {
    name: "GPT-4o mini (Event Memory)",
    note: "Published baseline · event memory",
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
  { name: "XOS1 NeuroTrace (GPT-4o mini)", note: "5,730 tokens per question", score: 59.86, tone: "win" },
  { name: "GPT-4o mini (Full Context)", note: "Published baseline · full conversation in context", score: 55.9, tone: "peer" },
  { name: "GPT-4o (Event Memory)", note: "Published baseline · event memory", score: 37.2, tone: "peer" },
  { name: "GPT-4o mini (Event Memory)", note: "Published baseline · event memory", score: 35.9, tone: "peer" },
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
  ["Benchmark", "REALTALK (arXiv:2502.13270), all ten conversations over 21 days, with 219 sessions and 8,944 messages merged into 3,998 dialogue turns"],
  ["Questions", "All 728 questions covered by the official evaluator: Multi-Hop (301), Temporal (319) and Commonsense (108)"],
  ["Scoring", "The official GPT-4o mini judge, which gives a score between 0 and 1, and Porter-stemmed lexical F1. A second judge, DeepSeek-V4.1-Flash, is reported alongside"],
  ["Aggregation", "The unweighted average of the three categories, as in Table 3 of the REALTALK paper. Averages across all 728 questions are also reported"],
  ["Memory", "Written by XOS1, with a separate memory for each speaker, 20 in total"],
  ["Recall time", "94.6 ms median on a CPU across all 20 memories, with a range of 69.3 to 116.1 ms"],
  ["Answer models", "DeepSeek-V4.1-Flash (66.72%) and GPT-4o mini (59.86%), using the same 20 memories. Only the final answer line is passed to the judge"],
  ["Timestamps", "Session dates for conversations 1 to 9, as in the official evaluator, and message timestamps for conversation 0"],
  ["Answer key", "Used as published"],
  ["Verification", "The predictions, reference answers, lexical F1 values and judge scores of both runs are published below"],
];

export default function NeuroTraceRealtalkBenchmark() {
  return (
    <div className="ab-frame nt-report">
      <section className="nt-intro-split" aria-labelledby="nt-rt-thesis">
        <div>
          <p className="ab-label">Benchmark report</p>
          <p className="nt-pull-statement" id="nt-rt-thesis">
            REALTALK measures long-term memory on real conversations between people, collected over 21 days.
          </p>
        </div>

        <div className="nt-prose">
          <p>
            Benchmarks for conversational memory such as LoCoMo use generated dialogue.{" "}
            <a href="https://arxiv.org/abs/2502.13270" target="_blank" rel="noopener noreferrer">
              REALTALK
            </a>{" "}
            uses messages exchanged by pairs of people over 21 days. The dataset contains ten conversations with 219 sessions
            and 8,944 messages.
          </p>
          <p>
            XOS1 NeuroTrace scored 66.72% across all 728 questions with DeepSeek-V4.1-Flash as the answer model. In the
            results published with the benchmark, GPT-4o scores 62.6% with the full conversation in context and 37.2% with
            event memory. NeuroTrace supplied an average of 6,127 tokens per question.
          </p>
          <p>
            To separate the contribution of the memory system from that of the answer model, the evaluation was repeated on
            the same memories with GPT-4o mini. NeuroTrace scored 59.86%, compared with 55.9% for GPT-4o mini with the full
            conversation in context. The predictions and verdicts of both runs are published with this report.
          </p>
        </div>
      </section>

      <section className="nt-metrics-band" aria-label="Main results">
        <div className="nt-metric is-accent">
          <p className="nt-metric-num">66.72%</p>
          <p className="nt-metric-title">REALTALK Overall</p>
          <p className="nt-metric-note">All 728 questions. GPT-4o with full context: 62.6%.</p>
        </div>
        <div className="nt-metric">
          <p className="nt-metric-num">59.86%</p>
          <p className="nt-metric-title">With GPT-4o Mini</p>
          <p className="nt-metric-note">GPT-4o mini with full context: 55.9%.</p>
        </div>
        <div className="nt-metric">
          <p className="nt-metric-num">6,127</p>
          <p className="nt-metric-title">Tokens per Question</p>
          <p className="nt-metric-note">Average with DeepSeek-V4.1-Flash. GPT-4o mini run: 5,730.</p>
        </div>
        <div className="nt-metric">
          <p className="nt-metric-num">94.6 ms</p>
          <p className="nt-metric-title">Recall Time</p>
          <p className="nt-metric-note">Median on a CPU, without remote model calls.</p>
        </div>
      </section>

      <section className="nt-section is-first" aria-labelledby="nt-rt-board">
        <div className="nt-section-head">
          <div>
            <p className="ab-label">Overall results</p>
            <h2 id="nt-rt-board">Comparison With Published Baselines</h2>
          </div>
          <p className="nt-section-note">
            NeuroTrace was evaluated with the judge and lexical F1 metric of the official{" "}
            <a href="https://github.com/danny911kr/REALTALK" target="_blank" rel="noopener noreferrer">
              danny911kr/REALTALK
            </a>{" "}
            repository. Baseline results are from Table 3 of the REALTALK paper. The best result in each column is in bold.
          </p>
        </div>

        <div
          className="nt-leaderboard"
          role="img"
          aria-label="REALTALK overall accuracy: XOS1 NeuroTrace 66.72%, GPT-4o Full Context 62.6%, XOS1 NeuroTrace with GPT-4o mini 59.86%, GPT-4o mini Full Context 55.9%, GPT-4o Event Memory 37.2%, GPT-4o mini Event Memory 35.9%"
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
            <p className="ab-label">Matched answer model</p>
            <h2 id="nt-rt-same">Results With GPT-4o Mini</h2>
          </div>
          <p className="nt-section-note">
            With GPT-4o mini as the answer model, NeuroTrace scored higher than the full conversation in context on all five
            reported measures. The second table compares the two answer models by question category.
          </p>
        </div>

        <div
          className="nt-leaderboard"
          role="img"
          aria-label="REALTALK results with GPT-4o mini: XOS1 NeuroTrace 59.86%, GPT-4o mini Full Context 55.9%, GPT-4o Event Memory 37.2%, GPT-4o mini Event Memory 35.9%"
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
                <th>Question category</th>
                <th>Questions</th>
                <th>DeepSeek (GPT-4o mini judge)</th>
                <th>DeepSeek (DeepSeek judge)</th>
                <th>GPT-4o mini</th>
                <th>Lexical F1 (DeepSeek / GPT-4o mini)</th>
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
            <p className="ab-label">Detailed results</p>
            <h2 id="nt-rt-convs">Results by Conversation</h2>
          </div>
          <p className="nt-section-note">
            Macro averages give equal weight to the three question categories. Micro averages give equal weight to every
            question.
          </p>
        </div>

        <div className="nt-table-wrap">
          <table className="nt-table">
            <thead>
              <tr>
                <th>Conversation</th>
                <th>Participants</th>
                <th>Questions</th>
                <th>DeepSeek, macro</th>
                <th>DeepSeek, micro</th>
                <th>GPT-4o mini, macro</th>
                <th>GPT-4o mini, micro</th>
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
            <p className="ab-label">Method</p>
            <h2 id="nt-rt-method">Evaluation Method</h2>
          </div>
          <p className="nt-section-note">
            All 728 questions were answered and graded with both answer models. On request, XiteAI will repeat the
            evaluation under independent supervision.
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

      <section className="nt-section" aria-labelledby="nt-rt-proof">
        <div className="nt-section-head">
          <div>
            <p className="ab-label">Data</p>
            <h2 id="nt-rt-proof">Result Files</h2>
          </div>
          <p className="nt-section-note">
            The files contain the question identifiers, reference answers, predictions, lexical F1 scores and judge verdicts
            of both runs, and can be used to score the evaluation independently.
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
            · 728 questions, reference answers, lexical F1 and the verdicts of both judges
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
            · 728 questions, reference answers, lexical F1 and GPT-4o mini judge verdicts
          </li>
        </ul>
      </section>

      <div className="nt-principles">
        <section>
          <span>01</span>
          <h3>Accuracy and context</h3>
          <p>
            With GPT-4o mini, NeuroTrace scored 3.96 points above the same model with the full conversation in context,
            using an average of 5,730 tokens per question.
          </p>
        </section>
        <section>
          <span>02</span>
          <h3>Comparability</h3>
          <p>
            The GPT-4o mini run uses the same answer model as the published baseline, which allows a direct comparison
            between the two approaches.
          </p>
        </section>
        <section>
          <span>03</span>
          <h3>Related reports</h3>
          <p>
            NeuroTrace has also been evaluated on <a href="/blog/neurotrace-locomo-benchmark/">LoCoMo</a> (89.4%) and{" "}
            <a href="/blog/neurotrace-locomo-refined/">LoCoMo-Refined</a> (82.71%).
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
            REALTALK repository and evaluator:{" "}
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
