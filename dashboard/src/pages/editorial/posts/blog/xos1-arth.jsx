import "./neurotrace-locomo.css";

const MODELS = ["XOS1 Arth", "e5-small", "bekko", "granite", "paraphrase", "bge (English only)"];

// One row per test, scores in the order of MODELS. null: the model cannot do that test.
const TESTS = [
  ["Typed in English letters, 9 languages (Dakshina)", [81.4, 37.9, 44.8, 5.7, 3.8, null]],
  ["Indian sentence to its English, 10 languages (IN22)", [99.8, 98.6, 99.8, 34.5, 36.9, null]],
  ["Indian sentence to its English, 10 languages (FLORES-200)", [99.9, 99.3, 99.8, 34.8, 39.4, null]],
  ["Indian request to its English, 6 languages (MASSIVE)", [78.3, 66.0, 73.3, 19.0, 17.7, null]],
  ["Meaning match across languages, 10 languages (Indic STS)", [52.8, 42.5, 51.3, 16.9, 24.0, null]],
  ["One Indian language to another, 90 pairs (FLORES-200)", [99.9, 99.9, 99.8, 13.5, 20.7, null]],
  ["Hindi question, English passage (XQuAD)", [83.7, 81.2, 83.2, 60.1, 63.2, null]],
  ["Hindi question, Hindi passage (XQuAD)", [88.8, 90.8, 87.2, 76.9, 65.1, null]],
  ["English meaning match (STS Benchmark)", [85.8, 83.9, 85.8, 78.0, 84.2, 85.7]],
  ["English search, 13 sets (NanoBEIR)", [60.2, 58.2, 61.8, 58.9, 46.9, 62.6]],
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
  ["XOS1 Arth, PC size", 124, 9.3, 13.3, 222],
  ["multilingual-e5-small", 118, 8.7, 9.0, 527],
  ["bekko-embedding-v1-a25m", 124, 9.1, 13.7, 357],
  ["granite-embedding-97m-multilingual-r2", 98, 10.2, 14.3, 296],
  ["paraphrase-multilingual-MiniLM-L12-v2", 118, 8.9, 9.3, 526],
  ["bge-small-en-v1.5", 34, 7.6, null, 201],
];

const PROTOCOL = [
  ["Rivals", "Open models of a similar size, chosen before any score was seen. The English-only model shows a dash on Indian-language tests."],
  ["Same conditions", "Every model ran on the same items on the same laptop, and was asked the way its own model card says."],
  ["Training and testing", "No test set was used for training. The final model was selected on separate practice sets."],
  ["Duplicates", "Test sentences that also appear in the training text are removed for every model."],
  ["Precision", "Accuracy is measured at full precision for XOS1 Arth and every model compared with it."],
  ["Reading the numbers", "A difference under half a point is best read as level."],
];

const PROOF = [
  ["xos1-arth.jsonl.gz", "XOS1 Arth"],
  ["multilingual-e5-small.jsonl.gz", "multilingual-e5-small"],
  ["bekko-embedding-v1-a25m.jsonl.gz", "bekko-embedding-v1-a25m"],
  ["granite-embedding-97m-multilingual-r2.jsonl.gz", "granite-embedding-97m-multilingual-r2"],
  ["paraphrase-multilingual-minilm-l12-v2.jsonl.gz", "paraphrase-multilingual-MiniLM-L12-v2"],
  ["bge-small-en-v1.5.jsonl.gz", "bge-small-en-v1.5"],
  ["versions.json", "exact version of every test set and rival"],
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
          <p className="ab-label">Research</p>
          <p className="nt-pull-statement" id="xe-thesis">
            “meri maa ka janamdin kab hai” is Hindi, typed on an English keyboard. It asks when my mother&rsquo;s birthday
            is.
          </p>
        </div>

        <div className="nt-prose">
          <p>
            XOS1 Arth is a small model that finds things by meaning. You ask a question and it picks out the
            note that answers it, even if the two share no words. Arth is the Hindi word for meaning.
          </p>
          <p>
            Many people type Hindi, Tamil or Bengali this way, and small multilingual models struggle with it. On sentences
            typed like this, the strongest of the four multilingual models in our comparison finds the right one 44.8
            times in 100. XOS1 Arth finds it 81.4 times in 100, and 95 times in 100 for Hindi.
          </p>
          <p>
            XOS1 Arth is built on{" "}
            <a href="https://huggingface.co/hotchpotch/bekko-embedding-v1-a25m" target="_blank" rel="noopener noreferrer">
              bekko-embedding-v1-a25m
            </a>
            , an open model by Yuichi Tateno, and trained further by XiteAI. bekko is included in the comparison.
          </p>
        </div>
      </section>

      <section className="nt-metrics-band" aria-label="Headline results">
        <div className="nt-metric is-accent">
          <p className="nt-metric-num">81.4%</p>
          <p className="nt-metric-title">Typed in English letters</p>
          <p className="nt-metric-note">Nine Indian languages. The next best model of its size: 44.8%.</p>
        </div>
        <div className="nt-metric">
          <p className="nt-metric-num">95.0%</p>
          <p className="nt-metric-title">Typed Hindi</p>
          <p className="nt-metric-note">The next best model of its size: 55.0%.</p>
        </div>
        <div className="nt-metric">
          <p className="nt-metric-num">85.6</p>
          <p className="nt-metric-title">Indian-language average</p>
          <p className="nt-metric-note">Across eight tests. The next best: 79.9.</p>
        </div>
        <div className="nt-metric">
          <p className="nt-metric-num">222 MB</p>
          <p className="nt-metric-title">Memory while running</p>
          <p className="nt-metric-note">On a laptop processor, with no graphics card. multilingual-e5-small: 527 MB.</p>
        </div>
      </section>

      <section className="nt-section is-first" aria-labelledby="xe-typed">
        <div className="nt-section-head">
          <div>
            <p className="ab-label">Typed in English letters</p>
            <h2 id="xe-typed">Results on typed text</h2>
          </div>
          <p className="nt-section-note">
            The sentences come from Dakshina: people typed them in English letters. The score is how often the model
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
            <p className="ab-label">All tests</p>
            <h2 id="xe-all">Ten public tests</h2>
          </div>
          <p className="nt-section-note">
            Higher is better. For finding tests the score is how often the right text comes first, in 100. Meaning
            match is agreement with human raters. English search uses nDCG@10, a standard measure of how high the right
            results come.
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
            <p className="ab-label">On a laptop</p>
            <h2 id="xe-cost">Size, speed and memory</h2>
          </div>
          <p className="nt-section-note">
            Processor only, one sentence at a time, the middle of five runs. File size is the model alone; XOS1 Arth
            and bekko also need a 34 MB word list.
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
            <p className="ab-label">Protocol</p>
            <h2 id="xe-method">How we tested</h2>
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
            <h2 id="xe-proof">Published results</h2>
          </div>
          <p className="nt-section-note">
            Each line in these files is one test item and a model's result on it. Every score above can be recomputed from
            them.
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
            <h2 id="xe-licence">Use of the model</h2>
          </div>
          <p className="nt-section-note">
            XOS1 Arth belongs to XiteAI. It is not open source, and other products and companies may not use it.
            It is not in the XOS1 app yet. It is built on bekko-embedding-v1-a25m, used under the MIT License.
          </p>
        </div>
      </section>
    </div>
  );
}
