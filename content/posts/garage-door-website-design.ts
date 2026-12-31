import type { Post } from "@/lib/posts";

/**
 * Articulo nuevo del agente de contenido (diciembre de 2026). Palabra clave:
 * "garage door website design". La unica fuente citada (Safety Tips de
 * DASMA) se comprobo el dia de publicacion.
 */
const body: Post["body"] = [
  { kind: "p", text: "It is 7:10am and a homeowner presses the opener. There is a loud bang, the door lifts a few inches and stops. The car is inside and they need to leave for work. They search for garage door repair on their phone and open three sites. One is a slow page with a carousel of door styles. One has a form that promises a reply within one business day. The third says it fixes broken springs in their town, asks what happened with two taps, and texts back a minute later with a time this morning. That company gets the job." },
  { kind: "p", text: "Garage door website design is about that visitor, and about a second one who is calmly comparing new insulated doors over a few weekends. This article covers what customers check first, how to give each of them a path, the pages and form worth building, and what has to happen once the request arrives." },

  { kind: "h2", text: "What garage door customers check" },
  { kind: "p", text: [
    "The basics of any trade site apply: say what you do and where, one clear action per page, a phone number you can tap, real reviews. The guide to ",
    { text: "contractor website design", href: "/contractor-website-design/" },
    " covers those. A garage door visitor adds a few checks of their own.",
  ] },
  { kind: "h3", text: "Whether you fix it today" },
  { kind: "p", text: "A stuck door traps a car or leaves a house open. The first thing a repair customer wants to know is whether you do same-day work in their area and when they can expect someone. If you offer same-day repair, say so near the top, with the hours it applies. If you cannot always manage it, say what you usually can, such as \"most repairs booked before noon are done the same day\", and only if that is true." },
  { kind: "h3", text: "Whether the price will surprise them" },
  { kind: "p", text: "Garage door repair has a reputation for surprise bills, and customers arrive wary. You do not have to publish a full price list, but explain how pricing works: whether there is a service call fee, whether you quote before you start, and what usually moves the price. A plain paragraph on this does more for trust than any badge." },
  { kind: "h3", text: "Who turns up at the house" },
  { kind: "p", text: "A technician will be in the garage, often with the homeowner alone at home. Real photos of your technicians, your vans and your workshop answer this better than stock images of smiling models. Say whether you are licensed where your state requires it and insured, and offer the certificate on request." },

  { kind: "h2", text: "Repairs and new doors" },
  { kind: "p", text: "Most garage door companies sell two very different jobs on one site, and treating them the same is the most common mistake." },
  { kind: "list", items: [
    [{ text: "Repairs", bold: true }, " (a broken spring, a snapped cable, a door off its track, an opener that stopped working) are bought in a hurry. The customer often calls several companies and books whoever answers first."],
    [{ text: "New doors and openers", bold: true }, " are a slower, larger decision. The customer wants to see styles, understand insulation and materials, and get a written quote they can compare with others."],
  ] },
  { kind: "p", text: "Give each its own path from the homepage, its own page and its own version of the form. Someone with a door stuck half open should not scroll past a gallery of carriage-house doors before they can ask for help. The new door visitor, on the other hand, wants that gallery and should find it easily." },
  { kind: "aside", tone: "tip", text: "Ask on the very first screen of the form whether this is a repair or a new door. That single answer decides who replies, how fast, what the first message says and which follow-up the request goes into." },

  { kind: "h2", text: "Pages a garage door site needs" },
  { kind: "p", text: "A garage door site can stay small. Each page should answer the questions customers really ask about that service and end with the right short form." },
  { kind: "h3", text: "One page per repair you want more of" },
  { kind: "p", text: "Broken springs, cables, off-track doors, opener repair and installation, panel replacement: whichever you do. People search for \"garage door spring repair\", not for \"our services\", so these pages are also how new customers find you. Each page says what the problem usually looks like, what the visit involves and what moves the price." },
  { kind: "p", text: [
    "Springs deserve a clear safety note. The Door and Access Systems Manufacturers Association advises in its ",
    { text: "garage door safety tips", href: "https://www.dasma.com/safety-tips/" },
    " that, because of the high spring tension, springs and cables should be replaced only by a trained technician. Saying this on the page is honest, and it tells the visitor why the job is worth paying for. Tell them to leave the door closed and not to use the opener until someone has looked at it.",
  ] },
  { kind: "h3", text: "New doors" },
  { kind: "p", text: "Show the styles and brands you install with real photos of doors you have fitted, not only catalog pictures. Explain the choices that matter: material, insulation, windows, color, and the opener that goes with it. Say how the quote works, whether you measure on site, and roughly how long it takes from order to installation, if you know it." },
  { kind: "h3", text: "Service area and about" },
  { kind: "p", text: "The towns you cover, as a list, since a map is hard to read on a phone. Then a short about page with your team, your vans and how long you have worked locally. If you do commercial doors as well, give them their own page so property managers do not have to dig." },

  { kind: "h2", text: "Photos that sell the work" },
  { kind: "p", text: "A new garage door changes the front of a house more than almost any other job, and it photographs well. Most garage door sites still lean on manufacturer images. Those show the product, not your work." },
  { kind: "list", items: [
    [{ text: "Before and after from the same spot", bold: true }, ", such as a dented white steel door, then the same house with a new insulated door and windows. It sells the new door better than any brochure."],
    [{ text: "A short caption with the town and the job", bold: true }, ", such as \"Double door replaced with insulated steel, Naperville\". It reads as real and helps local search."],
    [{ text: "One or two repair photos", bold: true }, ", such as a snapped spring next to its replacement. They show the visitor what you look for and make the problem easier to recognize."],
  ] },

  { kind: "h2", text: "A form built for both jobs" },
  { kind: "p", text: [
    "The guide to the ",
    { text: "quote request form", href: "/quote-request-form/" },
    " goes field by field. For garage doors, keep it short and let the first answer shape the rest.",
  ] },
  { kind: "list", items: [
    "Name, mobile number and the property address.",
    "Repair or new door, as two options to tap.",
    "For a repair: what happened, as options (loud bang, door stuck open, door stuck closed, opener not working, not sure).",
    "For a new door: single or double, and whether they want an opener too.",
    "An optional photo of the door from the inside.",
  ] },
  { kind: "p", text: "A photo from the inside often shows the technician which spring system the door has and what parts to load in the van before leaving. For a new door, it shows the headroom and the existing track, which helps the first conversation about options." },

  { kind: "h2", text: "Replying when the request lands" },
  { kind: "p", text: "Repair requests arrive early in the morning and in the evening, when people leave or come home. New door requests arrive at weekends. Technicians are on ladders inside garages all day and cannot answer every call. By the time someone checks messages at lunch, the customer with the stuck door has often booked another company. The site's job does not end when the form is sent." },
  { kind: "list", ordered: true, items: [
    [{ text: "An instant reply to every form.", bold: true }, " A text within a minute saying the request arrived, who you are and what happens next. For a repair, a time window or two to choose from. For a new door, how the measuring visit is booked. It does not price the job, and it stops the customer from calling three more companies while they wait."],
    [{ text: "A text back for missed calls", bold: true }, ", asking what happened, so the caller is not left listening to voicemail. The article on "
      , { text: "missed call text back", href: "/missed-call-text-back/" }, " covers how it works."],
    [{ text: "A follow-up on every new door quote", bold: true }, ", because a new door is easy to put off. A short message a few days after the quote, and another a week later, keeps the job from going quiet."],
    [{ text: "A review request when the job is finished", bold: true }, ", with a link straight to your Google profile, sent while the new door still looks new."],
  ] },
  { kind: "aside", text: "\"Hi Dana, thanks for your message about the garage door. This is Northside Doors. Please leave it closed and do not use the opener for now. We can be there today between 10 and 12, or between 2 and 4. Which works better?\"" },
  { kind: "p", text: [
    "Those requests, calls and quotes need to land in one list, tied to the address, so a busy Monday does not decide who gets an answer. The article on ",
    { text: "garage door lead follow up", href: "/garage-door-lead-follow-up/" },
    " covers the messages in detail, and the one on a ",
    { text: "garage door CRM", href: "/garage-door-crm/" },
    " covers where they live, including quotes, installs and yearly tune-ups.",
  ] },
  { kind: "p", text: "Illustration: if 12 repair requests arrive between 6pm and 8am and the first reply goes out at 9am, every one of those customers has had a whole morning to find someone else. Those numbers are invented for the example. Count your own for a week: when each request arrived and when you first replied." },
  { kind: "aside", tone: "important", text: "This is general guidance, not a recommendation for every garage door business. A company that mainly installs commercial and industrial doors needs a different site from one that works for homeowners, and licensing and insurance rules vary by state: check what applies where you work." },

  { kind: "h2", text: "FAQ" },
  { kind: "h3", text: "Should a garage door website show prices?" },
  { kind: "p", text: "For common repairs, a starting price or a service call fee with what moves it is useful, and it answers the fear of a surprise bill. For new doors, a single number ignores size, material and options. Explain what drives the price and offer a quick measuring visit instead." },
  { kind: "h3", text: "Do I need a separate emergency page?" },
  { kind: "p", text: "If you do same-day or out-of-hours repairs, yes. It is the page people look for when a door is stuck and they are late, and it should get them to a phone number or a short form in one tap." },
  { kind: "h3", text: "Is a template site good enough?" },
  { kind: "p", text: "A template can look fine. What matters more is whether it loads fast on a phone, whether the form splits repairs from new doors, and whether anyone replies within minutes. Most template sites stop at sending an email to an inbox." },
  { kind: "h3", text: "How do I know if my current site works?" },
  { kind: "p", text: "Open it on your phone at 7am, fill in your own form as if your spring just broke, and see what happens. If nothing comes back until someone opens the inbox, that is the first thing to fix." },
  { kind: "p", text: [
    "If you would rather have the site and the system that answers it built and tested together, you can ",
    { text: "talk to emmvi", href: "/contact-us/" },
    ".",
  ] },
];

export const garageDoorWebsiteDesign: Post = {
  slug: "garage-door-website-design",
  title: "Garage Door Website Design: Repairs and New Doors",
  description: "Garage door website design for owners: what customers check, repairs vs new doors, the pages to build, a two-path form and a reply in under a minute.",
  lede: "A spring snaps at 7am and the car is stuck. Be the company that replies first.",
  category: "Website Design",
  published: "2026-12-31",
  // `alt` vacio como en el resto: la imagen va pegada al titular.
  image: {
    src: "/blog/garage-door-website-design.png",
    width: 1600,
    height: 900,
    alt: "",
  },
  body,
};
