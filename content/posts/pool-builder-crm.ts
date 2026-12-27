import type { Post } from "@/lib/posts";

/**
 * Articulo nuevo del agente de contenido (diciembre de 2026). Palabra clave:
 * "pool builder crm". Sin cifras de terceros: no se cita ninguna.
 */
const body: Post["body"] = [
  { kind: "p", text: "It's a Thursday in March, 8:40pm. You spent the day between a dig, a steel inspection and a design meeting at a kitchen table. Now the phone shows what waited: a quote request from a couple who want a pool before July, a missed call from someone asking about a spa, a text from a customer mid-build asking when the plaster crew is coming, and an email from a family you designed a pool for in January who never got a revised price after they asked to drop the waterfall." },
  { kind: "p", text: "Each one is a five-minute job. Together, at the start of the season, they're how pool builders lose sales they had almost won, and how happy customers turn into anxious ones. A pool builder CRM is the one place where every request gets a reply, every design has a next step, and every customer in the middle of a build knows what comes next." },

  { kind: "h2", text: "What a pool builder CRM is for" },
  { kind: "p", text: "A CRM (customer relationship management system) keeps one record per customer and per project, with every call, text, form, email, drawing and quote attached, plus what happened last and what should happen next. Some pool software also does 3D design, takeoffs and job costing. This article is about the part around the build: the request, the consult, the design, the quote, the financing, the permit, the updates during construction and the review at the end." },
  { kind: "p", text: "Pool sales are different from most home-service work in three ways. They are slow, often months from first contact to signature. They depend on things outside your control, like a loan approval, an HOA or a permit office. And once signed, the job runs for weeks, through several crews, with a customer watching a hole in the backyard and wondering what's happening." },

  { kind: "h2", text: "Fields to save on every project" },
  { kind: "p", text: "A generic CRM asks for a name, a phone number and an email. A pool record should hold what you'd otherwise ask for twice, or discover on dig day:" },
  { kind: "list", items: [
    [{ text: "Pool type.", bold: true }, " Gunite, fiberglass or vinyl liner, plus spa, water features or a full backyard."],
    [{ text: "Budget range.", bold: true }, " What the customer said, in their words, so the design starts in the right place."],
    [{ text: "Financing.", bold: true }, " Cash or loan, and if loan, where the application stands."],
    [{ text: "Access.", bold: true }, " Gate width, slopes, fences to remove, and whether a machine can reach the yard."],
    [{ text: "Site notes.", bold: true }, " Easements, septic, utilities, trees and any HOA approval needed."],
    [{ text: "Target date.", bold: true }, " \"Swimming by the Fourth of July\" or \"no rush\"."],
    [{ text: "Design versions.", bold: true }, " Each drawing and quote with its date, so you know which one the customer is looking at."],
    [{ text: "Source.", bold: true }, " Website, referral, home show, a lead platform or a neighbor who saw your sign."],
  ] },
  { kind: "p", text: "A quick test: tonight, can you see who is waiting for a reply, which designs have no quote yet, which quotes are out and since when, which loans and permits are pending, and which builds are waiting on the next crew? If not, the system is an address book." },

  { kind: "h2", text: "Where pool sales stall" },
  { kind: "h3", text: "Requests answered on Tuesday" },
  { kind: "p", text: [
    "Pool requests arrive in the evenings and at weekends, when families talk about the summer. Most of them ask more than one builder. An instant text that thanks them and offers two times for a consult holds the request until a person can call. The messages themselves are covered in ",
    { text: "pool builder lead follow-up", href: "/pool-builder-lead-follow-up/" },
    ".",
  ] },
  { kind: "h3", text: "Designed, never revised" },
  { kind: "p", text: "The first design is rarely the last. The customer asks to drop the waterfall, add a sun shelf, or move the spa. That revision request lands in an email or a text, and it waits behind this week's builds. By the time the new price goes out, they've signed with a builder who answered in two days. A stage for \"revision requested\", with the date on the card, keeps those projects in front of you." },
  { kind: "h3", text: "Quotes nobody mentions again" },
  { kind: "p", text: [
    "Nobody signs for a pool the night they get the price. They compare, sleep on it, talk to the bank. A quote that's never mentioned again usually loses to the builder who checked in, not to the cheapest one. Timing and wording are in ",
    { text: "quote follow-up", href: "/quote-follow-up/" },
    ".",
  ] },
  { kind: "h3", text: "Waiting on the bank or the city" },
  { kind: "p", text: "A signed contract can sit for weeks waiting on a loan or a permit. Nobody is selling anything during that time, so nobody writes. The customer, who just committed to the biggest purchase for their house in years, hears nothing. A short message when the permit is submitted, and another when it's approved, costs nothing and stops the \"is everything OK?\" calls." },

  { kind: "h2", text: "Two pipelines, not one" },
  { kind: "p", text: [
    "A pipeline is a row of columns, one per step, with each project as a card that moves left to right. Pool builders usually need two: one for the sale and one for the build. The general idea is in ",
    { text: "contractor sales pipeline", href: "/contractor-sales-pipeline/" },
    ". The sales pipeline:",
  ] },
  { kind: "list", ordered: true, items: [
    [{ text: "New request.", bold: true }, " Came in, not yet answered by a person."],
    [{ text: "Consult booked.", bold: true }, " A date and time, with a reminder the day before."],
    [{ text: "Design in progress.", bold: true }, " Consult done, drawing and price being prepared."],
    [{ text: "Quote sent.", bold: true }, " Delivered and walked through, follow-up running."],
    [{ text: "Revision requested.", bold: true }, " The customer asked for changes. This column should stay short."],
    [{ text: "Signed.", bold: true }, " Contract back, deposit in."],
    [{ text: "Lost.", bold: true }, " With a reason: price, timing, went with someone else, financing, no reply."],
  ] },
  { kind: "p", text: "Then the build pipeline, with the steps your crews actually follow. For a gunite pool it might be: permit submitted, permit approved, dig, steel, plumbing and electrical, shotcrete, tile and coping, decking, plaster, startup, handover. A fiberglass or vinyl build has different steps; use your own." },
  { kind: "p", text: "Keeping the two apart matters. The sales pipeline tells you where next season's revenue is. The build pipeline tells you who is waiting on what this week. Mixed together, neither is easy to read." },
  { kind: "aside", tone: "tip", text: "Attach a short customer message to each build stage, written once and sent when the card moves: what just happened, what comes next and roughly when. Moving the card is something the office already does, so the update goes out without anyone remembering to write it." },

  { kind: "h2", text: "What to automate first" },
  { kind: "p", text: "Automation should send the repetitive messages so you only write the ones that need judgment. In order of what usually helps most:" },
  { kind: "list", items: [
    [{ text: "Instant reply.", bold: true }, " Every form and missed call gets a text within a minute, with two consult times or a booking link."],
    [{ text: "Consult reminder.", bold: true }, " A text the day before, asking both decision-makers to be there and to have a rough budget in mind."],
    [{ text: "Quote follow-up.", bold: true }, " Short check-ins after the quote, spaced over a few weeks, stopping as soon as the customer replies."],
    [{ text: "Permit and financing updates.", bold: true }, " A message when each one is submitted and when it clears."],
    [{ text: "Build stage updates.", bold: true }, " One message per stage, sent when the card moves."],
    [{ text: "Startup and care.", bold: true }, " After handover, a reminder about the first weeks of water care, and when to call you."],
    [{ text: "Review request.", bold: true }, " Sent once the family has been swimming for a few days."],
  ] },
  { kind: "p", text: "Here's what a build update might look like when the card moves to \"steel\":" },
  { kind: "aside", text: "Hi Laura, the dig is done and the steel crew is booked for Wednesday. After that comes the inspection, then plumbing. You'll get a text at each step. Any questions, just reply here." },
  { kind: "p", text: "It says what happened, what comes next and how to ask. It doesn't promise a fill date that depends on an inspector or the weather." },

  { kind: "h2", text: "After the first swim" },
  { kind: "p", text: [
    "The best moment to ask for a review is a few days after the pool is full, when the family has used it and the construction mess is gone. A text with a direct link is easier to act on than a request a month later. How to set that up is in ",
    { text: "how to get more Google reviews", href: "/how-to-get-more-google-reviews/" },
    ".",
  ] },
  { kind: "p", text: "A pool customer also comes back. Many want a cover, heating, lighting, an outdoor kitchen, or a remodel years later, and they send their neighbors. Save those wishes on the record (\"wants a heater next year\") with a reminder on a date, and tag referrals with who sent them so you can thank them." },
  { kind: "p", text: "Finally, keep the source on every signed project. Home shows, referrals, your website and lead platforms cost different amounts and close at different rates, and you can only compare them if each record says where it came from." },

  { kind: "h2", text: "How to choose one" },
  { kind: "p", text: "There are pool-specific platforms built around design and estimating, general construction tools with a pool page, and flexible CRMs you set up yourself. Instead of comparing feature lists, check each against how your season runs:" },
  { kind: "list", items: [
    [{ text: "One inbox.", bold: true }, " Calls, texts, forms, emails and lead-platform messages in one place, on your phone."],
    [{ text: "Two pipelines you can change.", bold: true }, " Your sales stages and your build stages, not someone else's."],
    [{ text: "Messages tied to stages.", bold: true }, " Moving a build card can send the customer update without a separate step."],
    [{ text: "Automations that stop.", bold: true }, " Follow-ups that end when the customer replies or signs."],
    [{ text: "Your data, exportable.", bold: true }, " Customers, projects and history you can take with you if you switch."],
  ] },
  { kind: "p", text: [
    "Some pool builders run this on GoHighLevel, set up for their stages and messages, next to the design software they already use. What that involves is on the ",
    { text: "GoHighLevel automation", href: "/services/gohighlevel-automation/" },
    " page.",
  ] },
  { kind: "aside", tone: "important", text: "This is general guidance, not a recommendation for every business. The right setup depends on how many pools you build a year, whether you also do service and remodels, and the tools you already use. Rules on texting customers vary by country and state, so check consent requirements before turning on automatic messages." },

  { kind: "h2", text: "FAQ" },
  { kind: "h3", text: "Do I need pool-specific software?" },
  { kind: "p", text: "Not necessarily. If you already have design and estimating software you like, what's often missing is the part around it: replies, follow-up and customer updates. A general CRM set up with your stages can do that next to your design tool. A pool platform that nobody keeps up to date won't." },
  { kind: "h3", text: "Should service and remodels share the CRM?" },
  { kind: "p", text: "The same customer records, yes, so a family that built with you shows up when they call about a leak or a resurface. The pipelines, no. Service calls and remodels move at a different pace from new builds and deserve their own columns." },
  { kind: "h3", text: "How do I use the off-season?" },
  { kind: "p", text: "Winter is when many families decide next summer's pool. Reply to every request, book consults, finish designs and get contracts signed so permits can be filed early. A short message in late winter to everyone marked \"maybe next year\" brings some of them back before the rush." },
  { kind: "h3", text: "How long does setup take?" },
  { kind: "p", text: [
    "The basics (one inbox, the sales pipeline, an instant reply and a missed call text back) can run within days. Build updates, quote follow-up and review requests come next, once the stages match how your crews work. If you want to talk it through, ",
    { text: "get in touch", href: "/contact-us/" },
    ".",
  ] },
];

export const poolBuilderCrm: Post = {
  slug: "pool-builder-crm",
  title: "Pool Builder CRM: Designs, Permits and Build Updates",
  description:
    "What a pool builder CRM should track: requests answered late, designs never revised, quotes never chased, and customers left waiting through the build.",
  lede: "Every request, design and build stage in one place, so no family waits on you.",
  category: "CRM",
  published: "2026-12-27",
  // `alt` vacio como en el resto: la imagen va pegada al titular.
  image: {
    src: "/blog/pool-builder-crm.png",
    width: 1600,
    height: 900,
    alt: "",
  },
  body,
};
