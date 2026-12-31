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
    title: "Full View",
    caption: "Each class and function is shown as a point, and subsystems are grouped by colour.",
  },
  {
    src: "/media/editorial/xgalaxy-cluster-gold-1200.webp",
    srcSmall: "/media/editorial/xgalaxy-cluster-gold-480.webp",
    title: "Function Calls",
    caption: "Lines show the direction of each call from one function to another.",
  },
  {
    src: "/media/editorial/xgalaxy-cluster-crimson-1200.webp",
    srcSmall: "/media/editorial/xgalaxy-cluster-crimson-480.webp",
    title: "Calls Between Subsystems",
    caption: "Voice, memory, tools and automation in XOS1, shown as they call one another.",
  },
  {
    src: "/media/editorial/xgalaxy-mid-1200.webp",
    srcSmall: "/media/editorial/xgalaxy-mid-480.webp",
    title: "Active and Waiting Code",
    caption: "Frequently used paths appear brighter, and waiting threads remain faintly visible.",
  },
  {
    src: "/media/editorial/xgalaxy-close-1200.webp",
    srcSmall: "/media/editorial/xgalaxy-close-480.webp",
    title: "Close View",
    caption: "Individual functions within a single subsystem.",
  },
  {
    src: "/media/editorial/xgalaxy-hero-1200.webp",
    srcSmall: "/media/editorial/xgalaxy-hero-480.webp",
    title: "Image Export",
    caption: "Views can be saved as 4K images, and activity can be recorded as JSON.",
  },
];

const ARCHITECTURE_STEPS = [
  {
    num: "01",
    step: "Code Analysis",
    detail: "XGalaxy uses graphify to read the Python modules in a project and list their classes and functions, grouped by folder. No API keys are required.",
  },
  {
    num: "02",
    step: "Attachment",
    detail: "It attaches to the running program through debugpy with a probe written in the Python standard library. Calls into external libraries are ignored.",
  },
  {
    num: "03",
    step: "Call Recording",
    detail: "On Python 3.12 and later, the probe uses sys.monitoring and sends function calls to the viewer every 10 ms. It is removed when XGalaxy closes.",
  },
  {
    num: "04",
    step: "Waiting Threads",
    detail: "Austin, an external sampling profiler, can be used to show threads, event loops and queues that are waiting.",
  },
  {
    num: "05",
    step: "Display",
    detail: "Live activity is drawn with WebGL2 in a single draw call. Functions can be searched and opened in a code editor.",
  },
];

export default function XGalaxyLivingNervousSystem() {
  return (
    <div className="ab-frame nt-report">
      <section className="nt-intro-split" aria-labelledby="xg-thesis-title">
        <div>
          <p className="ab-label">Open source</p>
          <p className="nt-pull-statement" id="xg-thesis-title">
            XGalaxy shows the functions of a running Python program as they call one another.
          </p>
        </div>

        <div className="nt-prose">
          <p>
            In a large codebase, static diagrams do not show what happens at run time. XGalaxy is a visualization tool that
            displays every function as a point and every call as a line between two points, while the program is running.
          </p>
          <p>
            XiteAI developed XGalaxy to observe XOS1, and has released it under the Apache 2.0 licence for use with any
            Python project. It is built on{" "}
            <a href="https://github.com/Graphify-Labs/graphify" target="_blank" rel="noopener noreferrer">
              graphify
            </a>
            , an open-source code analysis tool. The source code is available on{" "}
            <a href="https://github.com/xiteai/XGalaxy" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            .
          </p>
          <p>
            The images and recordings on this page were captured from a running XOS1 system.
          </p>
        </div>
      </section>

      <section className="nt-metrics-band" aria-label="Main features">
        <div className="nt-metric is-accent">
          <p className="nt-metric-num">10 ms</p>
          <p className="nt-metric-title">Update Interval</p>
          <p className="nt-metric-note">Function calls are sent to the viewer every 10 ms.</p>
        </div>
        <div className="nt-metric">
          <p className="nt-metric-num">1 Call</p>
          <p className="nt-metric-title">Per Frame</p>
          <p className="nt-metric-note">Live activity is drawn in one GPU draw call.</p>
        </div>
        <div className="nt-metric">
          <p className="nt-metric-num">Zero</p>
          <p className="nt-metric-title">Code Changes</p>
          <p className="nt-metric-note">The program under observation does not need to be modified.</p>
        </div>
        <div className="nt-metric">
          <p className="nt-metric-num">Apache 2.0</p>
          <p className="nt-metric-title">Open-Source Licence</p>
          <p className="nt-metric-note">Supports Python 3.10 and later.</p>
        </div>
      </section>

      <section className="nt-section is-first" aria-labelledby="xg-video-title">
        <div className="nt-section-head">
          <div>
            <p className="ab-label">Recordings</p>
            <h2 id="xg-video-title">XOS1 in Operation</h2>
          </div>
          <p className="nt-section-note">
            Two recordings of XOS1 made with XGalaxy, one of the full system and one at close range.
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
              <strong>Full system</strong>
              <span>Voice, memory and background tasks in XOS1.</span>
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
              <strong>Close range</strong>
              <span>Signals moving from the calling function to the function called.</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="nt-section" aria-labelledby="xg-gallery-title">
        <div className="nt-section-head">
          <div>
            <p className="ab-label">Images</p>
            <h2 id="xg-gallery-title">Views of XOS1</h2>
          </div>
          <p className="nt-section-note">
            Keyboard controls include search (/), the live activity panel (L) and showing or hiding live calls (N).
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
            <p className="ab-label">Technical overview</p>
            <h2 id="xg-why-title">How XGalaxy Works</h2>
            <p>
              XGalaxy runs only on the local computer, and each session is protected by its own access token.
            </p>
            <pre className="xg-cli">
{`git clone https://github.com/xiteai/XGalaxy.git
cd XGalaxy
python galaxy.py "C:/path/to/your/repo"`}
            </pre>
            <a className="xg-cli-link" href="https://github.com/xiteai/XGalaxy" target="_blank" rel="noopener noreferrer">
              View the source on GitHub <span aria-hidden="true">↗</span>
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
        <h3>Repository and credits</h3>
        <ol>
          <li>
            XGalaxy:{" "}
            <a href="https://github.com/xiteai/XGalaxy" target="_blank" rel="noopener noreferrer">github.com/xiteai/XGalaxy</a>{" "}
            (Apache License 2.0).
          </li>
          <li>
            Built on <a href="https://github.com/Graphify-Labs/graphify" target="_blank" rel="noopener noreferrer">graphify</a>{" "}
            (Apache License 2.0), with optional thread sampling by{" "}
            <a href="https://github.com/P403n1x87/austin" target="_blank" rel="noopener noreferrer">Austin</a>.
          </li>
        </ol>
      </section>
    </div>
  );
}
