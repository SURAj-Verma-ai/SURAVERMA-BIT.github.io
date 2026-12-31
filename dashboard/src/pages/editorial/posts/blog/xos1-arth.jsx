import "./neurotrace-locomo.css";

const MODELS = ["XOS1 Arth", "e5-small", "bekko", "granite", "paraphrase", "bge (English only)"];

// One row per test, scores in the order of MODELS. null: the model cannot do that test.
const TESTS = [
  ["Typed in English letters, 9 languages (Dakshina)", [81.4, 37.9, 44.8, 5.7, 3.8, null]],
  ["Indian language to English, 10 languages (IN22)", [99.8, 98.6, 99.8, 34.5, 36.9, null]],
  ["Indian language to English, 10 languages (FLORES-200)", [99.9, 99.3, 99.8, 34.8, 39.4, null]],
  ["Assistant requests, Indian language to English, 6 languages (MASSIVE)", [78.3, 66.0, 73.3, 19.0, 17.7, null]],
  ["Sentence similarity across languages, 10 languages (Indic STS)", [52.8, 42.5, 51.3, 16.9, 24.0, null]],
  ["Between Indian languages, 90 language pairs (FLORES-200)", [99.9, 99.9, 99.8, 13.5, 20.7, null]],
  ["Hindi question to English passage (XQuAD)", [83.7, 81.2, 83.2, 60.1, 63.2, null]],
  ["Hindi question to Hindi passage (XQuAD)", [88.8, 90.8, 87.2, 76.9, 65.1, null]],
  ["English sentence similarity (STS Benchmark)", [85.8, 83.9, 85.8, 78.0, 84.2, 85.7]],
  ["English search, 13 datasets (NanoBEIR)", [60.2, 58.2, 61.8, 58.9, 46.9, 62.6]],
];
const AVERAGE = [85.6, 77.0, 79.9, 32.7, 33.9, null];

const TYPED_BARS = [
  { name: "XOS1 Arth", note: "123M parameters", score: 81.4, tone: "win" },
  { name: "bekko-embedding-v1-a25m", note: "123M parameters", score: 44.8, tone: "peer" },
  { name: "multilingual-e5-small", note: "118M parameters", score: 37.9, tone: "peer" },
  { name: "granite-embedding-97m-multilingual-r2", note: "97M parameters", score: 5.7, tone: "peer" },
  { name: "paraphrase-multilingual-MiniLM-L12-v2", note: "118M parameters", score: 3.8, tone: "peer" },
];

// Language, XOS1 Arth, e5-small, bekko
const TYPED_BY_LANGUAGE = [
  ["Hindi", 95.0, 43.6, 55.0],
  ["Punjabi", 89.9, 40.0, 48.0],
  ["Marathi", 88.6, 47.3, 52.1],
  ["Gujarati", 85.7, 27.4, 38.8],
  ["Bengali", 81.8, 47.0, 52.6],
  ["Kannada", 77.5, 33.2, 38.0],
  ["Telugu", 76.5, 38.2, 45.4],
  ["Malayalam", 70.6, 35.9, 41.4],
  ["Tamil", 66.5, 28.9, 32.3],
];

// Model, file (MB), English (ms), Hindi (ms), memory (MB)
const COST = [
  ["XOS1 Arth", 124, 9.3, 13.3, 222],
  ["multilingual-e5-small", 118, 8.7, 9.0, 527],
  ["bekko-embedding-v1-a25m", 124, 9.1, 13.7, 357],
  ["granite-embedding-97m-multilingual-r2", 98, 10.2, 14.3, 296],
  ["paraphrase-multilingual-MiniLM-L12-v2", 118, 8.9, 9.3, 526],
  ["bge-small-en-v1.5", 34, 7.6, null, 201],
];

const PROTOCOL = [
  ["Compared models", "Four open multilingual models of similar size and one English model, selected before any results were seen. The English model is not scored on Indian-language tests."],
  ["Test conditions", "All models were tested on the same items and the same laptop, using the input format given in each model's documentation."],
  ["Training data", "No test set was used in training. The final model was selected on separate validation sets."],
  ["Overlap", "Test sentences that also appear in the training text were removed for every model."],
  ["Precision", "Accuracy was measured at full precision for every model."],
  ["Significance", "Differences of less than half a point should be read as equivalent."],
];

const PROOF = [
  ["xos1-arth.jsonl.gz", "XOS1 Arth"],
  ["multilingual-e5-small.jsonl.gz", "multilingual-e5-small"],
  ["bekko-embedding-v1-a25m.jsonl.gz", "bekko-embedding-v1-a25m"],
  ["granite-embedding-97m-multilingual-r2.jsonl.gz", "granite-embedding-97m-multilingual-r2"],
  ["paraphrase-multilingual-minilm-l12-v2.jsonl.gz", "paraphrase-multilingual-MiniLM-L12-v2"],
  ["bge-small-en-v1.5.jsonl.gz", "bge-small-en-v1.5"],
  ["versions.json", "exact version of every test set and model"],
];

const score = (value) => (value === null ? "–" : value.toFixed(1));

function Cells({ values }) {
  const best = Math.max(...values.filter((v) => v !== null));
  return values.map((value, i) => (
    <td className={value === best ? "is-best" : ""} key={MODELS[i]}>{score(value)}</td>
  ));
}

export default function ResearchArticle() {
  return (
    <div className="ab-frame nt-report">
      <section className="nt-intro-split" aria-labelledby="xe-thesis">
        <div>
          <p className="ab-label">Model release</p>
          <p className="nt-pull-statement" id="xe-thesis">
            XOS1 Arth is designed for Indian languages written in their own scripts and in English letters.
          </p>
        </div>

        <div className="nt-prose">
          <p>
            XiteAI is introducing XOS1 Arth, a compact text embedding model for Indian languages and English. It matches
            text by meaning, so a question can be paired with the passage that answers it even when the two share no
            words. Arth is the Hindi word for meaning.
          </p>
          <p>
            Hindi, Tamil, Bengali and other Indian languages are often typed in English letters rather than in their own
            scripts. For example, “meri maa ka janamdin kab hai” is Hindi for “when is my mother&rsquo;s birthday”. On
            sentences typed this way in nine Indian languages, XOS1 Arth retrieves the correct match 81.4% of the time.
            The next best model in the comparison retrieves it 44.8% of the time.
          </p>
          <p>
            XOS1 Arth has 123 million parameters and runs on a laptop processor using 222 MB of memory. It is built on{" "}
            <a href="https://huggingface.co/hotchpotch/bekko-embedding-v1-a25m" target="_blank" rel="noopener noreferrer">
              bekko-embedding-v1-a25m
            </a>
            , an open model by Yuichi Tateno, and trained further by XiteAI. This report compares it with five open
            models, including bekko, on ten public tests.
          </p>
        </div>
      </section>

      <section className="nt-metrics-band" aria-label="Headline results">
        <div className="nt-metric is-accent">
          <p className="nt-metric-num">81.4%</p>
          <p className="nt-metric-title">Typed in English Letters</p>
          <p className="nt-metric-note">Average across nine Indian languages. Next best model: 44.8%.</p>
        </div>
        <div className="nt-metric">
          <p className="nt-metric-num">95.0%</p>
          <p className="nt-metric-title">Hindi in English Letters</p>
          <p className="nt-metric-note">Next best model: 55.0%.</p>
        </div>
        <div className="nt-metric">
          <p className="nt-metric-num">85.6</p>
          <p className="nt-metric-title">Indian-Language Average</p>
          <p className="nt-metric-note">Mean score on eight tests. Next best model: 79.9.</p>
        </div>
        <div className="nt-metric">
          <p className="nt-metric-num">222 MB</p>
          <p className="nt-metric-title">Memory in Use</p>
          <p className="nt-metric-note">On a laptop processor. multilingual-e5-small uses 527 MB.</p>
        </div>
      </section>

      <section className="nt-section is-first" aria-labelledby="xe-typed">
        <div className="nt-section-head">
          <div>
            <p className="ab-label">Typed text</p>
            <h2 id="xe-typed">Indian Languages Typed in English Letters</h2>
          </div>
          <p className="nt-section-note">
            The sentences are from the public Dakshina dataset. The score is the share of sentences for which a model
            ranks the same sentence, written in its own script, first.
          </p>
        </div>

        <div className="nt-leaderboard" role="img" aria-label="Typed text: XOS1 Arth 81.4%, bekko 44.8%, e5-small 37.9%, granite 5.7%, paraphrase 3.8%">
          {TYPED_BARS.map((row) => (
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

        <div className="nt-table-wrap">
          <table className="nt-table">
            <thead>
              <tr><th>Language</th><th>XOS1 Arth</th><th>e5-small</th><th>bekko</th></tr>
            </thead>
            <tbody>
              {TYPED_BY_LANGUAGE.map(([language, ours, e5, bekko]) => (
                <tr key={language}>
                  <td>{language}</td>
                  <td className="is-best">{score(ours)}</td>
                  <td>{score(e5)}</td>
                  <td>{score(bekko)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="nt-section" aria-labelledby="xe-all">
        <div className="nt-section-head">
          <div>
            <p className="ab-label">Full results</p>
            <h2 id="xe-all">Results on Ten Public Tests</h2>
          </div>
          <p className="nt-section-note">
            Higher scores are better, and the best score in each row is in bold. Similarity tests report agreement with
            human ratings, and English search reports nDCG@10. All other tests report how often the correct text is
            ranked first.
          </p>
        </div>

        <div className="nt-table-wrap">
          <table className="nt-table">
            <thead>
              <tr><th>Test</th>{MODELS.map((m) => <th key={m}>{m}</th>)}</tr>
            </thead>
            <tbody>
              {TESTS.map(([name, values]) => (
                <tr key={name}>
                  <td>{name}</td>
                  <Cells values={values} />
                </tr>
              ))}
              <tr className="is-summary">
                <td><strong>Average of the eight Indian-language tests</strong></td>
                <Cells values={AVERAGE} />
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="nt-section" aria-labelledby="xe-cost">
        <div className="nt-section-head">
          <div>
            <p className="ab-label">Efficiency</p>
            <h2 id="xe-cost">Size, Speed and Memory</h2>
          </div>
          <p className="nt-section-note">
            Measured on a laptop processor with four threads, one sentence at a time, with every model in 8-bit form.
            Times are the median of five runs. File size covers the model only. XOS1 Arth and bekko also use a 34 MB
            tokenizer file.
          </p>
        </div>

        <div className="nt-table-wrap">
          <table className="nt-table">
            <thead>
              <tr><th>Model</th><th>File (MB)</th><th>English (ms)</th><th>Hindi (ms)</th><th>Memory (MB)</th></tr>
            </thead>
            <tbody>
              {COST.map(([name, file, english, hindi, memory]) => (
                <tr key={name}>
                  <td>{name}</td>
                  <td>{file}</td>
                  <td>{score(english)}</td>
                  <td>{score(hindi)}</td>
                  <td>{memory}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="nt-section" aria-labelledby="xe-method">
        <div className="nt-section-head">
          <div>
            <p className="ab-label">Method</p>
            <h2 id="xe-method">Evaluation Method</h2>
          </div>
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

      <section className="nt-section" aria-labelledby="xe-proof">
        <div className="nt-section-head">
          <div>
            <p className="ab-label">Data</p>
            <h2 id="xe-proof">Result Files</h2>
          </div>
          <p className="nt-section-note">
            The files list every test item with each model&rsquo;s result. All accuracy scores in this report can be
            recalculated from them.
          </p>
        </div>
        <ul className="nt-downloads">
          {PROOF.map(([file, about]) => (
            <li key={file}>
              <a href={`/research/xos1-arth/${file}`} download>{file}</a> · {about}
            </li>
          ))}
        </ul>
      </section>

      <section className="nt-section" aria-labelledby="xe-licence">
        <div className="nt-section-head">
          <div>
            <p className="ab-label">Licence</p>
            <h2 id="xe-licence">Availability</h2>
          </div>
          <p className="nt-section-note">
            XOS1 Arth is developed by XiteAI exclusively for XOS1. It is proprietary, and it is not licensed for use in
            other products or by other companies. It is built on bekko-embedding-v1-a25m, which is used under the MIT
            License.
          </p>
        </div>
      </section>
    </div>
  );
}
