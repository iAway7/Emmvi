import type { Post } from "@/lib/posts";

/**
 * Articulo nuevo del agente de contenido (enero de 2027). Palabra clave:
 * "pool builder website design". La unica fuente citada (Safety Barrier
 * Guidelines for Residential Pools, CPSC, publicacion 362) se comprobo el dia
 * de publicacion.
 */
const body: Post["body"] = [
  { kind: "p", text: "It is 9pm on a Sunday in January. A couple has spent the evening talking about a pool for next summer, and one of them opens three pool builder sites on a phone. The first is a slideshow of resort pools with a contact page that asks for a message. The second has a form that ends with \"we will be in touch\". The third shows pools built in their county, asks four quick questions about the backyard, and texts back a minute later with two times for a design visit. The couple will still compare quotes for weeks, but the third company is now the one they are talking to." },
  { kind: "p", text: "Pool builder website design is about that moment and the long months after it. A pool is one of the biggest purchases a homeowner makes, so the site has two jobs: earn enough trust for a first visit, and hand every request to a system that keeps the conversation going. This article covers what buyers check, the pages to build, the gallery, the form and the reply." },

  { kind: "h2", text: "What pool buyers check first" },
  { kind: "p", text: [
    "The basics of any trade site apply: say what you build and where, one clear action per page, a number you can tap, real reviews. The guide to ",
    { text: "contractor website design", href: "/contractor-website-design/" },
    " covers those. A pool buyer adds a few questions of their own.",
  ] },
  { kind: "h3", text: "Whether you build pools like theirs" },
  { kind: "p", text: "Concrete, fiberglass or vinyl liner, a small plunge pool or a full backyard with a spa and a patio. Buyers look for proof that you build the kind of pool they have in mind, at roughly the size of their yard. Say plainly which pool types you build and which you do not. A fiberglass installer who is clear about it saves everyone a wasted visit." },
  { kind: "h3", text: "Whether the budget is realistic" },
  { kind: "p", text: "Most buyers have no idea what a pool costs until someone tells them, and many are afraid to ask. You do not need a price list. Explain what moves the price (type, size, access for machinery, decking, features) and, if you are comfortable with it, give the range where most of your projects start. If you offer financing through a lender, say so and link to it." },
  { kind: "h3", text: "How long it takes" },
  { kind: "p", text: "Buyers want to know if a pool they ask about in winter can be ready for summer. Describe your process in steps: design visit, proposal, permits, dig, build, finish. Give the usual time for each step if you know it, and say what can delay it, such as permit queues or weather. An honest timeline is more convincing than a promise." },

  { kind: "h2", text: "Pages a pool builder site needs" },
  { kind: "p", text: "A pool builder site does not need dozens of pages. It needs a few that answer real questions and end with the same short form." },
  { kind: "h3", text: "One page per pool type" },
  { kind: "p", text: "A page for each type you build: what it suits, how long it usually takes, how it is maintained, and a few of your own projects of that type. People search for \"fiberglass pool installer\" and \"concrete pool builder\" in their town, not for \"our services\", so these pages are also how new buyers find you." },
  { kind: "h3", text: "Process and permits" },
  { kind: "p", text: "One page that walks through a project from first visit to first swim, including who handles permits and inspections." },
  { kind: "p", text: [
    "Pool barriers belong on this page too. The U.S. Consumer Product Safety Commission's ",
    { text: "Safety Barrier Guidelines for Residential Pools", href: "https://www.cpsc.gov/s3fs-public/SafetyBarrierGuidelinesPub362_0423.pdf" },
    " recommend that the top of a pool barrier be at least 48 inches above grade. The guidelines are not mandatory, and many local codes set their own rules, some stricter. Saying on your site that you plan the fence or barrier with the pool, and check what your county requires, answers a question most parents already have.",
  ] },
  { kind: "h3", text: "Service area and about" },
  { kind: "p", text: "The towns and counties you build in, as a list, since a map is hard to read on a phone. Then a short about page with your crews, your equipment and how long you have been building locally. If you also do renovations, resurfacing or service, give them their own pages so a renovation request does not go into the same queue as a new build." },

  { kind: "h2", text: "A gallery of real builds" },
  { kind: "p", text: "A pool is bought with the eyes, and most pool sites lean on stock photos of hotel pools. Those show what a pool could be, not what you build." },
  { kind: "list", items: [
    [{ text: "The same yard before, during and after", bold: true }, ", such as a bare lawn, the dig, the shell, then the finished pool at dusk. It shows the buyer what they are signing up for and that you finish what you start."],
    [{ text: "A caption with the town, the type and the size", bold: true }, ", such as \"Fiberglass, 14 by 28, Frisco\". It reads as real, helps local search and lets buyers compare with their own yard."],
    [{ text: "Small yards too", bold: true }, ". Many buyers assume their yard is too small or too sloped. A few compact or tricky builds tell them to ask anyway."],
  ] },
  { kind: "p", text: "Keep the gallery fast. Large photos straight from a camera make the page slow on a phone, and the buyer on a sofa at 9pm will not wait for it. Compressed images at the right size load quickly and look the same." },

  { kind: "h2", text: "A form that qualifies the project" },
  { kind: "p", text: [
    "The guide to the ",
    { text: "quote request form", href: "/quote-request-form/" },
    " goes field by field. For pools, a few extra answers let you prepare the first visit instead of starting from zero.",
  ] },
  { kind: "list", items: [
    "Name, mobile number and the property address.",
    "The type of pool they have in mind, or \"not sure yet\".",
    "When they would like to swim in it, such as this summer, next year or just exploring.",
    "A rough budget range, with \"not sure\" as an option.",
    "Whether a truck can get into the backyard, as yes, no or not sure.",
    "An optional photo of the backyard.",
  ] },
  { kind: "p", text: "A backyard photo and the access answer tell you a lot before anyone drives out: slope, trees, fences, and whether an excavator fits through the side gate. The timeline answer tells you who to call first. Keep every field except the contact details optional. A buyer who is not sure about the budget should still be able to send the request." },
  { kind: "aside", tone: "tip", text: "Ask when they want to swim, not when they want to start. Buyers rarely know how long a build takes, but they always know whether they want the pool for this summer, and that one answer sorts urgent projects from early research." },

  { kind: "h2", text: "Replying when the request lands" },
  { kind: "p", text: "Pool requests arrive in the evening and at weekends, and most of them in winter and early spring, when crews are busy finishing last year's builds or doing off-season work. By Monday afternoon, the couple from Sunday night has often booked a design visit with someone else. The site's job does not end when the form is sent." },
  { kind: "list", ordered: true, items: [
    [{ text: "An instant reply to every request.", bold: true }, " A text within a minute saying the request arrived, who you are and what happens next, with a way to book the design visit. It does not quote the pool. It keeps the buyer from filling in three more forms while they wait."],
    [{ text: "A text back for missed calls", bold: true }, ", asking what kind of pool they are thinking about, so the caller is not left on voicemail. The article on ",
      { text: "missed call text back", href: "/missed-call-text-back/" }, " explains how it works."],
    [{ text: "A follow-up on every proposal", bold: true }, ". A pool proposal can sit on a kitchen table for weeks. A short message a few days after it is sent, and more spaced out over the following weeks, keeps you in the conversation until they decide."],
    [{ text: "Build updates and a review request", bold: true }, ". Short messages at the dig, the shell and the finish, then a link to your Google profile once the family has had the first swim."],
  ] },
  { kind: "aside", text: "\"Hi Laura, thanks for your pool request. This is Bluewater Pools. We build fiberglass and concrete pools in your area. The next step is a free design visit in your backyard, about an hour. We have Wednesday at 4pm or Saturday at 10am. Which works better?\"" },
  { kind: "p", text: [
    "All of it needs to land in one list, tied to the address, so a busy week does not decide who gets an answer. The article on ",
    { text: "pool builder lead follow up", href: "/pool-builder-lead-follow-up/" },
    " covers the messages in detail, and the one on a ",
    { text: "pool builder CRM", href: "/pool-builder-crm/" },
    " covers where they live, from design and permits to the finished build.",
  ] },
  { kind: "p", text: "Illustration: if 20 pool requests arrive on weekend evenings in February and the first reply goes out on Monday afternoon, each of those buyers has had a day or two to talk to other builders. Those numbers are invented for the example. Count your own for a month: when each request arrived and when someone first replied." },
  { kind: "aside", tone: "important", text: "This is general guidance, not a recommendation for every pool business. A builder focused on large custom concrete projects needs a different site from a fiberglass installer selling standard models, and permit, barrier and licensing rules vary by state and county: check what applies where you build." },

  { kind: "h2", text: "FAQ" },
  { kind: "h3", text: "Should a pool builder website show prices?" },
  { kind: "p", text: "A single price is misleading, because size, type, access and features change the total a lot. A starting range with what moves it is useful, and it filters out buyers who are far from your typical project. The real number comes after the design visit." },
  { kind: "h3", text: "Do I need a 3D design tool on the site?" },
  { kind: "p", text: "Not on the site. Buyers like to see a design of their own yard, but that belongs in the proposal after the visit. On the site, real photos of finished builds do more than any configurator." },
  { kind: "h3", text: "Is a template site good enough?" },
  { kind: "p", text: "A template can look fine. What matters more is whether it loads fast on a phone, whether the gallery shows your own builds, and whether anyone replies within minutes. Most template sites stop at sending an email to an inbox." },
  { kind: "h3", text: "How do I know if my current site works?" },
  { kind: "p", text: "Open it on your phone on a Sunday evening, fill in your own form as if you wanted a pool for summer, and see what happens. If nothing comes back until someone opens the inbox on Monday, that is the first thing to fix." },
  { kind: "p", text: [
    "If you would rather have the site and the system that answers it built and tested together, you can ",
    { text: "talk to emmvi", href: "/contact-us/" },
    ".",
  ] },
];

export const poolBuilderWebsiteDesign: Post = {
  slug: "pool-builder-website-design",
  title: "Pool Builder Website Design: From Search to Site Visit",
  description: "Pool builder website design for owners: what buyers check, the pages to build, a gallery of real builds, a form that qualifies and a reply in a minute.",
  lede: "Pools are researched on a sofa at 9pm. Be the builder who answers that night.",
  category: "Website Design",
  published: "2027-01-01",
  // `alt` vacio como en el resto: la imagen va pegada al titular.
  image: {
    src: "/blog/pool-builder-website-design.png",
    width: 1600,
    height: 900,
    alt: "",
  },
  body,
};
