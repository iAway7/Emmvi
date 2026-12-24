import type { Post } from "@/lib/posts";

/**
 * Articulo nuevo del agente de contenido (diciembre de 2026). Palabra clave:
 * "flooring crm". Sin cifras de terceros: no se cita ninguna.
 */
const body: Post["body"] = [
  { kind: "p", text: "It's a Tuesday, 8:15pm. You measured two houses today, laid luxury vinyl in a kitchen and spent an hour in a showroom with a couple who couldn't decide between oak and hickory. Now the phone shows what came in while your knees were on the floor: a form asking for a price on carpet for three bedrooms, a missed call from a landlord with a rental to turn around, a text asking if the samples can stay another week, and a reply to last Thursday's quote that says \"we're still thinking.\"" },
  { kind: "p", text: "Each one takes a minute. Together, at the end of the day, they're easy to lose. A flooring CRM is the one place where every request gets a reply, every measure becomes a quote, and every quote has a next step with a date on it." },

  { kind: "h2", text: "What a flooring CRM is for" },
  { kind: "p", text: "A CRM (customer relationship management system) keeps one record per customer and per job, with every call, text, form, email, photo, measurement and quote attached, plus what happened last and what should happen next. Some flooring platforms also handle takeoffs, ordering and invoicing. This article is about the part before and after the install: the request, the measure, the quote, the follow-up and the review. That's where jobs are won, and where most of them quietly slip." },
  { kind: "p", text: "Flooring has a longer road to a yes than many trades. There's a request, then a visit to measure, then samples, then a quote, then a decision that often waits on a partner, a landlord or a move-in date. Every one of those steps is a place where the job can stall without anyone noticing." },

  { kind: "h2", text: "Fields worth saving per job" },
  { kind: "p", text: "A generic CRM asks for a name, a phone number and an email. For flooring, the job record should hold the details you'd otherwise ask for twice:" },
  { kind: "list", items: [
    [{ text: "Rooms and area.", bold: true }, " Each room with its measurement, stairs counted separately, and closets and hallways noted."],
    [{ text: "Current floor.", bold: true }, " What's down now, whether it comes up, and who removes and disposes of it."],
    [{ text: "Subfloor and moisture.", bold: true }, " Concrete or wood, level or not, and any moisture readings, so the quote doesn't change on install day."],
    [{ text: "Product and samples.", bold: true }, " What they're considering, which samples they have, and when the samples should come back."],
    [{ text: "Extras.", bold: true }, " Moving furniture, baseboards, transitions, stair nosing, underlayment and appliance moves."],
    [{ text: "Timing.", bold: true }, " Move-in date, tenant changeover, or a holiday they want it done before."],
    [{ text: "Decision maker.", bold: true }, " Who else needs to say yes: a partner, a property manager, an insurance adjuster."],
    [{ text: "Source.", bold: true }, " Where the request came from: showroom, website, a referral, a builder or a lead platform."],
  ] },
  { kind: "p", text: "A quick test: at 8pm, can you see who is waiting for a reply, who has been measured but not quoted, which quotes are out and since when, and whose samples are still in someone's living room? If not, the system is an address book with a monthly fee." },

  { kind: "h2", text: "Where flooring jobs slip away" },
  { kind: "h3", text: "Requests answered the next day" },
  { kind: "p", text: [
    "Most requests arrive while you're on a job, with a saw running or adhesive drying. Homeowners usually ask more than one company, and the first one to reply with a time to measure tends to get the visit. An instant reply to every form, and a text back when a call is missed, keep the request warm until you can answer it properly. What to say in those first messages is in ",
    { text: "flooring lead follow-up", href: "/flooring-lead-follow-up/" },
    ".",
  ] },
  { kind: "h3", text: "Measured, never quoted" },
  { kind: "p", text: "This is the stall that's specific to flooring. You've driven out, measured every room and talked through options, and then the quote waits because the numbers have to be worked out at night. Two days later the customer has a price from someone else. A stage called \"Measured\" with a one-day limit makes those visible before they go cold." },
  { kind: "h3", text: "Quotes sent once and never chased" },
  { kind: "p", text: [
    "A floor for a whole level is a real expense. People compare, wait for a paycheck, or look at samples again on the weekend. A quote nobody mentions after sending it usually loses to the company that checked in, not to the cheapest one. Timing and wording are in ",
    { text: "quote follow-up", href: "/quote-follow-up/" },
    ".",
  ] },
  { kind: "h3", text: "Samples that never come back" },
  { kind: "p", text: "Samples left at a house are a reason to get back in touch, and a cost if they disappear. A pickup date on the record, and a reminder text before it, turn the sample return into a natural moment to ask which one they liked." },

  { kind: "h2", text: "Stages for a flooring pipeline" },
  { kind: "p", text: [
    "A pipeline is a row of columns, one per step, with each job as a card that moves left to right. Keep it to the steps a flooring job actually goes through. The general idea behind it is in ",
    { text: "contractor sales pipeline", href: "/contractor-sales-pipeline/" },
    ":",
  ] },
  { kind: "list", ordered: true, items: [
    [{ text: "New request.", bold: true }, " Came in, not yet answered by a person."],
    [{ text: "Measure booked.", bold: true }, " A date and time on the calendar, with a reminder going out the day before."],
    [{ text: "Measured.", bold: true }, " Visit done, quote still to write. This column should almost always be empty."],
    [{ text: "Quote sent.", bold: true }, " Price delivered, follow-up running."],
    [{ text: "Won, to order.", bold: true }, " Deposit in, material to order, install date to confirm."],
    [{ text: "Scheduled.", bold: true }, " Install date set and material confirmed."],
    [{ text: "Installed.", bold: true }, " Job done, final payment and review request to send."],
    [{ text: "Lost.", bold: true }, " With a reason: price, timing, went with someone else, no reply."],
  ] },
  { kind: "p", text: "The \"Lost\" reasons matter more than they look. After a few months they tell you whether you're losing on price, on speed, or on silence, and only one of those is solved by lowering your price." },
  { kind: "aside", tone: "tip", text: "When you book a measure, ask the customer to text a photo of each room first. You arrive knowing what's down now, what furniture needs moving and whether there are stairs, and the quote is faster to write that evening." },

  { kind: "h2", text: "What to automate first" },
  { kind: "p", text: "Automation should do the repetitive messages so you only write the ones that need judgment. In order of what usually helps most:" },
  { kind: "list", items: [
    [{ text: "Instant reply.", bold: true }, " Every form and missed call gets a text within a minute, with a link or two times to book the measure."],
    [{ text: "Measure reminder.", bold: true }, " A text the day before with the time window and a request for photos."],
    [{ text: "Quote follow-up.", bold: true }, " Two or three short check-ins after the quote goes out, stopping as soon as the customer replies."],
    [{ text: "Sample pickup.", bold: true }, " A reminder before the agreed date, with a question about which sample they preferred."],
    [{ text: "Install prep.", bold: true }, " A message a few days before with what to clear, where the crew will park and when to expect them."],
    [{ text: "Review request.", bold: true }, " Sent after the final walkthrough, while the new floor still feels new."],
  ] },
  { kind: "p", text: "Here's what an instant reply to a carpet request might look like:" },
  { kind: "aside", text: "Hi Dana, thanks for asking about carpet for your three bedrooms. We can come and measure Thursday at 10am or Friday at 3pm. Which works? If you can send a photo of each room, we'll bring the right samples." },
  { kind: "p", text: "It answers the request, offers a next step with real times, and asks for something useful. It doesn't quote a price before anyone has seen the rooms." },

  { kind: "h2", text: "After the install" },
  { kind: "p", text: [
    "A finished floor is the easiest moment to ask for a review: the customer is standing on the result. A text with a direct link, sent the same day, is easier to act on than a request a month later. How to set that up is in ",
    { text: "how to get more Google reviews", href: "/how-to-get-more-google-reviews/" },
    "."
  ] },
  { kind: "p", text: "Flooring also comes back. A customer who did the living room this year may do the bedrooms next year, and landlords and property managers have more units. A note on the record (\"wants the upstairs done after summer\") and a reminder on the date turn that into a booked job instead of a hope." },
  { kind: "p", text: [
    "Finally, track where each won job came from. Showroom walk-ins, your website, referrals, builders and lead platforms cost different amounts and close at different rates. Without the source on every record, you can't tell which ones are worth paying for. More on that in ",
    { text: "lead source tracking", href: "/lead-source-tracking/" },
    ".",
  ] },

  { kind: "h2", text: "How to choose one" },
  { kind: "p", text: "There are flooring-specific tools built around takeoffs and estimating, general field-service platforms with flooring pages, and flexible CRMs you set up yourself. Instead of comparing feature lists, check these against how your week actually runs:" },
  { kind: "list", items: [
    [{ text: "One inbox.", bold: true }, " Calls, texts, forms, emails and lead-platform messages all in one place, on your phone."],
    [{ text: "A pipeline you can change.", bold: true }, " Your stages, not a template's, including a \"Measured\" column."],
    [{ text: "Automations that stop.", bold: true }, " Follow-ups that end when the customer replies, so nobody gets a reminder after saying yes."],
    [{ text: "Your data, exportable.", bold: true }, " Customers, jobs and history you can take with you if you switch."],
    [{ text: "Fits your estimating.", bold: true }, " If you already use takeoff software, the CRM should hold the quote and its status, not replace a tool that works."],
  ] },
  { kind: "p", text: [
    "Some flooring companies run this on GoHighLevel, set up for their stages and messages. What that involves is on the ",
    { text: "GoHighLevel automation", href: "/services/gohighlevel-automation/" },
    " page.",
  ] },
  { kind: "aside", tone: "important", text: "This is general guidance, not a recommendation for every business. The right setup depends on how many requests you get, whether you have a showroom, and the tools you already use. Rules on texting customers also vary by country and state, so check consent requirements before turning on automatic messages." },

  { kind: "h2", text: "FAQ" },
  { kind: "h3", text: "Do I need a flooring-specific CRM?" },
  { kind: "p", text: "Not necessarily. What matters is that it holds the fields and stages a flooring job needs: rooms, subfloor, samples, a measure stage and quote follow-up. A general CRM set up well can do that; a flooring tool set up badly won't." },
  { kind: "h3", text: "Can it work with my showroom?" },
  { kind: "p", text: "Yes. Treat a walk-in like any other request: create the record at the counter, note the samples they took, and let the same follow-up run. Marking the source as \"showroom\" shows you later how many walk-ins turn into jobs." },
  { kind: "h3", text: "How do I handle builder and commercial work?" },
  { kind: "p", text: "Keep it in its own pipeline. Builder and commercial jobs have bids, longer timelines and repeat accounts, and mixing them with homeowner quotes hides the residential jobs that need chasing this week." },
  { kind: "h3", text: "How long does setup take?" },
  { kind: "p", text: [
    "The basics (one inbox, the pipeline, an instant reply and a missed call text back) can run within days. Measure reminders, quote follow-up and review requests come next, once the stages match how you work. If you want to talk it through, ",
    { text: "get in touch", href: "/contact-us/" },
    ".",
  ] },
];

export const flooringCrm: Post = {
  slug: "flooring-crm",
  title: "Flooring CRM: From Measure to Signed Quote",
  description:
    "What a flooring CRM should track: requests answered late, rooms measured but never quoted, samples left behind, and quotes nobody follows up on.",
  lede: "Every request, measure and quote in one place, so no floor waits on a reply.",
  category: "CRM",
  published: "2026-12-24",
  // `alt` vacio como en el resto: la imagen va pegada al titular.
  image: {
    src: "/blog/flooring-crm.png",
    width: 1600,
    height: 900,
    alt: "",
  },
  body,
};
