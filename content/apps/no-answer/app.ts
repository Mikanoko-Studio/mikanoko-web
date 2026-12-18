import type { StudioApp } from "@/types/app";

export const noAnswer: StudioApp = {
  slug: "no-answer",
  name: "NO ANSWER",
  tagline: "Someone is home. They're just not answering.",
  description:
    "A psychological and occult horror game in pixel art, still being made. It starts as a search for a missing friend and goes somewhere much older, and much worse, than the house where she was last seen. You'll look around, piece things together, and find out more than you came for. It's made for your phone, not just played on it. Some of it doesn't stay in the game. We'll leave it at that.",
  status: "soon",
  platforms: ["ios", "android"],
  // The logo's red.
  accent: "#B3150D",
  icon: "/apps/no-answer/icon.png",
  supportEmail: "hello@mikanoko.studio",
  facts: [
    "The knocking is a real recording of someone knocking on a window.",
    "Opening the curtains takes both arms. We checked.",
    "Nobody at the studio will say who was standing at the window.",
  ],
};
