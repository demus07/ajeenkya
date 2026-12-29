// All copy and data for the site. Edit here; components only handle layout and motion.
//
// Where things come from:
//   call   = Alro <> Ajeenkya call, 20 Dec 2026
//   review = written testimonial screenshots in his Drive, quoted word for word
//   doc    = "My Quotes" doc in his Drive
//   notes  = his WhatsApp feedback, 26 Dec 2026
//
// Kept off the site at his request: refunds, discounts, and how many active clients follow through.

export const coachName = "Ajeenkya Patwordhan";
export const brand = "Coach Ajeenkya";
// His handle, set as one word: first part white, second part in the accent colour
export const wordmark = ["Coach", "Ajeenkya"] as const;

// ---------------------------------------------------------------- Colours
// Three looks to choose from, each in dark and light. Values are in app/globals.css.
// Once Ajeenkya picks one: set it as default here and turn the picker off. Dark/light stays.
export const looks = [
  { id: "cobalt", label: "Cobalt", swatch: "#3262ff" },
  { id: "volt", label: "Volt", swatch: "#d2ff3c" },
  { id: "titanium", label: "Titanium", swatch: "#dfe3e8" },
] as const;
export const defaultLook = { look: "cobalt", mode: "dark" } as const;
export const showLookPicker = true;

export const nav = [
  { label: "Results", href: "/#results" },
  { label: "Coach", href: "/#coach" },
  { label: "How it works", href: "/#how" },
  { label: "Plans", href: "/#plans" },
  { label: "FAQ", href: "/#faq" },
] as const;

// Fill these in when Ajeenkya sends them. An empty social is hidden. Until the
// Calendly link is in, "Book a free call" opens WhatsApp with the request already typed.
export const contact = {
  bookingUrl: "", // his Calendly link
  whatsapp: "919833790586", // digits only with country code
  whatsappText: "Hi Ajeenkya, I saw your website and want to know more about coaching.",
  instagram: "https://www.instagram.com/coachajeenkya/",
  x: "",
};

export const wa = (text: string) =>
  contact.whatsapp ? `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}` : "";

export const whatsappHref = wa(contact.whatsappText);
export const planHref = (weeks: number) =>
  wa(`Hi Ajeenkya, I saw your website and I’m interested in the ${weeks} week plan. Can we get on a free call?`);
export const bookingHref = contact.bookingUrl || wa("Hi Ajeenkya, I saw your website and want to book a free call.");

export const socials = [
  { label: "Instagram", href: contact.instagram },
  { label: "X", href: contact.x },
].filter((s) => s.href);

// ---------------------------------------------------------------- Hero

export const hero = {
  lines: ["Their transformation.", "Your turn."],
  text: "Ajeenkya Patwordhan has coached 350+ people online, from first-timers to clients close to 70. You get a plan that fits your day, and a video call with him every week.",
};

export const heroClients = [
  { name: "Rishi Arora", image: "/images/clients/rishi-cover.jpg", position: "40% 0%" },
  { name: "Pallavi Pande", image: "/images/clients/pallavi-cover.jpg", position: "50% 0%" },
  { name: "Tushar Thakre", image: "/images/clients/tushar-cover.jpg", position: "63% 0%" },
];

// ---------------------------------------------------------------- The coach (call, notes and his doc)

export const coach = {
  title: "350+ people trained with me. I was my first client.",
  role: "Online nutrition and fitness coach",
  text: "I don’t sell shortcuts. I’ve done the diet, the training and the stage myself, so I know what I’m asking you to do.",
  portrait: "/images/portfolio/gym-bw.jpg",
  before: "/images/coach/before.jpg",
  after: "/images/coach/after.jpg",
  record: [
    { value: "350+", label: "people coached online" },
    { value: "40+", label: "client transformations" },
    { value: "ICN", label: "competitor in natural bodybuilding, fitness model category" },
    { value: "Any age", label: "from first-timers to clients close to 70" },
  ],
};

// ---------------------------------------------------------------- Results

export const resultsIntro = {
  title: "They didn’t start fit either",
  text: "Injured, no kitchen to cook in, a year and a half of gym with little to show for it. This is where they got to.",
};

export type Story = {
  name?: string;
  result?: string; // the headline number or moment
  text?: string;
  quote?: string; // the client's own words, from their written review
  angles: { label: string; src: string }[];
};

const shots = (id: string, ...labels: string[]) =>
  labels.map((label) => ({ label, src: `/images/stories/${id}-${label.toLowerCase()}.jpg` }));

// Told big. To move someone up from the wall, cut them from `wall` and add a result or a quote.
export const stories: Story[] = [
  {
    // review + doc
    name: "Pallavi Pande",
    result: "Injured, then on stage",
    text: "She competed at ICN Mumbai Majestic, 2026.",
    quote:
      "Training around your injury is not easy but with Ajeenkya to push me and motivate me, I feel much more confident of my progress!",
    angles: shots("pallavi", "Front"),
  },
  {
    name: "Dharaneesh",
    result: "75 kg to 60 kg",
    text: "15 kg down. See him from the front, the side and the back.",
    angles: shots("dharaneesh", "Front", "Side", "Back"),
  },
  {
    name: "Rishi Arora",
    result: "Phone photo to photo shoot",
    text: "He finished it with a professional portfolio of his own.",
    angles: shots("rishi", "Front", "Side"),
  },
  {
    name: "Shreyas Mody",
    result: "The science, and the work",
    quote:
      "Loved everything about our coaching so far. Understanding the science behind the body transformation & working towards it without compromising on any other aspects of life.",
    angles: shots("shreyas", "Front", "Side"),
  },
  {
    name: "Rina Mody",
    result: "Stronger in two months",
    quote:
      "With the right balance of structured workouts and proper diet guidance, I’ve seen great improvements in my strength and endurance.",
    angles: shots("rina", "Front", "Side"),
  },
];

// Everyone else. No name yet = Ajeenkya still has to tell us who it is.
export const wall: Story[] = [
  { name: "Aditya", angles: shots("aditya", "Front", "Side") },
  { name: "Ganesh", angles: shots("ganesh", "Front") },
  { name: "Aditi", angles: shots("aditi", "Side", "Front") },
  { name: "Ankit", angles: shots("ankit", "Front", "Side") },
  { name: "Nady", angles: shots("nady", "Front") },
  { angles: shots("client-a", "Side", "Front") },
  { name: "Hemanth", angles: shots("hemanth", "Side", "Front") },
  { angles: shots("client-c", "Front") },
  { angles: shots("client-b", "Front", "Side") },
  { name: "Shamika", angles: shots("shamika", "Front") },
];

// doc: his lines, set over his own photos between the transformations and the offer
export const quotes = {
  athlete: "If you want to look like an athlete, start treating yourself like one.",
  become: "To become the person you want to be, you must destroy the person you are.",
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
  { file: "VID-20261211-WA0031", length: "1:14", drive: "1mQCg6Ytr6dhMqPIET3ePYJazNVc9_GHl" },
  { file: "VID-20261222-WA0039", length: "1:17", drive: "1FLLJ0MgI1kCa8ByYszWoTpkQ82OKWTQc" },
  { file: "VID-20261222-WA0008", length: "1:51", drive: "1oUjR7_SwszlY-J-Qzv3dGIYrFWcIVzbW" },
  { file: "VID-20260825-WA0036", length: "1:57", drive: "1CAR8VdO3VsbcQa6DqX4mKbukbHP-mrd2" },
  { file: "VID-20261215-WA0053", length: "1:27", drive: "1o-ii--oCH6eHmzGoPdQvSR1VIuERDFSd" },
  { file: "VID-20261218-WA0056", length: "1:16", drive: "1yqWAMczhxM7Qfo7n3rLII4Jf83fxs_o1" },
  { file: "VID-20261126-WA0018", length: "2:14", drive: "1PFbVg9CuHymcnjibR3pe_Nb1FUfTCPVV" },
  { file: "VID-20261222-WA0059", length: "2:07", drive: "1X3P1vgiVoV6WuhZi9yiPibuvCVR4c1VF" },
  { file: "VID-20260917-WA0016", length: "1:40", drive: "1km32i3Pd5Y7ymPyINbYY0C7BTYfzY7kU" },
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
    title: "Skilled Nutrition Coach",
    quote:
      "What sets Ajeenkya Patwordhan apart is his holistic approach towards healthy lifestyle. He explains nutritional concepts in a easy way to understand.",
    name: "Dr Shamika",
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

export const steps: {
  tab: string;
  number: string;
  title: string;
  text: string;
  listTitle: string;
  note?: string;
  list: string[];
  image: string;
  position?: string;
}[] = [
  {
    tab: "Free call",
    number: "Step 1",
    title: "We talk first",
    text: "I ask your height, your weight and what you want. Then I tell you how long it will really take.",
    listTitle: "Honest timelines",
    note: "I don’t make fake commitments or promises.",
    list: [],
    image: "/images/portfolio/studio-lift.jpg",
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
    ],
    image: "/images/clients/tushar-3.jpg",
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
      "Help with sleep, stress and habits",
    ],
    image: "/images/portfolio/beach-flex.jpg",
    position: "50% 45%",
  },
];

// ---------------------------------------------------------------- Why a coach (call)

export const compare = {
  title: "ChatGPT can write you a diet. It can’t get you to follow it.",
  them: "A diet chart or ChatGPT",
  me: "Coaching with me",
  rows: [
    ["Your plan", "A basic one", "Built around your food, your gym and your day"],
    ["If you go quiet", "Nothing happens", "I message you"],
    ["If progress stops", "You work it out", "We fix it on your next video call"],
    ["Trips and weddings", "The same plan", "We plan for them before they happen"],
    ["After it ends", "You’re on your own", "You stay in the members’ community for life"],
  ],
};

// ---------------------------------------------------------------- Two approaches (notes)

export const paces = [
  {
    title: "Weigh your food",
    result: "Faster results",
    text: "You know exactly what you’re eating, so we know exactly what to change.",
    seconds: 2.2,
  },
  {
    title: "Portion control",
    result: "Slower results",
    text: "No weighing scale. You eat sensible portions, and we give it more time.",
    seconds: 6,
  },
];

// ---------------------------------------------------------------- Who it's for (call)

export const fit = {
  yes: [
    "You can commit to at least 16 weeks",
    "You’re ready to watch what you eat",
    "You want someone to answer to every week",
    "You’d like the honest timeline, even if it’s slow",
    "You’re any age and any level",
  ],
  no: [
    "You want to lose 10 kg in two months",
    "You need a six-pack for a wedding in one month",
    "You want to try it for a month",
    "You don’t want to change how you eat",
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
    text: "For the big goals. If you have 20 kg to lose, this is the one. It’s also the lowest price per week.",
  },
];

export const included = [
  "Personal diet plan",
  "Personal workout plan",
  "30-minute video call every week",
  "WhatsApp access to me",
  "Help with sleep, stress and habits",
  "Members’ community, for life",
];

// The app his plans run on. The logo comes straight from Coachivaa's own site.
export const app = {
  name: "Coachivaa",
  href: "https://coachivaa.com",
  logoOnDark: "https://coachivaa.com/brand/lockup-light.png",
  logoOnLight: "https://coachivaa.com/brand/lockup-dark.png",
  text: "Your diet, your workouts and your progress, in one app.",
  link: "See the app",
};

// notes: people should register this first, and it holds before and after the plan
export const community = {
  title: "Members’ community",
  lines: ["We push each other", "daily. For life."],
  text: "You’re in from day one, and you stay in after your plan ends.",
};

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

// ---------------------------------------------------------------- Walk the talk (notes + his portfolio folder)

export const walk = {
  title: "I believe in walk the talk",
  description: "I won’t ask you to do anything I don’t do myself.",
};

// The show reel inside "Walk the talk"
export const reels: { title: string; poster: string; drive?: string; instagram?: string }[] = [
  { title: "My ICN show", poster: "/images/coach/icn-stage.jpg", drive: "1G3WNYBcRD6nJGGK7JRn8BUtXAcLwh4wj" },
];

// ---------------------------------------------------------------- FAQ (questions he answers in DMs)

// ---------------------------------------------------------------- Reels (from @coachajeenkya, views as of 29 Dec 2026)

export const reelsSection = {
  title: "What I teach for free",
  description: "Diet myths, training and real client results, on Instagram at @coachajeenkya.",
  follow: "Follow me on Instagram",
};

// id is the code after /reel/ in the Instagram link. The cover goes in public/images/reels.
// outside: true when Instagram won't play it on other sites, so the card opens Instagram instead.
export const igReels: { id: string; title: string; cover: string; views?: string; outside?: boolean }[] = [
  { id: "Dg44fcmBi4e", title: "Are rice and roti the problem?", cover: "rice-roti" },
  { id: "DhACJW-ocQ8", title: "Food labels are fooling you", cover: "food-labels" },
  { id: "Dgh0dBkOwWp", title: "Can you eat after 7 pm?", cover: "after-7pm" },
  { id: "Dgpapkiogpf", title: "Do 100 crunches burn belly fat?", cover: "crunches" },
  { id: "DV51SvpCMl3", title: "My own nine months", cover: "nine-months", views: "1.2M views" },
  { id: "DXWrbeDiXI_", title: "Rishi built muscle as a vegetarian", cover: "rishi", views: "11.2K views", outside: true },
  { id: "DgsBIdioPXq", title: "Pallavi, 43, a mom and a teacher", cover: "pallavi", outside: true },
];

export const faqAsk = {
  title: "What people ask me",
  hint: "Tap a question and I’ll answer it, the way I do on our weekly call.",
  hintPhone: "Don’t see your question? I’ll reply myself.",
  button: "Ask me on WhatsApp",
  message: "Hi Ajeenkya, I saw your website and I have a question.",
  image: "/images/coach/call-frame.jpg", // a frame from his supplements reel
  name: "Ajeenkya",
  call: "Your weekly call, 30 minutes",
};

// `short` is what shows on phones, where the questions sit in a row
export const faqs = [
  {
    q: "How fast will I see results?",
    short: "How fast will I see results?",
    a: "It depends on where you start and how closely you follow the plan. I’ll give you an honest timeline on the call, and I won’t promise something I can’t deliver.",
  },
  {
    q: "Can I join for just one month?",
    short: "Can I join for one month?",
    a: "No. 16 weeks is the minimum, because one month isn’t enough to change anything.",
  },
  {
    q: "Do I have to weigh and track my food?",
    short: "Do I have to weigh my food?",
    a: "It’s your choice. If you weigh your food, you get faster results. If you only do portion control, it still works, but slower. Weighing takes about five minutes the night before, and I’ll show you how.",
  },
  {
    q: "I’m vegetarian. Will this work?",
    short: "I’m vegetarian. Will it work?",
    a: "Yes. I’ve coached vegetarian and vegan clients. One of them deadlifts 120 kg.",
  },
  {
    q: "What if I travel or have a wedding to go to?",
    short: "What if I travel?",
    a: "Tell me before it happens. We plan what you can and can’t do that week, and the timeline I give you already leaves room for it.",
  },
  {
    q: "How do the weekly calls work?",
    short: "How do weekly calls work?",
    a: "You book a slot on my calendar and we talk for 30 minutes on video. We go through your progress, what happened that week and what to change. Between calls, I’m on WhatsApp.",
  },
  {
    q: "What happens when my plan ends?",
    short: "What happens after my plan?",
    a: "You stay in the members’ community, where we push each other daily, for life. You’ll see everyone’s gym check-ins, my own meals and my training videos.",
  },
];

// ---------------------------------------------------------------- Closing (doc) and the start form

export const closing = {
  title: "Why wait until tomorrow when we can start today?",
  text: "Answer three things. Your message to me writes itself, and the first call is free.",
  image: "/images/portfolio/hoodie-clean.jpg",
};

export const startForm = [
  { key: "goal", ask: "What do you want?", options: ["Lose fat", "Build muscle", "Get stage or shoot ready", "Feel fitter"] },
  { key: "place", ask: "Where do you train?", options: ["Full gym", "Society gym", "At home", "I don’t train yet"] },
  { key: "time", ask: "How long can you give it?", options: ["16 weeks", "24 weeks", "52 weeks", "Not sure yet"] },
] as const;
