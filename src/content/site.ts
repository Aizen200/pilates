// All editable site copy lives here. Replace every value marked TODO
// with your studio's real details before going live.

const IMG = (id: string) => `https://framerusercontent.com/images/${id}`;

export const site = {
  name: "MIOR Pilates",
  shortName: "MP",
  phone: "+91 91367 50569",
  whatsapp: "919136750569", // digits only, with country code
  email: "hello@example.com", // TODO
  instagram: "https://instagram.com/", // TODO
  address: [
    "Mahavir Majesty, 31 & 32, 3rd Floor",
    "MG Road, Opposite Jain Mandir, Near Achija Restaurant",
    "Kandivali West, Mumbai 400067",
  ],
  hours: [
    { days: "Monday to Saturday", time: "7 AM to 1 PM, 4 PM to 10 PM" },
    { days: "Sunday", time: "Closed" },
  ],
  // TODO: swap for the "Embed a map" URL from the studio's Google Business Profile once it's live
  mapEmbed: "https://www.google.com/maps?q=Mahavir+Majesty,+MG+Road,+Kandivali+West,+Mumbai+400067&output=embed",
  mapLink: "https://maps.google.com/?q=Mahavir+Majesty,+MG+Road,+Kandivali+West,+Mumbai+400067",
};

export const nav = [
  { label: "Why Pilates", href: "#why-pilates" },
  { label: "Who Can Join", href: "#who-can-join" },
  { label: "Our Studio", href: "#why-us" },
  { label: "Your First Session", href: "#first-session" },
  { label: "FAQs", href: "#faqs" },
  { label: "Location", href: "#location" },
];

export const hero = {
  title: "Your first Pilates class is on us",
  body: "An elevated Pilates experience, curated for small groups. Begin with a complimentary session - feel the difference before you commit.",
  image: IMG("JVzWYg70jasEz1rT1CjVxGWzk.jpg"),
  stats: [
    { value: "5", label: "people per class" },
    { value: "50 min", label: "per session" },
    { value: "₹0", label: "for your first free class" },
  ],
};

export const whyPilates = {
  title: "What Pilates Changes In You?",
  body: "Slow, intentional movement that builds the deep strength that holds you upright. Pilates is not a quick fix. It’s a practice that asks for commitment, and gives it back in how you move and feel.",
  image: IMG("FYgJir1UjQdZFY08tj1tKTXqdk.jpg"),
};

export const benefits = [
  {
    title: "A stronger core",
    body: "We help you train your deep core and back muscles, so lifting, bending and carrying feel lighter.",
  },
  {
    title: "Better posture",
    body: "Long hours droop your shoulders. We build strength in the muscles that gently pull them back into place.",
  },
  {
    title: "More flexible hips and hamstrings",
    body: "We guide you through a full range of movement, so stiffness eases off week by week.",
  },
  {
    title: "Relief for your back",
    body: "If a sore lower back brought you here, you're not alone. Building a stronger core helps take the pressure off it, so everyday movement feels easier.",
  },
  {
    title: "Strength without heavy weights",
    body: "The reformer uses springs for resistance, so you get stronger without lifting anything heavy.",
  },
  {
    title: "A calmer head",
    body: "You have to focus on your breathing and control. Most people leave feeling less wound up.",
  },
];

export const audiences = [
  { label: "Teens", ages: "14 to 19", body: "Stand taller, move stronger, and feel more confident in your body - in sport and in everyday life." },
  { label: "Adults", ages: "20 to 45", body: "Build real strength, tone up, and release a full day of sitting." },
  { label: "Midlife", ages: "45 to 60", body: "Joint-friendly strength, steadier balance, and movement that feels easier every day." },
  { label: "Senior Citizens", ages: "60 and up", body: "Gentle, supported movement to keep you balanced, steady, and confident on your feet." },
];

export const audienceNotes = [
  "New to Pilates? That's exactly where everyone starts.",
  "Every move has a gentler option and a stronger option, so it meets you at your level.",
  "Pregnant, postnatal, or healing from an existing injury? Just let us know and we'll adapt the class for you.",
];

export const usps = [
  {
    title: "Your first class is on us",
    body: "Experience a full session for ₹0 before you decide anything. No payment, no pressure to join.",
  },
  {
    title: "Only five per class",
    body: "Small enough for your instructor to watch every rep and guide you as you go.",
  },
  {
    title: "Complete studio setup",
    body: "Studio-grade reformers, chairs and props - not just mats on the floor.",
  },
  {
    title: "Classes built around you",
    body: "We understand your goals and any injuries, then plan each class around them.",
  },
  {
    title: "Timings that fit your day",
    body: "Classes from 7 AM to 1 PM and 4 PM to 10 PM - come before work, or unwind after it.",
  },
  {
    title: "Spotless and comfortable",
    body: "Equipment is cleaned after every class, in a cool, air-conditioned studio.",
  },
];

export const firstSession = {
  intro: [
    "Welcome to your first class at MIOR! This session is designed to help you understand the basics, get comfortable with the movements, and learn how to use the equipment safely.",
    "Please let your instructor know it’s your first class, so they can guide you personally, adjust the exercises for you, and make sure you have the best experience.",
    "Just come as you are, wear something comfortable, and carry your water bottle - we’ll take care of the rest.",
  ],
  // TODO: swap for a real studio photo (instructor smiling / studio welcome) once the client shares one
  image: IMG("rlg4Zhse3R9I9sJGOkdmGjw87c.jpg"),
  stepsTitle: "Before your first class - arrive 10 minutes early",
  steps: [
    {
      title: "A quick chat",
      body: "Your instructor will ask about your goals, how active you are, and any injuries.",
    },
    {
      title: "Getting to know the reformer",
      body: "We’ll show you how the springs, footbar and straps work, and how to get on and off safely.",
    },
    {
      title: "The class",
      body: "Beginner-friendly movements at your own pace. Your instructor will help with your form and offer easier options whenever you need them.",
    },
    {
      title: "Feedback",
      body: "We’ll ask how you felt, share what we noticed, and answer any questions you have. No pressure to sign up for anything.",
    },
  ],
  bring: ["Fitted, comfortable workout clothes", "Grip socks - available at the studio too", "A water bottle", "Come on a light stomach - avoid a heavy meal just before class"],
};

// TODO: replace with real client reviews and photos (with their permission).
export const testimonials = [
  {
    name: "Priya S.",
    detail: "Member for 8 months",
    quote: "I'd had lower back pain for two years. Three months in, it's mostly gone. They're very careful about form.",
    image: IMG("kPWMXRaqhCi2yYVJAxDR1Tba5I.jpg"),
  },
  {
    name: "Rohan M.",
    detail: "Runner, member for a year",
    quote: "Started for my running. I've stayed because with only six people in the room, you actually get coached.",
    image: IMG("1SnGPi3imaSM45fOQJvitaJEJjQ.jpg"),
  },
  {
    name: "Anjali D.",
    detail: "Joined after the free trial",
    quote: "Honestly I was scared of the machine. The first class was slow and patient, which really helped.",
    image: IMG("JjFwp9XxuWHjfMdKtiJG0OehhCE.jpg"),
  },
  {
    name: "Meera K.",
    detail: "Postnatal member",
    quote: "After my delivery they changed nearly every exercise for me. I feel stronger now than before.",
    image: IMG("Hh0k5U1fffzOrEa4Jco7DUOgg6M.jpg"),
  },
  {
    name: "Vikram T.",
    detail: "Member for 6 months",
    quote: "I sit at a laptop ten hours a day. My shoulders don't ache like they used to.",
    image: IMG("L9Bex0BOFwwFOZCEN6lKcATgv4M.jpg"),
  },
  {
    name: "Sneha R.",
    detail: "Member for 4 months",
    quote: "They remember your name and which knee is the bad one. Small thing, but it matters.",
    image: IMG("bROiFl1qlsEBZEgXAWrv73rcFE4.jpg"),
  },
];

export const policies = {
  refunds: {
    title: "Refunds and transfers",
    paragraphs: [
      "Once a payment is made, cancellation and refund are not permitted as your slot is reserved exclusively for you. However, in case of unavoidable circumstances, you may transfer your remaining membership to a friend by contacting MIOR. The transfer will be valid only after approval from our team, and the new member must agree to our terms and policies.",
      "This policy may be updated from time to time as per MIOR's policy upgrades.",
    ],
  },
  classCancellation: {
    title: "Class cancellations",
    body: "You can cancel your booked class as per your membership plan. Your remaining cancellation limit will always be visible in the app under your membership.",
    allowance: [
      { plan: "12 Sessions", cancellations: "1 cancellation" },
      { plan: "24 Sessions", cancellations: "2 cancellations" },
      { plan: "36 Sessions", cancellations: "4 cancellations" },
    ],
    note: "Once your cancellation limit is used, further cancellations will not be permitted.",
  },
};

// An answer is one paragraph, or a list of blocks: a string is a paragraph, a nested array is a bullet list.
// Wrap text in **double asterisks** to make it bold.
export const faqs: { q: string; a: string | (string | string[])[] }[] = [
  {
    q: "Is the trial class really free?",
    a: "Yes - your first session is complimentary with our launch offer, with no obligation to buy a package afterwards.",
  },
  {
    q: "I've never done Pilates. Can I still join?",
    a: "Yes. Pilates is beginner-friendly, you don't need to be an expert or flexible to start. Everyone starts from scratch, and your first session includes a full walkthrough of the reformer, with an easier option for every exercise.",
  },
  {
    q: "What's the difference between mat, reformer, and tower reformer Pilates?",
    a: [
      "Mat Pilates uses your own body weight on the floor.",
      "Reformer Pilates uses a sliding carriage with springs that can add resistance or give you support - which is why many people find it easier to start on.",
      "Tower Reformer is a reformer with a vertical tower attached. The extra springs from above and the sides give you more support, more variety, and more ways to target specific muscles.",
    ],
  },
  {
    q: "I've got a back problem or an existing injury. Is Pilates safe?",
    a: "Pilates is often recommended for back care and injury recovery, but please mention any existing injury or condition in the form. For anything serious, please check with your doctor first, and we'll adapt the session for you.",
  },
  {
    q: "How often should I come?",
    a: "Three times a week works best. You should start to feel a difference in your posture and core strength within 8 weeks.",
  },
  {
    q: "What should I wear?",
    a: "Fitted, comfortable workout clothes and grip socks. Please avoid loose clothing, as it can catch in the springs.",
  },
  {
    q: "How long is my pack valid?",
    a: [
      "With our launch offer, you get extended validity:",
      ["12 sessions — valid for 1.5 months", "24 sessions — valid for 3 months", "36 sessions - valid for 4 months"],
      "A single session is valid on booking.",
    ],
  },
  {
    q: "Can I cancel, transfer my membership or get a refund?",
    a: "Once a payment is made, cancellation and refund are not permitted as your slot is reserved exclusively for you. However, in case of unavoidable circumstances, you may transfer your remaining membership to a friend by contacting MIOR. The transfer will be valid only after approval from our team, and the new member must agree to our terms and policies.",
  },
  {
    q: "Can I cancel a class?",
    a: [
      "You can cancel a booked class up to your plan's limit",
      "**Cancellation Allowance:**",
      [
        "**12 Sessions Plan:** 1 Cancellation",
        "**24 Sessions Plan:** 2 Cancellations",
        "**36 Sessions Plan:** 4 Cancellations",
        "**144 Sessions Plan:** 8 Cancellations",
      ],
      "Once your cancellation limit is used, further cancellations will not be permitted.",
    ],
  },
  {
    q: "Can I do it while pregnant?",
    a: "Yes. For your comfort and safety, pregnancy sessions are conducted as private sessions, with modifications to some exercises. Let us know your trimester and what your doctor has advised when you book. Private sessions are charged differently - contact MIOR for details.",
  },
];

export const finalCta = {
  title: "Book your free class",
  body: "Leave your number and we'll call you within a day to find a time that works.",
  image: IMG("z8zgCYJceHjHXK43Sk1QvcFdWlI.jpg"),
};

export const timeSlots = ["Morning (7 AM to 1 PM)", "Evening (4 to 10 PM)"];
