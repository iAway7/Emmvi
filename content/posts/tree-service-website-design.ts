import type { Post } from "@/lib/posts";

/**
 * Articulo nuevo del agente de contenido (diciembre de 2026). Palabra clave:
 * "tree service website design". La unica fuente citada (directorio Find an
 * Arborist de la ISA) se comprobo el dia de publicacion.
 */
const body: Post["body"] = [
  { kind: "p", text: "It is 6am after a night of wind and a homeowner is standing in the yard looking at a large limb lying across the fence, with the rest of the branch hanging over the shed. They search for tree service nearby and open three sites on their phone. The first is a slow page with a slideshow of forest photos. The second has a contact form that says someone will be in touch within two business days. The third says it does storm work in their town, asks for a couple of photos, and texts back a minute later with two times to come and look. That company gets the job." },
  { kind: "p", text: "Tree service website design is about that visitor. A tree company sells two very different things on one site: storm and hazard work that someone needs today, and planned pruning, removals and stump grinding that can wait a few weeks. This article covers what customers check first, how to split the site for both, the pages and form worth building, and what has to happen once the request arrives at 6am." },

  { kind: "h2", text: "What tree service customers check" },
  { kind: "p", text: [
    "The basics of any trade site apply: say what you do and where, one clear action per page, a phone number you can tap, real reviews. The guide to ",
    { text: "contractor website design", href: "/contractor-website-design/" },
    " covers those. A tree service visitor adds a few checks of their own.",
  ] },
  { kind: "h3", text: "Whether you are insured" },
  { kind: "p", text: "Tree work is heavy, high and close to houses, cars and power lines. A homeowner who has read one story about a tree falling on the wrong roof wants to know what happens if something goes wrong. Say plainly that you carry liability insurance and, where it applies, workers' compensation, and that you will send a certificate on request. Do not show a policy amount you cannot back up with the document." },
  { kind: "h3", text: "Who is doing the work" },
  { kind: "p", text: [
    "Many customers cannot judge a good prune from a bad one, so they look for credentials. If someone on your team holds an ISA certification, say so and give the certification ID: the International Society of Arboriculture runs a ",
    { text: "Find an Arborist directory", href: "https://www.isa-arbor.com/Portals/0/Assets/PDF/Certification/FAQs_Find%20An%20Arborist_2026.pdf" },
    " where customers can check ISA credentials with that ID. If nobody on the team is certified, do not imply it. Real photos of your crew and equipment answer the same question in another way.",
  ] },
  { kind: "h3", text: "Whether you will come and look" },
  { kind: "p", text: "Almost no tree job can be priced from a sentence. Customers know this and want to see how the quote works: do you come out, is the visit free, how soon. A line that says \"we look at the tree, then send a written quote, usually within a day\" settles more nerves than a paragraph about your passion for trees." },

  { kind: "h2", text: "Storm work and planned jobs" },
  { kind: "p", text: "The most common mistake on a tree service site is treating a limb on the roof and a yearly prune as the same request. They are bought differently, priced differently and followed up differently." },
  { kind: "list", items: [
    [{ text: "Storm and hazard work", bold: true }, " (a fallen tree, a hanging limb, a tree leaning toward the house) is bought in a hurry. The customer wants to know you do it, how fast you can come and whether you work with insurance claims. They often call several companies and book whoever answers first."],
    [{ text: "Planned work", bold: true }, " (pruning, a removal they have been putting off, stump grinding, a tree health check) is a slower decision. The customer wants to see your work, understand the price and pick a date that suits them."],
  ] },
  { kind: "p", text: "Give each its own path from the homepage, its own page and its own version of the form. Someone with a limb on the shed should not have to scroll past a pruning guide before they can ask for help. After a storm, the same site can lift the storm path to the top of the homepage for a few days and put it back afterwards." },
  { kind: "aside", tone: "tip", text: "Ask on the very first screen of the form whether this is storm damage or planned work. That single answer decides who replies, how fast, what the first message says and which follow-up the request goes into." },

  { kind: "h2", text: "Pages a tree service site needs" },
  { kind: "p", text: "A tree service site can stay small. Each page should answer the questions customers really ask about that service and end with the right short form." },
  { kind: "h3", text: "One page per service you want more of" },
  { kind: "p", text: "Tree removal, pruning and trimming, storm cleanup, stump grinding, land clearing, tree health: whichever you do and want more work on. Each page says how you approach the job, what the customer can expect on the day (noise, access, how long, what is left behind) and what moves the price. People search for \"stump grinding near me\", not for \"our services\", so these pages are also how new customers find you." },
  { kind: "h3", text: "Storm and emergency" },
  { kind: "p", text: "Who to call, when you answer, which areas you can reach in a storm, and what the customer should do while they wait. Be honest about limits: if a tree is touching a power line, tell people to keep clear and contact their utility first, because that part is not yours to fix. A page that says this plainly is trusted more than one that promises to handle everything." },
  { kind: "h3", text: "Permits and access" },
  { kind: "p", text: "Some towns protect certain trees and require a permit before removal, and the rules vary a lot from one place to the next. If you know the local rules where you work, a short note on what you check before a removal saves both sides a surprise. Add a line about access too: whether your equipment needs a gate of a certain width, or whether you can work in a back yard with no vehicle access." },
  { kind: "h3", text: "Service area and about" },
  { kind: "p", text: "The towns you cover, as a list, since a map is hard to read on a phone. Then a short about page with your crew, your trucks and your equipment, and how long you have worked locally. Tree work happens in people's yards, next to their house: seeing who turns up matters." },

  { kind: "h2", text: "Before and after photos" },
  { kind: "p", text: "Tree work photographs well, and most tree company sites still use stock pictures of forests. Those do not help. A forest shows the visitor nothing about how you handle a tight back yard next to a garage." },
  { kind: "list", items: [
    [{ text: "Before and after from the same spot,", bold: true }, " such as an overgrown oak over a roof, then the same oak after a crown reduction. It shows judgment, not just cutting."],
    [{ text: "Work in tight spaces:", bold: true }, " a crane lift over a house, rigging a limb down past a fence. It answers \"can they do mine without breaking something?\""],
    [{ text: "A clean site after the job.", bold: true }, " Customers worry about the mess. A photo of a raked lawn and a ground-down stump answers it."],
    [{ text: "A short caption with the town and the job,", bold: true }, " such as \"Storm-damaged maple removed over a garage, Oak Park\". It reads as real and helps local search."],
  ] },

  { kind: "h2", text: "A form that asks for photos" },
  { kind: "p", text: [
    "A tree quote depends on the size of the tree, where it stands and what is underneath it. The guide to the ",
    { text: "quote request form", href: "/quote-request-form/" },
    " goes field by field. For tree work, keep it short, split it by urgency and ask for photos.",
  ] },
  { kind: "list", items: [
    "Name, mobile number, email and the property address.",
    "Storm damage, or planned work, as two options to tap.",
    "What is needed, as options to tap (removal, pruning, stump grinding, cleanup, not sure).",
    "What is under or near the tree: house, fence, car, power lines, nothing.",
    "Access for equipment: front yard, back yard with gate, back yard with no access.",
    "One or two photos of the tree, ideally one from far enough away to see all of it.",
  ] },
  { kind: "p", text: "The photos do a lot of work. With a full-height photo and one of what sits underneath, the estimator can often tell whether the job needs a climber, a bucket truck or a crane before driving out. For a storm job, they show how urgent it really is, so the worst cases are seen first." },

  { kind: "h2", text: "Replying when the request lands" },
  { kind: "p", text: "Storm requests come in at night and early in the morning, and planned requests come in at weekends, when people are home looking at their yard. Crews are up in trees all day and cannot answer a phone with a chainsaw running. Requests pile up until someone is on the ground, and by then the homeowner has often booked whoever answered first. The site's job does not end when the form is sent." },
  { kind: "list", ordered: true, items: [
    [{ text: "An instant reply to every form.", bold: true }, " A text within a minute saying the request arrived, who you are and what happens next. For storm work, when someone can come and look. For planned work, how the quote visit is booked. It does not price the job, and it stops the homeowner from calling three more companies while they wait."],
    [{ text: "A text back for missed calls,", bold: true }, " asking what happened and for a photo, so the caller is not left listening to voicemail."],
    [{ text: "A follow-up on every quote,", bold: true }, " because planned work is easy to put off. A short message a few days after the quote, and another a week later, keeps the job from going quiet."],
    [{ text: "A review request when the job is finished,", bold: true }, " with a link straight to your Google profile, sent while the clean yard is still fresh."],
  ] },
  { kind: "aside", text: "\"Hi Maria, thanks for the photos of the limb on your fence. This is Ridgeline Tree. Please keep clear of the shed until we have looked at it. We could come today at 2pm or 4pm to assess it, which works better?\"" },
  { kind: "p", text: [
    "Those requests, calls, photos and quotes need to land in one list, tied to the address, so a storm week does not decide who gets an answer. The article on ",
    { text: "tree service lead follow up", href: "/tree-service-lead-follow-up/" },
    " covers the messages in detail, and the one on a ",
    { text: "tree service CRM", href: "/tree-service-crm/" },
    " covers where they live, including quote visits and repeat pruning.",
  ] },
  { kind: "p", text: "Illustration: a tree company that gets 40 requests the morning after a storm and works through them by phone over two days leaves most of those homeowners waiting while other companies are free to reply first. Those numbers are invented for the example. Count your own after the next storm: when each request arrived and when you first replied." },
  { kind: "aside", tone: "important", text: "This is general guidance, not a recommendation for every tree service business. A company that mainly does utility line clearance or commercial contracts needs a different site from one that works for homeowners, and licensing, insurance and tree permit rules vary by state and by town: check what applies where you work." },

  { kind: "h2", text: "FAQ" },
  { kind: "h3", text: "Should a tree service website show prices?" },
  { kind: "p", text: "For simple, repeatable jobs like stump grinding, a starting price or a range with what moves it is useful and easy to stand behind. For removals and pruning, a single number ignores the size of the tree, the access and what is underneath. Explain what drives the price and offer a quick visit or a quote from photos instead." },
  { kind: "h3", text: "Do I need a separate storm page?" },
  { kind: "p", text: "If you do storm work, yes. It is the page people look for when they are stressed and in a hurry, and it should get them to a short form or a phone number in one tap, without reading about pruning first." },
  { kind: "h3", text: "Can I quote from photos alone?" },
  { kind: "p", text: "Sometimes, for small and simple jobs. For most removals, the photos tell you what equipment to bring and how urgent it is, and a short visit still sets the final price. Say on the site which way you work, so customers know what to expect." },
  { kind: "h3", text: "How do I know if my current site works?" },
  { kind: "p", text: "Open it on your phone on a Sunday evening, fill in your own form with a photo of a tree in your street and see what happens. If nothing comes back until Monday, that is the first thing to fix." },
  { kind: "p", text: [
    "If you would rather have the site and the system that answers it built and tested together, you can ",
    { text: "talk to emmvi", href: "/contact-us/" },
    ".",
  ] },
];

export const treeServiceWebsiteDesign: Post = {
  slug: "tree-service-website-design",
  title: "Tree Service Website Design: Storm Calls and Quotes",
  description: "Tree service website design for owners: what customers check, storm work vs planned jobs, the pages to build, a form with photos and a reply in a minute.",
  lede: "A storm drops a limb on a fence at 6am. Be the tree service that replies first.",
  category: "Website Design",
  published: "2026-12-30",
  // `alt` vacio como en el resto: la imagen va pegada al titular.
  image: {
    src: "/blog/tree-service-website-design.png",
    width: 1600,
    height: 900,
    alt: "",
  },
  body,
};
