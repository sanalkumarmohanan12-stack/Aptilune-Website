import type { IconName } from "@/components/icons";

/*
 * The words of the site, product first. Pages read everything from here, so most changes to the
 * copy need no change to the page.
 *
 * The voice: a good teacher talking to a busy person. Short sentences, real moments, a little
 * humour, no buzzwords. Say what happens, not what it "empowers".
 */

/** The sections listed in the bar at the top. */
export const NAV = [
  { href: "/#how", label: "How it works" },
  { href: "/#features", label: "Features" },
  { href: "/#examples", label: "Examples" },
  { href: "/#faq", label: "FAQ" },
];

export const HERO = {
  // The last word of the headline keeps changing (components/motion/rotating-word.tsx).
  title: "Give AI your handbook. Get back a",
  rotate: ["teacher.", "tutor.", "course.", "coach."],
  text: "Aptilune’s AI reads your documents, builds the course, teaches it out loud and answers every question at 2\u00a0am, straight from your own pages. You just approve it.",
  primary: "Book a demo",
  secondary: "Watch the AI teach",
  bubbles: { ask: "Why does the edge matter more than the weight?", answer: "A load can tip long before it’s too heavy.", source: "Handbook, page 12", done: "Lesson 3 complete" },
} as const;

export const AUDIENCES = [
  { icon: "building", label: "Companies", tone: "coral" },
  { icon: "cap", label: "Schools & universities", tone: "mint" },
  { icon: "shield", label: "Compliance training", tone: "gold" },
  { icon: "handshake", label: "Customer education", tone: "teal" },
  { icon: "users", label: "Training providers", tone: "peach" },
] as const;

/**
 * The statement after the hero, lit word by word as it is scrolled (components/motion/scroll-lit.tsx).
 * Words wrapped in *stars* are painted.
 */
export const MANIFESTO =
  "Most training lives in a PDF nobody opens. People skim it, sign it, and then ask whoever sits nearest. We think that person should be *patient,* *brilliant,* awake at 2\u00a0am, and know your handbook by heart. So we built one. *With* *AI.*";

export const HOW = {
  film: "Now watch the whole thing happen",
  title: ["Monday, a PDF.", "Tuesday, a course."],
  text: "No storyboards. No agency. No six-week content project. You bring what you’ve already written. The AI does the heavy lifting.",
  steps: [
    {
      image: "/art-v5/step-upload.webp",
      title: "Drop in what you’ve got",
      text: "The handbook. The slide deck. That policy everyone signs and nobody reads. Messy is fine: Aptilune reads it the way a teacher plans a class.",
      tone: "coral",
    },
    {
      image: "/art-v5/step-build.webp",
      title: "The AI builds the lessons",
      text: "Short lessons, an AI narrator, practice questions and a final check, drafted in minutes. Your experts read it over and press approve. Nothing goes live without them.",
      tone: "mint",
    },
    {
      image: "/art-v5/step-learn.webp",
      title: "People learn. And ask.",
      text: "On a phone between shifts or a laptop at midnight. Stuck? The AI tutor explains it again, differently, and shows the page it got the answer from.",
      tone: "gold",
    },
  ] as const,
};

/** The logo's colours, one per card or item, so the page stays colourful. */
export type Tone = "coral" | "mint" | "gold" | "teal" | "peach";

export const FEATURES = {
  title: ["An AI teacher who never says", "“as I said before”."],
  text: "It teaches, it checks, it tells you who’s ready. And it never gets tired of the same question.",
  items: [
    {
      image: "/art-v5/feat-tutor.webp",
      title: "Ask anything. Really.",
      text: "Type it or say it out loud, at any hour. The AI tutor answers only from your courses and shows the page it came from, so nobody has to take it on faith.",
      tone: "coral",
      wide: true,
    },
    {
      image: "/art-v5/feat-voice.webp",
      title: "An AI voice, not a wall of text",
      text: "Each lesson is taught by an AI instructor with the name, face and voice you pick. Interrupt any time. They don’t mind.",
      tone: "gold",
    },
    {
      image: "/art-v5/feat-quiz.webp",
      title: "Practice that sticks",
      text: "Real situations, not trivia. A wrong answer gets an explanation, not just a red cross. First tries count, so scores mean something.",
      tone: "mint",
    },
    {
      image: "/art-v5/feat-progress.webp",
      title: "Know who’s ready",
      text: "Who’s done, who’s stuck, and on which question. By person, team or course. Certificates go out the moment someone passes.",
      tone: "teal",
    },
    {
      image: "/art-v5/feat-brand.webp",
      title: "Your name above the door",
      text: "Your logo, your colours, your web address. Several clients or departments? Give each one an academy of its own.",
      tone: "peach",
    },
    {
      image: "/art-v5/obj-check.webp",
      title: "Nothing goes live without you",
      text: "The AI writes the first draft. Your experts get the last word. Every course waits for a real person to press approve.",
      tone: "gold",
      wide: true,
    },
  ] satisfies { image: string; title: string; text: string; tone: Tone; wide?: boolean }[],
};

export const EXAMPLES = {
  title: ["Same platform.", "Very different Mondays."],
  text: "A loading bay at dawn, a library at dusk, a shop before the shutters go up. It runs in the browser, so it goes wherever people already are.",
  items: [
    {
      src: "/art-v5/ex-warehouse.webp",
      alt: "A warehouse worker in a hi-vis vest reading a lesson on a tablet, with Aptilune’s AI tutor beside him",
      tag: "Logistics",
      when: "6:05 am · Loading bay",
      title: "Safety training, between deliveries",
      text: "Raj does module 2 leaning on the very pallets it’s about. When a rule isn’t clear, he asks the AI tutor instead of guessing.",
      tone: "gold",
    },
    {
      src: "/art-v5/ex-university.webp",
      alt: "Two university students at a laptop while Aptilune’s AI tutor explains",
      tag: "University",
      when: "4:50 pm · University library",
      title: "The lecture that kept going",
      text: "Two students, one argument about the median. The tutor explains it a third way, straight from the lecturer’s slides. They were both right. Sort of.",
      tone: "mint",
    },
    {
      src: "/art-v5/ex-shop.webp",
      alt: "A shop owner following a lesson on a tablet at her counter, with Aptilune’s AI tutor",
      tag: "Retail",
      when: "8:40 am · Before opening",
      title: "New policy. No meeting.",
      text: "Keiko learns the new returns policy in five minutes on the shop tablet. Her manager sees the tick. Nobody stays late.",
      tone: "coral",
    },
  ] satisfies { src: string; alt: string; tag: string; when: string; title: string; text: string; tone: Tone }[],
};

export const TRY = {
  title: ["Take a lesson.", "It’s two minutes."],
  text: "This is a real AI lesson. Poke around, get a question wrong on purpose, ask the tutor something awkward. That’s exactly what your learners will do.",
};

export const YOURS = {
  title: ["Your name", "on the door."],
  text: "Learners see your academy, not ours. Your logo, your colours, your web address, and an instructor with the name and voice you choose. Looking after several organisations? Each one gets its own academy, with its own people and reports.",
  prompt: "Try a few on",
  brands: [
    { id: "harbour", name: "Harbour Logistics", short: "H", color: "#0f4c81", accent: "#f2b33d", instructor: "Maya", course: "Safety at the loading bay", learner: "Daniel" },
    { id: "northfield", name: "Northfield University", short: "N", color: "#7a1f3d", accent: "#e8c07d", instructor: "Dr Okafor", course: "Statistics 101", learner: "Ama" },
    { id: "bloom", name: "Bloom & Co.", short: "B", color: "#0f766e", accent: "#fcd9b8", instructor: "Sam", course: "Returns, the right way", learner: "Lucia" },
  ],
};

export const TRUST = {
  title: ["The questions IT will ask,", "answered first."],
  items: [
    { icon: "key", title: "Single sign-on", text: "People sign in with the work account they already have. One less password to forget.", tone: "coral" },
    { icon: "lock", title: "Private by default", text: "Course material, screens and recordings are only shown to people who have signed in.", tone: "mint" },
    { icon: "users", title: "The right view for everyone", text: "Admins, teachers, team leads and learners each see what they need. Nothing more.", tone: "gold" },
    { icon: "cloud", title: "Our cloud or yours", text: "We host it for you, or you run it in your own cloud as a container. Your call.", tone: "teal" },
  ] satisfies { icon: IconName; title: string; text: string; tone: Tone }[],
};

export const DEMO = {
  title: ["Bring one document.", "Leave with a course."],
  text: "Thirty minutes on a call. Our AI turns your own material into a course while you watch, then you get to ask us the awkward questions.",
};

export const FAQ = {
  title: "Fair questions",
  items: [
    {
      q: "Can we use the training material we already have?",
      a: "That’s the whole idea. Handbooks, slides, guides, screenshots: the AI turns them into lessons with narration, practice and questions. Your experts check everything before anyone sees it.",
    },
    {
      q: "Who is it for?",
      a: "Anyone who has to teach something more than once. Schools and universities, companies of any size, training providers, public bodies and non-profits.",
    },
    {
      q: "Does the AI replace teachers and trainers?",
      a: "No. It gives them back the hours spent repeating themselves. They still decide what is taught, approve every course and fix what confuses people. The AI does the explaining at 11:42\u00a0pm.",
    },
    {
      q: "Where do the AI tutor’s answers come from?",
      a: "Only from the courses you have published. Every answer shows the lesson or page it came from, so you can check it.",
    },
    {
      q: "Can each client or department have its own academy?",
      a: "Yes. Each one gets its own branding, people, courses and reports, all on one platform.",
    },
    {
      q: "How do people sign in, and where is it hosted?",
      a: "With the work account they already have, through single sign-on. We can host it for you, or you can run it in your own cloud.",
    },
  ],
};
