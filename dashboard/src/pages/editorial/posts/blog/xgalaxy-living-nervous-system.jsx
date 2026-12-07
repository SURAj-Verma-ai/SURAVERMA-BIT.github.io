import { useEffect, useRef, useState } from "react";
import "./neurotrace-locomo.css";

function ViewportVideo({ src, poster }) {
  const ref = useRef(null);
  const [preload, setPreload] = useState("none");

  useEffect(() => {
    const v = ref.current;
    if (!v || typeof IntersectionObserver === "undefined") return undefined;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let near = false;
    let visible = false;
    let userPaused = false;
    let systemPausing = false;
    let playTimer = 0;

    const sync = () => {
      if (near) setPreload((prev) => (prev === "none" ? "metadata" : prev));
      const active = visible && !document.hidden;
      if (active && !reduced.matches && !userPaused) {
        if (!playTimer) {
          playTimer = window.setTimeout(() => {
            playTimer = 0;
            if (visible && !document.hidden && !userPaused) {
              const p = v.play();
              if (p && typeof p.catch === "function") p.catch(() => {});
            }
          }, 140);
        }
      } else {
        if (playTimer) {
          window.clearTimeout(playTimer);
          playTimer = 0;
        }
        if (!v.paused) {
          systemPausing = true;
          v.pause();
          systemPausing = false;
        }
      }
    };

    const onPause = () => {
      if (!systemPausing && visible && !document.hidden) userPaused = true;
    };
    const onPlay = () => {
      userPaused = false;
    };

    const warmIo = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          near = true;
          sync();
          warmIo.disconnect();
        }
      },
      { rootMargin: "350px 0px" },
    );
    const activeIo = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { threshold: 0.25 },
    );

    warmIo.observe(v);
    activeIo.observe(v);
    v.addEventListener("pause", onPause);
    v.addEventListener("play", onPlay);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);

    return () => {
      if (playTimer) window.clearTimeout(playTimer);
      warmIo.disconnect();
      activeIo.disconnect();
      v.removeEventListener("pause", onPause);
      v.removeEventListener("play", onPlay);
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
      if (!v.paused) v.pause();
    };
  }, []);

  return (
    <video ref={ref} controls muted playsInline loop preload={preload} poster={poster}>
      <source src={src} type="video/mp4" />
    </video>
  );
}

const SHOTS = [
  {
    src: "/media/editorial/xgalaxy-wide-1200.webp",
    srcSmall: "/media/editorial/xgalaxy-wide-480.webp",
    title: "Full XOS1 Constellation",
    caption: "Every class and function maps to a star while major subsystems cluster into orbital arms.",
  },
  {
    src: "/media/editorial/xgalaxy-cluster-gold-1200.webp",
    srcSmall: "/media/editorial/xgalaxy-cluster-gold-480.webp",
    title: "Live Caller-to-Callee Arcs",
    caption: "Real execution ignites directed paths as impulses move between modules in real time.",
  },
  {
    src: "/media/editorial/xgalaxy-cluster-crimson-1200.webp",
    srcSmall: "/media/editorial/xgalaxy-cluster-crimson-480.webp",
    title: "Cross-Subsystem Firing",
    caption: "Voice, NeuroTrace memory, tool routing and automation layers signal each other live.",
  },
  {
    src: "/media/editorial/xgalaxy-mid-1200.webp",
    srcSmall: "/media/editorial/xgalaxy-mid-480.webp",
    title: "Mid-Field Execution Paths",
    caption: "Hot call chains brighten proportionally while waiting threads keep an Austin resting pulse.",
  },
  {
    src: "/media/editorial/xgalaxy-close-1200.webp",
    srcSmall: "/media/editorial/xgalaxy-close-480.webp",
    title: "Single-Draw-Call Neurons",
    caption: "Rendered together in one WebGL2 GPU draw call with zero modifications to the target codebase.",
  },
  {
    src: "/media/editorial/xgalaxy-hero-1200.webp",
    srcSmall: "/media/editorial/xgalaxy-hero-480.webp",
    title: "High-Resolution Architectural Export",
    caption: "Save clean 4K PNG stills alongside JSON activity recordings for inspection and playback.",
  },
];

const ARCHITECTURE_STEPS = [
  {
    num: "01",
    step: "AST Graph Layout",
    detail: "Built on graphify (Apache-2.0), XGalaxy parses local Python modules without API keys into classes, functions and folder-grouped nebulae.",
  },
  {
    num: "02",
    step: "Zero-Edit Live Attach",
    detail: "Uses debugpy attach injection to run a pure-stdlib probe inside your target repository, ignoring external libraries after first contact.",
  },
  {
    num: "03",
    step: "10 ms sys.monitoring Feed",
    detail: "On Python 3.12+, PY_START hooks stream compressed caller-to-callee batches over local UDP every 10 ms and self-remove cleanly on exit.",
  },
  {
    num: "04",
    step: "Austin Resting Heartbeat",
    detail: "Samples blocked threads, event loops and background queues externally so quiet system rhythms remain softly visible.",
  },
  {
    num: "05",
    step: "Unified WebGL2 Renderer",
    detail: "Draws all glowing nodes, directional signal sparks and edges in a single GPU draw call with instant search and editor jump.",
  },
];

export default function XGalaxyLivingNervousSystem() {
  return (
    <div className="ab-frame nt-report">
      <section className="nt-intro-split" aria-labelledby="xg-thesis-title">
        <div>
          <p className="ab-label">Open source visualization</p>
          <p className="nt-pull-statement" id="xg-thesis-title">
            Tens of thousands of Python functions inside XOS1, captured as they call one another live.
          </p>
        </div>

        <div className="nt-prose">
          <p>
            Every lit node and moving pulse on this page comes directly from a live XOS1 runtime while it listens, queries
            NeuroTrace memory, triggers desktop actions, and manages background queues. Nothing here is pre-animated.
          </p>
          <p>
            Once an operating layer passes a few hundred thousand lines of code, static diagrams stop telling you what
            actually happens at runtime. Built on top of the open-source{" "}
            <a href="https://github.com/Graphify-Labs/graphify" target="_blank" rel="noopener noreferrer">
              graphify
            </a>{" "}
            AST engine, we created and released{" "}
            <a href="https://github.com/xiteai/XGalaxy" target="_blank" rel="noopener noreferrer">
              XGalaxy
            </a>{" "}
            under Apache-2.0 so any Python team can watch real caller-to-callee paths fire live on their own PC.
          </p>
        </div>
      </section>

      <section className="nt-metrics-band" aria-label="XGalaxy highlights">
        <div className="nt-metric is-accent">
          <p className="nt-metric-num">10 ms</p>
          <p className="nt-metric-title">Call Telemetry Cadence</p>
          <p className="nt-metric-note">Caller-to-callee batches streamed over local UDP via sys.monitoring.</p>
        </div>
        <div className="nt-metric">
          <p className="nt-metric-num">1 Call</p>
          <p className="nt-metric-title">WebGL2 GPU Pass</p>
          <p className="nt-metric-note">Every neuron, fibre edge and pulse rendered in a single GPU draw call.</p>
        </div>
        <div className="nt-metric">
          <p className="nt-metric-num">Zero</p>
          <p className="nt-metric-title">Target Code Changes</p>
          <p className="nt-metric-note">Pure-stdlib probe attaches live and detaches cleanly within seconds on exit.</p>
        </div>
        <div className="nt-metric">
          <p className="nt-metric-num">Apache 2</p>
          <p className="nt-metric-title">Open Source Release</p>
          <p className="nt-metric-note">Full source available at github.com/xiteai/XGalaxy for Python 3.10+.</p>
        </div>
      </section>

      <section className="nt-section is-first" aria-labelledby="xg-video-title">
        <div className="nt-section-head">
          <div>
            <p className="ab-label">Live motion captures</p>
            <h2 id="xg-video-title">Watch Neurons Fire Across Live Code</h2>
          </div>
          <p className="nt-section-note">
            Real recordings of XOS1 subsystems signalling across the orbital graph. Repository:{" "}
            <a href="https://github.com/xiteai/XGalaxy" target="_blank" rel="noopener noreferrer">
              github.com/xiteai/XGalaxy
            </a>
          </p>
        </div>

        <div className="xg-video-grid">
          <figure className="xg-video-plate">
            <div className="xg-video-frame">
              <ViewportVideo
                src="/media/editorial/xgalaxy-nervous-system.mp4"
                poster="/media/editorial/xgalaxy-wide-1200.webp"
              />
            </div>
            <figcaption>
              <strong>Wide Constellation: Live System Activity</strong>
              <span>Full XOS1 subsystem graph firing across voice, memory retrieval and background loops.</span>
            </figcaption>
          </figure>

          <figure className="xg-video-plate">
            <div className="xg-video-frame">
              <ViewportVideo
                src="/media/editorial/xgalaxy-pulses.mp4"
                poster="/media/editorial/xgalaxy-cluster-gold-1200.webp"
              />
            </div>
            <figcaption>
              <strong>Close-Up: Neural Impulse Propagation</strong>
              <span>Signal packets propagating strictly along real caller-to-callee arcs at 10 ms cadence.</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="nt-section" aria-labelledby="xg-gallery-title">
        <div className="nt-section-head">
          <div>
            <p className="ab-label">Inside the graph</p>
            <h2 id="xg-gallery-title">Six Captures Across XOS1’s Call Graph</h2>
          </div>
          <p className="nt-section-note">
            Keyboard inspection includes live search (/), hot-function telemetry panel (L), neuron toggle (N), 4K PNG
            snapshot export and direct editor jump.
          </p>
        </div>

        <div className="xg-gallery">
          {SHOTS.map((shot) => (
            <figure className="xg-shot" key={shot.title}>
              <div className="xg-shot-frame">
                <img
                  src={shot.src}
                  srcSet={`${shot.srcSmall} 480w, ${shot.src} 1200w`}
                  sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw"
                  alt={shot.caption}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption>
                <b>{shot.title}</b>
                <span>{shot.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="nt-section" aria-labelledby="xg-why-title">
        <div className="xg-arch">
          <div className="xg-arch-intro">
            <p className="ab-label">Under the hood</p>
            <h2 id="xg-why-title">Two Telemetry Streams, One GPU Pass.</h2>
            <p>
              Runs strictly on loopback 127.0.0.1 with per-run secret tokens so external sites can never probe or inspect
              local processes.
            </p>
            <pre className="xg-cli">
{`git clone https://github.com/xiteai/XGalaxy.git
cd XGalaxy
python galaxy.py "C:/path/to/your/repo"`}
            </pre>
            <a className="xg-cli-link" href="https://github.com/xiteai/XGalaxy" target="_blank" rel="noopener noreferrer">
              View source on GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="xg-steps">
            {ARCHITECTURE_STEPS.map((row) => (
              <article className="xg-step" key={row.num}>
                <span className="xg-step-num">{row.num}</span>
                <div>
                  <h3>{row.step}</h3>
                  <p>{row.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="nt-refs" aria-label="Open-source links">
        <h3>Repository and Credits</h3>
        <ol>
          <li>
            XiteAI Open Source:{" "}
            <a href="https://github.com/xiteai/XGalaxy" target="_blank" rel="noopener noreferrer">github.com/xiteai/XGalaxy</a>{" "}
            (Apache License 2.0).
          </li>
          <li>
            Built on <a href="https://github.com/Graphify-Labs/graphify" target="_blank" rel="noopener noreferrer">graphify</a>{" "}
            (Apache-2.0) with optional resting-thread sampling via{" "}
            <a href="https://github.com/P403n1x87/austin" target="_blank" rel="noopener noreferrer">Austin</a>.
          </li>
        </ol>
      </section>
    </div>
  );
}
