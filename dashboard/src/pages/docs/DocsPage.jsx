import { usePageMeta } from "../../lib/seo.jsx";
import { Link } from "../../site/CanonicalLink.jsx";
import SiteFooter from "../../site/SiteFooter.jsx";
import SiteNav from "../../site/SiteNav.jsx";
import { docsMeta } from "./docsMeta.js";
import "../../site/site.css";
import "./DocsPage.css";

const COMMUNITY = "https://xtec.xiteai.com/community";

/* The way in to every guide. A new guide is one more entry here; the footer and the sitemap already lead to this page. */
const GROUPS = [
  { title: "Build with XOS1", guides: [
    { to: "/connectors/build", title: "Build a Connector", text: "Let people use your app in XOS1 by asking for it. Working servers in Python and Node.js, sign-in, limits and a checklist.",
      parts: [["#example", "Quickstart"], ["#tools", "Tools"], ["#sign-in", "Sign-in"], ["#problems", "Troubleshooting"]] },
  ] },
  { title: "Use XOS1", guides: [
    { to: "/connectors", title: "How Connectors Work", text: "What a connected account can and cannot do, where information goes, and how to pause or disconnect.",
      parts: [["#permission", "Permission"], ["#gmail", "Gmail"], ["#data", "Your information"], ["#control", "Disconnecting"]] },
    { to: "/faq", title: "Questions and answers", text: "Short answers about XOS1, your privacy, plans and requirements." },
    { to: "/changelog", title: "Changelog", text: "Every XOS1 update, newest first." },
  ] },
  { title: "Community", guides: [
    { to: `${COMMUNITY}?section=help`, title: "Ask the community", text: "Questions about using XOS1 or building a connector. Anyone can read; sign in with Google to post." },
    { to: `${COMMUNITY}?section=bugs`, title: "Report a bug", text: "Tell us what is not working as described." },
    { to: `${COMMUNITY}?section=ideas`, title: "Share an idea", text: "Suggest an improvement, or show what you made." },
  ] },
  { title: "Trust", guides: [
    { to: "/legal/security", title: "Security", text: "How XiteAI protects XOS1, and how to report a problem." },
    { to: "/legal/privacy", title: "Privacy Policy", text: "What stays on your PC, what leaves it and why." },
  ] },
];

export default function DocsPage() {
  usePageMeta(docsMeta);
  return (
    <div className="site docs">
      <SiteNav />
      <main className="site-top site-wrap" id="main-content">
        <header className="docs-head">
          <h1>Documentation</h1>
          <p>Guides for using XOS1 and for building with it.</p>
        </header>
        {GROUPS.map((group) => (
          <section className="docs-group" key={group.title} aria-label={group.title}>
            <h2>{group.title}</h2>
            <ul>
              {group.guides.map((guide) => (
                <li key={guide.to}>
                  <h3><Link to={guide.to}>{guide.title}<span aria-hidden="true">→</span></Link></h3>
                  <p>{guide.text}</p>
                  {guide.parts && <p className="docs-parts">{guide.parts.map(([hash, label]) => <Link key={hash} to={guide.to + hash}>{label}</Link>)}</p>}
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p className="docs-help">Need a private answer? Write to <a href="mailto:support@xiteai.com">support@xiteai.com</a>.</p>
      </main>
      <SiteFooter />
    </div>
  );
}
