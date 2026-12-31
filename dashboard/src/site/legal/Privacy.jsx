import { Clause, DocTable } from "./prose.jsx";
import LegalLayout from "./LegalLayout.jsx";
import { productAgeEligibility, productAgeBands, ageControlsReleaseStatus, consentAndControls, guardianAccess, ageDataUse, ageTransitionLimits } from "../agePolicy.js";
import { company, site, staysLocal, leavesDevice } from "../content.js";

// Shared ledger data and founder-confirmed operator information. Provider
// contracts and account controls must be verified before stronger promises are added.

const rail = [
  {
    title: "Privacy",
    items: [
      { href: "#ledger", label: "Where your data goes" },
      { href: "#p1", label: "1 · Who we are" },
      { href: "#p2", label: "2 · What we collect" },
      { href: "#google-accounts", label: "2a · Google accounts & Gmail" },
      { href: "#files", label: "2b · Files on your computer" },
      { href: "#connected-services", label: "2c · Connected services" },
      { href: "#p3", label: "3 · Voice & face" },
      { href: "#p4", label: "4 · Emotional state" },
      { href: "#p5", label: "5 · Who else sees it" },
      { href: "#p6", label: "6 · Why we're allowed" },
      { href: "#p7", label: "7 · How long we keep it" },
      { href: "#p8", label: "8 · Your rights" },
      { href: "#p9", label: "9 · Security" },
      { href: "#p10", label: "10 · Children" },
      { href: "#p11", label: "11 · Contact" },
    ],
  },
];

function Col({ tone, head, note, rows }) {
  return (
    <div className={`ledger-col ledger-${tone}`}>
      <div className="ledger-head">
        <b>{head}</b>
        <span className="ledger-note">{note}</span>
      </div>
      <ul>
        {rows.map((r) => (
          <li key={r.what}>
            <b>{r.what}</b>
            <span>{r.where}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Ledger() {
  return (
    <div className="ledger">
      <Col tone="on" head="Stored or processed locally"
        note="Local records are separate from the text and context sent in an AI request."
        rows={staysLocal} />
      <Col tone="off" head="Sent outside your device"
        note="AI processing, service operation and optional reporting have different data flows."
        rows={leavesDevice} />
    </div>
  );
}

export default function Privacy() {
  return (
    <LegalLayout slug="privacy" rail={rail} contact={site.contact.privacy}>
      <section id="ledger" style={{ scrollMarginTop: "6rem" }}>
        <h2>Where your data actually goes</h2>
        <p>This notice covers XOS1 and the XiteAI Terminal website. It distinguishes local records, temporary AI processing and information stored by the company.</p>
        <Ledger />
      </section>

      <Clause n="1" id="p1" title="Who we are">
        <p>
          {site.name} ({site.shortName}) is provided by {company.legalName} (“{company.name}”, “we”, “us”). {company.identity}{" "}
          For privacy questions, contact <a href={`mailto:${site.contact.privacy}`}>{site.contact.privacy}</a>.
        </p>
      </Clause>

      <Clause n="2" id="p2" title="What we collect, and where it lives">
        <p>XOS1 runs mostly on your own computer. The distinction above is the most important thing in this policy.</p>
        <p><strong>Local records.</strong> XOS1 stores conversation history, memories, notes, calendar entries, wallet records and generated files on your computer. Voice transcription and biometric-template processing take place locally in the reviewed release. Local storage does not mean that the text is excluded from cloud AI processing.</p>
        <p><strong>AI requests.</strong> Conversation text and relevant context pass through XiteAI’s gateway to the configured AI provider. Context can include saved memories, app activity, notes or text extracted from an open workspace document. The reviewed gateway relays requests and responses without saving their content as company conversation logs. Temporary processing is distinct from storing an archive.</p>
        <p><strong>Service records.</strong> Basic check-ins report an install identifier, signing public key, build and app version, operating-system version, device type, language, time zone, update status and crash counts. Network addresses and request metadata may also be processed for access control, security and service operation. Profile sharing can send a name and date of birth; usage sharing can send tool names. Those two optional controls default to off.</p>
        <p>Download counters record a timestamp, a hashed network address, available country information and the referring page. These records do not contain your AI conversations.</p>
        <p><strong>Information you submit.</strong> Support requests contain the contact details, install code and message you provide. Careers applications can include your contact and address details, date of birth, photograph, education, experience, skills, work samples, links, application answers and emergency-contact details. Company accounts also generate authentication and security records. These are company-held records, not an automatic upload of your XOS1 conversation history.</p>
        <p>Search terms, market symbols and location queries are sent to the relevant external services when used. The reviewed desktop release does not send raw microphone audio, camera frames or biometric templates through its AI gateway.</p>
        <p><strong>Age and guardian information.</strong> {ageDataUse} Guardian contact details, consent evidence and activity-access records are not represented here as data already collected by a released parental-control feature.</p>
      </Clause>

      <Clause n="2a" id="google-accounts" title="Google accounts and Gmail">
        <p><strong>Your connection.</strong> Gmail is optional. You first allow Connectors, enable Gmail, then choose a Google account and review its permissions in your browser. Turning on a preference alone does not authorise a mailbox. XOS1 verifies the account identity returned by Google before saving a connection.</p>
        <p><strong>Purpose and permissions.</strong> Read recent mail displays the latest messages from today and yesterday in a temporary, read-only view. Opening a message reads its text. Your Google name, photo and email identify the connected account; optional account names and a main-mail preference help distinguish up to five accounts.</p>
        <DocTable head={["Permission", "Information and purpose"]} rows={[
          ["Google sign-in (openid)", "Identify the Google account you authorised."],
          ["Account details (userinfo.email and userinfo.profile)", "Your email address, name and profile photo, to identify and display the account in Connectors."],
          ["Read-only Gmail (gmail.readonly)", "Message headers, labels and message text, to display recent mail and open the messages you choose."],
        ]} />
        <p>This connection cannot send, modify or delete your email, change Gmail settings, or access Google Drive or Calendar. Additional capabilities requiring further Google permissions need their own explanation and authorisation. Attachments and external images embedded in mail are not downloaded by this reader.</p>
        <p><strong>Processing and sharing.</strong> The mail reader fetches messages directly from Google. The connector itself makes no AI requests and does not send mail content to XiteAI’s gateway or an AI provider. Google profile photos load from Google’s image service when displayed. Any additional use of Google data for AI processing requires a clear disclosure of its purpose, recipients and retention, and the necessary permission; the provider list below does not authorise sharing Gmail data with every listed service.</p>
        <p><strong>Storage, security and deletion.</strong> Account identity and preferences are saved locally. Account credentials are stored separately, encrypted for your Windows user account on this device, with no plaintext fallback. They are excluded from Ecosystem sync and portable exports. Credentials remain until account removal or a read detects revoked authorisation. Removing an account deletes its saved identity, preferences and credentials from the device. The reader does not write message content to disk or keep a mailbox archive; closing its view clears displayed mail and ignores delayed results.</p>
        <p><strong>Your choice.</strong> Pause an account, disable Gmail or turn Connectors off to block future mail reads and discard results arriving after a permission change. Those choices retain protected credentials so access can resume. Removing an account also requests Google revocation; if revocation cannot be confirmed, XOS1 tells you to review access. You can revoke Google access from your <a href="https://myaccount.google.com/connections" target="_blank" rel="noreferrer">Google Account connections</a>. Google revocation can affect other XOS1 sessions for the same Google account. Revocation does not erase information already processed or exported, and removing an account from XOS1 does not delete mailbox messages. For privacy or deletion questions, contact <a href={`mailto:${site.contact.privacy}`}>{site.contact.privacy}</a>.</p>
        <p><strong>Limited Use.</strong> XOS1’s use and transfer of information received from Google APIs will comply with the <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noreferrer">Google API Services User Data Policy</a>, including its Limited Use requirements, and the <a href="https://developers.google.com/workspace/workspace-api-user-data-developer-policy" target="_blank" rel="noreferrer">Google Workspace user data policy</a>. Google user data will only be used for the disclosed, user-facing connection features. It will not be sold, used for advertising or credit decisions, or used to train general-purpose AI models. Any transfer or human access must be within the exceptions those policies permit. These commitments do not represent Google verification or approval of XOS1.</p>
      </Clause>

      <Clause n="2b" id="files" title="Files on your computer">
        <p><strong>Your choice.</strong> File access is off until you allow it on its permission screen in XOS1. When allowed, XOS1 can find and read files in your user folders, such as Desktop, Documents, Downloads, Pictures, Music and Videos, and on your drives, when you ask. Access is read-only: XOS1 does not change, move, rename or delete files in those places, and edits are made on a copy in its own workspace. It does not list or open hidden folders and files, such as .ssh or .env, or other programs’ app data and settings, where keys and sign-ins are kept, even when given their full path.</p>
        <p><strong>Passwords and keys.</strong> Before any text from a file reaches the AI model, XOS1 replaces the passwords, private keys, access tokens and password columns it recognises with “[hidden]”. The file itself is not changed. Recognition is pattern-based and cannot catch every possible format, so keep passwords in a password manager rather than in ordinary documents.</p>
        <p><strong>The list of file names.</strong> To find files quickly, XOS1 keeps a list of the names and locations of the files and folders in those places. The list is held on your computer and is updated as files are created, deleted, renamed or moved. XOS1 watches for those name changes only, not for changes to what is inside a file. The list itself is not sent to XiteAI or to an AI provider. When you ask about a file, the matching names and locations, and any text XOS1 reads from a file to answer you, go with your message through XiteAI’s gateway to the AI provider, as described above.</p>
        <p><strong>Instant search (optional).</strong> After you allow file access, XOS1 can offer instant search, which uses Everything, a search tool made by voidtools, to build that list faster. It requires your approval of a Windows administrator prompt once. Approving installs Everything in Program Files and adds a Windows service that only your Windows account can use; XOS1 itself does not run as administrator. Everything reads file and folder names and basic attributes, not file contents, and saves its index of names in your Windows user profile on this computer. XOS1 configures it with its web and file servers off and automatic updates off, so neither XiteAI nor voidtools receives your file names through it.</p>
        <p><strong>Shared computers.</strong> Everything indexes the whole drive. On a computer used by several Windows accounts, someone using your account could look up the names of files in other accounts’ folders, though never what is inside them. XOS1 searches only your own folders.</p>
        <p><strong>Turning it off.</strong> Withdraw file access or turn instant search off in Settings › Privacy &amp; Data. XOS1 stops searching your folders, drops its list of names, and deletes the instant-search index straight away. One further administrator prompt removes Everything and its service completely. Copies already made in the XOS1 workspace stay until you delete them.</p>
        <p><strong>Administrator system information (optional).</strong> A separate, optional setting lets a small XOS1 helper read system details that Windows only reveals to administrators, such as disk health and recent system errors. It requires its own administrator prompt, reads a fixed list, stores the result where only your Windows account can read it, and is removed completely after one more prompt when you turn it off. It does not read file contents. When you ask about your computer, the relevant readings go with your message to the AI provider.</p>
      </Clause>

      <Clause n="2c" id="connected-services" title="Connected services">
        <p><strong>Your choice.</strong> Besides Gmail, XOS1 can work with online services you connect, either from its list or by adding a link. Connecting is optional and needs your permission in XOS1. When a service asks you to sign in, you do so on its own page in your browser. XOS1 does not receive the password you enter there.</p>
        <p><strong>What the service receives.</strong> When XOS1 uses a connected service for you, your computer contacts that service directly. The service receives the action requested, the details needed for it, your sign-in, XOS1’s name and version, and ordinary network information such as your IP address. XOS1 does not send it your conversation history or your collection of saved memories. The details can include something you said or something XOS1 remembers, for example the name of a person or the text of a note you asked it to add.</p>
        <p><strong>What happens to the answer.</strong> The service’s answer, and descriptions of what the service can do, go with your message through XiteAI’s gateway to the AI provider so that XOS1 can reply. This can include personal information held in that service. The gateway does not save this content, and our <a href="#p5">provider rule</a> applies to it. XOS1 first hides the passwords and keys it recognises, but recognition cannot catch every format. What XOS1 tells you stays in your conversation history on your computer and can become part of its memory.</p>
        <p><strong>Approval.</strong> XOS1 asks before an action that changes something, unless you choose to allow that action without asking. You can set each action to allow, ask or off. XOS1 relies on the service to say which of its actions only read information, and treats the others as changes.</p>
        <p><strong>Storage.</strong> Your sign-in is saved on this computer, encrypted for your Windows user account. The service’s list of actions and your choices are also saved here. They are not included in Ecosystem sync or portable exports. XOS1 does not keep a separate archive of what a service sends back.</p>
        <p><strong>The service’s own rules.</strong> Each service handles what it receives under its own terms and privacy policy, which XiteAI does not control. XiteAI does not review services you add by link. Add only services you trust.</p>
        <p><strong>Pausing and disconnecting.</strong> Turning off Connected services in Settings › Privacy &amp; Data pauses all of them and keeps your sign-ins. Disconnecting one removes its saved sign-in, list of actions and choices from this computer, and asks the service to end XOS1’s access. A service may not confirm that request, so you can also review access in your account there. Disconnecting does not delete information held by the service, or replies already in your conversation history and memory.</p>
      </Clause>

      <Clause n="3" id="p3" title="Voice and face recognition">
        <p>XOS1 can learn to recognise you by voice and, when camera features are enabled, by face. It creates mathematical templates rather than storing the template as a raw recording or photograph. Templates can identify a person and must still be treated as sensitive information.</p>
        <p>These templates are <strong>biometric identifiers</strong> and are treated as sensitive personal data. They are:</p>
        <ul>
          <li>stored on your device only, never transmitted to us or anyone else;</li>
          <li>never sold, leased, traded or used for advertising;</li>
          <li>deleted when you choose to forget all voiceprints or all faces in Settings, protected by your Memory PIN; this is not a secure wipe of external backups or your disk;</li>
        </ul>
        <p>The camera is off by default. With it off, it is never opened, sampled or read.</p>
        <p>A recognised name or label may be included in AI context. The voiceprint or faceprint used to make that recognition stays on your device. A recognition label and a biometric template are different kinds of information.</p>
        <p>For the beta launch, we intend to make biometric recognition optional, with a separate choice before enrolment and controls to disable recognition or delete templates. These controls must be implemented before the features are enabled for customers. The development build currently learns a voiceprint during onboarding without a separate opt-in, so it does not yet meet that intended launch design.</p>
        <p>A child’s biometric enrolment requires its own review of applicable permissions and consent. Accepting general terms, enabling parental controls or allowing microphone transcription does not by itself authorise biometric recognition. A child-facing release must verify the necessary choices and a non-biometric alternative before enabling enrolment.</p>
      </Clause>

      <Clause n="4" id="p4" title="Emotional state and tone">
        <p>The reviewed release analyses characteristics of spoken turns to estimate indicators such as tiredness or energy. The audio analysis runs locally; an interpretation or summary may be included in the cloud AI context. These estimates can be wrong and are not measurements of your mental health.</p>
        <p>Separate Emotional Presence and Pulse typing features are built but off by default. Pulse, when enabled, measures timings and counts in XOS1’s own chat box, not a system-wide record of keystrokes. Its local typing profile is separate from a short summary that can accompany an AI request. Planned long-term inference features are not represented as active here.</p>
        <p>XOS1 uses AI. It is not a person or a therapist, and its responses are not clinical judgements about your mental state.</p>
        <p>Age-appropriate language does not make emotional or behavioural inference lawful for every child or jurisdiction. Before offering these features to children, we must check the applicable restrictions and disable processing that is not permitted. Optional parental visibility is not permission for unrestricted tracking or profiling of a child.</p>
      </Clause>

      <Clause n="5" id="p5" title="Who else sees your data">
        <p>The following services receive data when you use the matching features. DeepInfra is the current inference provider for XOS1’s AI requests and may change.</p>
        <DocTable
          head={["Provider", "What it receives", "Purpose"]}
          rows={[
            [<b key="a">DeepInfra</b>, "AI request text and relevant context through XiteAI’s gateway", "Model calls, including replies, tool selection and memory extraction"],
            [<b key="s">Services you connect</b>, <>The action, the details needed for it and your sign-in, sent directly from your computer (see <a href="#connected-services">2c</a>)</>, "Reading or changing things in that service when you ask"],
            [<b key="c">DuckDuckGo · Brave · Yahoo</b>, "Your search phrase", "Answering questions about current events"],
            [<b key="d">Yahoo Finance · CoinGecko · NSE</b>, "The symbols you look up", "Prices and market data"],
            [<b key="e">Open-Meteo</b>, "The city or coordinates you save", "Weather"],
            [<b key="f">News publishers · Wikimedia</b>, "A category or a date", "Headlines and “on this day”"],
            [<b key="g">GitHub · Hugging Face</b>, "Version or download requests and ordinary network metadata", "Updates and model downloads when used"],
          ]}
        />
        <p>We do not sell your personal data, and we do not share it for advertising.</p>
        <p><strong>Our provider rule.</strong> XOS1 only uses AI providers that commit to zero retention of customer prompts and responses. A provider that will not commit is not used. We will not use customer content for model training or authorise a provider to do so. This is a condition we set for using a provider, not a feature a provider may choose to offer.</p>
        <p><a href="https://deepinfra.com/terms" target="_blank" rel="noreferrer">DeepInfra’s Terms of Service</a> commit that it will not retain, store or log customer content beyond what is needed to process and return a request, and will not use it to train, fine-tune or improve any model. Those terms take priority over DeepInfra’s other policies and documentation, and they apply to models DeepInfra hosts itself. They do not cover data kept for a feature a customer chooses to use, non-content metadata such as request counts and billing, or records kept by law or to detect fraud, security incidents or abuse. XOS1 uses short-lived prompt caching to make replies faster. DeepInfra states that cached state is held temporarily in memory only to serve requests.</p>
        <p>If we change or add a provider, the same rule applies first, and we update this notice before the change reaches the app.</p>
      </Clause>

      <Clause n="6" id="p6" title="Why we are allowed to process it">
        <DocTable
          head={["Purpose", "Basis to assess where GDPR applies"]}
          rows={[
            ["Running the conversation you started", "Performance of a contract, Art. 6(1)(b)"],
            ["Voice and face recognition", <span key="x"><b>Explicit consent</b>, Art. 9(2)(a), withdrawable at any time</span>],
            ["Emotion inference", "Consent where permitted and required; withdrawal controls must be verified before release"],
            ["Security, abuse prevention, crash diagnostics", "Legitimate interests, Art. 6(1)(f)"],
            ["Billing and tax records", "Legal obligation, Art. 6(1)(c)"],
          ]}
        />
        <p>We must provide the notices and obtain any consent required by applicable law before the relevant processing. Listing a lawful basis here does not replace a consent control in the product. India’s DPDP framework has phased commencement; applicable obligations depend on the provisions in force and the processing involved.</p>
        <p>Contract acceptance, optional website storage, guardian consent and optional recognition are separate decisions. No single checkbox authorises every purpose. For children, the appropriate basis, notice and any required verifiable guardian consent must be assessed for each relevant data flow, including cloud AI processing.</p>
      </Clause>

      <Clause n="7" id="p7" title="How long things are kept">
        <p><strong>On your device:</strong> records follow the app’s local storage and deletion behavior. In Settings you can delete individual memories, every stored voiceprint and every stored face. Other local records, including conversation history, remain on your computer until they are removed. Deleting records in the app does not securely wipe your disk or erase exported copies or external backups.</p>
        <p><strong>With our AI providers:</strong> our rule is zero retention of customer prompts and responses, and a provider that will not commit to it is not used. Zero retention of conversation content does not mean that account, billing or service-usage metadata is never retained.</p>
        <p>DeepInfra’s Terms separate inference content from operational metadata and from legal, security and abuse records, and list exceptions for features a customer chooses to use. If we change provider, we update this notice before the change reaches the app.</p>
        <p><strong>With us:</strong> the reviewed gateway does not save request or response bodies as conversation logs. Install/check-in, support, application, account and security records are separate. A single retention schedule for those records and backups has not yet been confirmed; we do not promise automatic deletion after an invented period.</p>
        <p>Turning profile sharing off clears the optional profile fields at the next successful check-in. Turning usage sharing off stops future tool reports but does not automatically erase historical check-ins. For deletion requests, see <a href="/legal/data-deletion">Data Deletion</a>.</p>
        <p>Any child-data, guardian-verification or parental-activity records introduced by a release must have a stated purpose and a retention and deletion schedule before collection begins. They must not be kept indefinitely simply because an account remains available. That schedule and the corresponding controls have not yet been verified for the planned parental-control feature.</p>
      </Clause>

      <Clause n="8" id="p8" title="Your rights">
        <p>You can manage local records on your computer separately from requesting access to or deletion of company-held records.</p>
        <p>Depending on applicable law, you may request access, correction, deletion, portability or restriction of personal information, withdraw consent, object to processing, or complain to a competent authority. These rights can have conditions and exceptions. We do not sell personal information or share it for advertising; no advertising opt-out is needed for a sale or advertising-sharing practice we do not undertake.</p>
        <p>Write to <a href={`mailto:${site.contact.privacy}`}>{site.contact.privacy}</a>. We will respond within the period required by applicable law and may need to verify your identity before acting on a request. We will not treat you differently for exercising your privacy rights.</p>
        <p>{guardianAccess} Required verification must be proportionate to the request; do not send identification documents unless we explain why they are needed and how to supply them safely.</p>
      </Clause>

      <Clause n="9" id="p9" title="Security">
        <p>Data in transit is encrypted with TLS. Your local data sits in your operating system’s user profile, protected by your device’s own account security. <strong>Which means anyone who can log into your computer can read it.</strong> Put a password on your machine, and encrypt the disk if the contents matter.</p>
        <p>If a breach affects your personal data we will notify the relevant regulator within 72 hours where required, and tell you without undue delay.</p>
      </Clause>

      <Clause n="10" id="p10" title="Children and age-appropriate experiences">
        <p>{productAgeEligibility}</p>
        <ul>{productAgeBands.map(band => <li key={band.id}><strong>{band.label}.</strong> {band.description}</li>)}</ul>
        <p>{consentAndControls}</p>
        <p>The parental-control design concerns activity in XOS1. Before it is enabled in a release, the notice must explain which information a parent or guardian can see, how their access is verified, where the information is processed and retained, and how the control can be disabled. This policy does not promise visibility into everything a child does across their devices.</p>
        <p>Children and guardians must receive an understandable explanation of any activity visibility before it is enabled. Turning monitoring off is separate from withdrawing legally required consent or deleting records. If required consent is refused or withdrawn, the affected processing must not start or must stop, subject to applicable legal exceptions; this may make the affected feature unavailable.</p>
        <p>{ageTransitionLimits} The release must also verify that parental activity access ends when the user leaves the under-13 band. Legal guardian-request rights are assessed separately from a product monitoring setting.</p>
        <p>{ageControlsReleaseStatus} The <a href="/legal/minors-policy">Minors Policy</a> gives the full scope. Contact <a href={`mailto:${site.contact.privacy}`}>{site.contact.privacy}</a> about consent, access or deletion of a child’s information.</p>
      </Clause>

      <Clause n="11" id="p11" title="Contact, and changes">
        <p>For privacy requests or complaints, contact <a href={`mailto:${site.contact.privacy}`}>{site.contact.privacy}</a>.{" "}
          Our {company.grievance.designation} is {company.grievance.name}, reachable at <a href={`mailto:${company.grievance.email}`}>{company.grievance.email}</a>. {company.grievance.response}</p>
        <p>No EU or UK representative has been appointed. This policy does not claim that representative requirements, where applicable, have been satisfied.</p>
        <p>We will explain material changes through an appropriate notice before new processing begins and obtain fresh consent where required. Continuing to use XOS1 or browse this website does not by itself provide consent to a new data-processing purpose. An updated notice does not substitute for the controls required in the release.</p>
      </Clause>
    </LegalLayout>
  );
}
