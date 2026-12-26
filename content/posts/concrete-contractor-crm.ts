import type { Post } from "@/lib/posts";

/**
 * Articulo nuevo del agente de contenido (diciembre de 2026). Palabra clave:
 * "concrete contractor crm". Sin cifras de terceros: no se cita ninguna.
 */
const body: Post["body"] = [
  { kind: "p", text: "It's a Tuesday in April, 6:50pm. You finished a driveway pour at noon, spent the afternoon finishing it, and moved tomorrow's patio because rain is coming on Thursday. Now the phone shows what waited: a form asking for a price on a new driveway, a missed call from someone who wants a slab for a shed, a text from the patio customer asking when the new date is, and an email from a homeowner you measured three weeks ago who never got a number from you." },
  { kind: "p", text: "None of them is complicated. Together, in a season where the weather moves your calendar every week, they're easy to lose. A concrete contractor CRM is the one place where every request gets a reply, every measure turns into a quote, every rain delay gets a new date, and every quote has a next step." },

  { kind: "h2", text: "What a concrete CRM is for" },
  { kind: "p", text: "A CRM (customer relationship management system) keeps one record per customer and per job, with every call, text, form, email, photo and quote attached, plus what happened last and what should happen next. Some concrete tools also do takeoffs, yardage and job costing. This article is about the part around the pour: the request, the measure, the quote, the follow-up, the scheduling, the reschedules and the review." },
  { kind: "p", text: "Concrete jobs have a few habits that a generic CRM doesn't plan for. The price depends on a measure and a look at the ground. The pour date depends on the forecast and the ready-mix plant. And in colder places, a big share of the year is spent quoting work that won't be poured until spring." },

  { kind: "h2", text: "Fields to save on every job" },
  { kind: "p", text: "A generic CRM asks for a name, a phone number and an email. A concrete record should hold what you'd otherwise ask for twice, or find out with the truck on the street:" },
  { kind: "list", items: [
    [{ text: "Type of job.", bold: true }, " Driveway, patio, sidewalk, slab, steps, foundation or repair."],
    [{ text: "Size.", bold: true }, " Rough square footage from the customer, then the real measure from the visit."],
    [{ text: "Tear-out or new.", bold: true }, " Whether old concrete or asphalt comes out, and who hauls it."],
    [{ text: "Finish.", bold: true }, " Broom, exposed aggregate, stamped or colored, so the quote compares like with like."],
    [{ text: "Access.", bold: true }, " Whether a truck can reach the pour or it needs a pump or wheelbarrows, plus any slope or drainage issue you saw."],
    [{ text: "Site photos.", bold: true }, " The area, the existing surface, cracks and where water sits after rain."],
    [{ text: "Target date.", bold: true }, " A sale of the house, an RV arriving, or \"before winter\"."],
    [{ text: "Source.", bold: true }, " Website, referral, yard sign, a lead platform or a builder you work with."],
  ] },
  { kind: "p", text: "A quick test: on a Tuesday night, can you see who is waiting for a reply, which measures still have no quote, which quotes are out and since when, and which pours moved because of the weather? If not, the system is an address book with a monthly fee." },

  { kind: "h2", text: "Where concrete jobs go quiet" },
  { kind: "h3", text: "Requests answered after the pour" },
  { kind: "p", text: [
    "Concrete requests come in while your hands are full, and a pour doesn't wait for you to check your phone. Homeowners usually ask more than one contractor, and the first to reply with a time for a measure tends to get it. An instant reply to every form, and a text back when a call is missed, hold the request until you can answer properly. The first messages themselves are covered in ",
    { text: "concrete contractor lead follow-up", href: "/concrete-contractor-lead-follow-up/" },
    ".",
  ] },
  { kind: "h3", text: "Measured, never quoted" },
  { kind: "p", text: "The measure happens on a Saturday morning. The numbers go on a notepad or in your head. Then the week fills up with pours, and the quote waits. By the time it goes out, the homeowner has signed with someone else. A stage for \"measured, quote to send\", with the measure date on the card, makes those jobs visible before they go cold." },
  { kind: "h3", text: "Quotes sent once and never chased" },
  { kind: "p", text: [
    "A new driveway is a big check for most households. People compare, talk to their partner, and wait for a better month. A quote that nobody mentions after sending it usually loses to the contractor who checked in, not to the cheapest one. Timing and wording are in ",
    { text: "quote follow-up", href: "/quote-follow-up/" },
    ".",
  ] },
  { kind: "h3", text: "Rain dates nobody confirmed" },
  { kind: "p", text: "When the forecast moves a pour, the crew knows, the plant knows, and sometimes the customer is the last to find out. A homeowner who took a morning off or moved the cars for nothing starts to doubt the whole job. Every reschedule should send a short message with the reason and the new date, and the card should show it." },

  { kind: "h2", text: "Stages for a concrete pipeline" },
  { kind: "p", text: [
    "A pipeline is a row of columns, one per step, with each job as a card that moves left to right. Keep it to the steps a concrete job actually goes through. The general idea is in ",
    { text: "contractor sales pipeline", href: "/contractor-sales-pipeline/" },
    ":",
  ] },
  { kind: "list", ordered: true, items: [
    [{ text: "New request.", bold: true }, " Came in, not yet answered by a person."],
    [{ text: "Measure booked.", bold: true }, " A date on the calendar, with a reminder the day before."],
    [{ text: "Measured.", bold: true }, " Visit done, quote still to send. This column should stay short."],
    [{ text: "Quote sent.", bold: true }, " Delivered, follow-up running."],
    [{ text: "Signed.", bold: true }, " Deposit in, contract back."],
    [{ text: "Scheduled.", bold: true }, " Pour date set, ready-mix ordered, utility locate requested if you dig."],
    [{ text: "Poured.", bold: true }, " Done and curing, with the date the customer can walk or drive on it."],
    [{ text: "Paid.", bold: true }, " Final payment in, review request to send."],
    [{ text: "Lost.", bold: true }, " With a reason: price, timing, went with someone else, no reply."],
  ] },
  { kind: "p", text: "If you also bid for builders or general contractors, give that work its own pipeline. Bids to companies move by deadlines and plans, not by homeowners making up their minds, and mixing both makes each harder to read." },
  { kind: "aside", tone: "tip", text: "When you book a measure, ask the homeowner to text two photos first: one of the whole area from the street and one close-up of the worst crack or the spot where water sits. You arrive knowing what's there, and the quote is faster to write that evening." },

  { kind: "h2", text: "What to automate first" },
  { kind: "p", text: "Automation should send the repetitive messages so you only write the ones that need judgment. In order of what usually helps most:" },
  { kind: "list", items: [
    [{ text: "Instant reply.", bold: true }, " Every form and missed call gets a text within a minute, with two times for a measure or a booking link."],
    [{ text: "Measure reminder.", bold: true }, " A text the day before with the time window and a request for photos."],
    [{ text: "Quote follow-up.", bold: true }, " Two or three short check-ins after the quote goes out, stopping as soon as the customer replies."],
    [{ text: "Pour prep.", bold: true }, " A message a few days before: move the cars, keep pets inside, where the truck will park."],
    [{ text: "Reschedule notice.", bold: true }, " A short template you send in one tap when the weather moves a pour, with space for the new date."],
    [{ text: "Curing reminder.", bold: true }, " A note after the pour with when it's safe to walk and to drive on it."],
    [{ text: "Review request.", bold: true }, " Sent once the customer can use the new surface."],
  ] },
  { kind: "p", text: "Here's what an instant reply to a new driveway request might look like:" },
  { kind: "aside", text: "Hi Rosa, thanks for asking about a new driveway. We can come out and measure Thursday at 5pm or Saturday at 9am. Which works? If you can text a photo of the driveway from the street, we'll come with a rough idea already." },
  { kind: "p", text: "It answers the request, offers a next step with real times, and asks for something useful. It doesn't give a price before anyone has measured." },

  { kind: "h2", text: "After the pour" },
  { kind: "p", text: [
    "A finished driveway or patio is a good moment to ask for a review, as soon as the customer can use it. A text with a direct link is easier to act on than a request a month later. How to set that up is in ",
    { text: "how to get more Google reviews", href: "/how-to-get-more-google-reviews/" },
    ".",
  ] },
  { kind: "p", text: "Concrete also brings back work. Some finishes need resealing every few years, customers who did the driveway often want the walkway or the patio next, and neighbors ask who poured it. A note on the record (\"wants the patio next spring\") and a reminder on that date turn a maybe into a booked measure." },
  { kind: "p", text: "Finally, save the source on every won job. Referrals, your website, yard signs and lead platforms cost different amounts and close at different rates, and you can only compare them if each record says where it came from." },

  { kind: "h2", text: "How to choose one" },
  { kind: "p", text: "There are concrete tools built around estimating and yardage, general field-service platforms with a concrete page, and flexible CRMs you set up yourself. Instead of comparing feature lists, check them against how your season actually runs:" },
  { kind: "list", items: [
    [{ text: "One inbox.", bold: true }, " Calls, texts, forms, emails and lead-platform messages in one place, on your phone."],
    [{ text: "A pipeline you can change.", bold: true }, " Your stages, including a \"measured\" stage and a separate one for builder bids."],
    [{ text: "Easy reschedules.", bold: true }, " Moving a pour date should update the calendar and message the customer, not mean three separate steps."],
    [{ text: "Automations that stop.", bold: true }, " Follow-ups that end when the customer replies, so nobody gets a reminder after signing."],
    [{ text: "Your data, exportable.", bold: true }, " Customers, jobs and history you can take with you if you switch."],
  ] },
  { kind: "p", text: [
    "Some concrete contractors run this on GoHighLevel, set up for their stages and messages. What that involves is on the ",
    { text: "GoHighLevel automation", href: "/services/gohighlevel-automation/" },
    " page.",
  ] },
  { kind: "aside", tone: "important", text: "This is general guidance, not a recommendation for every business. The right setup depends on how many requests you get, whether you work for homeowners or builders, and the tools you already use. Rules on texting customers also vary by country and state, so check consent requirements before turning on automatic messages." },

  { kind: "h2", text: "FAQ" },
  { kind: "h3", text: "Do I need a concrete-specific CRM?" },
  { kind: "p", text: "Not necessarily. What matters is that it holds the fields and stages a concrete job needs: size, finish, tear-out, access, site photos, a \"measured\" stage and an easy way to move pour dates. A general CRM set up well can do that; a concrete tool set up badly won't." },
  { kind: "h3", text: "How do I handle the winter months?" },
  { kind: "p", text: "In cold places, winter is when spring's pours are decided. Use the quiet months to reply to every request, measure when the ground allows, and get contracts signed. A short message in late winter to everyone marked \"next year\" fills the first weeks of the calendar before the rush." },
  { kind: "h3", text: "Should repairs go in the same pipeline?" },
  { kind: "p", text: "Only if you do a few. Crack repairs, leveling and small patches are quicker and close faster, so a separate short pipeline keeps them moving and keeps your bigger jobs easy to read." },
  { kind: "h3", text: "How long does setup take?" },
  { kind: "p", text: [
    "The basics (one inbox, the pipeline, an instant reply and a missed call text back) can run within days. Quote follow-up, reschedule notices and review requests come next, once the stages match how you work. If you want to talk it through, ",
    { text: "get in touch", href: "/contact-us/" },
    ".",
  ] },
];

export const concreteContractorCrm: Post = {
  slug: "concrete-contractor-crm",
  title: "Concrete Contractor CRM: Measures, Pours and Quotes",
  description:
    "What a concrete contractor CRM should track: requests answered after the pour, measures never quoted, rain dates nobody confirmed, and unchased quotes.",
  lede: "Every request, measure and pour date in one place, so no job waits on a reply.",
  category: "CRM",
  published: "2026-12-26",
  // `alt` vacio como en el resto: la imagen va pegada al titular.
  image: {
    src: "/blog/concrete-contractor-crm.png",
    width: 1600,
    height: 900,
    alt: "",
  },
  body,
};
