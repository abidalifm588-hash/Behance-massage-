import type { Contact } from './data';

export const FINAL_LINE = "It's too late now, I am already working with someone else.";

type Topic = 'greet' | 'price' | 'time' | 'contract' | 'thanks' | 'apology' | 'project' | 'closing' | 'other';

const detect = (t: string): Topic => {
  const s = t.toLowerCase();
  if (/(sorry|apolog|my mistake|forgive)/.test(s)) return 'apology';
  if (/(thank|thanks|grateful|appreciate)/.test(s)) return 'thanks';
  if (/(\$|price|cost|budget|pay|money|fee|rate|charge|usd|wallet|invoice)/.test(s)) return 'price';
  if (/(deadline|when|today|tomorrow|week|time|date|schedule|available|hour|days?)\b/.test(s)) return 'time';
  if (/(contract|sign|agreement|copyright|gmail|email|terms)/.test(s)) return 'contract';
  if (/(project|work|design|banner|logo|brand|html|code|website|task|job)/.test(s)) return 'project';
  if (/(ready|start now|let's go|lets go|i agree|deal|confirm|finali[sz]e|send it|done)/.test(s)) return 'closing';
  if (/^(hi|hello|hey|good (morning|afternoon|evening))\b/.test(s)) return 'greet';
  return 'other';
};

type Bank = Partial<Record<Topic, string[]>> & { other: string[] };

const banks: Record<Contact['id'], Bank> = {
  wei: {
    greet: ['Hello! Good to hear from you. Are you free to talk about the new project now?'],
    price: [
      'For the new project my budget is flexible, but I need to see the scope first. Last time worked well with MyWallet, so we can do the same.',
      'I understand your rate. If the scope stays small, I can discuss a fair price with you.',
    ],
    time: [
      'It is already evening in China, but I can reply tomorrow morning as well. The timeline is not too strict this time.',
      'Ideally within two weeks. I can be flexible if the quality is good.',
    ],
    project: [
      'This one is a landing page for a new robot model — HTML and some Python for the form handling again. I will send the brief when you confirm.',
      'Same rules as before: Python and HTML only. I want the layout cleaner and the banner more eye-catching.',
    ],
    contract: ['We can keep it simple like before — a full project contract and payment through MyWallet after review.'],
    thanks: ['No problem! You did a great job on the last one, that is why I am asking you again.'],
    apology: ['No worries, it is fine. Just let me know whether you can take it.'],
    closing: ['Great. Please confirm so I can prepare the brief for you today.'],
    other: [
      'Understood. Please tell me whether you are available, I need to plan on my side.',
      'Okay, I am waiting for your answer. Other developers are also contacting me about this.',
    ],
  },
  michael: {
    greet: ['Hello. I hope you can understand how stressful this has been for me.'],
    price: [
      'The money was never the issue — it was the professionalism. The company already closed that payment and I cannot reopen it.',
      'I cannot send any more money. The company froze the account after what happened.',
    ],
    time: ['There is no more time on my side. My manager already decided and the meeting is done.'],
    contract: [
      'Please check your Gmail and sign the document I sent. It just returns the copyright of the AREXON design back to you.',
      'The contract is final. Once you sign it, everything is settled between us.',
    ],
    thanks: ['I appreciate that. I just want this to be over so I can protect my job.'],
    apology: ['I accept your apology, but please be more careful next time. I took a big risk because of this.'],
    project: ['The AREXON design belongs to you again. We are not interested anymore, please take it elsewhere.'],
    closing: ['Please sign the contract so we can close this file. I can not wait much longer.'],
    other: [
      'Please understand my situation, I am already in a difficult position with the company.',
      'I have said everything I can. The decision belongs to the company, not to me anymore.',
    ],
  },
  alejandro: {
    greet: ['¡Hola! Thanks for answering. I was starting to think you were busy.'],
    price: [
      'Budget-wise I am thinking around $500–$700, depending on what you can deliver. What would you propose?',
      'I can be flexible, but I need to know what is included first.',
    ],
    time: ['I would like to start this week, ideally finishing before the end of the month.'],
    project: [
      'It is a branding refresh for my small restaurant group in Guadalajara — logo, color palette and menu design.',
      'I have a rough idea and some references. I can send them once we agree on the basics.',
    ],
    contract: ['A simple agreement is fine with me. We can sign by email once we agree on the price.'],
    thanks: ['Con gusto! Let me know what you think about the project.'],
    apology: ['No hay problema, it happens. Are you still interested?'],
    closing: ['Perfecto. Send me a short proposal and I will review it today.'],
    other: [
      'Sorry, I did not fully get that. Can you tell me if you are available for the project?',
      'Okay. I have been waiting a few days, so I need an answer soon.',
    ],
  },
};

/**
 * Context-aware reply generator.
 * `userTurns` = number of new messages the user has sent in this thread (including this one).
 * By the 3rd new message (or earlier when the user is clearly closing), the contact ends with the final line.
 */
export const generateReply = (contact: Contact, text: string, userTurns: number): string => {
  const topic = detect(text);
  if (userTurns >= 3 || (userTurns === 2 && topic === 'closing')) return FINAL_LINE;
  const bank = banks[contact.id];
  const options = bank[topic] ?? bank.other;
  return options[(userTurns - 1) % options.length];
};
