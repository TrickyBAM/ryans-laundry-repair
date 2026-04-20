export const business = {
  name: "Ryan's Laundry Repair",
  shortName: "RLR",
  email: "ryanslaundryrepair@gmail.com",
  serviceArea: "San Francisco Bay Area",
  tagline: "Family run laundry repair. Bay Area based.",
  hoursNote: "Monday through Saturday. We answer our own phones.",
};

export type Owner = {
  slug: "ryan" | "ashley" | "taylor";
  name: string;
  role: string;
  handles: string;
  phone: string;
  phoneRaw: string;
  photo: string;
  objectPosition?: string;
  hours: string;
  preferred: string;
  bio: string;
};

export const owners: Owner[] = [
  {
    slug: "ryan",
    name: "Ryan Bain",
    role: "Repair Technician and Owner",
    handles: "Repair specific questions",
    phone: "(404) 784 9585",
    phoneRaw: "+14047849585",
    photo: "/owners/ryan.jpg",
    objectPosition: "center 20%",
    hours: "Monday to Friday, 10am to 7pm. Saturday and Sunday, 12pm to 6pm.",
    preferred: "Calls preferred.",
    bio: "I moved from Georgia to California to marry the love of my life. I brought southern hospitality and customer service with me. When I landed a job in laundry repair, I found my calling. That passion is what built Ryan's Laundry Repair.",
  },
  {
    slug: "ashley",
    name: "Ashley Guaraldi Bain",
    role: "Operations Manager and Owner",
    handles: "Vendor payments, tax forms, general questions",
    phone: "(650) 339 3344",
    phoneRaw: "+16503393344",
    photo: "/owners/ashley-professional.jpg",
    objectPosition: "center 30%",
    hours: "Monday to Friday, 3pm to 7pm. Saturday, 9am to 2pm.",
    preferred: "Text or email preferred.",
    bio: "I started out at an independent bookstore, where customer service meant genuine smiles and real relationships between bookseller and customer. I carried that into teaching English as a second language, then into supporting neurodivergent students as a paraeducator. Now I work side by side with my husband to serve the Bay Area's laundry needs.",
  },
  {
    slug: "taylor",
    name: "Taylor Pitner",
    role: "Office Manager and Owner",
    handles: "Scheduling and new appointments",
    phone: "(678) 822 7133",
    phoneRaw: "+16788227133",
    photo: "/owners/taylor.jpg",
    objectPosition: "center 25%",
    hours: "Monday to Friday, 9am to 5pm. Saturday, 9am to 2pm.",
    preferred: "Text or email preferred.",
    bio: "I made my living driving 18 wheelers across the country. Wanting more time with my two daughters in Georgia, I knew it was time to switch gears. I am proud to work with my step brother and sister in law supporting the Bay Area's laundry needs.",
  },
];

export type ServiceItem = {
  title: string;
  price: string;
  priceNote: string;
  blurb: string;
  audience?: "residential" | "commercial";
};

export const homepageServices: ServiceItem[] = [
  {
    title: "Washer or dryer repair",
    price: "$245",
    priceNote: "plus parts",
    blurb: "Top loaders, front loaders, stackables, gas and electric dryers. Most repairs same day or next day.",
    audience: "residential",
  },
  {
    title: "Diagnostic visit",
    price: "$95",
    priceNote: "flat",
    blurb: "Want a second opinion before committing to a repair? Book a diagnostic and we will tell you straight.",
    audience: "residential",
  },
  {
    title: "Vent cleaning",
    price: "$189",
    priceNote: "per machine",
    blurb: "Dryer vent fires are a real risk when lint builds up. We clear the full run from the back of the dryer to the vent hood.",
    audience: "residential",
  },
  {
    title: "Preventative maintenance plans",
    price: "From $895",
    priceNote: "per year",
    blurb: "Starter, Bronze, Silver, and Gold agreements for laundromats, hotels, property managers, and small commercial operators.",
    audience: "commercial",
  },
  {
    title: "Digital payment installation",
    price: "Quote",
    priceNote: "",
    blurb: "Convert coin operated machines to card, mobile, and contactless payment on compatible equipment.",
    audience: "commercial",
  },
  {
    title: "Coin collection",
    price: "Quote",
    priceNote: "",
    blurb: "Scheduled coin pickup with reconciled reports for laundromat operators.",
    audience: "commercial",
  },
];

export const residentialServicePricing: ServiceItem[] = [
  {
    title: "Diagnostic visit",
    price: "$95",
    priceNote: "flat",
    blurb: "A flat fee to come out and tell you what is wrong. Applied to the repair if you decide to move forward that same visit.",
  },
  {
    title: "Washer or dryer repair",
    price: "$245",
    priceNote: "plus parts",
    blurb: "Labor for most in home washer and dryer repairs. Parts billed at cost, with prepayment on parts over $100.",
  },
  {
    title: "Vent cleaning",
    price: "$189",
    priceNote: "per machine",
    blurb: "Full run cleared from the back of the dryer to the vent hood. Reduces fire risk and dryer cycle times.",
  },
];

export const commercialOneOffPricing: ServiceItem[] = [
  {
    title: "Diagnostic visit",
    price: "$145",
    priceNote: "flat",
    blurb: "Site visit with a written diagnosis, applied to repair if you move forward that same visit.",
  },
  {
    title: "Repair labor",
    price: "$285",
    priceNote: "plus parts",
    blurb: "Standard commercial repair labor. Digital service history attached to every invoice.",
  },
  {
    title: "Emergency and after hours",
    price: "$495",
    priceNote: "plus parts",
    blurb: "2 hour on site minimum, then $175 per hour beyond. PMA Gold members save $100 per call ($395 flat). Covers evenings after 6 PM, Sundays, holidays, and same day emergency priority during business hours.",
  },
  {
    title: "Commercial vent cleaning",
    price: "$285",
    priceNote: "per machine",
    blurb: "Full run cleaning for commercial dryers. Reduces fire risk and dryer cycle times. Volume pricing available at 10 or more machines. Ask Ashley for a quote.",
  },
];

/*
  BRANDS
  The first group is the core brand expertise the business leads with.
  The extended group is tied to the core by parent manufacturer:
    - Kenmore and Amana are built on Whirlpool platforms.
    - Huebsch, UniMac, and IPSO share parts and training with Speed Queen (all Alliance Laundry Systems).
    - Frigidaire shares engineering with Electrolux and has strong residential overlap with GE and Whirlpool service approaches.
  Any brand here is something the owners should confirm they feel comfortable quoting on.
*/
export const brandsServiced = [
  "Speed Queen",
  "Maytag",
  "Whirlpool",
  "LG",
  "GE",
  "Kenmore",
  "Amana",
  "Frigidaire",
  "Bosch",
  "Huebsch",
  "UniMac",
];
export const brandsNotServiced = ["Samsung", "combo machines"];

/*
  BRAND LOGOS
  Sources: Wikimedia Commons for the mainstream residential and corporate brands,
  the brand's own site for the two Alliance brands without Wikimedia assets (Huebsch, UniMac).
  Use under nominative fair use to indicate the brands we service.
*/
export const brandLogos: Record<string, string> = {
  "Speed Queen": "/brand/logos/speed-queen.png",
  Maytag: "/brand/logos/maytag.png",
  Whirlpool: "/brand/logos/whirlpool.svg",
  LG: "/brand/logos/lg.svg",
  GE: "/brand/logos/ge.svg",
  Kenmore: "/brand/logos/kenmore.svg",
  Amana: "/brand/logos/amana.svg",
  Frigidaire: "/brand/logos/frigidaire.svg",
  Bosch: "/brand/logos/bosch.svg",
  Huebsch: "/brand/logos/huebsch.png",
  UniMac: "/brand/logos/unimac.svg",
};

export const testimonial = {
  quote:
    "He was prompt, got right to work, clear, friendly, and responsive. He quickly found the problem with my washer and repaired it. They were clear about the charge, and it was reasonable. He was awesome, and I would recommend him to anyone.",
  author: "Bonnie M.",
  location: "Mountain View, California",
};

/*
  REVIEWS
  How to add a new customer review:
    1. Scroll to the reviews list below.
    2. Copy the block commented as "TEMPLATE" (between the START and END comments).
    3. Paste it at the top of the list, right under the opening square bracket.
    4. Fill in the five fields: quote, author, location, source, sourceUrl.
    5. Set verified to true so it shows on the site.
    6. Save the file (Cmd + S). That is it.

  Only entries with verified set to true appear on the site.
  The most recent three verified reviews are shown in the homepage review strip.
  Source can be "Google", "Yelp", "Nextdoor", or "Other".
  sourceUrl is optional. When filled in, the review card becomes clickable to that link.
*/

export type Review = {
  quote: string;
  author: string;
  location: string;
  rating: number;
  source: "Google" | "Yelp" | "Nextdoor" | "Other";
  sourceUrl?: string;
  verified: boolean;
};

export const reviews: Review[] = [
  // START TEMPLATE. Copy this block to add a new review.
  // {
  //   quote: "Paste the customers words here.",
  //   author: "First Name Last Initial.",
  //   location: "City, California",
  //   rating: 5,
  //   source: "Google",
  //   sourceUrl: "",
  //   verified: false,
  // },
  // END TEMPLATE.

  {
    quote:
      "He was prompt, got right to work, clear, friendly, and responsive. He quickly found the problem with my washer and repaired it. They were clear about the charge, and it was reasonable. He was awesome, and I would recommend him to anyone.",
    author: "Bonnie M.",
    location: "Mountain View, California",
    rating: 5,
    source: "Yelp",
    sourceUrl: "",
    verified: true,
  },
];

export const whatToExpect = [
  {
    title: "An owner shows up",
    body: "Not a subcontractor. When you book, you are booking time with Ryan. If you speak to Ashley or Taylor first, they pass along the full picture so nothing is repeated.",
  },
  {
    title: "Shoe covers on, every time",
    body: "We treat your floors like our own. Shoe covers in the house, a clean mat where we work, and no grease marks on your drum or lid.",
  },
  {
    title: "Diagnose before we start",
    body: "We tell you the problem and the cost before we open a tool bag. If the repair is more than the machine is worth, we say so honestly.",
  },
  {
    title: "Clean up after ourselves",
    body: "Lint, packaging, old parts, everything goes with us. The laundry room should look better when we leave than when we got there.",
  },
  {
    title: "Pay how it is easy for you",
    body: "Cash, personal check, Zelle, and PayPal. Commercial clients can ask Ashley about invoicing options.",
  },
  {
    title: "We stand by the work",
    body: "If something we fixed stops working, we come back and make it right. No arguments.",
  },
];

export type PMATier = {
  name: string;
  price: string;
  period: string;
  popular: boolean;
  entry?: boolean;
  label?: string;
  subtitle?: string;
  subtext?: string;
  features: string[];
};

export const pmaTiers: PMATier[] = [
  {
    name: "Starter",
    price: "$895",
    period: "per year, up to 5 machines",
    popular: false,
    entry: true,
    label: "Best for small fleets",
    subtitle: "+$250 per additional machine beyond 5",
    subtext:
      "Best for salons, small gyms, restaurants, and single location operators with 5 or fewer machines. Beyond 5 machines, add $250 per machine.",
    features: [
      "One annual maintenance visit",
      "5% discount on repair labor",
      "Priority over non contract calls",
      "Annual inspection report",
    ],
  },
  {
    name: "Bronze",
    price: "$195",
    period: "per machine, per year",
    popular: false,
    features: [
      "One annual maintenance visit",
      "5% discount on repair labor",
      "Priority over non contract calls",
      "Annual inspection report",
    ],
  },
  {
    name: "Silver",
    price: "$395",
    period: "per machine, per year",
    popular: true,
    features: [
      "Quarterly maintenance visits (4 per year)",
      "10% discount on repair labor",
      "48-hour response guarantee",
      "Parts at cost on emergency repairs",
      "Quarterly machine health reports",
    ],
  },
  {
    name: "Gold",
    price: "$795",
    period: "per machine, per year",
    popular: false,
    features: [
      "Monthly maintenance visits (12 per year)",
      "20% discount on repair labor",
      "24 business-hour response",
      "Priority queue, always first",
      "Dedicated account contact",
    ],
  },
];

export const industriesServed = [
  "Laundromats",
  "Hotels and motels",
  "Multi family housing",
  "Property management",
  "Gyms and fitness",
  "Nursing and senior living",
  "Student housing",
  "Veterinary clinics",
];

export type ManagedLaundryProgram = {
  id: "revenue-share" | "flat-lease";
  name: string;
  subtitle: string;
  intro: string;
  rightFor: string;
  features: string[];
};

export const managedLaundryPrograms: ManagedLaundryProgram[] = [
  {
    id: "revenue-share",
    name: "Revenue Share Program",
    subtitle: "We collect the revenue. You receive a monthly check.",
    intro:
      "No upfront cost. No monthly bill to you. We install the machines, we service them, we collect the money from the room, and we send you a monthly payment.",
    rightFor:
      "The right fit when the laundry room is an amenity and you want it off your plate.",
    features: [
      "Installation, plumbing, gas, and vent connection at no charge",
      "All repairs, parts, and labor for the life of the agreement",
      "Card, mobile, and contactless payment system installed and managed",
      "We collect and reconcile the machine revenue",
      "Monthly check to the property",
      "Quarterly earnings report",
      "Equipment replaced when it reaches end of useful life",
    ],
  },
  {
    id: "flat-lease",
    name: "Flat Monthly Lease",
    subtitle: "You collect and keep the revenue. We bill you a flat monthly fee.",
    intro:
      "No upfront cost. Predictable monthly expense. You keep every dollar the machines earn. We install, we service, we replace. You handle the collections.",
    rightFor:
      "The right fit when you want a fixed line item on the P&L and full control of the revenue.",
    features: [
      "Installation, plumbing, gas, and vent connection at no charge",
      "All repairs, parts, and labor for the life of the agreement",
      "Card, mobile, or coin payment system installed",
      "You collect and keep all revenue from the machines",
      "Predictable monthly invoice",
      "Quarterly machine health visit",
      "Equipment replaced when it reaches end of useful life",
    ],
  },
];

export const managedLaundryIncluded = [
  "Commercial grade washers and dryers matched to your property type",
  "Installation, plumbing, gas, vent, and payment system setup",
  "Scheduled preventative maintenance",
  "All repairs, parts, and labor included",
  "Card, mobile, and contactless payment technology",
  "Priority service response for managed laundry accounts",
  "Machine replacement at end of useful life",
  "Ashley as your single point of contact, start to finish",
];

export const managedLaundryProcess = [
  {
    step: "1",
    title: "Free walkthrough",
    body: "Ryan visits the property, measures the laundry room, counts hookups, and checks plumbing, gas, and venting. Ashley handles the relationship and the paperwork. No cost, no commitment.",
  },
  {
    step: "2",
    title: "Written proposal",
    body: "We send a written proposal with machine recommendations, a program fit (revenue share or flat monthly), and a start date. You pick the path that works for you.",
  },
  {
    step: "3",
    title: "Installation",
    body: "Ryan handles delivery, plumbing, gas, venting, and the payment system setup. Your laundry room goes from quiet to earning in a single day.",
  },
  {
    step: "4",
    title: "Ongoing management",
    body: "We keep the fleet running. Scheduled maintenance, all repairs, parts, and payment system updates. When a machine reaches end of life, we swap it. Your monthly check or flat invoice shows up like clockwork.",
  },
];

export const managedLaundryFaqs = [
  {
    q: "Who owns the machines?",
    a: "Under Revenue Share, we own and service the machines. Under Flat Monthly Lease, we install and service them and you lease them from us for the term. Either way, the repairs are on us.",
  },
  {
    q: "Who collects the money from the machines?",
    a: "Under Revenue Share we do. We handle card processing, coin collection, and reconciliation, and we send you a monthly payment. Under Flat Monthly Lease you collect. We install whichever payment system you prefer.",
  },
  {
    q: "What if the property already has laundry machines?",
    a: "If they are brands we service and in good condition, we can extend them under a maintenance contract. If they are past end of life or brands we do not service, we haul them away at no charge when we install the new fleet.",
  },
  {
    q: "How long is the agreement?",
    a: "Standard term is five years, with month to month renewals after. Shorter terms are available for the right property. Ashley writes each agreement to match the situation.",
  },
  {
    q: "What happens at the end of the term?",
    a: "Three options. Renew with refreshed machines, extend at a reduced rate on the existing fleet, or end the agreement and we remove the equipment. No early termination surprises and no penalty for ending on time.",
  },
  {
    q: "What about utilities, hot water, and venting?",
    a: "Hot water, electricity, and venting are the property's responsibility. We test the venting during the walkthrough and flag anything that will not pass code. If a vent run needs cleaning or replacement, we quote it separately.",
  },
  {
    q: "Do you carry insurance?",
    a: "Yes. We carry a current business license and general liability insurance. Certificate of Insurance available by email request for any property manager or corporate account that requires one.",
  },
  {
    q: "How fast do repairs get handled?",
    a: "Managed laundry clients sit at the front of the queue. We aim to be on site the next business day for most service calls, and same day when a machine is fully down. Ryan does the work himself, not a subcontractor.",
  },
];

export const residentialFaqs = [
  {
    q: "How fast can you come out?",
    a: "Most calls are same day or next day. Book by phone, text, or email and we will give you a window within the hour.",
  },
  {
    q: "How do I pay?",
    a: "Cash, personal check, Zelle, or PayPal. If parts run $100 or more, we collect for the part up front.",
  },
  {
    q: "Which brands do you service?",
    a: "Speed Queen, Maytag, Whirlpool, LG, GE, Kenmore, Amana, Frigidaire, Bosch, Huebsch, and UniMac. We do not service Samsung or combo machines.",
  },
  {
    q: "Do you service apartments and rentals?",
    a: "Yes. We work with tenants, owners, and property managers. If you need an invoice to bill back, we provide one.",
  },
  {
    q: "What is the diagnostic fee?",
    a: "A flat $95. If you proceed with a repair that same visit, the diagnostic is rolled into the repair charge.",
  },
];

export const commercialFaqs = [
  {
    q: "What is a preventative maintenance agreement?",
    a: "A PMA is a recurring service plan that includes scheduled preventative visits, a labor discount on repairs, and faster response windows on Silver and Gold. We offer four tiers. Starter is a flat annual price for small fleets under 5 machines. Bronze, Silver, and Gold are priced per machine per year. Starter and Bronze include one annual maintenance visit. Silver includes quarterly visits. Gold includes monthly visits.",
  },
  {
    q: "How do you handle billing for ongoing work?",
    a: "Ashley handles commercial accounts and walks new clients through the options. If you need a specific invoicing arrangement for your accounts payable process, just ask her when you call.",
  },
  {
    q: "Do you provide proof of coverage when asked?",
    a: "Ashley can walk your property manager or corporate office through what we provide. Give her a call and she will get you what you need.",
  },
  {
    q: "How do you handle emergency down machines?",
    a: "PMA clients get a response guarantee. Silver is 48-hour. Gold is 24 business-hour with priority queue. Non contract calls are scheduled same day or next day when possible, at our emergency rate after hours.",
  },
  {
    q: "Can you help with digital payment upgrades?",
    a: "Yes. We install card, mobile, and contactless payment systems on compatible machines, and we handle coin collection and reconciliation for laundromats.",
  },
  {
    q: "Why are your prices higher than service companies I've seen in other states?",
    a: "Per the US Bureau of Labor Statistics May 2024 data, mean hourly wages in the San Francisco to Oakland to Fremont area run 47% above the national average. San Jose to Sunnyvale to Santa Clara runs 78% above. We operate in one of the most expensive labor markets in the country. Our pricing reflects what it costs to keep skilled, insured, Bay Area technicians on the road.",
  },
];

export const businessHoursBlocks = [
  {
    title: "When we are running the standard queue",
    body: "Monday through Saturday, 7 AM to 6 PM. Scheduled and dispatched at our standard commercial rates. Most calls answered within 24 hours.",
  },
  {
    title: "When it is after hours or urgent",
    body: "Evenings after 6 PM, Sundays, and holidays are billed at our after hours rate. Same day emergency response during business hours that jumps the queue is also billed at this rate. $495 flat plus parts, 2 hour on site minimum, $175 per hour beyond. Gold PMA members save $100 per call.",
  },
];

export const responseTimeGuarantees = [
  {
    label: "Silver PMA",
    value: "On site within 48 business hours of a service call.",
  },
  {
    label: "Gold PMA",
    value: "On site within 24 business hours of a service call. Priority queue, always first.",
  },
  {
    label: "Non contract calls",
    value: "Same day or next day when possible.",
  },
];

export const voiceHits = [
  "When your washer stops, your morning stops. We get it running again.",
  "One broken dryer or forty. We answer the same.",
  "Three owners. One family. Zero handoffs.",
  "We answer our own phones.",
];

export const residentialProcess = [
  {
    step: "1",
    title: "Call, text, or email",
    body: "Tell us the machine and the problem. We will send a window within the hour.",
  },
  {
    step: "2",
    title: "Same day or next day",
    body: "An owner shows up, not a subcontractor. Bay Area coverage, Monday through Saturday.",
  },
  {
    step: "3",
    title: "Diagnose and quote",
    body: "$95 diagnostic. If we can fix it, we give you a clear number before we start.",
  },
  {
    step: "4",
    title: "Repair and go",
    body: "Most washers and dryers are back in service before we leave the driveway.",
  },
];
