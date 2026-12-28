import type { Post } from "@/lib/posts";

/**
 * Articulo nuevo del agente de contenido (diciembre de 2026). Palabra clave:
 * "landscaping website design". La unica fuente citada (811, FCC) se
 * comprobo el dia de publicacion.
 */
const body: Post["body"] = [
  { kind: "p", text: "It is a warm Saturday in March and a homeowner is standing in a backyard that is mostly mud and one tired lawn. They want a patio, some planting and someone to keep the grass cut this summer. On the couch that evening they search for landscapers nearby, open four sites and scroll the photos. One site shows patios like the one they have in mind, lists their town, and has a short form that asks for a photo of the yard. That landscaper gets the quote request, and probably the mowing contract after it." },
  { kind: "p", text: "Landscaping website design is about that visitor. Landscaping sells two very different things on one site: one-off projects that cost thousands and take weeks, and recurring maintenance that is small per visit but runs for years. This article covers what homeowners check first, how to split the site for both kinds of work, the pages and form worth building, and what has to happen once the request arrives in the middle of the spring rush." },

  { kind: "h2", text: "What landscaping customers check first" },
  { kind: "p", text: [
    "The basics of any trade site apply: say what you do and where, one clear action per page, a phone number you can tap, real reviews. The guide to ",
    { text: "contractor website design", href: "/contractor-website-design/" },
    " covers those. A landscaping visitor adds a few checks of their own.",
  ] },
  { kind: "h3", text: "Yards that look like theirs" },
  { kind: "p", text: "A homeowner with a small sloped backyard wants to see small sloped backyards, not an estate with a pool house. A visitor who wants weekly mowing wants to see neat lawns and edges, not a stone fire pit. People judge landscapers by looking, so the photos have to match the job they have in mind." },
  { kind: "h3", text: "Whether you do their kind of work" },
  { kind: "p", text: "\"Landscaping\" covers mowing, planting, hardscape, irrigation, lighting, snow removal and tree work. Many firms do some of these and not others. If the homepage does not say plainly which, the visitor either guesses or leaves. A short line such as \"Patios, planting and weekly lawn care in the north suburbs. No tree removal.\" saves both sides a wasted call." },
  { kind: "h3", text: "Whether you will actually reply" },
  { kind: "p", text: "Many homeowners have tried a landscaper who never called back in April. They are looking for signs you are organized: a form that says what happens next, a clear response time, a phone number that is answered or texted back. That is a design choice as much as a staffing one." },

  { kind: "h2", text: "Projects and maintenance, apart" },
  { kind: "p", text: "The most common mistake on a landscaping site is treating a patio build and a weekly mow as the same enquiry. They are bought differently, priced differently and followed up differently." },
  { kind: "list", items: [
    [{ text: "Projects", bold: true }, " (patios, walls, planting plans, drainage, lighting) need a site visit, a design conversation and a written quote. The customer compares two or three firms and may take weeks to decide."],
    [{ text: "Maintenance", bold: true }, " (mowing, cleanups, fertilizing, snow) is a smaller decision with a recurring price. The customer wants to know the route covers their street, what a visit includes and when it starts."],
  ] },
  { kind: "p", text: "Give each its own path from the homepage, its own page and its own version of the form. A maintenance customer should not have to describe a design vision to get a mowing price, and a project customer should not be offered a weekly plan when they want a retaining wall." },
  { kind: "aside", tone: "tip", text: "Ask on the very first screen of the form whether the request is for a one-off project or ongoing maintenance. That single answer decides who replies, what the first message says and which follow-up the request goes into." },

  { kind: "h2", text: "Pages a landscaping site needs" },
  { kind: "p", text: "A landscaping site can stay small. Each page should answer the questions customers really ask about that service and end with the right short form." },
  { kind: "h3", text: "Hardscape and outdoor living" },
  { kind: "p", text: [
    "Patios, walkways, walls, steps, fire pits. Show finished work with the town in the caption, explain the steps from first visit to final cleanup, and say roughly how long a typical patio takes. Mention practical things owners worry about: access for machines, what happens to the lawn, and who arranges utility marking. In the United States, the FCC ",
    { text: "designated 811 as the nationwide number to call before digging", href: "https://www.fcc.gov/document/fcc-designates-811-nationwide-number-protect-pipelines-utilities" },
    ", and a sentence saying you request locates before any digging answers a question many owners do not know to ask.",
  ] },
  { kind: "h3", text: "Planting and design" },
  { kind: "p", text: "Beds, trees, shrubs, garden plans. Say whether you draw plans, how plant choices are made, and whether new plantings come with any watering or replacement terms. Be exact about what you offer, not generous: a replacement policy you cannot keep costs more than not having one." },
  { kind: "h3", text: "Lawn care and maintenance" },
  { kind: "p", text: "What a visit includes, how often you come, which months the service runs and how billing works. A list of the streets or towns on your routes helps more than a map, which is hard to read on a phone. If you add snow removal in winter, give it a short section or page of its own." },
  { kind: "h3", text: "Service area and about" },
  { kind: "p", text: "The towns you cover, your licensing and insurance in one plain sentence, and real photos of your crews and trucks. People let landscapers onto their property every week, so seeing who turns up matters." },

  { kind: "h2", text: "Show the yards, before and after" },
  { kind: "p", text: "For a landscaper, the gallery is the main argument. How it is organized decides whether a visitor finds a yard like theirs in two taps or gives up." },
  { kind: "list", items: [
    [{ text: "Group by job type:", bold: true }, " patios and walls, planting, full backyard projects, lawn care. A maintenance customer should not have to scroll past ten fire pits."],
    [{ text: "Before and after from the same spot.", bold: true }, " Landscaping changes a space more than most trades, and the before shot is what convinces someone with a muddy yard that theirs can change too."],
    [{ text: "A caption with the town and the job,", bold: true }, " such as \"Paver patio and planting, Maple Grove\". It reads as real and helps local search."],
    [{ text: "Your own photos only.", bold: true }, " Stock images of famous gardens are easy to spot. Once a homeowner spots one, they start doubting the rest."],
    [{ text: "Photos across the seasons,", bold: true }, " if you have them. A bed shown at planting and again the next summer answers \"will it actually grow in?\" better than any sentence."],
  ] },

  { kind: "h2", text: "A quote form that fits the job" },
  { kind: "p", text: [
    "A landscaping quote depends on the size of the yard, access, slope and what is there now. The guide to the ",
    { text: "quote request form", href: "/quote-request-form/" },
    " goes field by field. For landscapers, keep it short, split it by job type and ask for photos.",
  ] },
  { kind: "list", items: [
    "Name, mobile number, email and the property address.",
    "Project or maintenance, as two options to tap.",
    "For projects: what they want (patio, planting, wall, drainage, other) and a rough timeline.",
    "For maintenance: which services and how often, and when they want to start.",
    "Two or three photos of the area, optional but asked for clearly.",
  ] },
  { kind: "p", text: "Photos let you sort requests before anyone drives out. A full backyard redesign and a quote for edging two beds are very different visits. With a photo, the first reply can already suggest a visit time, or give a price range for simple maintenance, instead of calling to ask the same questions." },

  { kind: "h2", text: "Replying in the spring rush" },
  { kind: "p", text: "Spring is when most landscaping requests arrive and when crews have the least time to answer them. Owners and estimators spend the day on sites. Requests pile up until the evening or the weekend, and by then the homeowner has often filled in two more forms. The site's job does not end when the form is sent." },
  { kind: "list", ordered: true, items: [
    [{ text: "An instant reply to every form.", bold: true }, " A text within a minute saying the request arrived, who you are and what happens next. For projects, two possible visit times. For maintenance, when they will get a price. It does not quote, and it stops the homeowner from moving on while they wait."],
    [{ text: "A text back for missed calls.", bold: true }, " When nobody can pick up on a job, the caller gets a short message asking what they need and for a photo of the yard."],
    [{ text: "Follow-up after the quote.", bold: true }, " Project quotes go quiet while customers compare. A few short messages over the next days, stopped as soon as they reply, keep you in the conversation."],
    [{ text: "A review request when the job is finished,", bold: true }, " sent the day of the final walkthrough, with a link straight to your Google profile."],
  ] },
  { kind: "aside", text: "\"Hi Maya, thanks for your request about the patio and planting. This is Fieldstone Landscapes. If you can, reply with a photo of the backyard from the house. We could come and look Thursday 4pm or Saturday 9am, which works better?\"" },
  { kind: "p", text: [
    "Those requests, calls, quotes and photos need to land in one list, tied to the address, so the spring rush does not decide who gets an answer. The article on ",
    { text: "landscaping lead follow up", href: "/landscaping-lead-follow-up/" },
    " covers the messages in detail, and the one on a ",
    { text: "landscaping CRM", href: "/landscaping-crm/" },
    " covers where they live, including maintenance renewals before next season.",
  ] },
  { kind: "p", text: "Illustration: a landscaper who gets 40 quote requests in April and answers most of them two days later has 40 homeowners waiting two days while other firms are free to reply. Those numbers are invented for the example. Count your own for one month: when each request arrived and when you first replied." },
  { kind: "aside", tone: "important", text: "This is general guidance, not a recommendation for every landscaping business. A firm that only does commercial grounds maintenance needs a different site from one that builds backyard patios, and digging and licensing rules vary by state: check with your state's 811 center and licensing board for what applies to you." },

  { kind: "h2", text: "FAQ" },
  { kind: "h3", text: "Should a landscaping website show prices?" },
  { kind: "p", text: "For maintenance, a starting price per visit for a typical lawn is often useful and easy to stand behind. For projects, a single number ignores size, access and materials. A typical range with what moves it up or down is honest and still answers the question." },
  { kind: "h3", text: "Do I need separate pages for each service?" },
  { kind: "p", text: "For each service you want more of, yes. Someone searching for a patio builder and someone searching for weekly mowing are looking for different things, and one long page serves neither well." },
  { kind: "h3", text: "When should I update the site?" },
  { kind: "p", text: "Before spring. Add last season's best jobs to the gallery, check that the form and the instant reply work, and update the months each service runs. Doing it in April means doing it during the busiest weeks of the year." },
  { kind: "h3", text: "How do I know if my current site works?" },
  { kind: "p", text: "Open it on your phone on a Sunday evening, fill in your own form with a photo of a yard and see what happens. If nothing comes back until Monday, that is the first thing to fix." },
  { kind: "p", text: [
    "If you would rather have the site and the system that answers it built and tested together, you can ",
    { text: "talk to emmvi", href: "/contact-us/" },
    ".",
  ] },
];

export const landscapingWebsiteDesign: Post = {
  slug: "landscaping-website-design",
  title: "Landscaping Website Design: Projects and Lawn Care",
  description: "Landscaping website design for owners: what homeowners check, projects vs maintenance, the pages to build, a quote form with photos and fast replies.",
  lede: "A homeowner with a muddy yard checks four landscapers' sites. Be the one that replies.",
  category: "Website Design",
  published: "2026-12-28",
  // `alt` vacio como en el resto: la imagen va pegada al titular.
  image: {
    src: "/blog/landscaping-website-design.png",
    width: 1600,
    height: 900,
    alt: "",
  },
  body,
};
