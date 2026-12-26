// All copy and data for the site. Edit here; components only handle layout and motion.
//
// Where things come from:
//   call   = Alro <> Ajeenkya call, 20 Dec 2026
//   review = written testimonial screenshots in his Drive, quoted word for word
//   doc    = "My Quotes" doc in his Drive
//
// Kept off the site at his request: refunds, discounts, and how many active clients follow through.

export const coachName = "Ajeenkya Patwardhan";
export const brand = "Coach Ajeenkya";
// His handle, set as one word: first part white, second part orange
export const wordmark = ["Coach", "Ajeenkya"] as const;

// His own line for every finished session (call). Used on the opening screen and the footer stamp.
export const mazdoori = { line: "Aaj ki mazdoori", done: "ho gayi." };

export const nav = [
  { label: "Results", href: "/#results" },
  { label: "Videos", href: "/#videos" },
  { label: "Plans", href: "/#plans" },
  { label: "Coach", href: "/#coach" },
  { label: "FAQ", href: "/#faq" },
] as const;

// Fill these in when Ajeenkya sends them. An empty social is hidden. Empty booking and
// WhatsApp links leave the buttons on the page with a note that only shows in development.
export const contact = {
  bookingUrl: "", // his Calendly link
  whatsapp: "", // digits only with country code, e.g. 919800000000
  whatsappText: "Hi Ajeenkya, I saw your website and want to know more about coaching.",
  instagram: "",
  x: "",
};

export const whatsappHref = contact.whatsapp
  ? `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(contact.whatsappText)}`
  : "";

export const socials = [
  { label: "Instagram", href: contact.instagram },
  { label: "X", href: contact.x },
].filter((s) => s.href);

// ---------------------------------------------------------------- Hero

export const hero = {
  lines: ["Their transformation.", "Your turn."],
  text: "I’ve coached 300+ people online, from first-timers to clients close to 70. You get a plan that fits your day, and a video call with me every week.",
};

export const heroClients = [
  { name: "Rishi Arora", image: "/images/clients/rishi-cover.jpg", position: "40% 0%" },
  { name: "Pallavi Pande", image: "/images/clients/pallavi-cover.jpg", position: "50% 0%" },
  { name: "Tushar Thakre", image: "/images/clients/tushar-cover.jpg", position: "63% 0%" },
];

// ---------------------------------------------------------------- Results

export const resultsIntro = {
  // review: Ansul (1.5 years, minimal results), Khushi (no kitchen), Krunal ("gym type"), Pallavi (injury)
  start: "A year and a half of gym with little to show for it. No kitchen to cook in. Never a gym person. Injured.",
  turn: "That’s where these people started.",
};

export const featured = {
  name: "Pallavi Pande",
  result: "ICN Mumbai Majestic, 2026",
  startLabel: "Where she started",
  start: "Injured, and trying to work out how to train around it.",
  quote:
    "Training around your injury is not easy but with Ajeenkya to push me and motivate me, I feel much more confident of my progress!",
  endLabel: "Where she got to",
  end: "On stage, competing.",
  image: "/images/clients/pallavi-2.jpg",
  gallery: ["/images/clients/pallavi-gym.jpg", "/images/clients/pallavi-3.jpg"],
};

// review: every figure is the client's own
export const results = [
  {
    value: "−10",
    unit: "kg",
    name: "Khushi Sharma",
    text: "Around 5 kg in three months at home, then another 5 back at college with no way to cook.",
  },
  {
    value: "−7",
    unit: "kg",
    name: "Kushal S Shah",
    text: "In three months, eating home-cooked meals. Better strength and sleep along the way.",
  },
  {
    value: "120",
    unit: "kg",
    name: "Prateek Arora",
    text: "Deadlift, as a vegan marathoner who trains in his society gym.",
  },
  {
    value: "−6",
    unit: "kg",
    name: "Aniket",
    text: "Around 6 kg down in the first 45 days, with a year-long goal still ahead.",
  },
  {
    value: "6–7",
    unit: "kg",
    name: "Nadeesh",
    text: "Lost in about three months, after being stuck in a weight-gain cycle.",
  },
  {
    value: "21",
    unit: "km",
    name: "Poonam",
    text: "Ran a half marathon while dropping fat and building muscle on a vegetarian diet.",
  },
];

export const resultsNote =
  "These numbers come from each client’s own review. Yours will depend on where you start and how closely you follow the plan.";

// ---------------------------------------------------------------- Video testimonials
// Plays from Drive until the file is dropped into public/videos/<file>.mp4. Once it is there,
// the card autoplays on mute like the SuperYou reference, and a tap opens it with sound.

export const videos = [
  { file: "VID-20261211-WA0031", drive: "1mQCg6Ytr6dhMqPIET3ePYJazNVc9_GHl" },
  { file: "VID-20261222-WA0039", drive: "1FLLJ0MgI1kCa8ByYszWoTpkQ82OKWTQc" },
  { file: "VID-20261222-WA0008", drive: "1oUjR7_SwszlY-J-Qzv3dGIYrFWcIVzbW" },
  { file: "VID-20260825-WA0036", drive: "1CAR8VdO3VsbcQa6DqX4mKbukbHP-mrd2" },
  { file: "VID-20261215-WA0053", drive: "1o-ii--oCH6eHmzGoPdQvSR1VIuERDFSd" },
  { file: "VID-20261218-WA0056", drive: "1yqWAMczhxM7Qfo7n3rLII4Jf83fxs_o1" },
  { file: "VID-20261126-WA0018", drive: "1PFbVg9CuHymcnjibR3pe_Nb1FUfTCPVV" },
  { file: "VID-20261222-WA0059", drive: "1X3P1vgiVoV6WuhZi9yiPibuvCVR4c1VF" },
  { file: "VID-20260917-WA0016", drive: "1km32i3Pd5Y7ymPyINbYY0C7BTYfzY7kU" },
];

// ---------------------------------------------------------------- Written reviews
// Word for word, including the client's own title. "…" marks a cut.

export const reviews = [
  {
    title: "No Excuses, Just Results",
    quote:
      "If you’re looking for a coach to sweet talk you into fitness, Ajeenkya isn’t your guy. But if you want someone who’ll call out your junk food habits, get you lifting heavy without second guessing yourself, and actually make you put in the work he’s the one.",
    name: "Jay",
  },
  {
    title: "The One who walks with you",
    quote:
      "The transformation I have achieved has been asked around by my people, I have responded with ‘there’s a person who does magic, you’ll have to enroll with him.’",
    name: "Rahul Lalwani",
  },
  {
    title: "Amazing Experience",
    quote:
      "I’ve never really been a “gym type” but ever since starting the program with Ajeenkya I’ve never felt more motivated to work out.",
    name: "Krunal Prajapati",
  },
  {
    title: "Lifestyle & Fitness Transformation",
    quote:
      "His weekly calls are not routine or mechanical follow-ups; they are deeply engaging discussions where he is fully involved, attentive, and invested in the process.",
    name: "Shrihari Waychal",
  },
  {
    title: "My Coach, My Superman",
    quote:
      "I had been going to the gym for over 1.5 years without much knowledge about diet or structured training. … I immediately decided to enroll-and it turned out to be one of the best decisions of my life.",
    name: "Ansul Kumar",
  },
  {
    title: "शानदार Journey",
    quote:
      "Even after understanding all my “itna enough h”, “ab kuch aur krte h aage badhte h”, “bulk krte h” etc.. random excuses and mood swings, you still kept me on track.",
    name: "Prakash Singh",
  },
  {
    title: "Diet at the core of transformation",
    quote:
      "I had to travel a lot due to my work but the coach insisted on sticking to the diet at least. … Its time to change the wardrobe.",
    name: "Anonymous",
  },
  {
    title: "Best Mentor",
    quote:
      "More than just giving a plan, he explained the why behind everything, which helped me understand and correct the mistakes that were holding me back.",
    name: "Aditi",
  },
  {
    quote:
      "I started with zero knowledge about workouts and had never been to a gym, but now I’ve reached a point where I actually understand a lot of stuff.",
    name: "Chirag Chhajed",
  },
] as { title?: string; quote: string; name: string }[];

// ---------------------------------------------------------------- How it works (call)

export const steps = [
  {
    tab: "Free call",
    number: "Step 1",
    title: "We talk first",
    text: "I ask your height, your weight and what you want. Then I tell you how long it will really take.",
    listTitle: "Honest timelines",
    list: [
      "At 100 kg, you can lose about 1 kg a week",
      "At 70 kg, about 0.5 to 0.7 kg a week",
      "20 kg takes about a year, with room for travel and sick days",
      "Muscle is slower, around 2 kg in a good year",
    ],
    image: "/images/clients/tushar-3.jpg",
  },
  {
    tab: "Your plan",
    number: "Step 2",
    title: "Diet and training that fit your day",
    text: "Your food and your workouts, built around the life you already have and sent to you in the Coachivaa app.",
    listTitle: "Built around",
    list: [
      "What you already eat at home",
      "A full gym, a society gym or no gym",
      "Vegetarian and vegan diets",
      "Work trips, weddings and vacations",
    ],
    image: "/images/clients/pallavi-gym.jpg",
  },
  {
    tab: "Every week",
    number: "Step 3",
    title: "Then I check on you",
    text: "Pick a slot and we get on a 30-minute video call. We look at the week together and fix what isn’t working.",
    listTitle: "Between calls",
    list: [
      "Quick replies on WhatsApp",
      "A message from me if you go quiet",
      "Help with sleep and stress",
      "Help with drinking and smoking, if you want to cut down",
    ],
    image: "/images/clients/tushar-1.jpg",
  },
];

// ---------------------------------------------------------------- Who it's for (call)

export const fit = {
  yes: [
    "You can commit to at least 16 weeks",
    "You’re ready to track what you eat",
    "You want someone to answer to every week",
    "You’d like the honest timeline, even if it’s slow",
    "You’re any age and any level",
  ],
  no: [
    "You want to lose 10 kg in two months",
    "You need a six-pack for a wedding in three",
    "You want to try it for a month",
    "You don’t want to measure your food",
    "You only want a diet chart",
  ],
};

// ---------------------------------------------------------------- Plans (call)

export const plans = [
  {
    weeks: 16,
    price: 18000,
    text: "The shortest plan I take people on. Anything less and nothing really changes.",
  },
  {
    weeks: 24,
    price: 24000,
    text: "More room for travel, festivals and the weeks that don’t go to plan.",
  },
  {
    weeks: 52,
    price: 44000,
    text: "For the big goals. If you have 20 kg to lose, this is the one.",
  },
];

export const included = [
  "Personal diet plan",
  "Personal workout plan",
  "30-minute video call every week",
  "WhatsApp access to me",
  "The Coachivaa app",
  "Members’ community, for life",
];

// ---------------------------------------------------------------- Beyond the Physique (call + his 2027 posters)

export const beyond = {
  label: "BEYOND THE PHYSIQUE 2027",
  lines: ["Get in shape.", "Get on the calendar."],
  text: "In April 2027 I’m shooting a fitness calendar in Mumbai with my own clients. If you’ve put in the work and you’re in shape for it, you’re in. You go home with a professional portfolio.",
  note: "The studio, photographer, hair and makeup are on me.",
  cta: "Earn your spot",
  images: [
    "/images/clients/rishi-2.jpg",
    "/images/clients/tushar-2.jpg",
    "/images/clients/rishi-3.jpg",
  ],
};

// ---------------------------------------------------------------- Coach

export const coach = {
  title: "I was the before photo too",
  description: `${coachName}, online coach and ICN competitor.`,
  before: "/images/coach/before.jpg",
  after: "/images/coach/after.jpg",
  stage: "/images/coach/icn-medal.jpg",
  // doc
  quote:
    "My mission is not just to provide diet and workout plans, but to educate and empower my clients to maintain their healthy lifestyle long after our sessions.",
  stats: [
    { value: 300, suffix: "+", label: "People coached" },
    { value: 40, suffix: "+", label: "Client transformations" },
    { value: 30, suffix: " min", label: "On video with you, every week" },
  ],
};

// ---------------------------------------------------------------- FAQ (questions he answers in DMs)

export const faqs = [
  {
    q: "How fast will I see results?",
    a: "It depends on where you start. Someone at 100 kg can lose about 1 kg a week. At 70 kg it’s closer to 0.5 to 0.7 kg. That’s when you follow the plan properly. Building muscle is much slower, around 2 kg in a year.",
  },
  {
    q: "Can I join for just one month?",
    a: "No. 16 weeks is the minimum, because one month isn’t enough to change anything.",
  },
  {
    q: "Do I have to weigh and track my food?",
    a: "Yes. It’s the one thing I can’t work around. It takes about five minutes the night before if you keep things ready on the kitchen counter, and I’ll show you how.",
  },
  {
    q: "I’m vegetarian. Will this work?",
    a: "Yes. I’ve coached vegetarian and vegan clients. One of them deadlifts 120 kg.",
  },
  {
    q: "What if I travel or have a wedding to go to?",
    a: "Tell me before it happens. We plan what you can and can’t do that week, and the timeline I give you already leaves room for it.",
  },
  {
    q: "How do the weekly calls work?",
    a: "You book a slot on my calendar and we talk for 30 minutes on video. We go through your progress, what happened that week and what to change. Between calls, I’m on WhatsApp.",
  },
  {
    q: "Can’t I just ask ChatGPT for a plan?",
    a: "It can give you a basic one. It won’t message you to ask if you’ve eaten, or notice that you’ve stopped making progress.",
  },
  {
    q: "What happens when my plan ends?",
    a: "You stay in the members’ community for life. You’ll see everyone’s gym check-ins, my own meals and my training videos.",
  },
];

// ---------------------------------------------------------------- Closing (doc)

export const closing = {
  lines: ["Why wait", "until tomorrow", "when we can", "start today?"],
  text: "The first call is free. Tell me where you are and where you want to get to.",
  image: "/images/clients/rishi-4.jpg",
};
