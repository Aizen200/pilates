// All editable site copy lives here. Replace every value marked TODO
// with your studio's real details before going live.

const IMG = (id: string) => `https://framerusercontent.com/images/${id}`;

export const site = {
  name: "Mior Pilates",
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
    { days: "Sunday", time: "8 AM to 1 PM" },
  ],
  // TODO: swap for the "Embed a map" URL from the studio's Google Business Profile once it's live
  mapEmbed: "https://www.google.com/maps?q=Mahavir+Majesty,+MG+Road,+Kandivali+West,+Mumbai+400067&output=embed",
  mapLink: "https://maps.google.com/?q=Mahavir+Majesty,+MG+Road,+Kandivali+West,+Mumbai+400067",
};

export const nav = [
  { label: "Why Pilates", href: "#why-pilates" },
  { label: "Who can join", href: "#who-can-join" },
  { label: "Our studio", href: "#why-us" },
  { label: "First session", href: "#first-session" },
  { label: "FAQs", href: "#faqs" },
  { label: "Location", href: "#location" },
];

export const hero = {
  title: "Your first Pilates class is on us",
  body: "Reformer and mat classes in Kandivali West, in groups of six or fewer. Come in for one free session and see if it suits you.",
  image: IMG("JVzWYg70jasEz1rT1CjVxGWzk.jpg"),
  stats: [
    { value: "6", label: "people per class, max" },
    { value: "50 min", label: "per session" },
    { value: "₹0", label: "for your first class" },
  ],
};

export const whyPilates = {
  title: "What Pilates does for your body",
  body: "It's slow, controlled work that strengthens the muscles holding you upright. This is what people tend to notice in the first month or two.",
  image: IMG("FYgJir1UjQdZFY08tj1tKTXqdk.jpg"),
};

export const benefits = [
  {
    title: "A stronger core",
    body: "Your deep stomach and back muscles get trained properly, so lifting, bending and carrying feel easier.",
  },
  {
    title: "Better posture",
    body: "Long hours at a desk pull your shoulders forward. Pilates works the muscles that pull them back.",
  },
  {
    title: "Looser hips and hamstrings",
    body: "Each movement takes you through a full range, so the stiffness eases off week by week.",
  },
  {
    title: "Less back pain",
    body: "A lot of our members first came in for a sore lower back. A stronger core takes the load off it.",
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
  { label: "Teens", ages: "14 to 19", body: "Posture, sports conditioning and body awareness." },
  { label: "Adults", ages: "20 to 45", body: "Strength, tone and a break from sitting all day." },
  { label: "Midlife", ages: "45 to 60", body: "Joint-friendly strength, balance and mobility." },
  { label: "Seniors", ages: "60 and up", body: "Gentle, supported work for balance and confidence." },
];

export const audienceNotes = [
  "Never done Pilates? Neither had most of our members.",
  "Every exercise has an easier and a harder version.",
  "Pregnant, postnatal or recovering from an injury? Tell us and we'll adjust.",
];

export const usps = [
  {
    title: "A free first class",
    body: "Try a full session for ₹0 before you decide anything. No payment, no pressure to sign up.",
  },
  {
    title: "Six people per class",
    body: "Small enough that your instructor sees every rep and corrects you as you go.",
  },
  {
    title: "Proper reformer equipment",
    body: "Studio-grade reformers, chairs and props, not just mats on the floor.",
  },
  {
    title: "Classes that fit you",
    body: "We note your goals and any injuries, then plan each class around them.",
  },
  {
    title: "Early and late slots",
    body: "Classes from 7 AM to 1 PM and 4 PM to 10 PM, so you can come before work or after it.",
  },
  {
    title: "Clean and air-conditioned",
    body: "Equipment is wiped down after every class, and there's a changing area.",
  },
];

export const firstSession = {
  intro:
    "Welcome to your first class at MIOR! This session is designed to help you understand the basics, get comfortable with the movements, and learn how to use the equipment safely. Please let your instructor know that this is your first class today, so she can guide you personally, adjust the exercises for you, and ensure you have the best experience. Just come as you are, wear something comfortable, and carry your water bottle - we will take care of the rest.",
  // TODO: swap for a real studio photo (instructor smiling / studio welcome) once the client shares one
  image: IMG("rlg4Zhse3R9I9sJGOkdmGjw87c.jpg"),
  steps: [
    {
      time: "5 min",
      title: "A quick chat",
      body: "Get here 10 minutes early. Your instructor will ask about your goals, how active you are and any injuries.",
    },
    {
      time: "10 min",
      title: "Getting to know the reformer",
      body: "We show you how the springs, footbar and straps work, and how to get on and off safely.",
    },
    {
      time: "30 min",
      title: "The class",
      body: "Beginner movements at your own pace. Your instructor helps with your form and gives you easier options when you need them.",
    },
    {
      time: "5 min",
      title: "Feedback",
      body: "We tell you what we noticed and which class level suits you. You don't have to sign up for anything.",
    },
  ],
  bring: ["Fitted, comfortable workout clothes", "Grip socks (we sell them too)", "A water bottle", "No heavy meal just before"],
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

export const faqs = [
  {
    q: "Is the trial class really free?",
    a: "Yes. Your first session costs nothing, and you're not expected to buy a package afterwards.",
  },
  {
    q: "I've never done Pilates. Can I still join?",
    a: "Yes. Most of our members started as complete beginners. Your first session includes a full walkthrough of the reformer, and every exercise has an easier version.",
  },
  {
    q: "What's the difference between mat and reformer Pilates?",
    a: "Mat Pilates uses your own body weight on the floor. Reformer Pilates uses a sliding carriage with springs, which can add resistance or give you support. Beginners often find the reformer easier to start on.",
  },
  {
    q: "I've got a back problem or an injury. Is Pilates safe?",
    a: "Pilates is often recommended for back care, but please mention any injury or condition in the form. For anything serious, check with your doctor first and we'll adapt the session.",
  },
  {
    q: "How often should I come?",
    a: "Two or three times a week works best. Most people feel a difference in posture and core strength within four to six weeks.",
  },
  {
    q: "What should I wear?",
    a: "Fitted, comfortable workout clothes and grip socks. Loose clothing can catch in the springs.",
  },
  {
    q: "How long is my pack valid?",
    a: "12 sessions are valid for 1.5 months, 24 sessions for 3 months and 36 sessions for 4 months. A single class is valid on booking.",
  },
  {
    q: "Can I cancel a class or get a refund?",
    a: "You can cancel booked classes up to your plan's limit: 1 for 12 sessions, 2 for 24 and 4 for 36. Packs can't be refunded once paid, but in unavoidable circumstances you can transfer what's left to a friend with our team's approval.",
  },
  {
    q: "Can I do it while pregnant?",
    a: "Yes, with changes to some exercises. Let us know your trimester and what your doctor has advised when you book.",
  },
];

export const finalCta = {
  title: "Book your free class",
  body: "Leave your number and we'll call you within a day to find a time that works.",
  image: IMG("z8zgCYJceHjHXK43Sk1QvcFdWlI.jpg"),
};

export const timeSlots = ["Morning (7 AM to 1 PM)", "Evening (4 to 10 PM)"];
