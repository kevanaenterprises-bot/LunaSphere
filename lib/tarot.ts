export type TarotCard = {
  name: string;
  keywords: string[];
  upright: string;
  reversed: string;
};

export const TAROT: TarotCard[] = [
  {
    name: "The Fool",
    keywords: ["beginnings", "leap of faith", "fresh energy"],
    upright: "A new chapter is opening. Stay curious, but don’t ignore obvious signals.",
    reversed: "You may be rushing or ignoring consequences. Slow down and check your footing.",
  },
  {
    name: "The Magician",
    keywords: ["focus", "skill", "manifestation"],
    upright: "You have the tools. Clear intention + action creates momentum.",
    reversed: "Scattered energy or mixed motives. Simplify and commit to one direction.",
  },
  {
    name: "The Empress",
    keywords: ["growth", "nurture", "abundance"],
    upright: "Support and nourishment create growth. Invest in what you want to flourish.",
    reversed: "Overgiving or neglecting yourself. Restore balance and boundaries.",
  },
  {
    name: "The Emperor",
    keywords: ["structure", "authority", "stability"],
    upright: "Discipline and clear boundaries bring order. Lead with calm confidence.",
    reversed: "Rigidity or control issues. Loosen your grip and adapt.",
  },
  {
    name: "The High Priestess",
    keywords: ["intuition", "mystery", "inner knowing"],
    upright: "Trust your inner voice. Answers arrive through stillness and reflection.",
    reversed: "Noise drowns your intuition. Create space to listen inward.",
  },
  {
    name: "The Hierophant",
    keywords: ["tradition", "teaching", "guidance"],
    upright: "Lean on proven paths or mentors. Learn the rules before you break them.",
    reversed: "Question inherited beliefs. Make it yours, not just accepted.",
  },
  {
    name: "The Lovers",
    keywords: ["alignment", "choice", "union"],
    upright: "Choose what aligns with your values. Honest connection deepens trust.",
    reversed: "Mixed signals or misalignment. Clarify what you truly want.",
  },
  {
    name: "The Chariot",
    keywords: ["momentum", "willpower", "victory"],
    upright: "Stay focused and drive forward. Your determination is the engine.",
    reversed: "Scattered direction or burnout. Regroup and set one clear target.",
  },
  {
    name: "Strength",
    keywords: ["courage", "patience", "compassion"],
    upright: "Gentle strength wins. Respond with patience and quiet confidence.",
    reversed: "Self-doubt or reactivity. Breathe and reconnect to your inner calm.",
  },
  {
    name: "The Hermit",
    keywords: ["solitude", "wisdom", "insight"],
    upright: "Step back to see clearly. Your answers come from within.",
    reversed: "Isolation or avoidance. Seek guidance and rejoin the world.",
  },
  {
    name: "Wheel of Fortune",
    keywords: ["cycles", "change", "fate"],
    upright: "Things are turning in your favor. Stay open to the shift.",
    reversed: "Resistance to change. Accept the cycle and adjust your sails.",
  },
  {
    name: "Justice",
    keywords: ["balance", "truth", "accountability"],
    upright: "Be honest and fair. What you choose now has lasting impact.",
    reversed: "Bias or avoidance. Face the truth and set things right.",
  },
  {
    name: "The Hanged Man",
    keywords: ["pause", "surrender", "new perspective"],
    upright: "Let go and see from a new angle. The pause is purposeful.",
    reversed: "Stalling or stubbornness. Release what keeps you stuck.",
  },
  {
    name: "Death",
    keywords: ["endings", "transformation", "rebirth"],
    upright: "An ending clears space for a new beginning. Let it complete.",
    reversed: "Clinging to what is over. Allow the change to move through.",
  },
  {
    name: "Temperance",
    keywords: ["balance", "healing", "integration"],
    upright: "Blend opposites and find the middle path. Healing is steady.",
    reversed: "Imbalance or extremes. Slow down and recalibrate.",
  },
  {
    name: "The Devil",
    keywords: ["attachment", "temptation", "shadow"],
    upright: "Notice what is binding you. Awareness loosens the grip.",
    reversed: "Release unhealthy ties. Choose freedom over fixation.",
  },
  {
    name: "The Tower",
    keywords: ["disruption", "revelation", "liberation"],
    upright: "A shake-up reveals what is unstable. Truth clears the way.",
    reversed: "Avoiding the inevitable. Face the change and rebuild.",
  },
  {
    name: "The Star",
    keywords: ["hope", "healing", "renewal"],
    upright: "Hope returns. Keep your heart open and trust the process.",
    reversed: "Discouragement or delay. Nurture your faith in small ways.",
  },
  {
    name: "The Moon",
    keywords: ["intuition", "illusion", "subconscious"],
    upright: "Not everything is clear yet. Move slowly and trust your instincts.",
    reversed: "Confusion clears. Truth begins to surface.",
  },
  {
    name: "The Sun",
    keywords: ["joy", "success", "vitality"],
    upright: "Clarity and joy are present. Celebrate progress.",
    reversed: "Clouded confidence. Reconnect to what makes you feel alive.",
  },
  {
    name: "Judgement",
    keywords: ["awakening", "reckoning", "calling"],
    upright: "A new chapter calls. Answer with honesty and courage.",
    reversed: "Self-doubt or delay. Forgive the past and move forward.",
  },
  {
    name: "The World",
    keywords: ["completion", "wholeness", "integration"],
    upright: "Completion and mastery. Close the cycle and celebrate.",
    reversed: "Loose ends remain. Finish what you started.",
  },
  // Add more cards later; this MVP works with even 10–20 cards.
];