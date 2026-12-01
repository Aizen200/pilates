// All editable site copy lives here. Replace every value marked TODO
// with your studio's real details before going live.

const IMG = (id: string) => `https://framerusercontent.com/images/${id}`;

export const site = {
  name: "Kandivali Pilates Studio", // TODO: your studio name
  shortName: "KPS",
  phone: "+91 98765 43210", // TODO
  whatsapp: "919876543210", // TODO: digits only, with country code
  email: "hello@example.com", // TODO
  instagram: "https://instagram.com/", // TODO
  address: {
    line1: "2nd Floor, Example Building, Mahavir Nagar", // TODO
    line2: "Kandivali West, Mumbai, Maharashtra 400067", // TODO
  },
  hours: [
    { days: "Mon – Sat", time: "6:30 AM – 9:00 PM" },
    { days: "Sunday", time: "8:00 AM – 1:00 PM" },
  ],
  // TODO: replace with the "Embed a map" URL from Google Maps for your exact studio pin
  mapEmbed:
    "https://www.google.com/maps?q=Mahavir+Nagar,+Kandivali+West,+Mumbai&output=embed",
  mapLink: "https://maps.google.com/?q=Mahavir+Nagar,+Kandivali+West,+Mumbai",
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
  body: "Small-group classes coached by certified instructors. Build a stronger core, better posture and a calmer mind — no experience needed.",
  image: IMG("JVzWYg70jasEz1rT1CjVxGWzk.jpg"),
  stats: [
    { value: "6", label: "clients max per class" },
    { value: "55 min", label: "guided sessions" },
    { value: "₹0", label: "for your first class" },
  ],
};

export const benefits = [
  {
    title: "Stronger core",
    body: "Deep abdominal and back muscles do the work, so everyday lifting, bending and twisting feels easier.",
    icon: "core",
  },
  {
    title: "Better posture",
    body: "Hours at a desk or on your phone add up. Pilates rebalances your spine and opens tight shoulders.",
    icon: "posture",
  },
  {
    title: "Flexibility & mobility",
    body: "Controlled, lengthening movements improve range of motion in hips, hamstrings and spine.",
    icon: "flex",
  },
  {
    title: "Less back pain",
    body: "Low-impact strengthening supports the lower back — a common reason our clients first walk in.",
    icon: "back",
  },
  {
    title: "Toned, not bulky",
    body: "Spring resistance builds long, lean strength across the whole body without heavy weights.",
    icon: "tone",
  },
  {
    title: "Calmer mind",
    body: "Breath-led movement asks for focus. Most clients leave feeling clearer and less stressed.",
    icon: "mind",
  },
];

export const audiences = [
  { label: "Teens", ages: "14 – 19", body: "Posture, sports conditioning and body awareness." },
  { label: "Adults", ages: "20 – 45", body: "Strength, tone and a break from desk life." },
  { label: "Prime-timers", ages: "45 – 60", body: "Joint-friendly strength, balance and mobility." },
  { label: "Seniors", ages: "60+", body: "Gentle, supported work for stability and confidence." },
];

export const audienceNotes = [
  "Never done Pilates? Most of our clients hadn't either.",
  "Every exercise has an easier and harder version.",
  "Pre/post-natal and injury recovery — tell us and we'll adapt.",
];

export const usps = [
  {
    title: "Certified instructors",
    body: "Every coach holds an internationally recognised Pilates certification.", // TODO: verify & name the certification
  },
  {
    title: "Small groups, real attention",
    body: "Maximum six people per class, so your form gets corrected in real time.",
  },
  {
    title: "Fully equipped reformer studio",
    body: "Studio-grade reformers, chairs and props — not just mats.",
  },
  {
    title: "Personalised progressions",
    body: "We note your goals and any injuries, then adjust each class to suit you.",
  },
  {
    title: "Flexible timings",
    body: "Early morning to late evening slots, six days a week, plus Sunday mornings.",
  },
  {
    title: "Clean, calm space",
    body: "Sanitised equipment after every class, air-conditioned studio, changing area.",
  },
];

export const firstSession = {
  image: IMG("rlg4Zhse3R9I9sJGOkdmGjw87c.jpg"),
  steps: [
    {
      time: "First 10 min",
      title: "Welcome & quick chat",
      body: "Arrive 10 minutes early. Your instructor asks about your goals, activity level and any injuries.",
    },
    {
      time: "Next 10 min",
      title: "Reformer walkthrough",
      body: "Learn how the springs, footbar and straps work, and how to get on and off safely.",
    },
    {
      time: "30 min",
      title: "Guided class",
      body: "Foundational movements at your pace, with hands-on cues and easier options whenever you need them.",
    },
    {
      time: "Last 5 min",
      title: "Feedback & plan",
      body: "We share what we noticed and suggest which class level fits you best. No pressure to sign up.",
    },
  ],
  bring: ["Comfortable, fitted workout clothes", "Grip socks (or buy at the studio)", "Water bottle", "Arrive on an empty-ish stomach"],
};

// TODO: replace with real client reviews and photos (with their permission).
export const testimonials = [
  {
    name: "Priya S.",
    detail: "Member for 8 months",
    quote: "My lower back pain is almost gone. The instructors notice everything and correct you gently.",
    image: IMG("kPWMXRaqhCi2yYVJAxDR1Tba5I.jpg"),
  },
  {
    name: "Rohan M.",
    detail: "Runner, member for 1 year",
    quote: "I came for core strength for running. Stayed because the small groups make every class feel personal.",
    image: IMG("1SnGPi3imaSM45fOQJvitaJEJjQ.jpg"),
  },
  {
    name: "Anjali D.",
    detail: "Started with the free trial",
    quote: "I was nervous about the reformer, but the first session walked me through everything. Zero intimidation.",
    image: IMG("JjFwp9XxuWHjfMdKtiJG0OehhCE.jpg"),
  },
  {
    name: "Meera K.",
    detail: "Post-natal client",
    quote: "They adapted every exercise after my delivery. I feel stronger now than before pregnancy.",
    image: IMG("Hh0k5U1fffzOrEa4Jco7DUOgg6M.jpg"),
  },
  {
    name: "Vikram T.",
    detail: "Desk job, member for 6 months",
    quote: "My posture has visibly changed. Colleagues actually asked what I've been doing.",
    image: IMG("L9Bex0BOFwwFOZCEN6lKcATgv4M.jpg"),
  },
  {
    name: "Sneha R.",
    detail: "Member for 4 months",
    quote: "Clean studio, flexible timings and coaches who remember your name and your injuries.",
    image: IMG("bROiFl1qlsEBZEgXAWrv73rcFE4.jpg"),
  },
];

export const faqs = [
  {
    q: "Is the trial class really free?",
    a: "Yes. Your first session costs nothing and there's no obligation to buy a package afterwards.",
  },
  {
    q: "I've never done Pilates. Can I still join?",
    a: "Absolutely. Most clients start as complete beginners. Your first session includes a full reformer walkthrough and every exercise has easier options.",
  },
  {
    q: "What's the difference between Mat and Reformer Pilates?",
    a: "Mat Pilates uses your body weight on the floor. Reformer Pilates uses a sliding carriage with springs for adjustable resistance and support — great for beginners and for building strength faster.",
  },
  {
    q: "I have a back problem / injury. Is Pilates safe?",
    a: "Pilates is often recommended for back care, but please mention any injury or medical condition in the form. For serious conditions, check with your doctor first; we'll adapt the session accordingly.",
  },
  {
    q: "How often should I come to see results?",
    a: "Two to three sessions a week works best. Most clients feel a difference in posture and core strength within 4–6 weeks.",
  },
  {
    q: "What should I wear?",
    a: "Fitted, comfortable activewear and grip socks. Avoid loose clothing that can catch in the springs.",
  },
  {
    q: "Is it suitable during pregnancy?",
    a: "Yes, with the right modifications. Please let us know your trimester and your doctor's guidance when you book.",
  },
];

export const finalCta = {
  title: "Book your free trial class",
  body: "Leave your details and we'll call you within 24 hours to confirm a time that suits you.",
  image: IMG("z8zgCYJceHjHXK43Sk1QvcFdWlI.jpg"),
};

export const timeSlots = ["Morning (6:30 – 11 AM)", "Afternoon (12 – 4 PM)", "Evening (5 – 9 PM)"];
