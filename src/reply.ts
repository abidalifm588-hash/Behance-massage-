// Context-aware auto-reply engine. Each contact has a persona; the reply reacts to
// what the user wrote, and then a closing message says it is too late.

type Intent = "money" | "time" | "greet" | "thanks" | "sorry" | "yes" | "question" | "other";

const detect = (t: string): Intent => {
  const s = t.toLowerCase().trim();
  if (/\$|\d+\s?(usd|dollars?)|price|pay|paid|money|charge|fee|rate|budget|cost|wallet|account/.test(s)) return "money";
  if (/sorry|apolog|mistake|forgive|my fault/.test(s)) return "sorry";
  if (/thank|thanks|grateful|appreciate/.test(s)) return "thanks";
  if (/^(hi|hello|hey|hola|good (morning|afternoon|evening))\b/.test(s)) return "greet";
  if (/when|deadline|days?|hours?|time|today|tomorrow|week|how long|later|little while/.test(s)) return "time";
  if (/\b(yes|ok|okay|sure|ready|agree|interested|done|completed|sent|published)\b/.test(s)) return "yes";
  if (s.includes("?")) return "question";
  return "other";
};

type Persona = {
  replies: Record<Intent, string[]>;
  closing: string[];
  after: string[];
};

const personas: Record<string, Persona> = {
  wie: {
    replies: {
      money: ["Regarding payment, I understand. But I have been waiting for your answer for days.", "About the price, I cannot discuss it now. You took too long to answer me."],
      time: ["You said you would let me know in a little while, but I did not hear anything for a long time.", "Time is important for my business. I could not wait any longer."],
      greet: ["Hello. I am glad you wrote, but I was waiting for your answer on the new project."],
      thanks: ["You are welcome. You did good work on the last project."],
      sorry: ["It's okay, I understand. But my new project could not wait."],
      yes: ["Good to hear that. But I needed an answer earlier."],
      question: ["I can answer, but my project is already moving forward without you."],
      other: ["I read your message. Thank you for the reply."],
    },
    closing: [
      "Sorry, it's too late now. I already found someone else for the new project and I am working with them. Thank you for the last project, take care.",
      "I'm sorry, but it is too late. I am already contacting another developer for this work. Maybe next time. Thank you.",
    ],
    after: ["Sorry, the project is already given to another person.", "It's too late, I am already working with someone else. Thank you."],
  },
  michael: {
    replies: {
      money: ["Money is not the issue anymore. After what happened, my company stopped everything.", "I can't talk about payment now. That whole situation already cost me too much."],
      time: ["Time was the whole problem here. I told you the deadline clearly."],
      greet: ["Hey. I'm not sure what else there is to talk about, honestly."],
      thanks: ["I appreciate that, but it doesn't change what happened."],
      sorry: ["I hear you, I really do. But the damage is already done on my side."],
      yes: ["Okay. Good that you're responding, but it's a bit late for that."],
      question: ["I wish I could help with that, but my company handled everything already."],
      other: ["I got your message, man."],
    },
    closing: [
      "Look, it's too late. My company already moved on and I'm contacting another designer right now. Wish you the best.",
      "Honestly it's too late now. We're already working with someone else on the branding. Take care.",
    ],
    after: ["Sorry man, it's too late. I'm already dealing with someone else.", "We already moved on. Good luck."],
  },
  alejandro: {
    replies: {
      money: ["About the budget, I had a clear number in mind, but I was waiting for you to answer first."],
      time: ["I needed to start this week, amigo. I was waiting for you."],
      greet: ["Hola! Thanks for writing back. I wrote to you some time ago."],
      thanks: ["De nada! No problem at all."],
      sorry: ["No te preocupes, it's okay. These things happen."],
      yes: ["Perfecto, I'm happy to hear that. But, well, it took some time."],
      question: ["Good question. I explained everything to the other team already."],
      other: ["Gracias for your message, I appreciate it."],
    },
    closing: [
      "Pero sorry, it's too late now. I already contacted another person and we're moving forward with the project. Gracias anyway, and good luck!",
      "Unfortunately it's too late, amigo. I'm already working with someone else on this. Suerte!",
    ],
    after: ["Sorry amigo, it's too late. I'm already working with someone else.", "Ya es tarde, I found another person. Gracias!"],
  },
  kendo: {
    replies: {
      money: ["Thank you for your message. Compensation details would have been covered after the contract stage."],
      time: ["Thank you for your response. Our hiring timeline is strict and we have been waiting for your documents."],
      greet: ["Hello, thank you for reaching out to kendo HR."],
      thanks: ["You're welcome. We appreciate the effort on your designs."],
      sorry: ["Thank you for letting us know. We understand, however our process cannot wait."],
      yes: ["Thank you for confirming. Unfortunately, we needed your documents earlier."],
      question: ["Thank you for your question. We have already shared all required steps in our earlier messages."],
      other: ["Thank you for your message. We have noted it."],
    },
    closing: [
      "Regrettably, it is too late. We have already moved forward with another candidate and are in contact with them. We wish you the best in your future endeavors.",
      "We're sorry, but it's now too late for this position. Our team is already contacting someone else. Thank you for your time.",
    ],
    after: ["We're sorry, the position has been filled. We are already in contact with another candidate.", "It's too late, we have moved on with someone else. Thank you."],
  },
};

const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];

export function generateReply(contactId: string, userText: string, alreadyClosed: boolean): string[] {
  const p = personas[contactId];
  if (!p) return ["Sorry, it's too late. I'm already contacting someone else."];
  if (alreadyClosed) return [pick(p.after)];
  return [pick(p.replies[detect(userText)]), pick(p.closing)];
}
