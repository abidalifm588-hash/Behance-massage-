export type Sender = 'me' | 'them';

export interface Message {
  id: string;
  from: Sender;
  text: string;
  ts: number; // UTC epoch ms
}

export interface Contact {
  id: 'wei' | 'michael' | 'alejandro';
  name: string;
  location: string;
  avatar: string;
  timeZone: string; // IANA
  tzLabel: string; // short label shown next to timestamps
  tzName: string;
  status: string;
  online: boolean;
  password?: string;
  messages: Message[];
}

const YEAR = 2025;

/** Build a UTC timestamp from a wall-clock time in a zone with a fixed UTC offset. */
const at = (offsetHours: number, md: string, hm: string): number => {
  const [m, d] = md.split('-').map(Number);
  const [h, min] = hm.split(':').map(Number);
  return Date.UTC(YEAR, m - 1, d, h - offsetHours, min);
};

let n = 0;
const msg = (offset: number, from: Sender, md: string, hm: string, text: string): Message => ({
  id: `seed-${n++}`,
  from,
  text,
  ts: at(offset, md, hm),
});

const CN = 8; // China Standard Time
const US = -5; // Miami, EST (November)
const MX = -6; // Mexico City, CST

export const contacts: Contact[] = [
  {
    id: 'wei',
    name: 'Wei Chan',
    location: 'China',
    avatar: '/avatars/wei.jpg',
    timeZone: 'Asia/Shanghai',
    tzLabel: 'CST',
    tzName: 'China Standard Time',
    status: 'Active now',
    online: true,
    password: 'amimealon@2022',
    messages: [
      // Part 1 — Oct 30–31
      msg(CN, 'them', '10-30', '10:12', 'Hi, I want to edit the HTML and customize a new banner for my website living.ai. Are you interested in taking on this project?'),
      msg(CN, 'me', '10-30', '10:40', 'Yes, I am interested. Please share the project details.'),
      msg(CN, 'them', '10-30', '11:05', 'My website living.ai sells home robots. We are currently facing HTML bugs that need to be identified and fixed. Only Python and HTML can be used—no other programming languages are allowed—and the custom banner needs specific styling. If you agree to these terms, we can move forward.'),
      msg(CN, 'me', '10-30', '11:32', 'What is the project deadline?'),
      msg(CN, 'them', '10-30', '11:41', 'Take whatever time you need, no problem, though delivering by November 21 would be ideal.'),
      msg(CN, 'me', '10-30', '12:10', 'Is this an hourly job or a full project contract?'),
      msg(CN, 'them', '10-30', '12:15', 'It is a full project contract.'),
      msg(CN, 'me', '10-30', '12:30', 'How much is your budget for this project?'),
      msg(CN, 'them', '10-30', '12:34', '$100.'),
      msg(CN, 'me', '10-30', '21:05', 'If you can do $120, I agree. The work will be completed on time.'),
      msg(CN, 'them', '10-31', '09:20', 'Alright, agreed. I will send the payment via MyWallet, as that is what I use for transactions.'),
      msg(CN, 'me', '10-31', '09:48', 'Okay, please send me the source code.'),
      msg(CN, 'them', '10-31', '10:02', 'Here is the source code link: view-source:https://living.ai/ — Let me know once the work is done, and make sure the banners are properly highlighted.'),
      // Part 2 — Nov 20
      msg(CN, 'me', '11-20', '15:22', 'Your project has been completed.'),
      msg(CN, 'them', '11-20', '16:10', "I've reviewed it, great work! Thank you. Please share your Upwork ID so I can transfer the money."),
      msg(CN, 'me', '11-20', '16:18', 'My Upwork ID is: eff4dcea'),
      msg(CN, 'them', '11-20', '16:40', 'I have sent the payment. Please check your MyWallet.'),
      msg(CN, 'me', '11-20', '17:05', 'Received, thank you.'),
      // Part 3 — Nov 23
      msg(CN, 'them', '11-23', '14:30', 'Hello, I have another project I would like you to work on.'),
      msg(CN, 'me', '11-23', '15:12', 'I will let you know in a little while.'),
    ],
  },
  {
    id: 'michael',
    name: 'Michael Rivera',
    location: 'Miami, USA',
    avatar: '/avatars/michael.jpg',
    timeZone: 'America/New_York',
    tzLabel: 'EST',
    tzName: 'Eastern Time · Miami',
    status: 'Last seen recently',
    online: false,
    messages: [
      msg(US, 'them', '11-24', '09:14', 'Hi, I want to buy the copyright for the AREXON branding. How much will you charge for the copyright?'),
      msg(US, 'me', '11-24', '09:52', 'Please give me a little time, I will let you know.'),
      msg(US, 'them', '11-26', '11:00', "It's urgent—I need to purchase the copyright for this branding. I can pay you well; how much are you asking? If you agree, I am ready to prepare the contract right away."),
      msg(US, 'me', '11-26', '11:24', 'I am asking for $2,000.'),
      msg(US, 'them', '11-26', '11:31', 'I can offer $900.'),
      msg(US, 'me', '11-26', '11:40', 'Alright, agreed.'),
      msg(US, 'them', '11-28', '18:45', 'It is already Friday here, so I can only give you until Saturday at 10:00 AM Bangladesh Time—no later than that. I have sent the contract to your Gmail; please sign it. I will send the payment to your MyWallet account on Saturday at 9:00 AM. Please remember I cannot extend past 10:00 AM, sorry about that. Please share your account ID.'),
      msg(US, 'me', '11-28', '18:58', 'eff4dcea'),
      // Follow-up
      msg(US, 'me', '11-29', '09:40', 'Due to an issue with my bank account, the money you sent has been returned to your account. Could you please resend it?'),
      msg(US, 'them', '11-29', '10:35', "I am in huge trouble because of you. I work as an employee at a private limited company. Because of a mistake I made, my company canceled the design my team created and gave me only 2 days to bring in a new design. Since I couldn't pull it off in 2 days, I bought the design from you. I didn't pay you out of my own pocket—the money was sent to you directly from my company's account. Now that the money has bounced back, all the blame has fallen on me, and my job is on the line. You should have been more professional; this is completely unprofessional. I don't know what to do right now—I am currently talking to my company."),
      msg(US, 'me', '11-29', '11:20', 'I know it was my mistake as well. I am deeply grateful to you, and I wish you good health. I spent a lot of money to get this work done. I am in urgent need of the money, so it would be a great help if you could do this for me; I would be grateful to you for the rest of my life. Thank you—take care, and I wish you good health and well-being. As your younger brother, I hope you will kindly consider this request.'),
      msg(US, 'them', '11-30', '08:30', 'My company no longer wants to keep your design. We have already faced a lot of trouble and do not want to deal with any more. We are returning the copyright of your design back to you. According to the contract, you are supposed to pay us a fine, but since this is the first time, I am forgiving you. I have sent the contract to your Gmail—I have already signed it, so please sign it as well. Be more careful with your work in the future.'),
    ],
  },
  {
    id: 'alejandro',
    name: 'Alejandro Ramírez',
    location: 'Mexico',
    avatar: '/avatars/alejandro.jpg',
    timeZone: 'America/Mexico_City',
    tzLabel: 'CST',
    tzName: 'Central Standard Time · Mexico City',
    status: 'Last seen yesterday',
    online: false,
    messages: [
      msg(MX, 'them', '11-25', '10:42', 'Hi, I would like to discuss a project with you.'),
    ],
  },
];

/* ---------- time helpers ---------- */

const fmtCache: Record<string, Intl.DateTimeFormat> = {};
const getFmt = (key: string, tz: string, opts: Intl.DateTimeFormatOptions) => {
  const k = key + tz;
  return (fmtCache[k] ??= new Intl.DateTimeFormat('en-US', { timeZone: tz, ...opts }));
};

export const formatTime = (ts: number, tz: string) =>
  getFmt('t', tz, { hour: 'numeric', minute: '2-digit', hour12: true }).format(ts);

export const dayKey = (ts: number, tz: string) =>
  getFmt('k', tz, { year: 'numeric', month: '2-digit', day: '2-digit' }).format(ts);

export const formatDayLabel = (ts: number, tz: string) => {
  if (dayKey(ts, tz) === dayKey(Date.now(), tz)) return 'Today';
  return getFmt('d', tz, { weekday: 'long', month: 'long', day: 'numeric' }).format(ts);
};

export const formatShortDate = (ts: number, tz: string) => {
  if (dayKey(ts, tz) === dayKey(Date.now(), tz)) return formatTime(ts, tz);
  return getFmt('s', tz, { month: 'short', day: 'numeric' }).format(ts);
};
