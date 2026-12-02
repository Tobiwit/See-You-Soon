/**
 * Daily "get to know each other" questions.
 *
 * Adding questions: append new entries at the END of QUESTIONS with a new, unique `id`.
 * Never change or remove the `id` of a question that has already been asked: answers point
 * to it, and removing one would shift which question belongs to which day.
 * Toby can reorder the upcoming questions in Settings.
 *
 * `choice` questions take at most MAX_CHOICES options; everything else is a free answer.
 */

export type DailyQuestion =
  | { id: string; text: string; kind: "free" }
  | { id: string; text: string; kind: "choice"; choices: string[] };

/** First question day (Vietnam time). Each day from here gets the next question in the order. */
export const DAILY_START = "2026-11-10";

export const MAX_CHOICES = 6;

export const QUESTIONS: DailyQuestion[] = [
  { id: "move-anywhere", text: "If you could move anywhere to live (if money was no issue), where would you choose?", kind: "free" },
  {
    id: "appreciated",
    text: "What makes you feel most appreciated?",
    kind: "choice",
    choices: ["Words", "Physical affection", "Quality time", "Thoughtful gestures", "Practical support"],
  },
  { id: "small-thing", text: "What's a small thing that can instantly improve your day?", kind: "free" },
  {
    id: "intimacy",
    text: "What's your favourite kind of intimacy that isn't necessarily sexual?",
    kind: "choice",
    choices: [
      "Falling asleep together",
      "Long conversations",
      "Cooking together",
      "Showering together",
      "Quietly doing your own things next to each other",
    ],
  },
  { id: "envy", text: "What's something you envy in other people, even if you don't particularly want to admit it?", kind: "free" },
  {
    id: "films",
    text: "How do you watch films?",
    kind: "choice",
    choices: ["Always in German", "Always in English", "Original with German subtitles", "Original with English subtitles"],
  },
  {
    id: "opposites",
    text: "Do you think opposites attract, or do similar people make better couples?",
    kind: "choice",
    choices: ["Opposites", "Similarities", "A mixture"],
  },
  { id: "unexpectedly-attractive", text: "What's something you find unexpectedly attractive in another person?", kind: "free" },
  { id: "perfect-sunday", text: "What would your perfect ordinary Sunday look like?", kind: "free" },
  {
    id: "position",
    text: "What's your favourite sex position?",
    kind: "choice",
    choices: ["Missionary", "Doggy style", "Spooning", "Riding / on top", "Standing"],
  },
  { id: "misunderstood", text: "What's one thing people often misunderstand about you?", kind: "free" },
  { id: "dessert", text: "What's your favourite dessert?", kind: "free" },
  { id: "honest-question", text: "If you could ask me one question and had to receive a completely honest answer, what would you ask?", kind: "free" },
  {
    id: "travel-style",
    text: "What's more important to you when travelling: seeing as much as possible or experiencing a place slowly?",
    kind: "choice",
    choices: ["See everything", "Slow travel", "Depends on the destination"],
  },
  { id: "wish-better", text: "What is something you wish you were better at, but rarely make time for?", kind: "free" },
  { id: "best-gift", text: "What's the best gift you've ever received, and what made it special?", kind: "free" },
  { id: "curious", text: "What's a sexual or romantic thing you've always been curious about but haven't tried?", kind: "free" },
  { id: "teach-skill", text: "What's a skill you'd love someone to teach you?", kind: "free" },
  { id: "body-part", text: "Most attractive body part (not dick)?", kind: "free" },
  {
    id: "olives",
    text: "Are olives delicious or absolutely disgusting?",
    kind: "choice",
    choices: ["Delicious", "Okay", "Disgusting"],
  },
  { id: "little-luxury", text: "What's a little luxury you never want to give up?", kind: "free" },
  { id: "first-impression", text: "What was your first impression of me?", kind: "free" },
  {
    id: "breakfast",
    text: "Perfect breakfast?",
    kind: "choice",
    choices: ["Sweet", "Savoury", "Just coffee", "Phở"],
  },
  { id: "green-flag", text: "What's a green flag you notice early in someone?", kind: "free" },
  { id: "sexual-fantasy", text: "What's something sexual you'd love to try?", kind: "free" },
  {
    id: "love-language",
    text: "How do you naturally show someone you care?",
    kind: "choice",
    choices: ["Physical affection", "Acts of service", "Words", "Quality time", "Little thoughtful gestures"],
  },
  { id: "childhood", text: "What's something from your childhood you wish you could experience again?", kind: "free" },
  { id: "guilty-pleasure", text: "What's a guilty pleasure you'll never give up?", kind: "free" },
  {
    id: "night-owl",
    text: "When are you at your best?",
    kind: "choice",
    choices: ["Early morning", "Late morning", "Afternoon", "Late at night"],
  },
  { id: "instant-connection", text: "What makes you feel an instant connection with someone?", kind: "free" },
  { id: "dream-date", text: "What would your ideal date look like?", kind: "free" },
  { id: "irrational-fear", text: "What's a completely irrational fear you have?", kind: "free" },
  {
    id: "communication",
    text: "When something is bothering you, what do you tend to do?",
    kind: "choice",
    choices: ["Talk about it immediately", "Need time to process", "Wait for the other person to notice", "Keep it to myself"],
  },
  { id: "proud-of", text: "What's something you're quietly proud of?", kind: "free" },
  { id: "perfect-surprise", text: "What's the kind of surprise that would make your day?", kind: "free" },
  {
    id: "social-battery",
    text: "What recharges your social battery?",
    kind: "choice",
    choices: ["Time alone", "One-on-one time", "A night out", "Being outdoors", "A mix of everything"],
  },
  { id: "unpopular-opinion", text: "What's an opinion you have that most people disagree with?", kind: "free" },
  { id: "affection", text: "What's a small gesture of affection that melts you?", kind: "free" },
  { id: "future-self", text: "What do you hope your life looks like in five years?", kind: "free" },
  {
    id: "conflict",
    text: "What's your instinct during an argument?",
    kind: "choice",
    choices: ["Talk it out", "Take a step back", "Get emotional", "Try to find a solution", "Avoid confrontation"],
  },
  { id: "red-flag", text: "What's your biggest red flag?", kind: "free" },
  { id: "one-more-day", text: "If you could relive one ordinary day from your life, which would it be?", kind: "free" },
  {
    id: "future-home",
    text: "Where would you ideally want to live in the future?",
    kind: "choice",
    choices: ["Big city", "Smaller city", "Suburbs", "Countryside / rural area", "Somewhere surrounded by nature", "Somewhere by the sea"],
  },
];
