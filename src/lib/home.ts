/*
 * The sample lessons in the learning studio (components/home/studio.tsx).
 */

/** A sample lesson in the learning studio: an idea, a question with feedback for every answer, and follow-ups. */
export type Lesson = {
  id: string;
  icon: "chat" | "shield" | "cursor";
  name: string;
  hint: string;
  category: string;
  /** Lines of the lesson's headline. */
  title: string[];
  summary: string;
  points: string[];
  question: string;
  choices: string[];
  correct: number;
  /** What the learner hears back for each answer, in the order of `choices`. */
  feedback: string[];
  followUps: { simple: string; example: string; takeaway: string };
  /** Read aloud by the device when the learner asks to listen. */
  narration: string;
};

export const LESSONS: Lesson[] = [
  {
    id: "ai",
    icon: "chat",
    name: "AI at work",
    hint: "Think clearly. Work thoughtfully.",
    category: "A fresh way to think",
    title: ["Make AI a", "thinking partner."],
    summary: "A good answer starts with your judgment. Let’s explore how to bring it into the conversation.",
    points: [
      "Give the task a clear purpose.",
      "Share only what you are allowed to share.",
      "Check the answer before you use it.",
    ],
    question: "A colleague wants AI to summarise an internal document. What should they do first?",
    choices: [
      "Check the approved tool and the organisation’s data-sharing policy.",
      "Paste the full document into any public chatbot.",
      "Assume a polished answer will always be accurate.",
    ],
    correct: 0,
    feedback: [
      "Exactly. Start with permission and the right tool. Then check the summary against the original document.",
      "Convenience is useful, but permission comes first. Check which tool is approved and what information may be shared.",
      "A confident response can still be wrong. First check the tool and sharing rules, then verify the output.",
    ],
    followUps: {
      simple:
        "Think of AI as a helpful draft partner. You set the goal, protect the information, and check the result.",
      example:
        "You could ask an approved tool to turn non-sensitive meeting notes into an action list. Then compare names, dates, and commitments with the original notes.",
      takeaway: "Use the right tool, give clear instructions, and keep human judgment in the loop.",
    },
    narration:
      "A good answer starts with your judgment. Give AI a clear purpose, share only information you are allowed to share, and check the answer before you use it.",
  },
  {
    id: "data",
    icon: "shield",
    name: "Everyday data care",
    hint: "Small choices. Better habits.",
    category: "Good habits, every day",
    title: ["Handle information", "with a little more care."],
    summary: "Everyday decisions shape how information moves. Pause, check, and share with purpose.",
    points: [
      "Know who needs the information.",
      "Use an approved place to share it.",
      "Check recipients before you send.",
    ],
    question: "You are about to share a file with a new external partner. What is the best first step?",
    choices: [
      "Use the quickest link and make it public.",
      "Confirm the recipient’s access and the approved sharing method.",
      "Send a screenshot instead of checking permissions.",
    ],
    correct: 1,
    feedback: [
      "A public link can reach people you did not intend. Check access and your approved sharing method first.",
      "That’s a thoughtful choice. Confirm who should see the file, how it should be shared, and whether the content is appropriate.",
      "Changing the file format does not establish permission. Check access and the approved sharing method.",
    ],
    followUps: {
      simple:
        "Treat information like a key. Give access only to the people who should have it, using the right channel.",
      example:
        "Before sharing a training report, check whether the partner needs individual learner details or only an aggregate summary. Then use the approved sharing route.",
      takeaway: "Right person. Right information. Right channel. When uncertain, ask the appropriate owner.",
    },
    narration:
      "Good information habits start with a pause. Know who needs the information, use an approved place to share it, and check the recipients before you send.",
  },
  {
    id: "product",
    icon: "cursor",
    name: "Know your product",
    hint: "Turn a walkthrough into a skill.",
    category: "From knowing to doing",
    title: ["Learn a workflow.", "Then make it yours."],
    summary:
      "Understanding a product is more than remembering its buttons. Start with the task you want to complete.",
    points: [
      "Understand the outcome first.",
      "Practise in the appropriate training space.",
      "Check the result, not just the clicks.",
    ],
    question: "You have finished a product walkthrough. What is the most useful next step?",
    choices: [
      "Memorise every menu label before trying anything.",
      "Practise immediately in a live customer record.",
      "Repeat the task in a training environment and check the result.",
    ],
    correct: 2,
    feedback: [
      "Menu labels help, but practice connects them to an outcome. Try the task in an appropriate training environment.",
      "Use the designated training space so you can practise without changing real customer data.",
      "Exactly. Repeating the task and checking its outcome helps turn a walkthrough into a usable skill.",
    ],
    followUps: {
      simple: "A walkthrough is a map. Practising the task is how you learn the route.",
      example:
        "After a lesson about assigning a course, use sample learners in a training environment. Confirm the right learner has the right course and due date.",
      takeaway: "Know the goal, practise safely, and verify the outcome.",
    },
    narration:
      "Learning a product means connecting the buttons to the task. Understand the outcome first, practise in an appropriate training space, and check the result.",
  },
];

/** The three stages of a lesson, as tabs, and what the learning canvas says at each. */
export const STAGES = [
  { id: "learn", tab: "Explore", canvas: "Explore", mode: "Explore an idea", line: "A little curiosity goes a long way." },
  { id: "practice", tab: "Try it out", canvas: "Practise", mode: "Put it into practice", line: "Understanding starts with a choice." },
  { id: "reflect", tab: "Go a little deeper", canvas: "Understand", mode: "Connect the dots", line: "Follow the question. Find the insight." },
] as const;
export type StageId = (typeof STAGES)[number]["id"];

/** The follow-up questions a learner can ask at the end of a lesson. */
export const FOLLOW_UPS = [
  { id: "simple", label: "Explain it simply" },
  { id: "example", label: "Give me an example" },
  { id: "takeaway", label: "What should I remember?" },
] as const;
