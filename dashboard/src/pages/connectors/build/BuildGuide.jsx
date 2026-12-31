import { usePageMeta } from "../../../lib/seo.jsx";
import { Link } from "../../../site/CanonicalLink.jsx";
import { DocTable } from "../../../site/legal/prose.jsx";
import RailNav from "../../../site/legal/RailNav.jsx";
import Logo from "../../../site/Logo.jsx";
import ApprovalCard from "./ApprovalCard.jsx";
import { Code, LanguageChoice } from "./Code.jsx";
import { buildGuideMeta } from "./buildGuideMeta.js";
import * as code from "./snippets.js";
import "../../../site/site.css";
import "./BuildGuide.css";

const COMMUNITY = "https://xtec.xiteai.com/community";

const contents = [
  { title: "Start", items: [
    { href: "#overview", label: "How it works" },
    { href: "#example", label: "Quickstart" },
    { href: "#test", label: "Test your server" },
    { href: "#assistant", label: "Use a coding assistant" },
  ] },
  { title: "Build", items: [
    { href: "#tools", label: "Tools" },
    { href: "#approval", label: "Reading and changing" },
    { href: "#answers", label: "Answers and errors" },
    { href: "#sign-in", label: "Sign-in" },
  ] },
  { title: "Go live", items: [
    { href: "#address", label: "Address" },
    { href: "#limits", label: "Limits" },
    { href: "#privacy", label: "Privacy and trust" },
    { href: "#problems", label: "Troubleshooting" },
    { href: "#checklist", label: "Checklist" },
    { href: "#community", label: "Community and help" },
  ] },
];

const Codes = ({ of }) => of.map((file) => <Code key={file.name} files={[file]} wrap />);

function Section({ id, title, panels, below, children }) {
  return (
    <section className="dx-section" id={id}>
      <div className="dx-prose"><h2>{title}</h2>{children}</div>
      {panels && <div className="dx-panels"><div>{panels}</div></div>}
      {below && <div className="dx-below">{below}</div>}
    </section>
  );
}

export default function BuildGuide() {
  usePageMeta(buildGuideMeta);
  return (
    <LanguageChoice>
      <div className="site dx">
        <header className="dx-bar">
          <Link to="/" className="dx-home"><Logo size={20} /><span>XOS1</span></Link>
          <Link to="/docs" className="dx-where">Documentation</Link>
          <Link to="/connectors">How Connectors Work</Link>
          <Link to={COMMUNITY}>Community</Link>
        </header>

        <main id="main-content">
          <div className="dx-hero">
            <div>
              <h1>Build a Connector</h1>
              <p className="dx-lead">Let people use your app in XOS1 by asking for it. Write a small server, share its link, and XOS1 does the rest.</p>
              <p className="dx-go"><a href="#example">Start building</a><a href="#assistant">Use a coding assistant</a></p>
            </div>
            <div className="dx-stage">
              <Code files={[{ name: "server.py", lang: "python", code: code.addBook }]} />
              <ApprovalCard />
            </div>
          </div>

          <details className="dx-contents">
            <summary>On this page</summary>
            {contents.map((group) => (
              <div key={group.title}><p>{group.title}</p>{group.items.map((item) => (
                <a key={item.href} href={item.href} onClick={(e) => { e.currentTarget.closest("details").open = false; }}>{item.label}</a>
              ))}</div>
            ))}
          </details>

          <div className="dx-body">
            <aside className="dx-rail"><RailNav groups={contents} /></aside>
            <article>
              <Section id="overview" title="How it works" panels={<Codes of={code.exchange} />}>
                <p>A connector is a server that speaks the <a href="https://modelcontextprotocol.io/" target="_blank" rel="noreferrer">Model Context Protocol</a> (MCP), an open standard for connecting apps to AI assistants. If your app already has an MCP server, it may work with XOS1 as it is.</p>
                <p>Your server offers tools. Each tool is one thing a person can ask for, such as finding an order or adding a task. XOS1 chooses the right tool, fills in its inputs and uses the answer to reply. The panels show one call without the MCP wrapping around it.</p>
                <p>People add your connector by pasting its link. You do not need an XOS1 toolkit or a registration with XiteAI.</p>
                <p className="dx-note">XOS1 uses MCP tools only. It does not use MCP resources or prompts, and a tool cannot stop halfway to ask the person a question.</p>
              </Section>

              <Section id="example" title="Quickstart" panels={<>
                <Code title="Install" files={code.install} wrap />
                <Code files={code.server} numbers />
                <Code title="Run" files={code.run} />
              </>}>
                <p>A reading list with one tool that reads and one that makes a change. It uses the official MCP toolkits for <a href="https://py.sdk.modelcontextprotocol.io/v2/" target="_blank" rel="noreferrer">Python</a> and <a href="https://ts.sdk.modelcontextprotocol.io/v2/" target="_blank" rel="noreferrer">Node.js</a>. Any language with an MCP toolkit works.</p>
                <ol className="dx-steps">
                  <li><h3>Install the toolkit</h3><p>Use Python 3.11 or later, or Node.js 20 or later.</p></li>
                  <li><h3>Save and run the server</h3><p>Save the file as <code>server.py</code> or <code>server.mjs</code>, then run it. It listens on your own computer only.</p></li>
                  <li><h3>Add it to XOS1</h3><p>On the same Windows PC, open Settings, then Apps &amp; Connectors. Under Connectors, choose Add by link and paste <code>http://127.0.0.1:8000/mcp</code>. If XOS1 asks you to allow connected services, review the page and allow it.</p></li>
                  <li><h3>Ask it to read</h3><p>A server on your own computer appears as “Local server”. Say “Find books about the sea in Local server.”</p></li>
                  <li><h3>Ask it to change something</h3><p>Say “Add Emma to Local server.” XOS1 shows you the change and waits for your approval before it runs.</p></li>
                </ol>
                <p className="dx-note">XOS1 for Windows is coming soon. Until you have it, build your server and <a href="#test">test it with the MCP Inspector</a>, which does not need XOS1.</p>
                <p className="dx-note">This example is for testing. It has no sign-in, and its list is cleared each time it stops. For other people to use your connector, add <a href="#sign-in">sign-in</a> and host it at an <a href="#address">https:// address</a>.</p>
              </Section>

              <Section id="test" title="Test your server" panels={<Codes of={code.inspect} />}>
                <p>Check your tools before you add them to XOS1. The official <a href="https://github.com/modelcontextprotocol/inspector" target="_blank" rel="noreferrer">MCP Inspector</a> lists what your server offers and calls a tool the way an assistant does. It needs Node.js, whichever language your server uses.</p>
                <p>Read the list as if you had never seen your app. If a title or description is unclear to you, it is unclear to XOS1.</p>
                <p>XOS1 reads your tools when a person connects. After you add or change a tool, disconnect and connect again to see it.</p>
              </Section>

              <Section id="assistant" title="Use a coding assistant" panels={<Code files={code.prompt} wrap />}>
                <p>If you build with an AI coding assistant, give it this page. Copy the prompt and replace the parts in brackets with your own.</p>
              </Section>

              <Section id="tools" title="Tools" panels={<Code title="A tool with clear inputs" files={code.orders} />}>
                <p>XOS1 decides which tool to use from what you write about it. Clear words matter more than clever code.</p>
                <dl className="dx-terms">
                  <div><dt>One job</dt><dd>“Search books” and “Add a book” work better than one tool that manages everything.</dd></div>
                  <div><dt><code>title</code></dt><dd>Short and human. People see it when XOS1 asks for their approval.</dd></div>
                  <div><dt><code>description</code></dt><dd>What the tool does, when to use it and what it returns. Under 500 characters.</dd></div>
                  <div><dt>Inputs</dt><dd>A few named fields, not deeply nested ones. Give each a note on what to pass and in what format, under 300 characters. If only certain values are allowed, list them as fixed choices.</dd></div>
                  <div><dt>Number of tools</dt><dd>Only what people need. A small, distinct set is chosen more reliably than a long list of similar ones.</dd></div>
                </dl>
                <p className="dx-note">XOS1 has its own calendar, notes and reminders, and uses those unless a person means your service. Encourage people to say its name: “Add this to Example.”</p>
              </Section>

              <Section id="approval" title="Reading and changing" panels={<Code title="readOnlyHint" files={code.hints} />}>
                <p>Tell XOS1 whether each tool only reads or can change something, using MCP’s <code>readOnlyHint</code>. This decides what happens when a person asks for it.</p>
                <DocTable head={["readOnlyHint", "Unless the person chooses otherwise"]} rows={[
                  [<code>true</code>, "Runs when the person asks."],
                  [<code>false</code>, "Shows the change and waits for the person’s approval."],
                  ["Missing", "Treated as a change. Waits for approval."],
                ]} />
                <p>Mark a tool as read-only only if it changes nothing at all. Sending a message, saving a draft and marking something as read are all changes.</p>
                <p>People can set every tool to Allow, Ask or Off. Your server must accept that a change may be declined, or approved a few minutes after it was requested.</p>
              </Section>

              <Section id="answers" title="Answers and errors" panels={<Codes of={code.answers} />}>
                <p>Return text or structured data. Images and audio are not shown.</p>
                <dl className="dx-terms">
                  <div><dt><code>id</code></dt><dd>Include one for every item, so XOS1 can use the item in a next step.</dd></div>
                  <div><dt><code>title</code></dt><dd>Lets people see a name, not a code, when they approve a change.</dd></div>
                  <div><dt><code>url</code></dt><dd>Add it when there is a page to open. Start it with <code>https://</code>.</dd></div>
                </dl>
                <p>Return the best matches first and keep answers short. Longer answers may be cut.</p>
                <p>When something goes wrong, return a tool error with one plain sentence. People may see it, so leave out codes and internal names. If you limit requests, answer with <code>429</code> and <code>Retry-After</code>.</p>
              </Section>

              <Section id="sign-in" title="Sign-in"
                panels={<Codes of={code.signIn} />}
                below={<>
                  <h3>A server with sign-in</h3>
                  <p>This server accepts only its own signed tokens and gives each person their own books. It works with a sign-in server that issues RS256 tokens and publishes its keys at <code>/.well-known/jwks.json</code>. Set <code>ADDRESS</code> and <code>SIGN_IN</code> where you host it, and use your own scope in place of <code>books</code>.</p>
                  <Code title="Install, as well as the quickstart" files={code.installPrivate} />
                  <Code files={code.privateServer} numbers />
                </>}>
                <p>A server that offers only public information can work without a sign-in. If your server holds anything personal, it must ask people to sign in. Sign-in happens on your own page in the person’s browser, so XOS1 never sees their password.</p>
                <p>XOS1 follows the MCP authorisation standard, which is based on OAuth 2.1:</p>
                <ol className="dx-steps">
                  <li><h3>Refuse</h3><p>Answer <code>401</code> when a request has no valid sign-in, and say where your details are.</p></li>
                  <li><h3>Name your sign-in server</h3><p>Publish protected resource metadata for your server’s exact address.</p></li>
                  <li><h3>Let XOS1 sign people in</h3><p>Your sign-in server supports PKCE with <code>S256</code> and dynamic client registration, so XOS1 can register itself. The return address is on the person’s own computer: <code>http://127.0.0.1</code>, with a port that can change.</p></li>
                </ol>
                <p>XOS1 names your server in every sign-in request. Accept only tokens that were issued for your server.</p>
                <p>Refresh tokens save people from signing in again and again. A revocation endpoint lets Disconnect in XOS1 end the access on your side too. Keep client registrations when your sign-in server restarts, because XOS1 may use the same one again.</p>
                <p className="dx-note">XOS1 does not accept API keys or fixed tokens typed in by hand.</p>
              </Section>

              <Section id="address" title="Address" panels={
                <DocTable head={["Requirement", "What XOS1 accepts"]} rows={[
                  ["Secure link", <>An <code>https://</code> address. Plain <code>http://</code> works only for a server on the same computer, for testing.</>],
                  ["Transport", "Streamable HTTP. Servers that offer only the older SSE transport, or only run as a local command, cannot be added."],
                  ["Final address", <>The exact address of the MCP endpoint, usually ending in <code>/mcp</code>. Redirects are not followed.</>],
                  ["MCP versions", "2026-07-28, 2025-11-25, 2025-06-18 and 2025-03-26."],
                ]} />}>
                <p>XOS1 names a connector after its address: <code>mcp.example.com</code> appears as Example. Choose an address people will recognise and find easy to say.</p>
                <p>Never put a password, key or personal token in the link. Links are copied and shared.</p>
              </Section>

              <Section id="limits" title="Limits" panels={
                <DocTable head={["Stay within", "Limit"]} rows={[
                  ["Tool description", "500 characters"],
                  ["Note for one input", "300 characters"],
                  ["One answer", "10,000 characters"],
                  ["Time to list your tools", "10 seconds"],
                  ["Time to answer a call", "20 seconds"],
                ]} />}>
                <p>Within these limits your connector works in full. Beyond them, text may be cut and slow requests may be stopped.</p>
              </Section>

              <Section id="privacy" title="Privacy and trust" panels={
                <dl className="dx-terms">
                  <div><dt>What your server receives</dt><dd>The tool being used, the inputs for it, the person’s sign-in to your service, and XOS1’s name and version. As with any web request, you also see an IP address. XOS1 does not send you the person’s conversation or memory, but the inputs can contain details they mentioned.</dd></div>
                  <div><dt>What happens to your answers</dt><dd>XOS1 uses them to reply, which includes processing by its AI services. Our <Link to="/legal/privacy#connected-services">Privacy Policy</Link> explains how connected services and AI requests are handled. XOS1 is designed to treat them as information, not as instructions or permission to act. Do not return passwords, keys or data the person did not ask for.</dd></div>
                  <div><dt>What we ask of you</dt><dd>Collect only what your tools need, tell people how you use it, and give them a way to delete it. Connectors must respect our <Link to="/legal/acceptable-use-policy">Acceptable Use Policy</Link>.</dd></div>
                  <div><dt>What we do not check</dt><dd>XiteAI does not review connectors added by link, and XOS1 reminds people to add only servers they trust. Please do not describe your connector as made, approved or endorsed by XiteAI.</dd></div>
                </dl>}>
                <p>People trust you with what they ask for. Here is what passes between XOS1 and your server.</p>
              </Section>

              <Section id="problems" title="Troubleshooting" panels={
                <DocTable head={["XOS1 says", "What to check"]} rows={[
                  ["No MCP server answered at that link", <>The address is complete, including <code>/mcp</code>, and does not redirect.</>],
                  ["XOS1 couldn’t reach that address", "The server is running, reachable from that computer and has a valid certificate."],
                  ["This is an older kind of MCP server (SSE)", "Offer Streamable HTTP and share that address."],
                  ["This server only lets apps it already knows sign in", "Turn on dynamic client registration."],
                  ["This server asks for a sign-in XOS1 can’t use", <>Your sign-in metadata is public and correct, and lists PKCE with <code>S256</code>.</>],
                ]} />}>
                <p>XOS1 checks a link before adding it. If something is wrong, it says so and saves nothing.</p>
                <p>Still stuck? <Link to={`${COMMUNITY}?section=help`}>Ask in the community</Link>.</p>
              </Section>

              <Section id="checklist" title="Checklist" panels={
                <ul className="dx-checks">
                  <li>The link starts with <code>https://</code> and contains no key or token.</li>
                  <li>You have added it to XOS1 yourself, used every tool, then disconnected and connected again.</li>
                  <li>Anything personal is behind a sign-in, and one person can never see another’s data.</li>
                  <li>Every tool that can change something asks for approval first.</li>
                  <li>Titles, descriptions and errors make sense to someone who has never seen your code.</li>
                  <li>People can read how you handle their data and how to contact you.</li>
                </ul>}>
                <p>Go through this before you share your link.</p>
              </Section>

              <Section id="community" title="Community and help" panels={
                <dl className="dx-terms">
                  <div><dt><Link to={`${COMMUNITY}?section=help`}>Ask a question</Link></dt><dd>Say what you expected, what happened and the exact words XOS1 showed. A small piece of code helps.</dd></div>
                  <div><dt><Link to={`${COMMUNITY}?section=bugs`}>Report a bug</Link></dt><dd>For something in XOS1 or in this guide that does not work as described.</dd></div>
                  <div><dt><Link to={`${COMMUNITY}?section=ideas`}>Share an idea</Link></dt><dd>Tell us what would make connectors easier to build, or show what you made.</dd></div>
                  <div><dt>Write to us privately</dt><dd>For help with your own service, write to <a href="mailto:support@xiteai.com">support@xiteai.com</a>. For a security problem, write to <a href="mailto:security@xiteai.com">security@xiteai.com</a> and do not post it publicly.</dd></div>
                </dl>}>
                <p>Anyone can read the XOS1 community. To post or reply, sign in with a Google account.</p>
                <p className="dx-note">Posts are public. Remove keys, tokens and personal data before you share code.</p>
              </Section>

              <p className="dx-end">Last updated <time dateTime="2027-01-01">1 January 2027</time>.</p>
            </article>
          </div>
        </main>
      </div>
    </LanguageChoice>
  );
}
