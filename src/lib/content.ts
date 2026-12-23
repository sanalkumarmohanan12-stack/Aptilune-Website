import type { IconName } from "@/components/icons";
import type { ShapeName } from "@/components/motion/glyphs";

/*
 * The words of the site, product first. Pages read everything from here, so most changes to the
 * copy need no change to the page.
 *
 * The voice: a good teacher talking to a busy person. Short sentences, real moments, a little
 * humour, no buzzwords. Say what happens, not what it "empowers".
 */

export const HERO = {
  lines: ["Your handbook,", "taught by AI."],
  text: "Aptilune reads your documents, builds the course, teaches it out loud and answers every question at 2\u00a0am, straight from your own pages. You approve it. Your people learn it.",
  primary: "Book a demo",
  secondary: "See it in action",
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
 * The hook under the hero: what Aptilune is and the problem it solves, then a machine the reader
 * plays with (components/home/hook.tsx).
 */
export const HOOK = {
  title: ["Most training is a PDF", "nobody finishes."],
  text: "Aptilune is an AI that teaches what your organisation already knows. Give it your handbooks, slides and policies; it turns them into short courses, teaches them out loud and answers every question from your own pages.",
  steps: ["Reading every page", "Finding what matters", "Writing the lessons", "Giving it a voice", "Ready to answer questions"],
  docs: [
    {
      short: "Safety handbook",
      icon: "shield",
      tone: "coral",
      name: "Warehouse safety handbook",
      meta: "80 pages · scanned PDF",
      reality: "Usually: a signature box and “just ask Dave.”",
      lessons: 8,
      questions: 24,
      titles: ["Lifting without hurting your back", "Pallets and edges", "Forklift right of way"],
      ask: "Does the edge of a load matter more than its weight?",
      answer: "Often, yes. A load can tip long before it’s too heavy, so check the edges first.",
      source: "Page 12",
    },
    {
      short: "Course syllabus",
      icon: "cap",
      tone: "mint",
      name: "Intro to biology, term 1",
      meta: "42 pages · slides and notes",
      reality: "Usually: 200 students and one office hour.",
      lessons: 6,
      questions: 18,
      titles: ["How cells make energy", "DNA in ten minutes", "Writing up a lab"],
      ask: "What do I need for the week 4 lab?",
      answer: "Your notes from lesson 2 and a lab coat. The marking guide is in the course pack.",
      source: "Page 9",
    },
    {
      short: "Product guide",
      icon: "building",
      tone: "gold",
      name: "Store product and returns guide",
      meta: "120 pages · Word document",
      reality: "Usually: read it on your first day, forget it by your second.",
      lessons: 10,
      questions: 30,
      titles: ["Our returns policy", "Fitting a running shoe", "Saying no, nicely"],
      ask: "Can a customer return shoes they’ve worn?",
      answer: "Yes, within 30 days if they ran in them indoors. Outdoor wear goes to a manager.",
      source: "Page 41",
    },
  ],
  fixes: [
    { before: "80 pages and a signature box", after: "Short lessons, taught out loud", tone: "coral" },
    { before: "“Just ask Dave”", after: "An AI tutor that answers from your pages, at any hour", tone: "teal" },
    { before: "Hoping they read it", after: "Knowing who’s ready, and who’s stuck", tone: "mint" },
  ],
} as const;

/** The week itself, one day per step (components/motion/steps-story.tsx). */
export const HOW = {
  film: "The whole week, in thirty seconds",
  title: ["One handbook.", "One week."],
  text: "Priya runs training at Harbour Logistics. Daniel is one of her twelve new starters. Here’s their first week with Aptilune.",
  steps: [
    {
      label: "Mon",
      time: "8:12\u00a0am",
      image: "/scenes-brand/mon.webp",
      title: "A handbook in. A course out.",
      text: "Priya drops in the 80‑page safety handbook. By lunch the AI has drafted eight short lessons and a quiz. She fixes two answers and presses approve.",
      tone: "coral",
    },
    {
      label: "Wed",
      time: "7:50\u00a0am",
      image: "/scenes-brand/wed.webp",
      title: "Daniel learns on the bus.",
      text: "Seven minutes a lesson, taught out loud. A question at 2\u00a0am? The AI tutor answers from page 12. Nobody booked a training room.",
      tone: "gold",
    },
    {
      label: "Fri",
      time: "4:55\u00a0pm",
      image: "/scenes-brand/fri.webp",
      title: "Twelve green ticks.",
      text: "All twelve new starters are done. Priya checks who’s ready, closes her laptop and leaves at five. On a Friday.",
      tone: "peach",
    },
  ] as const,
};

/** The logo's colours, one per card or item, so the page stays colourful. */
export type Tone = "coral" | "mint" | "gold" | "teal" | "peach";

export const FEATURES = {
  title: ["Behind Daniel’s week,", "six quiet things."],
  text: "None of it needed a trainer in the room. All of it needed a trainer’s say‑so.",
  items: [
    {
      art: "chat",
      title: "Answers from your pages, at any hour",
      text: "Typed or spoken, at 2\u00a0am or 2\u00a0pm. The AI tutor only answers from your published courses and shows the page each answer came from. No guessing, no internet rumours.",
      tone: "coral",
      wide: true,
    },
    {
      art: "wave",
      title: "A voice, not a wall of text",
      text: "Maya is an AI instructor with the name, face and voice Harbour picked. Daniel interrupted her twice. She didn’t mind.",
      tone: "gold",
    },
    {
      art: "quiz",
      title: "Practice that sticks",
      text: "Real situations from your handbook, not trivia. A wrong answer gets an explanation, and first tries count, so a score means something.",
      tone: "mint",
    },
    {
      art: "progress",
      title: "Know who’s ready",
      text: "Who’s finished, who’s stuck, and on which question, by person, team or course. Certificates go out on their own.",
      tone: "teal",
    },
    {
      art: "brand",
      title: "Your name above the door",
      text: "Daniel saw Harbour’s logo, colours and web address. Never ours. Several companies or departments? Each gets an academy of its own.",
      tone: "peach",
    },
    {
      art: "approve",
      title: "Nothing goes live without you",
      text: "The AI wrote Tuesday’s first draft in minutes. Priya had the last word. Every course waits for a real person to press approve.",
      tone: "gold",
      wide: true,
    },
  ] satisfies { art: ShapeName; title: string; text: string; tone: Tone; wide?: boolean }[],
};

export const EXAMPLES = {
  title: ["Same week.", "Different Daniels."],
  text: "Swap the loading bay for a lecture hall or a shop floor and the week goes the same way, because every course is built from that place’s own material.",
  items: [
    {
      src: "/scenes-brand/night.webp",
      alt: "A night-shift warehouse worker in a hi-vis vest reading a lesson on a tablet between the racks",
      tag: "Logistics",
      when: "3:10 am · Night shift",
      live: "Asking the tutor",
      title: "Same course, while Daniel sleeps",
      text: "Raj works nights. Same lessons, same tutor, his own questions. The AI doesn’t keep office hours, so neither does his training.",
      tone: "gold",
    },
    {
      src: "/scenes-brand/uni.webp",
      alt: "A university student with earbuds following a lesson on her laptop in the library at dusk",
      tag: "University",
      when: "4:50 pm · University library",
      live: "Explaining it a third way",
      title: "The lecture that kept going",
      text: "Ama didn’t get the median the first time, or the second. The tutor explained it a third way, straight from Dr Okafor’s slides. Then she explained it to her study group.",
      tone: "mint",
    },
    {
      src: "/scenes-brand/shop.webp",
      alt: "A shop owner reading a lesson on a tablet at her counter before opening",
      tag: "Retail",
      when: "8:40 am · Before opening",
      live: "Lesson done in 5 min",
      title: "New policy. No meeting.",
      text: "Keiko learns the new returns policy in five minutes on the shop tablet. Her manager sees the tick. Nobody stays late.",
      tone: "coral",
    },
  ] satisfies { src: string; alt: string; tag: string; when: string; live: string; title: string; text: string; tone: Tone }[],
};

export const TRY = {
  title: ["Your turn.", "Take a lesson."],
  text: "The same lesson player Daniel used, loaded with a few sample lessons. Get one wrong on purpose, then ask why. It takes two minutes.",
};

export const YOURS = {
  title: ["Daniel never saw", "our name."],
  text: "He saw Harbour Logistics: their logo, their colours, their web address, and an instructor called Maya. Your learners will see yours. Looking after several organisations? Each one gets its own academy, people and reports.",
  prompt: "Try a few on",
  brands: [
    { id: "harbour", name: "Harbour Logistics", short: "H", color: "#0f4c81", accent: "#f2b33d", instructor: "Maya", course: "Safety at the loading bay", learner: "Daniel" },
    { id: "northfield", name: "Northfield University", short: "N", color: "#7a1f3d", accent: "#e8c07d", instructor: "Dr Okafor", course: "Statistics 101", learner: "Ama" },
    { id: "bloom", name: "Bloom & Co.", short: "B", color: "#0f766e", accent: "#fcd9b8", instructor: "Sam", course: "Returns, the right way", learner: "Lucia" },
  ],
};

export const TRUST = {
  title: ["Meanwhile, IT", "had questions too."],
  items: [
    { icon: "key", title: "Single sign-on", text: "Daniel signed in with the work account he got on Monday. One less password to forget.", tone: "coral" },
    { icon: "lock", title: "Private by default", text: "Course material, screens and recordings are only shown to people who have signed in.", tone: "mint" },
    { icon: "users", title: "The right view for everyone", text: "Admins, trainers, managers and learners each see what they need. Nothing more.", tone: "gold" },
    { icon: "cloud", title: "Our cloud or yours", text: "We host it for you, or you run it in your own cloud as a container. Your call.", tone: "teal" },
  ] satisfies { icon: ShapeName & IconName; title: string; text: string; tone: Tone }[],
};

export const DEMO = {
  title: ["Your Monday", "starts here."],
  text: "Bring one document to a thirty‑minute call. Our AI turns it into a course while you watch, and then you can ask us the awkward questions.",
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
