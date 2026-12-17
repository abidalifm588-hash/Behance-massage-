export type Message = {
  id: string;
  from: "me" | "them";
  text: string;
  ts: string; // ISO instant (with explicit offset of the contact's time zone)
  link?: { label: string; url: string };
};

export type Contact = {
  id: string;
  name: string;
  subtitle: string;
  place: string;
  tz: string;
  tzLabel: string;
  avatar: string;
  logo?: boolean;
  alwaysActive?: boolean;
  locked?: boolean;
  messages: Message[];
  unread?: number;
};

export const WIE_PASSWORD = "amimealon@2022";

let n = 0;
const m = (from: "me" | "them", ts: string, text: string, link?: Message["link"]): Message => ({
  id: `seed-${++n}`,
  from,
  ts,
  text,
  link,
});

// China (UTC+8) ---------------------------------------------------------
const wie: Message[] = [
  m("them", "2025-10-30T09:14:00+08:00", "I want to edit the HTML for the website living.ai and also customize a new banner. Are you interested in working on my project?"),
  m("me", "2025-10-30T09:31:00+08:00", "Yes, I am interested. Please give me the project details."),
  m("them", "2025-10-30T09:47:00+08:00", "My website is living.ai, where I sell home robots. I am facing some HTML bug issues on my website that need to be found and fixed. Only Python and HTML can be used—no other programming languages are allowed. Also, a specific banner needs to be placed properly with styling. If you agree, we can move forward."),
  m("me", "2025-10-30T10:05:00+08:00", "How many days is the project deadline?"),
  m("them", "2025-10-30T10:22:00+08:00", "Take as much time as you need, no problem. Delivering it by November 21 would be best."),
  m("me", "2025-10-30T10:41:00+08:00", "Is this hourly work or a full project contract?"),
  m("them", "2025-10-30T10:49:00+08:00", "Full project contract."),
  m("me", "2025-10-30T11:08:00+08:00", "How much can you pay for the project?"),
  m("them", "2025-10-30T11:20:00+08:00", "$100."),
  m("me", "2025-10-30T21:36:00+08:00", "If you can pay $120, I agree. The work will be completed on time."),
  m("them", "2025-10-31T08:52:00+08:00", 'Okay, I will send the dollars through "My Wallet"—that\'s what I use for transactions.'),
  m("me", "2025-10-31T09:10:00+08:00", "Okay, please send the source code."),
  m(
    "them",
    "2025-10-31T09:26:00+08:00",
    "Here is the source code link: view-source:https://living.ai/ Let me know when the work is done. The banners are also highlighted.",
    { label: "view-source:https://living.ai/", url: "https://living.ai/" }
  ),
  m("me", "2025-11-20T16:18:00+08:00", "Your work is completed."),
  m("them", "2025-11-20T18:02:00+08:00", "I checked it, good job! Thank you. Please send your Upwork ID so I can transfer the money."),
  m("me", "2025-11-20T18:20:00+08:00", "My Upwork ID: eff4dcea"),
  m("them", "2025-11-20T19:15:00+08:00", "I have sent it. Please check My Wallet."),
  m("me", "2025-11-20T19:41:00+08:00", "Received, thank you."),
  m("them", "2025-11-23T10:37:00+08:00", "I have another project. Would you like to work on it?"),
  m("me", "2025-11-23T11:02:00+08:00", "I will let you know in a little while."),
];

// Miami (Eastern) ---------------------------------------------------------
const michael: Message[] = [
  m("them", "2025-11-24T15:42:00-05:00", 'I want to buy the copyright for the branding "AREXON". How much will you charge for the copyright?'),
  m("me", "2025-11-24T16:10:00-05:00", "Give me a little time, I will let you know."),
  m("them", "2025-11-26T11:00:00-05:00", "It's an emergency—I need to buy the copyright for this branding. I can pay you well. How much do you want? Let me know if you want, I am ready to prepare a contract."),
  m("me", "2025-11-26T11:06:00-05:00", "I want $2,000."),
  m("them", "2025-11-26T11:11:00-05:00", "I can pay $900."),
  m("me", "2025-11-26T11:19:00-05:00", "Okay."),
  m("them", "2025-11-26T11:27:00-05:00", "It is already Friday here, so I can only give you until Saturday at 10:00 AM Bangladesh time, no later than that. I have sent the contract to your Gmail—please sign it and keep it ready. I will send the money to your My Wallet account at 9:00 AM Saturday morning. Remember, I cannot give you any more time after 10:00 AM, so sorry. Please give me your account number."),
  m("me", "2025-11-26T11:35:00-05:00", "eff4dcea"),
  m("me", "2025-11-29T11:48:00-05:00", "Due to a problem with my bank account, the money you sent went back to you. Can you please resend it?"),
  m("them", "2025-11-29T12:34:00-05:00", "I am in a huge problem because of you. I work as an employee at a private limited company. Because of a mistake, my company canceled the design my team made and gave me only 2 days to bring a new design. Since I couldn't do it in 2 days, I didn't buy the design with my own money—the dollars didn't come from me, they went to you from my company's account. Now that the money came back, all the blame is on me and my job is on the line. You should have been more professional; this is very unprofessional. I don't know what to do, I am contacting my company."),
  m("me", "2025-11-29T13:20:00-05:00", "I know I made a mistake too. I am very grateful to you and wish you good health. I spent a lot of money doing this work. I am in urgent need of the money, so it would be a great help if you could do this for me; I would be grateful to you for the rest of my life. Thank you—take care, and I wish you good health and well-being. As your younger brother, I hope you will kindly consider this request."),
  m("them", "2025-11-30T09:52:00-05:00", "My company no longer wants to keep your design. We have already gotten into a lot of trouble and don't want any more. We are returning the copyright of your design back to you. According to the contract, you were supposed to pay us a fine, but since this is the first time, I am forgiving you. I have sent the contract to your Gmail; I have signed it, please sign it too. Be more careful working in the future."),
];

// Mexico (Central, no DST) ------------------------------------------------
const alejandro: Message[] = [
  m("them", "2025-11-25T18:26:00-06:00", "I would like to discuss a project with you."),
];

// kendo HR (Pacific) ------------------------------------------------------
const kendo: Message[] = [
  m("them", "2025-11-10T09:12:00-08:00", "We have received your resume and would like to connect with you virtually for the next steps."),
  m("me", "2025-11-10T09:40:00-08:00", "Yes, I am ready."),
  m("them", "2025-11-10T10:03:00-08:00", "Your resume is missing quite a few details/resources, yet if you are willing to compromise, we would like to take your interview. Do you agree?"),
  m("me", "2025-11-10T10:21:00-08:00", "What do I have to do in the interview?"),
  m("them", "2025-11-10T10:44:00-08:00", "We will talk to you face-to-face and give you some tasks to complete. The deadline will be 12 hours."),
  m("me", "2025-11-10T11:02:00-08:00", "Sorry, I can only talk to you on audio because I don't have a webcam on my PC."),
  m("them", "2025-11-10T11:25:00-08:00", "Okay, that's fine. Later, please record an introduction video and send it through our official form."),
  m("me", "2025-11-10T11:31:00-08:00", "Okay."),
  m("them", "2025-11-10T13:08:00-08:00", "There are some reference images provided on our website. Using those, you need to generate 5 model images and publish them on our website within the 12-hour timeline."),
  m("me", "2025-11-10T13:20:00-08:00", "Okay, I will contact you once it's done."),
  m("me", "2025-11-11T14:37:00-08:00", "I have published the designs."),
  m("them", "2025-11-12T10:16:00-08:00", "We have received your work. We have sent you a contract based on the designs you provided. Please check and let us know."),
  m("me", "2025-11-12T11:49:00-08:00", "I don't have my NID card and passport with me right now. I will let you know in a little while."),
];

export const contacts: Contact[] = [
  {
    id: "wie",
    name: "Wie chan",
    subtitle: "Client",
    place: "China",
    tz: "Asia/Shanghai",
    tzLabel: "China Standard Time",
    avatar: "images/wie-chan.jpg",
    alwaysActive: true,
    locked: true,
    messages: wie,
  },
  {
    id: "michael",
    name: "Michael Rivera",
    subtitle: "Client",
    place: "Miami, USA",
    tz: "America/New_York",
    tzLabel: "Miami time",
    avatar: "images/michael.jpg",
    messages: michael,
  },
  {
    id: "alejandro",
    name: "Alejandro Ramírez",
    subtitle: "Client",
    place: "Mexico",
    tz: "America/Mexico_City",
    tzLabel: "Mexico time",
    avatar: "images/alejandro.jpg",
    messages: alejandro,
    unread: 1,
  },
  {
    id: "kendo",
    name: "kendo HR",
    subtitle: "Human Resources",
    place: "kendobrands.com",
    tz: "America/Los_Angeles",
    tzLabel: "Pacific time",
    avatar: "images/kendo-logo.png",
    logo: true,
    messages: kendo,
  },
];
