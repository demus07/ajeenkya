// All copy and data for the site, mirrored from the Progrex template.
// Edit here; components only handle layout and motion.

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#service" },
  { label: "About", href: "/about" },
  { label: "Pricing", href: "/#pricing" },
] as const;

export const footerPages = [...nav, { label: "Contact", href: "/contact" }] as const;

export const contact = {
  phone: "+714-251-0456",
  phoneHref: "tel:+714-251-0456",
  email: "Info@progrex.com",
  emailHref: "mailto:Info@progrex.com",
  location: "Los Angeles, California",
  credit: "© 2026 — Progrex. Created by Mickael Zimmer",
  reviewsHref: "https://www.trustpilot.com",
  // Cal.com event shown on /contact. Replace with your own "username/event".
  calLink: "rick/get-rick-rolled",
};

export const socials = [
  { label: "Instagram", href: "https://www.instagram.com" },
  { label: "Facebook", href: "https://www.facebook.com" },
  { label: "X", href: "https://x.com" },
] as const;

export const reviewAvatars = [
  "/images/home/avatar-1.jpg",
  "/images/home/avatar-2.jpg",
  "/images/home/avatar-3.jpg",
];

export type ServiceSlug = "1-1-coaching" | "group-coaching" | "online-coaching";

export const services: {
  slug: ServiceSlug;
  title: string;
  tagline: string;
  image: string;
}[] = [
  {
    slug: "1-1-coaching",
    title: "1:1 Coaching",
    tagline: "Fully personalized training built around you.",
    image: "/images/services/1-1-coaching.png",
  },
  {
    slug: "group-coaching",
    title: "Group coaching",
    tagline: "Train together. Progress stronger, every week.",
    image: "/images/services/group-coaching.jpg",
  },
  {
    slug: "online-coaching",
    title: "Online coaching",
    tagline: "Flexible coaching you can follow anywhere.",
    image: "/images/services/online-coaching.jpg",
  },
];

export const coach = {
  name: "Brian Kenneth",
  image: "/images/home/coach.png",
  quote:
    "I help individuals build strength, improve body composition, and stay consistent with a clear, structured approach. My coaching is designed for those who want real, sustainable results without overcomplicating their routine.",
  stats: [
    { value: 120, suffix: "+", label: "Clients coached" },
    { value: 5, suffix: "+", label: "Years of experience" },
    { value: 250, suffix: "+", label: "Programs delivered" },
  ],
};

export const steps = [
  {
    tab: "Step 1",
    number: "01",
    title: "Assessment & goal setting",
    text: "We start by understanding your current level, goals, and lifestyle to build a plan tailored to you.",
    listTitle: "What we focus on",
    list: [
      "Understanding your current level",
      "Defining clear and realistic goals",
      "Identifying habits and limitations",
      "Building a structured starting plan",
    ],
    image: "/images/steps/step-1.jpg",
  },
  {
    tab: "Step 2",
    number: "02",
    title: "Personalized program",
    text: "Your training and nutrition plan is built around your schedule, level, and goals.",
    listTitle: "What you get",
    list: [
      "Fully personalized training plan",
      "Nutrition guidance adapted to you",
      "Weekly check-ins and adjustments",
      "Direct messaging support",
    ],
    image: "/images/steps/step-2.png",
  },
  {
    tab: "Step 3",
    number: "03",
    title: "Progress tracking",
    text: "We track your results and adjust your plan to maximize long-term progress.",
    listTitle: "How we track progress",
    list: [
      "Performance and strength tracking",
      "Regular progress updates",
      "Plan adjustments based on results",
      "Long-term consistency system",
    ],
    image: "/images/steps/step-3.png",
  },
];

export type Stat = { sign: "+" | "-"; value: number; unit: string; label: string };

export const transformations: {
  name: string;
  duration: string;
  objective: string;
  quote: string;
  before: string;
  after: string;
  stats: [Stat, Stat];
}[] = [
  {
    name: "Daniel Moreau",
    duration: "1 month transformation",
    objective:
      "Daniel aimed to build lean muscle and finally see visible definition after years of inconsistent training.",
    quote:
      "For the first time, I felt like I had a clear roadmap. The program pushed me hard but in a smart way. The results came steadily, and I actually enjoyed the process.",
    before: "/images/transform/daniel-before.jpg",
    after: "/images/transform/daniel-after.png",
    stats: [
      { sign: "+", value: 11, unit: "kg", label: "Muscle gained" },
      { sign: "+", value: 4, unit: "cm", label: "Chest size" },
    ],
  },
  {
    name: "Marc Alvarez",
    duration: "18 months transformation",
    objective: "Marc wanted to lose fat and regain confidence while building sustainable habits.",
    quote:
      "The structure and accountability changed everything for me. I didn’t just lose weight, I built discipline. The weekly adjustments kept me progressing without feeling overwhelmed.",
    before: "/images/transform/marc-before.jpg",
    after: "/images/transform/marc-after.png",
    stats: [
      { sign: "-", value: 26, unit: "kg", label: "Weight loss" },
      { sign: "-", value: 16, unit: "%", label: "Body fat" },
    ],
  },
  {
    name: "Julien Lefevre",
    duration: "15 months transformation",
    objective:
      "Julien’s goal was to get leaner and feel confident again without sacrificing his busy schedule.",
    quote:
      "What I appreciated most was the realistic approach. No extreme dieting, no burnout. Just smart coaching, consistency, and visible progress week after week.",
    before: "/images/transform/julien-before.jpg",
    after: "/images/transform/julien-after.png",
    stats: [
      { sign: "-", value: 27, unit: "kg", label: "Weight loss" },
      { sign: "+", value: 24, unit: "kg", label: "Muscle gained" },
    ],
  },
  {
    name: "Ethan Walker",
    duration: "7 months transformation",
    objective: "Ethan wanted to increase strength and break through a long training plateau.",
    quote:
      "I had been stuck for years. The personalized programming and nutrition guidance took my performance to another level. Stronger, leaner, more focused.",
    before: "/images/transform/ethan-before.jpg",
    after: "/images/transform/ethan-after.png",
    stats: [
      { sign: "+", value: 25, unit: "%", label: "Strength increase" },
      { sign: "+", value: 12, unit: "kg", label: "Bench press" },
    ],
  },
];

export type Testimonial = { quote: string; name: string; role: string; avatar: string };

export const homeTestimonials: Testimonial[] = [
  {
    quote:
      "“The structure made everything simple. I stopped overthinking and finally stayed consistent for the first time.”",
    name: "Jade Turner",
    role: "Software Engineer",
    avatar: "/images/testimonials/jade-turner.jpg",
  },
  {
    quote:
      "“I gained strength every week and started seeing real changes in my physique after just a few weeks.”",
    name: "Lucas Martin",
    role: "Marketing Manager",
    avatar: "/images/testimonials/lucas-martin.jpg",
  },
  {
    quote:
      "“The accountability was a game changer. Having someone track my progress kept me locked in.”",
    name: "Sofia Walker",
    role: "Entrepreneur",
    avatar: "/images/testimonials/sofia-walker.jpg",
  },
  {
    quote:
      "“I lost weight without feeling restricted. The plan was clear, realistic, and easy to follow.”",
    name: "David Lopez",
    role: "Sales Representative",
    avatar: "/images/testimonials/david-lopez.jpg",
  },
  {
    quote:
      "“Everything was personalized. It felt like the program was built specifically for my lifestyle.”",
    name: "Maeva Brooks",
    role: "Student",
    avatar: "/images/testimonials/maeva-brooks.jpg",
  },
  {
    quote:
      "“I finally understood how to train properly. My strength and confidence improved at the same time.”",
    name: "Ryan Mitchell",
    role: "Fitness Enthusiast",
    avatar: "/images/testimonials/ryan-mitchell.jpg",
  },
];

export const plans = [
  {
    name: "Essential",
    monthly: 60,
    yearly: 48,
    popular: false,
    cta: "Start Essential",
    description: "Everything you need to build a solid foundation and stay consistent.",
    features: ["Custom training program", "Monthly progress check-in", "Email support"],
  },
  {
    name: "Pro",
    monthly: 100,
    yearly: 80,
    popular: true,
    cta: "Start Pro",
    description: "Structured coaching with more guidance to accelerate your results.",
    features: [
      "Everything in Essential",
      "Bi-weekly progress check-ins",
      "Personalized nutrition guidance",
      "Form review (video feedback)",
    ],
  },
  {
    name: "Premium",
    monthly: 170,
    yearly: 136,
    popular: false,
    cta: "Start Premium",
    description: "Full coaching experience with maximum support and accountability.",
    features: [
      "Everything in Pro",
      "Weekly 1:1 coaching call",
      "Fully customized nutrition plan",
      "Direct messaging access",
      "Lifestyle and accountability coaching",
    ],
  },
];

export const faqs = [
  {
    q: "How do I get started?",
    a: "You can get started by choosing the coaching plan that fits your goals and filling out the application form. Once approved, we’ll begin building your personalized training program.",
  },
  {
    q: "Do I need prior training experience?",
    a: "No prior experience is required. Programs are designed for all levels, from complete beginners to advanced athletes.",
  },
  {
    q: "How long does it take to see results?",
    a: "Results vary depending on consistency and effort, but most clients begin to notice visible progress within the first 4–6 weeks.",
  },
  {
    q: "Is nutrition included in the coaching?",
    a: "Yes, depending on the plan. Pro includes personalized nutrition guidance, while Premium offers a fully customized nutrition plan. Essential focuses primarily on training.",
  },
  {
    q: "Can I train from home?",
    a: "Absolutely. Training programs can be adapted for home workouts or gym environments depending on your equipment and preferences.",
  },
  {
    q: "How often will we check in?",
    a: "Check-ins depend on your coaching plan. Some plans include monthly reviews, while premium plans include weekly coaching sessions.",
  },
  {
    q: "Can I upgrade my plan later?",
    a: "Yes, you can upgrade your coaching plan at any time if you need more support or want to accelerate your progress.",
  },
];

export const about = {
  hero: "/images/about/hero.jpg",
  statement:
    "Brian Kenneth helps individuals build strength, stay consistent, and achieve real, lasting results through a structured and personalized approach.",
  introImage: "/images/about/intro.jpg",
  results: {
    title: "Built for real results",
    text: "My coaching combines structured training, smart nutrition, and accountability to help you build strength and stay consistent over time.",
  },
  satisfaction: {
    value: 95,
    title: "client satisfaction",
    text: "Stay consistent and achieve measurable results with a clear, structured system.",
  },
  progress: {
    title: "Consistent progress",
    text: "Small improvements over time lead to real, lasting results.",
    bars: [18, 39, 23, 60, 46, 70],
  },
  experience: [
    { title: "Structured training", text: "Clear, progressive programs built for long-term results" },
    { title: "Nutrition guidance", text: "Simple and effective strategies adapted to your lifestyle" },
    { title: "Progress tracking", text: "Every step is measured and adjusted for continuous improvement" },
    { title: "Accountability system", text: "Stay consistent with regular check-ins and feedback" },
    { title: "Personalization", text: "Programs adapted to your goals, level, and schedule" },
    { title: "Sustainable results", text: "Built for long-term progress, not short-term fixes" },
  ],
  band: "/images/about/band.jpg",
  comparison: {
    traditional: [
      "Generic training programs",
      "Little to no personalization",
      "Limited follow-up",
      "No structured progression",
      "Results based on guesswork",
    ],
    mine: [
      "Fully personalized program",
      "Training adapted to your lifestyle",
      "Regular check-ins & adjustments",
      "Clear structure and progression",
      "Measurable, consistent results",
    ],
  },
  logos: [
    "/images/logos/logo-1.png",
    "/images/logos/logo-2.png",
    "/images/logos/logo-3.png",
    "/images/logos/logo-4.png",
    "/images/logos/logo-5.svg",
    "/images/logos/logo-6.svg",
    "/images/logos/logo-7.svg",
    "/images/logos/logo-8.png",
  ],
};

export const programOptions = ["1:1 Coaching", "Group coaching", "Online plan"];

export type ServiceDetail = {
  slug: ServiceSlug;
  title: string;
  hero: string;
  kicker: string;
  statement: string;
  detailImage: string;
  included: string[];
  audience: string[];
  process: { title: string; text: string }[];
  testimonials: Testimonial[];
  // The template links to these from the "Other ways to train" block
  others: ServiceSlug[];
};

export const serviceDetails: Record<ServiceSlug, ServiceDetail> = {
  "1-1-coaching": {
    slug: "1-1-coaching",
    title: "1:1 Coaching",
    hero: "/images/services/1-1-coaching.png",
    kicker: "Fully personalized training built around you.",
    statement:
      "A fully personalized coaching experience designed to help you build strength, stay consistent, and achieve measurable results.",
    detailImage: "/images/services/1-1-coaching-detail.jpg",
    included: [
      "Fully customized training program",
      "Personalized nutrition strategy",
      "Weekly progress check-ins",
      "Direct messaging support",
      "Form correction & performance feedback",
    ],
    audience: [
      "Individuals seeking maximum results",
      "Beginners who want close guidance",
      "Athletes preparing for competition",
      "Busy professionals needing structure",
    ],
    process: [
      {
        title: "Initial assessment",
        text: "We start with a full evaluation of your current level, goals, and lifestyle to build a program tailored specifically to you.",
      },
      {
        title: "Personalized program",
        text: "You receive a fully customized training and nutrition plan designed around your schedule, experience, and objectives.",
      },
      {
        title: "Ongoing coaching",
        text: "We track your progress, adjust your plan, and provide continuous feedback to keep you moving forward every week.",
      },
      {
        title: "Accountability & results",
        text: "You stay consistent with structured check-ins, clear guidance, and support to achieve long-term, sustainable results.",
      },
    ],
    testimonials: [
      {
        quote:
          "“The structure made everything simple. I finally stopped guessing and stayed consistent for the first time.”",
        name: "Jade Turner",
        role: "Software Engineer",
        avatar: "/images/testimonials/jade-turner-2.jpg",
      },
      {
        quote:
          "“Having direct feedback every week changed everything. I made more progress in a few months than in years training alone.”",
        name: "Lucas Martin",
        role: "Marketing Manager",
        avatar: "/images/testimonials/lucas-martin-2.jpg",
      },
      {
        quote:
          "“The program was fully tailored to me. It fit my schedule, my level, and helped me build real strength without overcomplicating things.”",
        name: "James Walker",
        role: "Entrepreneur",
        avatar: "/images/testimonials/james-walker.jpg",
      },
    ],
    others: ["group-coaching"],
  },
  "group-coaching": {
    slug: "group-coaching",
    title: "Group coaching",
    hero: "/images/services/group-coaching.jpg",
    kicker: "Train together. Progress stronger, every week.",
    statement:
      "Structured small-group training designed to combine professional guidance with the motivation and energy of a performance-driven community.",
    detailImage: "/images/services/group-coaching-detail.webp",
    included: [
      "Structured group training sessions",
      "Program adapted to group level",
      "Performance tracking",
      "Community accountability",
      "Coach supervision during sessions",
    ],
    audience: [
      "Team-oriented individuals",
      "Beginners wanting guided sessions",
      "Clients seeking motivation and structure",
      "Those seeking a more affordable option",
    ],
    process: [
      {
        title: "Initial onboarding",
        text: "You start with a quick onboarding to understand your level, goals, and how to get the most out of the program.",
      },
      {
        title: "Structured program",
        text: "Follow a clear training plan designed for group progression while still allowing individual adjustments.",
      },
      {
        title: "Group support",
        text: "Train alongside others, stay motivated, and benefit from shared progress and accountability.",
      },
      {
        title: "Weekly check-ins",
        text: "Regular updates and feedback to keep you on track and continuously improving.",
      },
    ],
    testimonials: [
      {
        quote:
          "“Training in a group kept me accountable. Seeing others progress pushed me to stay consistent every week.”",
        name: "Thibault Jose",
        role: "Student",
        avatar: "/images/testimonials/thibault-jose.jpg",
      },
      {
        quote:
          "“The structure was clear and easy to follow. I stayed consistent and made steady progress without overthinking.”",
        name: "Arthur benz",
        role: "Entrepreneur",
        avatar: "/images/testimonials/arthur-benz.jpg",
      },
      {
        quote:
          "“The group dynamic made a huge difference. It kept me motivated and helped me push through when I would normally stop.”",
        name: "Mickael Brown",
        role: "Entrepreneur",
        avatar: "/images/testimonials/mickael-brown.jpg",
      },
    ],
    others: ["1-1-coaching", "online-coaching"],
  },
  "online-coaching": {
    slug: "online-coaching",
    title: "Online coaching",
    hero: "/images/services/online-coaching.jpg",
    kicker: "Flexible coaching you can follow anywhere.",
    statement:
      "Expert programming designed to help you reach your goals efficiently. Train anywhere, anytime with a structured online plan and professional guidance. Get the support and strategy you need to progress consistently.",
    detailImage: "/images/services/online-coaching-detail.jpg",
    included: [
      "Custom training plan (updated monthly)",
      "Digital progress tracking",
      "Nutrition guidelines",
      "Video form review",
      "Email or app-based support",
    ],
    audience: [
      "Individuals training remotely",
      "Self-motivated clients",
      "People with busy schedules",
      "Clients outside the local area",
    ],
    process: [
      {
        title: "Initial setup",
        text: "We start by understanding your goals, current level, and lifestyle to build a program adapted to you.",
      },
      {
        title: "Personalized program",
        text: "Receive a structured training and nutrition plan you can follow anywhere, at your own pace.",
      },
      {
        title: "Ongoing support",
        text: "Stay connected with regular updates, feedback, and adjustments based on your progress.",
      },
      {
        title: "Progress tracking",
        text: "Track your results over time and continuously improve with a clear and structured system.",
      },
    ],
    testimonials: [
      {
        quote:
          "“Being able to follow the program from home made everything easier. I stayed consistent and finally saw real changes.”",
        name: "Emma Collins",
        role: "Graphic Designer",
        avatar: "/images/testimonials/emma-collins.jpg",
      },
      {
        quote:
          "“Even without being in person, the support was constant. The structure kept me on track and helped me build real discipline.”",
        name: "Daniel Brooks",
        role: "Software Engineer",
        avatar: "/images/testimonials/daniel-brooks.jpg",
      },
      {
        quote:
          "“The flexibility was exactly what I needed. I could train on my schedule and still make steady progress every week.”",
        name: "Sophia Martinez",
        role: "Nurse",
        avatar: "/images/testimonials/sophia-martinez.jpg",
      },
    ],
    others: ["group-coaching"],
  },
};
