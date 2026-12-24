export const SEO_ORIGIN = "https://xiteai.com";
export const OG_IMAGE = `${SEO_ORIGIN}/brand/og.png`;

export function pagePath(value = "/") {
  const path = value.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
  return path === "/xos1" ? "/" : path;
}
export const canonicalUrl = path => SEO_ORIGIN + (pagePath(path) === "/" ? "/" : `${pagePath(path)}/`);
export function canonicalLink(to) {
  if (typeof to !== "string" || !to.startsWith("/") || to.startsWith("//")) return to;
  const match = to.match(/^([^?#]*)(.*)$/);
  if (/\.[^/]+$/.test(match[1])) return to;
  return (pagePath(match[1]) === "/" ? "/" : `${pagePath(match[1])}/`) + match[2];
}

// Authored descriptions describe the actual page, including release limits.
// There are no keyword lists, fabricated ratings or implied live checkout.
export const pageSeo = {
  "/about": {title:"About XiteAI — Founded by Suraj Verma | Building XOS1",description:"Meet XiteAI, founded in July 2024 by CEO Suraj Verma in Noida, India. Learn how we are building XOS1 and planning the AI-native SUPERXOS1 operating system."},
  "/": {
    title: "XOS1 by XiteAI | An AI Operating Layer for Windows",
    description: "Say it. It's done. XOS1 is a voice-first AI operating layer for Windows with NeuroTrace on-device memory, 191 tools and automation, paving the way for Debian-based SUPERXOS1.",
  },
  "/pricing": {title:"XOS1 Pricing — Compare Premium, Ultra & Max | XiteAI",description:"Compare planned XOS1 Premium, Ultra and Max subscriptions, model access, usage allowances and support, with monthly and yearly pricing in USD and INR."},
  "/pricing/premium": {title:"XOS1 Premium — Features & Planned Pricing | XiteAI",description:"Explore XOS1 Premium for personal use: voice and text, personal memory, computer actions and Lumen Visuals. Compare planned billing options and features."},
  "/pricing/ultra": {title:"XOS1 Ultra — Advanced Access & Pricing | XiteAI",description:"Explore XOS1 Ultra for demanding work, with advanced model access, expanded usage and priority support. Compare planned monthly and yearly subscriptions."},
  "/pricing/max": {title:"XOS1 Max — Model Access, Usage & Pricing | XiteAI",description:"Explore XOS1 Max for extensive daily use, with full model selection, the highest usage allowance and priority processing. Compare planned subscriptions."},
  "/faq": {title:"XOS1 FAQ — NeuroTrace, Automation, Privacy & Pricing | XiteAI",description:"Find answers on XOS1 for Windows: FlowSpeak & Barge voice, NeuroTrace memory, TimeLoop & KeySafe automation, privacy, pricing and age controls."},
  "/news": {title:"XiteAI News — XOS1 & Company Announcements",description:"Explore XiteAI’s News page for company and XOS1 product announcements. Current editorial previews are clearly marked as sample content and dates."},
  "/blog": {title:"XiteAI Blog — AI Memory Research & Engineering",description:"XOS1 NeuroTrace memory benchmarks from XiteAI: 89.4% LoCoMo, 82.71% LoCoMo-Refined and 66.72% REALTALK, with every prediction published."},
  "/careers": {title:"Careers at XiteAI — Help Build XOS1",description:"Learn about working at XiteAI, our principles and interview process. Explore open roles on the Terminal or find information for invited candidates."},
  "/changelog": {title:"XOS1 Changelog — Every Update Since Day One | XiteAI",description:"Every XOS1 update since development began on 16 June 2026: new features, honest fixes and published NeuroTrace research, dated from the commit history."},
  "/press": {title:"XiteAI Press Kit — Startup Facts, Logos & Media",description:"Official facts on XiteAI (founded July 2024 by CEO Suraj Verma), XOS1 and the SUPERXOS1 roadmap, plus logos, brand assets and press desk contact."},
  "/legal": {title:"XiteAI Legal — XOS1 Terms, Privacy & Policies",description:"Read XiteAI’s published company, service, privacy, security and support policies for XOS1 and the Terminal. See which policies are still unpublished."},
  "/sitemap": {title:"XiteAI Sitemap — XOS1, Company & Legal Pages",description:"Browse the XiteAI website by page: XOS1, subscriptions, FAQ, company, careers, press, editorial previews and every published legal policy."},
  "/legal/company-policy": {title:"XiteAI Company Policy — Principles & Working Practices",description:"Read the XiteAI Code, company principles, published policies and proposed working practices. Find the right contact for questions and concerns."},
  "/legal/terms": {title:"XOS1 Terms of Service — Licence & Subscriptions | XiteAI",description:"Read the terms governing XOS1: eligibility, licence, subscriptions, permitted use, device access, AI limitations, service changes and responsibilities."},
  "/legal/acceptable-use-policy": {title:"XOS1 Acceptable Use Policy | XiteAI",description:"Understand responsible use of XOS1, prohibited activity, device permissions, biometric enrolment, age safeguards, security reports and enforcement."},
  "/legal/refund-policy": {title:"XOS1 Refund Policy — Eligibility & Requests | XiteAI",description:"Read XiteAI’s refund policy for XOS1 subscriptions, including eligibility, payment errors, service discontinuation and how to request assistance."},
  "/legal/beta-terms": {title:"XOS1 Beta Terms — Release, Updates & Support | XiteAI",description:"Read the XOS1 beta terms covering development-release limitations, availability, updates and support. No public launch date is promised here."},
  "/legal/privacy": {title:"XOS1 Privacy Policy — Local Data & Cloud AI | XiteAI",description:"Understand what XOS1 stores on your device, what enters cloud AI requests and which service records XiteAI receives. Review privacy choices and rights."},
  "/legal/data-deletion": {title:"XOS1 Data Deletion — Local Records & Requests | XiteAI",description:"Learn the difference between deleting XOS1 records on your device and requesting deletion of information held by XiteAI, including backups and limitations."},
  "/legal/minors-policy": {title:"XOS1 Minors Policy — Age Safeguards & Controls | XiteAI",description:"Read XOS1’s all-age eligibility policy, age-appropriate AI boundaries, intended parental-control design and privacy considerations for children and teens."},
  "/legal/cookie-policy": {title:"XiteAI Cookie Policy — Browser Storage & Choices",description:"See which cookies and browser storage XiteAI uses, how privacy preferences work and how to change your choices. Review necessary and optional storage."},
  "/legal/ai-disclaimer": {title:"XOS1 AI Disclaimer — Accuracy & Limitations | XiteAI",description:"Understand XOS1’s AI limitations, incorrect or outdated responses and the need to verify consequential information, actions and professional-advice claims."},
  "/legal/security": {title:"XiteAI Security — XOS1 Safeguards & Reporting",description:"Learn about XOS1 and website safeguards, responsible vulnerability reporting and how to contact XiteAI about security concerns or suspicious messages."},
  "/legal/support-policy": {title:"XOS1 Support Policy — Help & Request Tracking | XiteAI",description:"Find the support process for XOS1, what to include in a help request and how to use the Terminal help desk to track a request with its reference."},
  "/404": {title:"Page Not Found | XiteAI",description:"This XiteAI page could not be found. Return to XOS1 or explore pricing, company information, FAQ and published legal policies.",noindex:true},
};

export function resolvePageSeo(path, fallback = {}) {
  return {...fallback,...pageSeo[pagePath(path)],path:pagePath(path),image:fallback.image || OG_IMAGE};
}

const organizationId = `${SEO_ORIGIN}/#organization`;
const founderId = `${SEO_ORIGIN}/#founder`;
const websiteId = `${SEO_ORIGIN}/#website`;
const softwareId = `${SEO_ORIGIN}/#xos1`;
const neurotraceId = `${SEO_ORIGIN}/#neurotrace`;
export function pageGraph(meta) {
  if (pagePath(meta.path) === "/404") return null;
  const url = canonicalUrl(meta.path);
  const type = meta.path === "/about" ? "AboutPage" : ["/news","/blog","/pricing","/legal","/sitemap","/changelog"].includes(meta.path) ? "CollectionPage" : "WebPage";
  const founder = {
    "@type": "Person",
    "@id": founderId,
    name: "Suraj Verma",
    jobTitle: "Founder & CEO",
    description: "Founder and CEO of XiteAI since July 2024, and architect of XOS1.",
    url: `${SEO_ORIGIN}/about/#founder`,
    image: `${SEO_ORIGIN}/brand/press/previews/founder.jpg`,
    worksFor: {"@id": organizationId},
    knowsAbout: [
      "Personal AI Architecture",
      "Structured AI Memory Systems",
      "Voice-First Operating Systems",
      "Computer Use Automation",
      "Debian-Based AI Operating Systems",
    ],
  };
  const organization = {"@type":"Organization","@id":organizationId,name:"XiteAI",legalName:"XiteAI Technologies Private Limited",identifier:{"@type":"PropertyValue",propertyID:"CIN",value:"U58201UP2026PTC256272"},alternateName:"XiteAI Technologies",foundingDate:"2024-07",founder:{"@id":founderId},numberOfEmployees:{"@type":"QuantitativeValue",value:1},description:"XiteAI Technologies Private Limited is an early-stage AI systems startup founded in July 2024 in Noida, India, and incorporated on 22 December 2026, with an employee count of 1 led by Founder & CEO Suraj Verma as sole architect and engineer of XOS1 and the planned Debian-based SUPERXOS1 operating system.",url:`${SEO_ORIGIN}/`,logo:{"@type":"ImageObject",url:`${SEO_ORIGIN}/brand/xiteai.png`},email:"contact@xiteai.com",sameAs:["https://www.linkedin.com/company/xiteai-technologies","https://x.com/XiteAI","https://www.instagram.com/xiteai/","https://www.threads.com/@xiteai","https://www.facebook.com/people/Xiteai/61579296371742/","https://www.producthunt.com/@xiteai"]};
  const website = {"@type":"WebSite","@id":websiteId,url:`${SEO_ORIGIN}/`,name:"XiteAI",alternateName:"XiteAI Technologies",publisher:{"@id":organizationId},inLanguage:"en"};
  const webpage = {"@type":type,"@id":`${url}#webpage`,url,name:meta.title,description:meta.description,isPartOf:{"@id":websiteId},publisher:{"@id":organizationId},inLanguage:"en",primaryImageOfPage:{"@type":"ImageObject",url:meta.image.startsWith("/") ? SEO_ORIGIN+meta.image : meta.image}};
  const graph = [organization,founder,website,webpage];
  if (meta.path === "/") {
    webpage.mainEntity = {"@id":softwareId};
    graph.push({
      "@type": "SoftwareApplication",
      "@id": softwareId,
      name: "XOS1",
      alternateName: "XiteAI Operating System One",
      slogan: "Say it. It's done.",
      url,
      operatingSystem: "Windows",
      applicationCategory: "ProductivityApplication",
      description: "Say it. It's done. XOS1 is a voice-first AI operating layer for Windows featuring NeuroTrace three-tier personal memory (Active Cortex, WonderCore Memory, NeuroWeave), 191 tools, and XOS1 Automation with TimeLoop and KeySafe. Once proven on Windows, XiteAI Technologies plans to build independent SUPERXOS1, an AI-native Debian-based operating system.",
      author: {"@id": founderId},
      creator: {"@id": organizationId},
      featureList: [
        "FlowSpeak hands-free voice with Barge natural interruptions and Klines live captions",
        "NeuroTrace three-tier memory, built as one of the world's best architectures for personal AI around a single human (~93 ms median / ~113 ms p95 local recall across 200,000 memories on a CPU, < 1 ms writes and ~450 MB RAM): Active Cortex, WonderCore Memory (10 Wonders, 106 subcategories with 88 built + Live Memory Profile), NeuroWeave self-healing truth maintenance, Connections multi-hop recall, Thinking It Over and Episode Weaving, and SelfCore AI self-memory",
        "Ambient Awareness across a rolling 7-day in-app activity log",
        "191 general assistant tools across 10 XOS1 Apps (Clock, Calendar, Notes, Weather, News, Markets, Files, Profile, Assets and Settings)",
        "Calendar timetable import with preview, approval, clash alerts and Shared Undo",
        "XOS1 Automation uniting WebSense browser tasks, DeskFlow Windows control, Handle from here, GoalFlow whole-list jobs, quiz and form completion, ad-trap dodging, CodeCheck, TaskControl and PathMemory",
        "TimeLoop schedules and Keep Eye On watches, with repeat runs that need no model call",
        "KeySafe password manager with Sign in for me, where no AI model ever sees a password",
        "RunCode 3-lock sandboxed Python and constrained read-only PowerShell analysis across permitted files",
        "Priority Queue (proprietary proactive attention across 16 sectors and 29 live subqueues), Greet, Coda and QuietMode",
        "Live read-only Gmail Connectors with DPAPI protection, plus 39 MCP services ready to connect and any compatible MCP server added by link, opening XOS1 to 1,000+ apps under per-action approvals",
        "Truth Check outcome verification, VoicePrint local voice ID, Voice Identification and code-enforced guest isolation",
        "Deep document inspection across Word, PDF with OCR, Excel, PowerPoint and typo-tolerant PC search",
        "ScreenView live screen vision blocking 17 default private apps, WonderCore Vision Memory albums and Advanced FaceMatch",
        "Six isolated worker processes across microphone, speech, browser, memory writer, Halo overlay and chess",
        "Lumen Visuals speech-synced visual answer layer (complete and in testing for launch)",
        "Cloud inference via a gateway that keeps no conversation logs of prompt or response contents",
      ],
    });
  }
  if (meta.path === "/about") {
    webpage.about = {"@id":organizationId};
    webpage.mentions = {"@id":founderId};
  }
  if (meta.path === "/press") {
    webpage.about = {"@id":organizationId};
    webpage.mentions = {"@id":founderId};
  }
  if (meta.path.startsWith("/pricing") || meta.path === "/changelog") webpage.about = {"@id":softwareId};
  if (meta.path !== "/") {
    const segments = meta.path.split("/").filter(Boolean);
    const crumbs = [{"@type":"ListItem",position:1,name:"XiteAI",item:`${SEO_ORIGIN}/`}];
    if (segments.length > 1) {
      const parent = `/${segments[0]}`;
      crumbs.push({"@type":"ListItem",position:2,name:({legal:"Legal",pricing:"Pricing",news:"News",blog:"Blog"})[segments[0]] || segments[0],item:canonicalUrl(parent)});
    }
    crumbs.push({"@type":"ListItem",position:crumbs.length+1,name:meta.title.replace(/\s*[|·]\s*XiteAI$/,""),item:url});
    webpage.breadcrumb = {"@id":`${url}#breadcrumb`};
    graph.push({"@type":"BreadcrumbList","@id":`${url}#breadcrumb`,itemListElement:crumbs});
  }
  if (meta.article?.status === "published") {
    const post = meta.article;
    const datasets = (post.datasets || []).map((set,i) => ({"@type":"Dataset","@id":`${url}#dataset-${i+1}`,name:set.name,description:set.description,url,creator:{"@id":organizationId},isAccessibleForFree:true,distribution:set.files.map(file => ({"@type":"DataDownload",encodingFormat:"application/jsonl",contentUrl:SEO_ORIGIN+file}))}));
    const research = post.category === "Research" && post.keywords?.includes("NeuroTrace");
    graph.push({"@type":meta.path.startsWith("/news/") ? "NewsArticle" : "BlogPosting","@id":`${url}#article`,headline:post.title,description:post.summary,image:[webpage.primaryImageOfPage.url],datePublished:post.publishedAt,...(post.updatedAt ? {dateModified:post.updatedAt} : {}),...(post.keywords ? {keywords:post.keywords.join(", ")} : {}),...(post.citations ? {citation:post.citations.map(c => ({"@type":"CreativeWork",name:c.name,url:c.url}))} : {}),...(research ? {about:{"@id":neurotraceId}} : {}),...(datasets.length ? {hasPart:datasets.map(set => ({"@id":set["@id"]}))} : {}),author:{"@id":founderId},publisher:{"@id":organizationId},mainEntityOfPage:{"@id":webpage["@id"]}});
    if (research) graph.push({"@type":"SoftwareApplication","@id":neurotraceId,name:"XOS1 NeuroTrace",applicationCategory:"AI memory architecture",operatingSystem:"Windows",description:"The on-device personal memory architecture of XOS1, built for multi-year continuity around a single user.",isPartOf:{"@id":softwareId},creator:{"@id":organizationId},url:`${SEO_ORIGIN}/`});
    graph.push(...datasets);
  }
  return {"@context":"https://schema.org","@graph":graph};
}
export const serializeSchema = value => JSON.stringify(value).replace(/</g,"\\u003c").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029");
