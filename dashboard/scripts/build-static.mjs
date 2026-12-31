import { readFile, writeFile, mkdir, rm } from "node:fs/promises";
import { createHash } from "node:crypto";
import { resolve, join, dirname } from "node:path";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { build } from "vite";
import react from "@vitejs/plugin-react";
import { routes, origin } from "./routes.mjs";
import { canonicalUrl, canonicalLink, pageGraph, serializeSchema } from "../src/site/pageSeo.js";
import { entries as changelog, TAGS } from "../src/pages/changelog/entries.js";

const root = resolve(import.meta.dirname,"..");
const dist = join(root,"dist"), server = join(root,".static-render");
const escape = value => String(value).replaceAll("&","&amp;").replaceAll('"',"&quot;").replaceAll("<","&lt;").replaceAll(">","&gt;");

// GitHub Pages cannot send headers, so the policy travels in a meta tag at the
// top of every page. Inline scripts are allowed by hash, never by 'unsafe-inline'.
// Cloudflare injects its analytics beacon and email decoder; the map loads tiles
// from OpenFreeMap. frame-ancestors only works as a header (set in Cloudflare).
function contentSecurityPolicy(html) {
  const hashes = [...html.matchAll(/<script(?![^>]*\bsrc=)(?![^>]*type="application\/ld\+json")[^>]*>([\s\S]*?)<\/script>/g)]
    .map(([,body]) => `'sha256-${createHash("sha256").update(body).digest("base64")}'`);
  return [
    "default-src 'self'",
    `script-src 'self' ${[...new Set(hashes)].join(" ")} https://static.cloudflareinsights.com`.replace("  "," "),
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https://tiles.openfreemap.org",
    "font-src 'self' data:",
    "connect-src 'self' https://tiles.openfreemap.org https://cloudflareinsights.com https://static.cloudflareinsights.com",
    "worker-src 'self' blob:",
    "media-src 'self' blob:",
    "manifest-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "upgrade-insecure-requests",
  ].join("; ");
}
const secure = html => html.replace(/<meta charset="utf-8"\s*\/?>/i,match => `${match}\n    <meta http-equiv="Content-Security-Policy" content="${contentSecurityPolicy(html)}" />\n    <meta name="referrer" content="strict-origin-when-cross-origin" />`);
await build({root,configFile:false,plugins:[react()],logLevel:"error",build:{ssr:"scripts/staticServerEntry.jsx",outDir:server,emptyOutDir:true,rollupOptions:{output:{entryFileNames:"render.mjs"}}}});
try {
  const {renderPage,faqStructuredData,serializeFaqSchema} = await import(pathToFileURL(join(server,"render.mjs")));
  const template = await readFile(join(dist,"index.html"),"utf8");
  const manifest = JSON.parse(await readFile(join(dist,".vite/manifest.json"),"utf8"));
  const css = [...new Set(Object.values(manifest).flatMap(chunk => chunk.css || []))];
  // Preserve the original CSS order: shared styles, then the current page's.
  const entryFor = {
    home:"src/pages/xos1/XosPage.jsx",about:"src/pages/about/AboutPage.jsx",pricing:"src/pages/pricing/PricingPage.jsx",plan:"src/pages/pricing/PlanPage.jsx",faq:"src/pages/faq/FaqPage.jsx",news:"src/pages/editorial/EditorialPage.jsx",blog:"src/pages/editorial/EditorialPage.jsx",careers:"src/pages/careers/CareersPage.jsx",press:"src/pages/press/PressPage.jsx",changelog:"src/pages/changelog/ChangelogPage.jsx",sitemap:"src/pages/sitemap/SitemapPage.jsx",docs:"src/pages/docs/DocsPage.jsx",connectors:"src/pages/connectors/ConnectorGuide.jsx",connectorBuild:"src/pages/connectors/build/BuildGuide.jsx",legal:"src/site/legal/LegalHub.jsx","not-found":"src/pages/not-found/NotFoundPage.jsx",
  };
  for (const page of routes) {
    const canonical = canonicalUrl(page.path);
    let html = template.replace(/<title>.*?<\/title>/s,`<title>${escape(page.title)}</title>`);
    const image = page.image.startsWith("/") ? origin+page.image : page.image;
    for (const [attribute,key,value] of [["name","description",page.description],["property","og:title",page.title],["property","og:description",page.description],["property","og:url",canonical],["property","og:type",page.article?.status === "published" ? "article" : "website"],["property","og:image",image],["property","og:image:alt",page.title],["name","twitter:title",page.title],["name","twitter:description",page.description],["name","twitter:image",image],["name","twitter:image:alt",page.title]]) {
      const pattern = new RegExp(`<meta\\s+${attribute}="${key}"[^>]*>`);
      const tag = `<meta ${attribute}="${key}" content="${escape(value)}" />`;
      html = pattern.test(html) ? html.replace(pattern,tag) : html.replace("</head>",tag+"\n</head>");
    }
    if (page.article) html = html.replace(/<meta property="og:image:(width|height)"[^>]*>\s*/g,"");
    html = html.replace(/<link rel="canonical"[^>]*>/,page.kind === "not-found" ? "" : `<link rel="canonical" href="${canonical}" />`);
    html = html.replace(/<meta name="robots"[^>]*>/,`<meta name="robots" content="${page.noindex ? "noindex" : "index"}, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />`);
    const graph = pageGraph(page);
    if (page.kind === "changelog") html = html.replace("</head>",`<link rel="alternate" type="application/rss+xml" title="XOS1 Changelog" href="${origin}/changelog/feed.xml" />\n</head>`);
    if (graph) html = html.replace("</head>",`<script id="site-schema" type="application/ld+json">${serializeSchema(graph)}</script>\n</head>`);
    const seen = new Set(),styles = new Set(),modules = new Set();
    const entryKey = sourcePath => manifest[sourcePath] ? sourcePath : Object.keys(manifest).find(key => manifest[key].name === sourcePath?.split("/").pop().replace(/\.[^.]+$/,""));
    const collect = key => {if(!key || seen.has(key)) return; seen.add(key); const chunk=manifest[key]; if(!chunk) return; chunk.imports?.forEach(collect); chunk.css?.forEach(file => styles.add(file)); if(chunk.file?.endsWith(".js")) modules.add(chunk.file);};
    collect("index.html");
    const policyEntry = page.slug === "privacy" ? "Privacy" : page.slug === "terms" ? "Terms" : page.slug === "company-policy" ? "CompanyPolicyPage" : "PolicyPage";
    collect(entryKey(page.kind === "policy" ? `src/site/legal/${policyEntry}.jsx` : entryFor[page.kind]));
    const preloads = [...modules].filter(file => !html.includes(`href="/${file}"`) && !html.includes(`src="/${file}"`)).map(file => `<link rel="modulepreload" crossorigin href="/${file}" />`).join("\n");
    html = html.replace("</head>",preloads+"\n"+[...styles].filter(file => css.includes(file) && !html.includes(`href="/${file}"`)).map(file => `<link rel="stylesheet" href="/${file}" />`).join("\n") + (page.kind === "faq" ? `\n<script id="faq-schema" type="application/ld+json">${serializeFaqSchema(faqStructuredData)}</script>` : "") + "\n</head>");
    html = html.replace('<div id="root"></div>',`<div id="root" data-prerender="${page.kind}">${renderPage(page)}</div>`);
    html = html.replace(/(<a\b[^>]*\bhref=")([^"<>]+)(")/g,(_match,before,href,after) => before+canonicalLink(href)+after);
    const file = page.path === "/" ? join(dist,"index.html") : join(dist,page.path.slice(1),"index.html");
    await mkdir(resolve(file,".."),{recursive:true});
    html = secure(html);
    await writeFile(file,html);
    if(page.kind === "not-found") await writeFile(join(dist,"404.html"),html);
  }
  // lastmod is the date of the last commit to the page's own source folder: a real change, never the build date.
  const changed = new Map();
  const lastChanged = path => {
    if (!path) return "";
    if (!changed.has(path)) { try { changed.set(path, execFileSync("git",["log","-1","--format=%cs","--",path],{cwd:root,encoding:"utf8"}).trim()); } catch { changed.set(path,""); } }
    return changed.get(path);
  };
  // Each policy is dated by the file that holds its text; most share policies.js.
  const policyFile = {terms:"src/site/legal/Terms.jsx",privacy:"src/site/legal/Privacy.jsx","company-policy":"src/site/legal/companyPolicy.js"};
  const lastmodOf = page => page.kind === "changelog" ? changelog.find(e => e.date.length > 7).date : page.article?.publishedAt ? (page.article.updatedAt || page.article.publishedAt).slice(0,10) : page.kind === "policy" ? lastChanged(policyFile[page.slug] || "src/site/legal/policies.js") : lastChanged(entryFor[page.kind] && dirname(entryFor[page.kind]));
  const urls = routes.filter(page => !page.noindex).map(page => { const d = lastmodOf(page); return `<url><loc>${escape(canonicalUrl(page.path))}</loc>${d ? `<lastmod>${d}</lastmod>` : ""}</url>`; }).join("\n");
  await writeFile(join(dist,"sitemap.xml"),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  // The changelog as RSS: every entry, newest first, each linking to its place on the page.
  const rfc822 = date => new Date(`${date.length > 7 ? date : date+"-01"}T12:00:00Z`).toUTCString();
  const items = changelog.map(e => `<item><title>${escape(`${TAGS[e.tag]}: ${e.title}`)}</title><link>${origin}/changelog/#${e.id}</link><guid isPermaLink="true">${origin}/changelog/#${e.id}</guid><pubDate>${rfc822(e.date)}</pubDate><category>${escape(e.area)}</category><description>${escape([...e.body,...(e.note ? [`Known limit: ${e.note}`] : [])].join(" "))}</description></item>`).join("\n");
  await mkdir(join(dist,"changelog"),{recursive:true});
  await writeFile(join(dist,"changelog/feed.xml"),`<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>XOS1 Changelog</title><link>${origin}/changelog/</link><atom:link href="${origin}/changelog/feed.xml" rel="self" type="application/rss+xml" /><description>Every XOS1 update since development began on 16 June 2026.</description><language>en</language><lastBuildDate>${rfc822(changelog.find(e => e.date.length > 7).date)}</lastBuildDate>\n${items}\n</channel></rss>\n`);
  // Search and AI crawlers are named so the permission is explicit, not only implied by "*".
  const aiCrawlers = ["Googlebot","Bingbot","Applebot","GPTBot","OAI-SearchBot","ChatGPT-User","ClaudeBot","Claude-SearchBot","Claude-User","PerplexityBot","Perplexity-User","Google-Extended","Applebot-Extended","DuckAssistBot","Meta-ExternalAgent","Amazonbot","MistralAI-User","CCBot"];
  await writeFile(join(dist,"robots.txt"),`User-agent: *\nAllow: /\n\n${aiCrawlers.map(name => `User-agent: ${name}\nAllow: /\n`).join("\n")}\n# AI summaries: ${origin}/llms.txt | ${origin}/llms-full.txt\nSitemap: ${origin}/sitemap.xml\n`);
  await writeFile(join(dist,"CNAME"),"xiteai.com\n");
  await writeFile(join(dist,".nojekyll"),"");
  // Compatibility for the previous product route, including its anchors.
  await mkdir(join(dist,"xos1"),{recursive:true});
  await writeFile(join(dist,"xos1/index.html"),secure(`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>XOS1 · XiteAI</title><link rel="canonical" href="${origin}/"><meta http-equiv="refresh" content="0;url=/"><script>location.replace('/'+location.search+location.hash)</script></head><body><a href="/">Explore XOS1</a></body></html>`));
  // Preserve the old main site's legal URLs on a host without HTTP redirects.
  const aliases = {"/company":"/about","/privacy-policy":"/legal/privacy","/terms-of-service":"/legal/terms"};
  for (const page of routes.filter(page => page.kind === "policy")) aliases[`/${page.slug}`]=page.path;
  for (const [from,to] of Object.entries(aliases)) {
    const destination=canonicalUrl(to), target=canonicalLink(to);
    await mkdir(join(dist,from.slice(1)),{recursive:true});
    await writeFile(join(dist,from.slice(1),"index.html"),secure(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Page moved · XiteAI</title><link rel="canonical" href="${destination}"><meta http-equiv="refresh" content="0;url=${target}"><script>location.replace(${JSON.stringify(target)}+location.search+location.hash)</script></head><body><p>This page has moved to <a href="${target}">${destination}</a>.</p></body></html>`));
  }
  const audit = routes.map(page => ({path:page.path,canonical:canonicalUrl(page.path),title:page.title,description:page.description,indexable:!page.noindex,structuredData:pageGraph(page)?.["@graph"].map(node=>node["@type"]) || []}));
  await writeFile(join(dist,"seo-audit.json"),JSON.stringify({pages:audit.length,indexable:audit.filter(page=>page.indexable).length,pagesDetail:audit},null,2)+"\n");
  // The bundler's manifest is only needed above; don't publish source paths.
  await rm(join(dist,".vite"),{recursive:true,force:true});
  console.log(`Generated ${routes.length} static pages, the XOS1 alias, sitemap.xml and robots.txt for ${origin}.`);
} finally {
  await rm(server,{recursive:true,force:true});
}
