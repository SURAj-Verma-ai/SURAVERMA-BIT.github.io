/* The XOS1 changelog. Newest first. Every entry is something that happened,
   on the day it happened: dates come from the commit history and the
   engineering notes. XOS1 is not yet available to install, so nothing here is
   called a release or given a version number. A date written as "YYYY-MM" means the work ran across that month and
   no single day is claimed for it.

   Say what the person gets, never how it is built. Label honestly:
     preview   works, being tested on its own, not yet in the app
     new       a new capability
     improved  something existing got better
     fixed     something was broken; say what, plainly
     research  a published measurement, with its method
     milestone a turning point in the project
     changed   something was paused or taken away; say why                */

export const STARTED = "2026-06-16";

export const TAGS = {
  preview: "Preview",
  new: "New",
  improved: "Improved",
  fixed: "Fixed",
  research: "Research",
  milestone: "Milestone",
  changed: "Changed",
};

const list = [
  {
    id: "instinct-preview", date: "2026-12-16", tag: "preview", area: "Automation",
    title: "XOS1 Instinct enters preview",
    body: [
      "Live voice control of your PC. Say what you want in your own words and XOS1 acts while you are still talking: opening apps and sites, switching windows and tabs, clicking, typing and scrolling, from a small island at the top of the screen.",
      "Instinct is being tested on its own and is not yet part of the Windows app. Press Esc twice or move your mouse to take control back at any moment.",
    ],
    link: { to: "/faq/", label: "Read the Instinct FAQ" },
  },
  {
    id: "computer-tasks", date: "2026-12-13", tag: "new", area: "Automation",
    title: "XOS1 gets to work",
    body: [
      "Computer tasks: ask in chat or by voice for a job with several steps across apps, files and websites, run it on a schedule, or ask XOS1 to keep an eye on something and tell you when it changes.",
      "New in your apps: Profile for everything you watch, read, play and listen to, and a Password Manager that keeps logins encrypted on your PC behind your Memory PIN. Files finds anything on your PC instantly, and files you mark private never reach an AI model.",
      "Talk over XOS1 and it stops to listen. It tells your voice from someone else's, connected apps ask before they act, and every permission now lives in one place under Privacy and Data.",
    ],
    note: "Reliability of computer tasks still varies between websites and apps.",
  },
  {
    id: "realtalk-benchmark", date: "2026-12-09", tag: "research", area: "NeuroTrace",
    title: "NeuroTrace scores 66.72% on REALTALK",
    body: ["Across all 728 questions on REALTALK's 21-day human conversations, XOS1 NeuroTrace scored 66.72% overall, ahead of GPT-4o with the full conversation in context (62.6%). Every prediction is published with the post."],
    link: { to: "/blog/neurotrace-realtalk-benchmark/", label: "Read the benchmark" },
  },
  {
    id: "locomo-refined-benchmark", date: "2026-12-08", tag: "research", area: "NeuroTrace",
    title: "NeuroTrace reaches 82.71% on LoCoMo-Refined",
    body: ["On the stricter edition of the LoCoMo memory benchmark, where leading systems score between 48.91% and 82.65%, NeuroTrace scored 82.71% on its first run."],
    link: { to: "/blog/neurotrace-locomo-refined/", label: "Read the benchmark" },
  },
  {
    id: "locomo-benchmark", date: "2026-12-07", tag: "research", area: "NeuroTrace",
    title: "NeuroTrace scores 89.4% on LoCoMo",
    body: ["Using a small model, DeepSeek-V4.1-Flash, NeuroTrace scored 89.4% on the LoCoMo long-term memory benchmark, level with systems running far larger models."],
    link: { to: "/blog/neurotrace-locomo-benchmark/", label: "Read the benchmark" },
  },
  {
    id: "xgalaxy-open-source", date: "2026-12-07", tag: "new", area: "Open source",
    title: "XGalaxy is open-sourced",
    body: ["XGalaxy, the live visualizer we use to watch XOS1 at work, is now open source under Apache-2.0."],
    link: { to: "/blog/xgalaxy-living-nervous-system/", label: "Read about XGalaxy" },
  },
  {
    id: "passwords-and-watches", date: "2026-11-27", tag: "new", area: "Automation",
    title: "Password Manager, schedules and Keep Eye On",
    body: [
      "XOS1 can sign in for you from its Password Manager, and no AI model ever sees a password.",
      "Record a job once and run it on any schedule you say. Keep Eye On watches a page and tells you only when something changes; repeat runs need no AI model at all.",
    ],
  },
  {
    id: "run-code", date: "2026-11-22", tag: "new", area: "Tools",
    title: "Work it out with code",
    body: ["For totals, counts, averages and sorting across your files or long lists, XOS1 writes a short script, runs it in a locked-down sandbox with no internet access, and answers from the exact result instead of guessing. XOS1 can also now close apps completely, background helpers included."],
  },
  {
    id: "routines", date: "2026-11-21", tag: "new", area: "Automation",
    title: "Routines, and Automation in Settings",
    body: ["Jobs XOS1 has done can be kept as routines and run again. A new Automation page in Settings puts computer tasks under your control."],
  },
  {
    id: "profile-app", date: "2026-11-20", tag: "new", area: "Apps",
    title: "The Profile app",
    body: ["One place for what you have watched, read, played and listened to, with suggestions for what to try next."],
  },
  {
    id: "computer-use-begins", date: "2026-11-17", tag: "milestone", area: "Automation",
    title: "XOS1 starts using the computer",
    body: ["The foundation of XOS1 Automation: XOS1 can carry out steps across browsers and Windows apps. Before any step runs, code decides how risky it is; sending and deleting can be cancelled, and payments and passwords are handed back to you."],
  },
  {
    id: "priority-queue", date: "2026-11-16", tag: "new", area: "Assistant",
    title: "Notices that arrive like a personal assistant's",
    body: ["Calendar reminders, weather, money, health, updates, mail and memory now reach you through one queue that decides what is worth saying, and when."],
  },
  {
    id: "voice-identification", date: "2026-11-15", tag: "new", area: "Privacy",
    title: "XOS1 knows your voice",
    body: ["XOS1 learns your voice on your PC from ordinary conversation. Guests can talk to it, but never reach your memory or personal tools, and that limit is enforced in code."],
  },
  {
    id: "wallet-and-follow-ups", date: "2026-11-14", tag: "improved", area: "Apps",
    title: "Wallet rebuilt, and calendar follow-ups",
    body: ["Wallet now builds your balances from read-only Gmail bank alerts. Calendar follows up on events and groups related ones together."],
  },
  {
    id: "barge-and-vision-memory", date: "2026-11-12", tag: "new", area: "Voice",
    title: "Talk over it, and pictures it remembers",
    body: ["Interrupt XOS1 mid-sentence and it stops to listen. It can also keep pictures you choose and recognise the faces you have labelled in them, once you turn that on."],
  },
  {
    id: "deliberate-actions", date: "2026-11-08", tag: "improved", area: "Assistant",
    title: "Actions that report what really happened",
    body: ["Longer actions carry on in the background, and XOS1 tells you the real outcome when they finish, not what it expected to happen."],
  },
  {
    id: "arrival-sequence", date: "2026-11-05", tag: "new", area: "Design",
    title: "A proper arrival",
    body: ["XOS1 now opens with a boot and arrival sequence, and the Clock gained its Lumen scene."],
  },
  {
    id: "weather-rebuilt", date: "2026-11-03", tag: "improved", area: "Apps",
    title: "Weather, rebuilt",
    body: ["The Weather app was rebuilt around real recorded skies."],
  },
  {
    id: "surroundings", date: "2026-11-01", tag: "new", area: "Assistant",
    title: "Aware of your surroundings",
    body: ["With your permission, XOS1 knows what is on your screen, where you are and what the weather is doing, so you do not have to explain it."],
  },
  {
    id: "faster-on-device", date: "2026-10-24", tag: "improved", area: "Performance",
    title: "Faster speech and memory on your PC",
    body: ["Speech recognition and memory search moved to a faster runtime on your own PC, and an ordinary message now takes fewer round trips."],
  },
  {
    id: "system-information", date: "2026-10-23", tag: "new", area: "Tools",
    title: "Ask about your PC",
    body: ["XOS1 can answer questions about your computer itself: storage, battery, network, hardware and what is running."],
  },
  {
    id: "apps-rebuilt", date: "2026-10-22", tag: "improved", area: "Apps",
    title: "Clock, Assets, Notes, Files and Markets, rebuilt",
    body: ["Five apps rebuilt from scratch on the new interface over six days."],
  },
  {
    id: "new-interface", date: "2026-10-08", tag: "improved", area: "Design",
    title: "An all-new interface",
    body: ["The whole interface was rebuilt for smoother motion and faster screens."],
  },
  {
    id: "privacy-switches", date: "2026-10-03", tag: "improved", area: "Privacy",
    title: "Privacy switches that really work",
    body: ["XOS1 now says exactly what leaves your PC, and every privacy switch does what it says."],
  },
  {
    id: "no-keys-on-device", date: "2026-09-24", tag: "improved", area: "Security",
    title: "No AI provider keys on your PC",
    body: ["AI requests now go through XiteAI's gateway, so no provider keys are stored on your computer. The gateway keeps no logs of what you ask or what comes back."],
  },
  {
    id: "renamed-xos1", date: "2026-09-23", tag: "milestone", area: "Company",
    title: "XOS1 gets its name",
    body: ["The product takes its name everywhere, in the app, the installer and the updates: XiteAI OS1, or XOS1."],
  },
  {
    id: "memory-cleanup", date: "2026-09-21", tag: "improved", area: "NeuroTrace",
    title: "Cleaner memory",
    body: ["Clearer rules for what XOS1 keeps, and a clean-up of facts that had been saved wrongly."],
  },
  {
    id: "sync-and-quiet", date: "2026-09-16", tag: "new", area: "Ecosystem",
    title: "Sync between your devices, and quiet mode",
    body: ["XOS1 can pair with your other devices over your home network. Quiet mode keeps it out of the way until you need it."],
  },
  {
    id: "web-research", date: "2026-09-15", tag: "new", area: "Tools",
    title: "Web research",
    body: ["XOS1 can research a question across the web and come back with an answer."],
  },
  {
    id: "smaller-signed-updates", date: "2026-09-13", tag: "improved", area: "Updates",
    title: "Smaller, signed updates",
    body: ["Updates download only what changed, and every update is signed and checked before it is trusted."],
  },
  {
    id: "system-control", date: "2026-09-05", tag: "new", area: "Tools",
    title: "XOS1 starts controlling the PC",
    body: ["The first system control: volume, for the whole PC or one app at a time."],
  },
  {
    id: "memory-store", date: "2026-09-01", tag: "improved", area: "NeuroTrace",
    title: "A sturdier home for memory",
    body: ["Memory moved to a faster, sturdier store on your PC, with one shared directory of the people in your life."],
  },
  {
    id: "signed-updates", date: "2026-08-30", tag: "improved", area: "Security",
    title: "Updates must carry our signature",
    body: ["XOS1 refuses any update that does not carry XiteAI's signature."],
  },
  {
    id: "safe-updates", date: "2026-08-20", tag: "fixed", area: "Updates",
    title: "A failed update can no longer damage the install",
    body: ["If an update fails partway, XOS1 now keeps the working version intact and checks that the new version really arrived."],
  },
  {
    id: "tool-honesty", date: "2026-08", tag: "improved", area: "Assistant",
    title: "Saying only what really happened",
    body: ["A full review of real conversations: XOS1 now reports only what a tool actually did, never what it hoped it did."],
  },
  {
    id: "updates-never-applied", date: "2026-07-30", tag: "fixed", area: "Updates",
    title: "Fixed: some fixes never reached the installed app",
    body: ["Leftover background processes were blocking updates from being applied. They are now closed first, and the app carries its real icon and version."],
  },
  {
    id: "memory-saved-nothing", date: "2026-07-28", tag: "fixed", area: "NeuroTrace",
    title: "Fixed: memory saved nothing in the installed app",
    body: ["A missing file meant the installed app kept no memories at all. It now ships with the app, and duplicate copies of XOS1 can no longer pile up at startup."],
  },
  {
    id: "update-log", date: "2026-07-27", tag: "new", area: "Updates",
    title: "Software update in Settings",
    body: ["Settings gained a Software update page with an update log, and a real Quit control."],
  },
  {
    id: "first-windows-build", date: "2026-07-25", tag: "milestone", area: "Windows",
    title: "XOS1 runs as a Windows app",
    body: ["XOS1 runs as a proper Windows app for the first time, with its own installer for internal testing and background checks for updates."],
  },
  {
    id: "assets", date: "2026-07-22", tag: "new", area: "Apps",
    title: "Assets become real files",
    body: ["What XOS1 makes for you is now saved as real files you can open and keep."],
  },
  {
    id: "portfolio", date: "2026-07-19", tag: "new", area: "Apps",
    title: "Portfolio",
    body: ["XOS1 can track and answer questions about your investment holdings."],
  },
  {
    id: "memory-correction", date: "2026-07-15", tag: "new", area: "NeuroTrace",
    title: "Tell it to forget",
    body: ["If XOS1 saves something wrong about you, tell it, and the fact is removed."],
  },
  {
    id: "calendar-and-notes", date: "2026-07-02", tag: "new", area: "Apps",
    title: "Calendar and Notes",
    body: ["XOS1 can plan your days and keep your notes, by voice or text."],
  },
  {
    id: "first-tools", date: "2026-06-23", tag: "new", area: "Tools",
    title: "The first tools",
    body: ["Alarms with a choice of ringtones, timers and a stopwatch, plus live weather and news, all by voice."],
  },
  {
    id: "today-page", date: "2026-06-22", tag: "new", area: "Apps",
    title: "The Today page",
    body: ["Live weather, news and a markets ticker in one place."],
  },
  {
    id: "warm-paper", date: "2026-06-18", tag: "new", area: "Design",
    title: "The warm paper look",
    body: ["The interface moved to the warm paper design XOS1 still wears today."],
  },
  {
    id: "day-one", date: "2026-06-16", tag: "milestone", area: "Company",
    title: "Day one",
    body: ["Development of XOS1 begins: the first commit holds the core engine, onboarding and its first curated voices."],
  },

  /* ── Added: the wider XOS1 family, and the smaller changes ── */
  {
    id: "browser-extension", date: "2026-12-15", tag: "preview", area: "XOS1 Automation",
    title: "The XOS1 browser extension",
    body: ["The XOS1 extension pairs securely with XOS1 on your PC, so WebSense can work inside your own browser, with your own sign-ins and tabs, instead of a separate window. It is in testing."],
  },
  {
    id: "wallet-paused", date: "2026-12-13", tag: "changed", area: "Apps",
    title: "Wallet is taken out",
    body: ["Wallet built your balance from bank alert emails, but banks do not email every payment, so the balance could drift while XOS1 answered as if it were sure. We took Wallet out of XOS1 rather than show a number we could not stand behind, and it will not ship."],
  },
  {
    id: "mobile-begins", date: "2026-11-08", tag: "milestone", area: "XOS1 Mobile",
    title: "XOS1 Mobile development begins",
    body: ["Work starts on XOS1 for phones and tablets, Android first, bringing conversation, memory, voice and tools to mobile. It is in development and not yet released."],
  },
  {
    id: "notes-redesign", date: "2026-11-01", tag: "improved", area: "Apps",
    title: "Notes, redesigned",
    body: ["Notes cards now read like a page of the note, with sorting, dates in words and a quick way back to the note you were last in."],
  },
  {
    id: "pulse", date: "2026-10-05", tag: "new", area: "Assistant",
    title: "Pulse, off by default",
    body: ["When you turn it on, Pulse notices how a message was typed compared with how you usually type. It counts timings, never the characters you type."],
  },
  {
    id: "lumen-visuals", date: "2026-10-03", tag: "preview", area: "Lumen Visuals",
    title: "Pictures beside the answer",
    body: ["Lumen Visuals shows pictures and news beside XOS1 while it speaks. It is in testing, with its own switch in Settings."],
  },
  {
    id: "checks-its-work", date: "2026-10-03", tag: "improved", area: "Assistant",
    title: "XOS1 checks its own work",
    body: ["A tool now checks its own result before XOS1 says it worked."],
  },
  {
    id: "brightness-and-health", date: "2026-09-08", tag: "new", area: "Tools",
    title: "Brightness, battery and what is slowing your PC",
    body: ["XOS1 can set display brightness on laptop screens and external monitors, report battery and uptime, and tell you what is eating your PC. Each control has its own switch in Settings. Notes can now be moved, combined and restored from the trash."],
  },
  {
    id: "honest-about-itself", date: "2026-09-04", tag: "improved", area: "Assistant",
    title: "Honest about itself",
    body: ["XOS1 knows which of its abilities are switched on, and when something goes wrong it can tell you truthfully what happened."],
  },
  {
    id: "people-timelines", date: "2026-08-20", tag: "new", area: "NeuroTrace",
    title: "Everything about one person, in order",
    body: ["Ask about someone and XOS1 recalls what you have told it about them in the order you told it, and knows when each thing was said."],
  },
  {
    id: "files-tools", date: "2026-08-07", tag: "new", area: "Apps",
    title: "Ask about your files",
    body: ["The Files app gained a set of tools so XOS1 can find, open and organise your files when you ask."],
  },
  {
    id: "powerpoint-in-app", date: "2026-08-04", tag: "new", area: "Apps",
    title: "PowerPoint, inside XOS1",
    body: ["Open a .pptx in Files and see the real slides, with a fullscreen slideshow."],
  },
  {
    id: "orb-rest", date: "2026-08-03", tag: "improved", area: "Design",
    title: "Rest as just the orb",
    body: ["The floating assistant can shrink down to its orb when you are not using it."],
  },
  {
    id: "instant-launch", date: "2026-08-01", tag: "improved", area: "Performance",
    title: "Instant launch",
    body: ["XOS1 shows itself the moment you open it, and only one copy can run at a time."],
  },
  {
    id: "notifications-and-captions", date: "2026-07-09", tag: "new", area: "Assistant",
    title: "Your Windows notifications, and live captions",
    body: ["Notifications from Windows now appear inside XOS1, and its spoken replies come with clean captions that keep pace with the voice."],
  },
  {
    id: "asks-on-contradiction", date: "2026-07-07", tag: "improved", area: "NeuroTrace",
    title: "It asks instead of overwriting",
    body: ["When something you say contradicts what XOS1 remembers, it asks you which is right instead of quietly replacing it."],
  },
  {
    id: "memory-settings", date: "2026-07-06", tag: "new", area: "Privacy",
    title: "See what it remembers",
    body: ["A Memory page in Settings shows every fact XOS1 keeps about you, and lets you edit or delete any of them."],
  },
  {
    id: "knows-when-addressed", date: "2026-07-03", tag: "new", area: "Voice",
    title: "Knows when you are talking to it",
    body: ["XOS1 can tell whether speech in the room is meant for it, so a conversation nearby does not set it off."],
  },
  {
    id: "files-app", date: "2026-07-01", tag: "new", area: "Apps",
    title: "The Files app",
    body: ["Browse your PC's files from inside XOS1."],
  },
];

/* Newest first. The sort is stable, so entries on the same day keep their written order. */
export const entries = list.slice().sort((a, b) => b.date.localeCompare(a.date));
