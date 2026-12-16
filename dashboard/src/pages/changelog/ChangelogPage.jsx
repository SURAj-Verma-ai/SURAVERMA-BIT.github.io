import { useEffect, useMemo, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Link } from "../../site/CanonicalLink.jsx";
import { motion, rise, stagger } from "../../lib/motion.js";
import { usePageMeta } from "../../lib/seo.jsx";
import SiteFooter from "../../site/SiteFooter.jsx";
import SiteNav from "../../site/SiteNav.jsx";
import { entries, STARTED, TAGS } from "./entries.js";
import { changelogStats, dayMonth, monthKey, monthLabel, longDate } from "./format.js";
import "../shared/ContactFrame.css";
import "./Changelog.css";

/* Changelog. Everything built since day one, newest first, a page at a
   time. Every entry is in the HTML from the start, so search engines and
   readers without JavaScript get the whole record; the page only shows a few
   at once and reveals older ones on request. */

const PAGE = 8;
const FILTERS = ["all", "new", "improved", "fixed", "research", "preview", "changed", "milestone"];

export default function ChangelogPage() {
  usePageMeta({
    title: "XOS1 Changelog · XiteAI",
    description: "Every XOS1 update since development began on 16 June 2026, newest first: new features, improvements, fixes and published research, dated from the commit history.",
    path: "/changelog",
  });
  const still = useReducedMotion();
  const [filter, setFilter] = useState("all");
  const [count, setCount] = useState(PAGE);
  const [fresh, setFresh] = useState(() => new Set());
  const [target, setTarget] = useState("");

  const counts = useMemo(() => Object.fromEntries(FILTERS.map(f => [f, f === "all" ? entries.length : entries.filter(e => e.tag === f).length])), []);
  const matching = useMemo(() => entries.filter(e => filter === "all" || e.tag === filter), [filter]);
  const shown = useMemo(() => new Set(matching.slice(0, count).map(e => e.id)), [matching, count]);
  const left = matching.length - Math.min(count, matching.length);
  const stats = changelogStats(entries, STARTED);

  // A link to one entry opens the record far enough to show it.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    const at = entries.findIndex(e => e.id === id);
    if (at < 0) { window.scrollTo(0, 0); return; }
    setCount(c => Math.max(c, at + 1));
    setTarget(id);
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: "start" }));
  }, []);

  const choose = f => {
    setFilter(f);
    setCount(PAGE);
    setFresh(new Set());
  };
  const more = () => {
    const next = matching.slice(count, count + PAGE).map(e => e.id);
    setFresh(new Set(next));
    setCount(c => c + PAGE);
    requestAnimationFrame(() => document.getElementById(next[0])?.querySelector("h3 a")?.focus({ preventScroll: true }));
  };

  // Months in order, each with its entries; a month with nothing showing hides.
  const months = useMemo(() => {
    const out = [];
    for (const e of entries) {
      const key = monthKey(e.date);
      if (!out.length || out[out.length - 1].key !== key) out.push({ key, label: monthLabel(e.date), items: [] });
      out[out.length - 1].items.push(e);
    }
    return out;
  }, []);

  return (
    <div className="site ct-page cl-page">
      <SiteNav />
      <main className="site-top">
        <motion.section className="ct-hero cl-hero" variants={stagger} initial={still ? false : "hidden"} animate="show">
          <motion.p variants={rise} className="ct-kicker">Changelog</motion.p>
          <motion.h1 variants={rise}>Built in the open.</motion.h1>
          <motion.p variants={rise} className="ct-lede">
            Everything built into XOS1 since development began on {longDate(STARTED)}, newest first. Dated from our commit history, with the limits said plainly. XOS1 is not yet available to install.
          </motion.p>
          <motion.dl variants={rise} className="cl-stats">
            <div><dt>Days building</dt><dd>{stats.days}</dd></div>
            <div><dt>Updates</dt><dd>{stats.updates}</dd></div>
            <div><dt>New features</dt><dd>{stats.features}</dd></div>
            <div><dt>Latest</dt><dd>{dayMonth(stats.latest)}</dd></div>
          </motion.dl>
          <motion.p variants={rise} className="cl-feed">
            <a href="/changelog/feed.xml" type="application/rss+xml">
              <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="3.5" cy="12.5" r="1.5" /><path d="M2 7.5a6.5 6.5 0 0 1 6.5 6.5M2 2.5A11.5 11.5 0 0 1 13.5 14" /></svg>
              Follow by RSS
            </a>
          </motion.p>
        </motion.section>

        <section className="cl-log" aria-label="XOS1 updates">
          <div className="cl-bar">
            <div className="cl-filters" role="group" aria-label="Show updates of one kind">
              {FILTERS.filter(f => counts[f]).map(f => (
                <button key={f} type="button" className="cl-chip" aria-pressed={filter === f} onClick={() => choose(f)}>
                  {f === "all" ? "All" : TAGS[f]}<span className="cl-chip-n">{counts[f]}</span>
                </button>
              ))}
            </div>
          </div>

          <p className="ct-sr" aria-live="polite">{`Showing ${Math.min(count, matching.length)} of ${matching.length} updates.`}</p>

          <div className="cl-months">
            {months.map(m => {
              const visible = m.items.some(e => shown.has(e.id));
              return (
                <section key={m.key} className="cl-month" hidden={!visible} aria-labelledby={`m-${m.key}`}>
                  <h2 id={`m-${m.key}`} className="cl-month-h">{m.label}</h2>
                  <ol className="cl-list">
                    {m.items.map((e, i) => (
                      <Entry key={e.id} e={e} hidden={!shown.has(e.id)} fresh={fresh.has(e.id)} order={i} target={target === e.id} />
                    ))}
                  </ol>
                </section>
              );
            })}
          </div>

          <div className="cl-more">
            {left > 0 ? (
              <button type="button" className="cl-more-btn" onClick={more}>
                Show older updates <span className="cl-more-n">{Math.min(left, PAGE)} of {left}</span>
              </button>
            ) : (
              <p className="cl-origin">
                {filter === "all" ? <>That is where it began: {longDate(STARTED)}.</> : <>That is every {TAGS[filter].toLowerCase()} update. <button type="button" className="cl-link" onClick={() => choose("all")}>Show all updates</button></>}
              </p>
            )}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

function Entry({ e, hidden, fresh, order, target }) {
  return (
    <li id={e.id} className={`cl-entry${fresh ? " is-fresh" : ""}${target ? " is-target" : ""}`} hidden={hidden} style={fresh ? { "--i": order } : undefined}>
      <div className="cl-when">
        <time dateTime={e.date}>{e.date.length > 7 ? dayMonth(e.date) : "Across"}</time>
        {e.date.length === 7 && <span className="cl-when-sub">{monthLabel(e.date).split(" ")[0]}</span>}
      </div>
      <article className="cl-card">
        <p className="cl-meta">
          <span className={`cl-tag is-${e.tag}`}>{TAGS[e.tag]}</span>
          <span className="cl-area">{e.area}</span>
        </p>
        <h3><a href={`#${e.id}`} className="cl-anchor">{e.title}<span className="cl-hash" aria-hidden="true">#</span></a></h3>
        {e.body.map((p, i) => <p key={i} className="cl-body">{p}</p>)}
        {e.note && <p className="cl-note"><b>Known limit</b> {e.note}</p>}
        {e.link && <Link className="cl-go" to={e.link.to}>{e.link.label} <span aria-hidden="true">→</span></Link>}
      </article>
    </li>
  );
}
