import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { resolve, join } from "node:path";
import { routes, origin } from "./routes.mjs";
import { canonicalUrl, canonicalLink, resolvePageSeo, serializeSchema } from "../src/site/pageSeo.js";

const root = resolve(import.meta.dirname,".."), dist = join(root,"dist");
const htmlFor = page => readFileSync(page.path === "/" ? join(dist,"index.html") : join(dist,page.path.slice(1),"index.html"),"utf8");

test("published pages, llms files and data do not reveal how NeuroTrace is built",() => {
  // NeuroTrace is proprietary: the site states what it achieves (scale and scores), never the mechanism or its internal taxonomy.
  const internals = /\bonnx\w*|MiniLM|four[- ]verb|bi-temporal|graph links|hybrid (?:search|retrieval|recall|similarity)|embedder|query encod|slot-level|adjudicat|collision guard|neural indexing|zero-model-call recall|Chronotype|Trauma Triggers|Dopamine Regulation|Nutritional Adherence|Physiological Maintenance|route[- ]replay|echo[- ]gat|execution ladder|clipnote|loopback OAuth|end-of-thought model|sample-locked|subqueue Calendar|step controls|model-step/i;
  const files = readdirSync(dist,{recursive:true}).filter(name => /\.(html|js|txt|json|xml)$/.test(name));
  // A research article compares our model with public ones; this one carries a listed word in its own name.
  const rival = /paraphrase-multilingual-MiniLM-L12-v2/gi;
  for(const file of files) assert.doesNotMatch(readFileSync(join(dist,file),"utf8").replace(rival,""),internals,`${file} reveals NeuroTrace internals`);
});

test("public identity is accurate and standard pages share the same footer",() => {
  // The company as its Certificate of Incorporation gives it (22 December 2026). Retired guesses stay forbidden:
  // the placeholder CIN, the "Pvt Ltd" form, the unregistered status and the incubator's street address.
  // Operations began in October 2024; headcount and "world's best" claims stay out of public copy.
  const forbidden = /XiteAI Technologies Pvt\.?\s*Ltd|U72900UP2026PTC000000|Sector 125|201313|unregistered startup|XiteAI Technologies Private Limited Private|July 2024|employee count|one of the world's best/i;
  const files = readdirSync(dist,{recursive:true}).filter(name => /\.(html|js|txt|json|xml|svg)$/.test(name));
  for(const file of files) assert.doesNotMatch(readFileSync(join(dist,file),"utf8"),forbidden,file);
  const footer = htmlFor(routes[0]).match(/<footer class="ft">[\s\S]*?<\/footer>/)?.[0];
  assert.ok(footer);
  const plainFooter = footer.replace(/<!--.*?-->/g,"");
  assert.match(plainFooter,/XiteAI Technologies Private Limited\. All rights reserved\./);
  assert.match(plainFooter,/CIN U58201UP2026PTC256272 · Registered office: Unnao, Uttar Pradesh, India/);
  assert.doesNotMatch(plainFooter,/Sapna Devi|209859/,"the footer carries only the short registered office");
  assert.match(footer,/<address>Noida, India<\/address>/);
  for(const page of routes.filter(page => !["connectors","connectorBuild"].includes(page.kind))) assert.equal(htmlFor(page).match(/<footer class="ft">[\s\S]*?<\/footer>/)?.[0],footer,page.path);
  for(const path of ["/legal/terms","/legal/privacy"]) {
    const html = htmlFor(routes.find(page => page.path === path)).replace(/<!--.*?-->/g,"");
    assert.match(html,/provided by XiteAI Technologies Private Limited/);
    assert.match(html,/XiteAI is an early-stage startup\./);
    assert.match(html,/incorporated in India on 22 December 2026 \(CIN U58201UP2026PTC256272\)/);
    assert.match(html,/Its registered office is C\/O Sapna Devi, Village and Post Sohramau, Unnao, Uttar Pradesh 209859, India\./);
  }
  for(const path of ["/about","/press"]) assert.match(htmlFor(routes.find(page => page.path === path)),/XiteAI is an early-stage startup/);
  for(const file of ["llms.txt","llms-full.txt"]) assert.match(readFileSync(join(dist,file),"utf8"),/Legal entity: XiteAI Technologies Private Limited, incorporated in India on 22 December 2026, CIN U58201UP2026PTC256272/);
});

test("detailed flight renderer stays deferred and the replaced regional image is absent",() => {
  const assets=readdirSync(join(dist,"assets"));
  const engine=assets.find(name=>/^maplibre-gl-.*\.js$/.test(name));
  const worker=assets.find(name=>/^maplibre-gl-worker-.*\.mjs$/.test(name));
  assert.ok(engine); assert.ok(worker);
  assert.ok(readFileSync(join(dist,"assets",engine)).length<1200000);
  assert.ok(readFileSync(join(dist,"assets",worker)).length<550000);
  assert.ok(!assets.some(name=>/^india-flight-map-/.test(name)));
  const html=htmlFor(routes.find(page=>page.path==="/"));
  assert.ok(!html.includes(`href="/assets/${engine}"`));
  assert.ok(!html.includes(`href="/assets/${worker}"`));
});

test("all retained pages have directly loadable HTML, content and main-domain metadata",() => {
  assert.equal(new Set(routes.map(page => page.path)).size,routes.length);
  for(const page of routes) {
    const html = htmlFor(page);
    assert.match(html,/<h1[\s>]/,page.path);
    assert.match(html,/<link rel="modulepreload"/);
    assert.ok(!html.includes('href="https://xtec.xiteai.com/legal'),page.path);
    if(page.kind !== "not-found") assert.ok(html.includes(`<link rel="canonical" href="${canonicalUrl(page.path)}"`),page.path);
    if(page.noindex) assert.match(html,/<meta name="robots" content="noindex, follow,/);
    for(const match of html.matchAll(/(?:href|src)="(\/[^"?#]*)[^"\s]*"/g)) {
      const local = decodeURIComponent(match[1]);
      if(local.startsWith("//")) continue;
      const target = join(dist,local.slice(1));
      assert.ok(existsSync(target) || existsSync(join(target,"index.html")),`${page.path}: missing ${local}`);
    }
  }
});

test("sitemap advertises only main-domain static pages and excludes previews",() => {
  const xml = readFileSync(join(dist,"sitemap.xml"),"utf8");
  const actual = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
  assert.deepEqual(actual,routes.filter(page => !page.noindex).map(page => canonicalUrl(page.path)));
  assert.ok(!xml.includes("xtec."));
  assert.ok(!actual.some(url => /\/(contact|community|join|login|console|download)(?:\/|$)/.test(new URL(url).pathname)));
  assert.equal(readFileSync(join(dist,"CNAME"),"utf8").trim(),"xiteai.com");
  assert.ok(readFileSync(join(dist,"robots.txt"),"utf8").includes(`${origin}/sitemap.xml`));
});

test("every page carries a hash-based security policy and security.txt is current",() => {
  const pages=readdirSync(dist,{recursive:true}).filter(name=>name.endsWith(".html"));
  assert.ok(pages.length>=25);
  for(const name of pages) {
    const html=readFileSync(join(dist,name),"utf8");
    const policy=html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)"/)?.[1];
    assert.ok(policy,`${name} has no policy`);
    assert.ok(html.indexOf("Content-Security-Policy")<html.indexOf("<script"),`${name} runs a script before its policy`);
    const scripts=policy.match(/script-src ([^;]+)/)[1];
    assert.ok(!scripts.includes("unsafe-inline") && !scripts.includes("unsafe-eval"),name);
    for(const directive of ["default-src 'self'","object-src 'none'","base-uri 'self'","form-action 'self'"]) assert.ok(policy.includes(directive),`${name}: ${directive}`);
    for(const [,body] of html.matchAll(/<script(?![^>]*\bsrc=)(?![^>]*type="application\/ld\+json")[^>]*>([\s\S]*?)<\/script>/g))
      assert.ok(scripts.includes(`'sha256-${createHash("sha256").update(body).digest("base64")}'`),`${name} has an inline script the policy does not allow`);
    assert.match(html,/<meta name="referrer" content="strict-origin-when-cross-origin"/);
  }
  const security=readFileSync(join(dist,".well-known","security.txt"),"utf8");
  assert.match(security,/^Contact: mailto:security@xiteai\.com$/m);
  assert.ok(Date.parse(security.match(/^Expires: (.+)$/m)[1])>Date.now()+30*24*3600*1000,"security.txt expires within a month; renew it");
  assert.ok(!existsSync(join(dist,".vite")),"the bundler manifest must not be published");
});

test("AI crawlers are explicitly allowed and the llms files are published and honest",() => {
  const robots=readFileSync(join(dist,"robots.txt"),"utf8");
  for(const bot of ["GPTBot","ClaudeBot","PerplexityBot"]) assert.ok(robots.includes(`User-agent: ${bot}\nAllow: /\n`),bot);
  assert.ok(!/Disallow:\s*\//.test(robots));
  for(const file of ["llms.txt","llms-full.txt"]) {
    const text=readFileSync(join(dist,file),"utf8");
    assert.match(text,/^# XOS1/);
    assert.match(text,/beta/i);
    assert.ok(!text.includes("—"),`${file} has an em dash`);
    for(const [,url] of text.matchAll(/\]\((https:\/\/xiteai\.com[^)\s]*)\)/g)) {
      const path=new URL(url).pathname;
      assert.ok(path==="/"||path==="/sitemap.xml"||path==="/llms-full.txt"||existsSync(join(dist,path.slice(1),"index.html"))||(/\.[a-z]+$/.test(path)&&existsSync(join(dist,path.slice(1)))),`${file} links to missing ${path}`);
    }
  }
});

test("every page has unique authored metadata and consistent social previews",() => {
  assert.equal(new Set(routes.map(page=>page.title)).size,routes.length);
  assert.equal(new Set(routes.map(page=>page.description)).size,routes.length);
  for(const page of routes) {
    const html=htmlFor(page);
    assert.equal((html.match(/<title>/g)||[]).length,1,page.path);
    assert.equal((html.match(/<meta name="description"/g)||[]).length,1,page.path);
    assert.ok(!page.description.includes("Explore XiteAI and XOS1."),page.path);
    if(!page.noindex) {
      assert.ok(page.description.length>=90 && page.description.length<=200,page.path);
      assert.ok(page.title.length<=80,page.path);
    }
    assert.match(html,/<meta property="og:image:alt"/);
    assert.match(html,/<meta name="twitter:image:alt"/);
    assert.match(html,/max-image-preview:large/);
  }
});

test("structured data is parseable, truthful and matches the canonical page",() => {
  for(const page of routes.filter(page=>page.kind!=="not-found")) {
    const html=htmlFor(page);
    const match=html.match(/<script id="site-schema" type="application\/ld\+json">(.*?)<\/script>/s);
    assert.ok(match,page.path);
    const graph=JSON.parse(match[1])["@graph"];
    const web=graph.find(node=>["WebPage","AboutPage","CollectionPage"].includes(node["@type"]));
    assert.equal(web.url,canonicalUrl(page.path));
    assert.equal(web.name,page.title);
    assert.equal(web.description,page.description);
    assert.ok(!match[1].includes("aggregateRating"));
    assert.ok(!graph.some(node=>node["@type"]==="JobPosting"));
    if(page.article?.status==="preview") assert.ok(!graph.some(node=>["NewsArticle","BlogPosting"].includes(node["@type"])));
    if(page.path!=="/") assert.ok(graph.some(node=>node["@type"]==="BreadcrumbList"));
  }
  assert.ok(!serializeSchema({text:"</script>"}).includes("</script>"));
});

test("preview content and missing pages stay noindex; published pages do not inherit it",() => {
  for(const page of routes) {
    const robots=htmlFor(page).match(/<meta name="robots" content="([^"]+)"/)[1];
    assert.equal(robots.startsWith("noindex"),Boolean(page.noindex),page.path);
    assert.equal(Boolean(resolvePageSeo(page.path,{noindex:page.noindex}).noindex),Boolean(page.noindex));
  }
  const custom=htmlFor(routes.find(page=>page.path==="/blog/neurotrace-locomo-benchmark"));
  assert.ok(custom.includes("89.4%"));
  const locomoDescription=custom.match(/<meta name="description" content="([^"]+)"/)[1];
  for(const term of ["89.4%","DeepSeek-V4.1-Flash","Gemini-3","GPT-5"]) assert.ok(locomoDescription.includes(term),`LoCoMo description is missing ${term}`);
  for(const term of ["frontier models","Hindsight","dateModified"]) assert.ok(custom.includes(term),`LoCoMo page SEO is missing ${term}`);
  assert.ok(!custom.includes("Loading article"));
  const realtalk=htmlFor(routes.find(page=>page.path==="/blog/neurotrace-realtalk-benchmark"));
  assert.ok(realtalk.includes("66.72%"));
  assert.ok(realtalk.includes("59.86%"));
  assert.ok(!realtalk.includes("—"), "REALTALK blog has an em dash");
  assert.ok(!realtalk.includes("Loading article"));
  const blogIndex=htmlFor(routes.find(page=>page.path==="/blog"));
  for(const score of ["89.4%","82.71%","66.72%"]) assert.ok(blogIndex.includes(score),`blog index SEO is missing ${score}`);
  const faq=htmlFor(routes.find(page=>page.path==="/faq"));
  for(const score of ["89.4%","82.71%","70.91%","66.72%"]) assert.ok(faq.includes(score),`FAQ schema is missing ${score}`);
});

test("legacy URLs redirect to canonical pages and query parameters do not fragment identity",() => {
  for(const [from,to] of [["privacy-policy","/legal/privacy"],["terms-of-service","/legal/terms"],["company","/about"]]) {
    const html=readFileSync(join(dist,from,"index.html"),"utf8");
    assert.ok(html.includes(canonicalUrl(to)));
    assert.match(html,/http-equiv="refresh" content="0;/);
  }
  assert.equal(canonicalUrl("/pricing/?currency=INR#plans"),canonicalUrl("/pricing"));
  assert.equal(canonicalUrl("/xos1"),origin+"/");
  assert.equal(canonicalLink("/faq#memory"),"/faq/#memory");
  assert.equal(canonicalLink("https://xtec.xiteai.com/contact"),"https://xtec.xiteai.com/contact");
});

test("homepage preserves the footer and routes working service actions to Terminal",() => {
  const home = htmlFor(routes[0]);
  assert.ok(home.includes('history.scrollRestoration = "manual"'));
  assert.match(home,/<link rel="stylesheet"[^>]+href="\/assets\/XosPage-[^"]+\.css"/);
  assert.match(home,/<link rel="modulepreload"[^>]+href="\/assets\/XosPage-[^"]+\.js"/);
  assert.match(home,/Say it\./);
  for(const text of ["Building the intelligence every computer will run on.","Contact XiteAI","XOS1 for Windows: coming soon","Help desk","Company policy","Community","Privacy choices","All policies"]) assert.ok(home.includes(text),text);
  assert.ok(!home.includes("xtec.xiteai.com/download"),"no download link while XOS1 cannot be installed");
  for(const path of ["contact","community","#help"]) assert.ok(home.includes(`https://xtec.xiteai.com/${path}`),path);
  assert.ok(!home.includes('href="/login"'));
  assert.ok(!existsSync(join(dist,"community")));
  assert.ok(!existsSync(join(dist,"console")));
  assert.ok(!existsSync(join(dist,"pages")),"obsolete copied website pages are excluded");
  assert.match(readFileSync(join(dist,"404.html"),"utf8"),/This page/);
  assert.match(readFileSync(join(dist,"xos1/index.html"),"utf8"),/location\.replace/);
});

test("Gmail privacy disclosures are publicly rendered in policy documentation", () => {
  const privacy = htmlFor(routes.find(page => page.path === "/legal/privacy"));
  const policy = htmlFor(routes.find(page => page.path === "/legal/acceptable-use-policy"));
  assert.match(privacy, /<section id="google-accounts"/);
  for (const scope of ["openid", "userinfo.email", "userinfo.profile", "gmail.readonly"]) assert.ok(privacy.includes(scope), scope);
  assert.match(privacy, /Google API Services User Data Policy/);
  assert.match(privacy, /https:\/\/myaccount.google.com\/connections/);
  assert.match(policy, /AI-generated non-consensual intimate imagery/);
});

test("connector guide is a standalone document reached from Documentation and the sitemaps", () => {
  const route = routes.find(page => page.path === "/connectors");
  assert.ok(route && !route.noindex);
  const guide = htmlFor(route);
  assert.match(guide, /<h1>How Connectors Work<\/h1>/);
  assert.doesNotMatch(guide, /<footer\b|class="nav(?: |")|aria-label="Main navigation"/);
  assert.doesNotMatch(guide, /cg-status|Current connector status/);
  for (const path of ["/legal/privacy/#google-accounts", "/legal/terms/", "/legal/acceptable-use-policy/"]) assert.ok(guide.includes(`href="${path}"`), path);
  const ids = new Set([...guide.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]));
  for (const [, id] of guide.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.has(id), `Missing guide section: ${id}`);
  assert.ok(readFileSync(join(dist,"sitemap.xml"),"utf8").includes(`<loc>${canonicalUrl(route.path)}</loc>`));
  assert.ok(htmlFor(routes.find(page => page.path === "/sitemap")).includes(`href="${canonicalUrl(route.path)}"`));
  for (const page of routes.filter(page => !["/sitemap", "/docs", "/connectors", "/connectors/build"].includes(page.path))) {
    assert.doesNotMatch(htmlFor(page), /href="(?:https:\/\/xiteai.com)?\/connectors\/?(?:#.*?)?"/, page.path);
  }
});

test("Documentation leads to every guide, and the footer and sitemaps lead to it", () => {
  const docs = htmlFor(routes.find(page => page.path === "/docs"));
  assert.match(docs, /<h1>Documentation<\/h1>/);
  for (const [, path, id] of docs.slice(docs.indexOf("<main"), docs.indexOf("</main>")).matchAll(/href="(\/[^"#]*)(?:#([^"]+))?"/g)) {
    const target = routes.find(page => canonicalUrl(page.path) === `https://xiteai.com${path}`);
    assert.ok(target, path);
    if (id) assert.ok(htmlFor(target).includes(`id="${id}"`), `${path}#${id}`);
  }
  for (const path of ["/connectors/", "/connectors/build/", "/faq/", "/changelog/", "https://xtec.xiteai.com/community?section=help"]) assert.ok(docs.includes(`href="${path}"`), path);
  assert.match(htmlFor(routes[0]).match(/<footer class="ft">[\s\S]*?<\/footer>/)[0], /href="\/docs\/"/);
  assert.ok(htmlFor(routes.find(page => page.path === "/sitemap")).includes('href="https://xiteai.com/docs/"'));
  assert.ok(readFileSync(join(dist,"sitemap.xml"),"utf8").includes("<loc>https://xiteai.com/docs/</loc>"));
});

test("the Privacy Policy covers connected services and leaves the Gmail terms as they were", () => {
  const privacy = htmlFor(routes.find(page => page.path === "/legal/privacy"));
  const clause = privacy.match(/id="connected-services"[\s\S]*?id="p3"/)[0];
  for (const said of ["your computer contacts that service directly", "gateway to the AI provider", "XOS1 asks before an action that changes something", "encrypted for your Windows user account", "does not review services you add by link", "Disconnecting does not delete information held by the service"]) assert.ok(clause.includes(said), said);
  assert.ok(privacy.includes("does not send mail content to XiteAI’s gateway or an AI provider"));
});

test("connector developer guide is complete, public-safe and shows the tested example", () => {
  const route = routes.find(page => page.path === "/connectors/build");
  assert.ok(route && !route.noindex);
  const guide = htmlFor(route);
  assert.match(guide, /<h1>Build a Connector<\/h1>/);
  assert.doesNotMatch(guide, /<footer\b|class="nav(?: |")|aria-label="Main navigation"/);
  const ids = new Set([...guide.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]));
  for (const [, id] of guide.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.has(id), `Missing guide section: ${id}`);
  for (const path of ["/connectors/", "/legal/privacy/#connected-services", "/legal/acceptable-use-policy/", ...["", "?section=help", "?section=bugs", "?section=ideas"].map(part => `https://xtec.xiteai.com/community${part}`)]) assert.ok(guide.includes(`href="${path}"`), path);
  const text = guide.slice(guide.indexOf("<main")).replace(/<[^>]+>/g,"").replaceAll("&quot;",'"').replaceAll("&#x27;","'").replaceAll("&gt;",">").replaceAll("&lt;","<").replaceAll("&amp;","&");
  // Every example is the file that was run, whole, in both languages; the short pieces are cut from the same code.
  const source = name => readFileSync(join(root,"src/pages/connectors/build",name),"utf8").replaceAll("\r\n","\n").trim();
  for (const name of readdirSync(join(root,"src/pages/connectors/build/examples"))) assert.ok(text.includes(source(`examples/${name}`)), `${name} is shown whole`);
  for (const line of ["READS = ToolAnnotations(readOnlyHint=True)","CHANGES = ToolAnnotations(readOnlyHint=False)"]) assert.equal(text.split(line).length,3,`${line}: same in the example and the short version`);
  // What a developer needs, never how XOS1 is built: no source paths, setting names, providers, prompts or keys.
  assert.doesNotMatch(text, /\b(?:core|prompts|user|logs)\/|XOS1_[A-Z]|(?<!process)\.env\b|C:\\|DeepInfra|DeepSeek|OpenAI|Groq|Gemini|\bJev\b|\bLuna\b|NeuroTrace|Instinct|embedding|selector|system prompt|DPAPI|pywebview|WebView|gateway|\bsk-|api[_-]key\s*=/i);
});

test("changelog: whole record in the HTML from day one, a page at a time on screen, with a valid feed",async () => {
  const { entries, STARTED } = await import("../src/pages/changelog/entries.js");
  const html = htmlFor(routes.find(page => page.path === "/changelog"));
  assert.equal(STARTED,"2026-06-16");
  assert.equal(entries.at(-1).date,STARTED);
  for (let i = 1; i < entries.length; i++) assert.ok(entries[i-1].date >= entries[i].date,`${entries[i].id} is out of order`);
  assert.equal(new Set(entries.map(e => e.id)).size,entries.length,"entry ids are unique");
  for (const e of entries) assert.ok(html.includes(`id="${e.id}"`),`${e.id} is in the HTML`);
  assert.equal((html.match(/<li id="[^"]+" class="cl-entry[^"]*">/g) || []).length,8,"eight entries show before any are revealed");
  assert.match(html,/rel="alternate" type="application\/rss\+xml"/);
  const feed = readFileSync(join(dist,"changelog/feed.xml"),"utf8");
  assert.match(feed,/^<\?xml version="1.0" encoding="UTF-8"\?>\n<rss version="2.0"/);
  assert.equal((feed.match(/<item>/g) || []).length,entries.length);
  assert.ok(readFileSync(join(dist,"sitemap.xml"),"utf8").includes("<loc>https://xiteai.com/changelog/</loc><lastmod>"));
});
