import type { Post } from "@/lib/posts";

/**
 * Articulo nuevo del agente de contenido (diciembre de 2026). Palabra clave:
 * "pest control website design". La unica fuente citada (certificacion de
 * aplicadores, EPA) se comprobo el dia de publicacion.
 */
const body: Post["body"] = [
  { kind: "p", text: "It is 10pm on a Tuesday in July and a homeowner has just found a wasp nest above the back door, the one the kids use. They search for pest control nearby and open three sites on their phone. The first is a page of stock photos of cockroaches and a phone number that goes to voicemail. The second asks them to create an account. The third says it treats wasp nests in their town, asks for a photo, and texts back a minute later with a time tomorrow morning. That company gets the job, and maybe the yearly plan after it." },
  { kind: "p", text: "Pest control website design is about that visitor. Pest control sells two very different things on one site: urgent one-off treatments that someone wants today, and recurring plans that run for years. This article covers what customers check first, how to split the site for both, the pages and form worth building, and what has to happen once the request arrives at 10pm." },

  { kind: "h2", text: "What pest control customers check first" },
  { kind: "p", text: [
    "The basics of any trade site apply: say what you do and where, one clear action per page, a phone number you can tap, real reviews. The guide to ",
    { text: "contractor website design", href: "/contractor-website-design/" },
    " covers those. A pest control visitor adds a few checks of their own.",
  ] },
  { kind: "h3", text: "Whether you treat their pest" },
  { kind: "p", text: "Someone with mice in the attic wants to see mice and rodent work named, not a generic \"we handle all pests\". Many firms do ants, wasps and rodents but not termites or bed bugs, or the other way round. If the homepage does not say plainly which, the visitor guesses or leaves. A short list of the pests you treat, with the ones you do not, saves both sides a wasted call." },
  { kind: "h3", text: "Whether it is safe for kids and pets" },
  { kind: "p", text: "This is the question behind most pest control enquiries, and most sites bury it or skip it. Say in plain words what you ask before a treatment, what the household needs to do, and how long before people and pets can return to a room or a yard. Only say what is true for the products you actually use, and point to the label instructions rather than promising that a treatment is harmless." },
  { kind: "h3", text: "How fast you can come" },
  { kind: "p", text: "A wasp nest by the door or a mouse in the kitchen feels urgent, even when it can wait a day. Visitors look for signs you can come soon: a line about same-day or next-day visits if you really offer them, a form that says what happens next, a phone number that is answered or texted back." },

  { kind: "h2", text: "Urgent jobs and plans, apart" },
  { kind: "p", text: "The most common mistake on a pest control site is treating a one-off wasp nest and a quarterly plan as the same enquiry. They are bought differently, priced differently and followed up differently." },
  { kind: "list", items: [
    [{ text: "One-off treatments", bold: true }, " (a wasp nest, a rodent problem, a bed bug treatment) are bought in a hurry. The customer wants to know you treat that pest, when you can come and roughly what it costs. They often call two or three companies and book whoever answers first."],
    [{ text: "Recurring plans", bold: true }, " (quarterly general pest, termite monitoring, mosquito season) are a slower decision with a recurring price. The customer wants to know what each visit includes, how often you come and how to cancel."],
  ] },
  { kind: "p", text: "Give each its own path from the homepage, its own page and its own version of the form. Someone with a wasp nest should not have to read about a yearly plan before they can book, and a plan customer should not be pushed into an emergency visit. Many plan customers start as one-off jobs, so the follow-up after a treatment is the natural place to offer the plan." },
  { kind: "aside", tone: "tip", text: "Ask on the very first screen of the form whether the request is for a problem right now or for a regular plan. That single answer decides who replies, how fast, what the first message says and which follow-up the request goes into." },

  { kind: "h2", text: "Pages a pest control site needs" },
  { kind: "p", text: "A pest control site can stay small. Each page should answer the questions customers really ask about that pest or service and end with the right short form." },
  { kind: "h3", text: "One page per pest you want more of" },
  { kind: "p", text: "Rodents, wasps and bees, ants, bed bugs, termites, mosquitoes: whichever you treat and want more work on. Each page says how you find the source, what the treatment involves, how many visits it usually takes, and what the customer needs to do before and after. People search by pest, not by \"pest control services\", so these pages are also how new customers find you." },
  { kind: "h3", text: "Recurring plans" },
  { kind: "p", text: "What a visit includes, how often you come, what happens if pests come back between visits, how billing works and how to cancel. A plain comparison of two or three plans helps more than a long sales page. If you offer termite inspections for home sales, give them a short section of their own, since the buyer, the agent and the deadline are different." },
  { kind: "h3", text: "Licensing and about" },
  { kind: "p", text: [
    "Pest control is a licensed trade, and customers who let a technician spray inside their home have every reason to check. In the United States, ",
    { text: "the EPA sets minimum standards and states, territories and tribes certify pesticide applicators", href: "https://www.epa.gov/pesticide-worker-safety/certification-standards-pesticide-applicators" },
    ". Say on the site that your technicians are licensed in your state, give the license number where your state expects it, and show real photos of your technicians and vans. People let pest control into their bedrooms and kitchens, so seeing who turns up matters.",
  ] },
  { kind: "h3", text: "Service area" },
  { kind: "p", text: "The towns you cover, as a list. A map is hard to read on a phone. If you charge more or come less often outside a core area, say so here rather than on the first call." },

  { kind: "h2", text: "Photos that build trust" },
  { kind: "p", text: "Pest control is harder to photograph than a patio or a roof, and most sites fall back on stock images of insects. Those do not help. A close-up of a cockroach reminds the visitor of the problem; it does not show them who will fix it." },
  { kind: "list", items: [
    [{ text: "Your technicians and vans,", bold: true }, " in uniform, at work. This is the photo that answers \"who is coming into my house?\""],
    [{ text: "The work itself:", bold: true }, " sealing an entry point, a bait station placed correctly, a removed nest. It shows method, not just pests."],
    [{ text: "A short caption with the town and the job,", bold: true }, " such as \"Wasp nest removed from a porch, Fairview\". It reads as real and helps local search."],
    [{ text: "Your own photos only.", bold: true }, " Once a visitor spots one stock image, they start doubting the rest of the page."],
  ] },

  { kind: "h2", text: "A form that asks for a photo" },
  { kind: "p", text: [
    "A pest control quote depends on what the pest is, where it is and how big the problem looks. The guide to the ",
    { text: "quote request form", href: "/quote-request-form/" },
    " goes field by field. For pest control, keep it short, split it by urgency and ask for a photo.",
  ] },
  { kind: "list", items: [
    "Name, mobile number, email and the property address.",
    "A problem right now, or a regular plan, as two options to tap.",
    "Which pest, as options to tap (rodents, wasps, ants, bed bugs, termites, other, not sure).",
    "Where they see it: inside, outside, attic, kitchen, yard.",
    "Children or pets in the home, yes or no.",
    "A photo of the pest or the damage, optional but asked for clearly.",
  ] },
  { kind: "p", text: "The photo does a lot of work. Many customers cannot tell a carpenter ant from a termite, or droppings from something else. With a photo, the technician can often identify the pest before the visit, bring the right products and give a better first answer. The children and pets question tells the technician what to plan for before they arrive." },

  { kind: "h2", text: "Replying when the request lands" },
  { kind: "p", text: "Pest problems are noticed in the evening and at weekends, when people are home. Technicians are on routes all day. Requests pile up until someone has time to call back, and by then the homeowner has often booked whoever answered first. The site's job does not end when the form is sent." },
  { kind: "list", ordered: true, items: [
    [{ text: "An instant reply to every form.", bold: true }, " A text within a minute saying the request arrived, who you are and what happens next. For urgent problems, the next visit times. For plans, when they will get a price. It does not diagnose, and it stops the homeowner from calling three more companies while they wait."],
    [{ text: "A text back for missed calls.", bold: true }, " When nobody can pick up, the caller gets a short message asking what they are seeing and for a photo. The guide to ",
      { text: "missed call text back", href: "/missed-call-text-back/" },
      " covers how it works."],
    [{ text: "A plan offer after the first treatment,", bold: true }, " sent once the job is done and the customer has seen it work, not in the middle of the emergency."],
    [{ text: "A review request when the job is finished,", bold: true }, " with a link straight to your Google profile."],
  ] },
  { kind: "aside", text: "\"Hi Dan, thanks for your request about the wasp nest by the back door. This is Northside Pest. If you can, reply with a photo from a safe distance and keep the kids away from that door tonight. We could come tomorrow at 8am or 1pm, which works better?\"" },
  { kind: "p", text: [
    "Those requests, calls, photos and plans need to land in one list, tied to the address, so the busy season does not decide who gets an answer. The article on ",
    { text: "pest control lead follow up", href: "/pest-control-lead-follow-up/" },
    " covers the messages in detail, and the one on a ",
    { text: "pest control CRM", href: "/pest-control-crm/" },
    " covers where they live, including plan renewals and service visits.",
  ] },
  { kind: "p", text: "Illustration: a pest control company that gets 30 requests on summer evenings and answers them the next afternoon leaves 30 homeowners with a problem overnight while other companies are free to reply first. Those numbers are invented for the example. Count your own for one month: when each request arrived and when you first replied." },
  { kind: "aside", tone: "important", text: "This is general guidance, not a recommendation for every pest control business. A firm that only does commercial accounts needs a different site from one that treats homes, and licensing, labeling and advertising rules for pesticides vary by state: check with your state's pesticide regulatory agency for what applies to you." },

  { kind: "h2", text: "FAQ" },
  { kind: "h3", text: "Should a pest control website show prices?" },
  { kind: "p", text: "For recurring plans, a starting price per visit or per month for a typical home is useful and easy to stand behind. For one-off treatments, a single number ignores the pest, the size of the problem and the property. A typical range with what moves it up or down is honest and still answers the question." },
  { kind: "h3", text: "Do I need a page for every pest?" },
  { kind: "p", text: "For each pest you want more work on, yes. People search for \"wasp nest removal\" or \"mice in attic\", not for a list of services, and one long page serves none of them well." },
  { kind: "h3", text: "Should the site offer online booking?" },
  { kind: "p", text: "For plan visits and simple jobs, it can work well. For a problem nobody has identified yet, a short form with a photo and a fast reply is usually better, because the technician needs to know what they are walking into." },
  { kind: "h3", text: "How do I know if my current site works?" },
  { kind: "p", text: "Open it on your phone on a Sunday evening, fill in your own form with a photo of a spider and see what happens. If nothing comes back until Monday, that is the first thing to fix." },
  { kind: "p", text: [
    "If you would rather have the site and the system that answers it built and tested together, you can ",
    { text: "talk to emmvi", href: "/contact-us/" },
    ".",
  ] },
];

export const pestControlWebsiteDesign: Post = {
  slug: "pest-control-website-design",
  title: "Pest Control Website Design: Urgent Calls and Plans",
  description: "Pest control website design for owners: what customers check, urgent jobs vs recurring plans, the pages to build, a form with a photo and fast replies.",
  lede: "A homeowner finds a wasp nest at 10pm and checks three sites. Be the one that replies.",
  category: "Website Design",
  published: "2026-12-29",
  // `alt` vacio como en el resto: la imagen va pegada al titular.
  image: {
    src: "/blog/pest-control-website-design.png",
    width: 1600,
    height: 900,
    alt: "",
  },
  body,
};
