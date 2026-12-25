import type { Post } from "@/lib/posts";

/**
 * Articulo nuevo del agente de contenido (diciembre de 2026). Palabra clave:
 * "deck builder crm". Sin cifras de terceros: no se cita ninguna.
 */
const body: Post["body"] = [
  { kind: "p", text: "It's a Thursday in March, 7:40pm. You spent the day setting footings for a composite deck, met a couple about replacing a rotten one, and answered three calls from the truck. Now the phone shows what you missed: a form asking about a 16 by 20 deck with stairs to the yard, a voicemail from someone who wants a price on resurfacing, a text from last month's customer asking whether the permit came through, and an email from a homeowner who got your design two weeks ago and hasn't said a word since." },
  { kind: "p", text: "None of them is hard. Together, in the busiest season, they're easy to lose. A deck builder CRM is the one place where every request gets a reply, every design has a date to talk, every permit has someone watching it, and every quote has a next step." },

  { kind: "h2", text: "What a deck builder CRM is for" },
  { kind: "p", text: "A CRM (customer relationship management system) keeps one record per customer and per job, with every call, text, form, email, photo, sketch and quote attached, plus what happened last and what should happen next. Some deck platforms also handle material takeoffs, crew schedules and invoicing. This article is about the part around the build: the request, the site visit, the design, the permit, the quote, the follow-up and the review." },
  { kind: "p", text: "Deck jobs have a long and uneven road to a signature. There's a request, a site visit, a design or sketch, a price, often an HOA approval and a permit, and a homeowner who wants it done before summer but signs in April. Each of those steps can stall for weeks, and in spring you won't notice which ones did." },

  { kind: "h2", text: "Fields to save on every deck" },
  { kind: "p", text: "A generic CRM asks for a name, a phone number and an email. A deck record should hold what you'd otherwise ask for twice, or find out on build day:" },
  { kind: "list", items: [
    [{ text: "Size and shape.", bold: true }, " Rough dimensions, levels, stairs and any built-in benches or planters."],
    [{ text: "Height off the ground.", bold: true }, " Ground level or second story changes the framing, the railing and often the permit."],
    [{ text: "Material.", bold: true }, " Pressure-treated, cedar or composite, and the color or line they liked, so the quote compares like with like."],
    [{ text: "New build or replacement.", bold: true }, " What's there now, whether it comes down, and who hauls it away."],
    [{ text: "Site photos.", bold: true }, " The back of the house, the slope, doors, windows and where the stairs would land."],
    [{ text: "Permit and HOA.", bold: true }, " Whether either applies, who submits, and the date it went in."],
    [{ text: "Target date.", bold: true }, " A graduation party, a summer barbecue, or simply \"before it's warm\"."],
    [{ text: "Source.", bold: true }, " Website, referral, yard sign, a lead platform or a builder you work with."],
  ] },
  { kind: "p", text: "A quick test: on a Thursday night, can you see who is waiting for a reply, whose design is out and since when, which permits are pending, and which signed jobs still need material ordered? If not, the system is an address book with a monthly fee." },

  { kind: "h2", text: "Where deck jobs go quiet" },
  { kind: "h3", text: "Spring requests answered on Monday" },
  { kind: "p", text: [
    "Most deck requests arrive in a few busy months, while you're on someone else's job. Homeowners usually ask more than one builder, and the first to reply with a time for a site visit tends to get it. An instant reply to every form, and a text back when a call is missed, hold the request until you can answer properly. The first messages themselves are covered in ",
    { text: "deck builder lead follow-up", href: "/deck-builder-lead-follow-up/" },
    ".",
  ] },
  { kind: "h3", text: "Designs sent with no date to talk" },
  { kind: "p", text: "A design is a lot to take in: layout, material, railing, lighting, a price. Sent as an attachment with \"let me know\", it gets opened once and left for the weekend. A design sent with a suggested call (\"Can I walk you through it Tuesday at 6?\") gets a conversation instead of a silence." },
  { kind: "h3", text: "Permits nobody is watching" },
  { kind: "p", text: "While the permit or the HOA approval is pending, the customer hears nothing and starts to wonder. Sometimes they sign with someone who promises an earlier date. A stage for the wait, with the submission date on the card and a short update every week or so, keeps a signed customer from turning into a lost one." },
  { kind: "h3", text: "Quotes sent once and never chased" },
  { kind: "p", text: [
    "A new deck is one of the bigger checks a homeowner writes in a year. People compare, talk to their partner, and wait for the tax refund. A quote that nobody mentions after sending it usually loses to the builder who checked in, not to the cheapest one. Timing and wording are in ",
    { text: "quote follow-up", href: "/quote-follow-up/" },
    ".",
  ] },

  { kind: "h2", text: "Stages for a deck pipeline" },
  { kind: "p", text: [
    "A pipeline is a row of columns, one per step, with each job as a card that moves left to right. Keep it to the steps a deck actually goes through. The general idea is in ",
    { text: "contractor sales pipeline", href: "/contractor-sales-pipeline/" },
    ":",
  ] },
  { kind: "list", ordered: true, items: [
    [{ text: "New request.", bold: true }, " Came in, not yet answered by a person."],
    [{ text: "Site visit booked.", bold: true }, " A date on the calendar, with a reminder the day before."],
    [{ text: "Design in progress.", bold: true }, " Visit done, design and price still to send. This column should stay short."],
    [{ text: "Design sent.", bold: true }, " Delivered with a date to talk, follow-up running."],
    [{ text: "Signed.", bold: true }, " Deposit in, contract back."],
    [{ text: "Permit pending.", bold: true }, " Submitted to the city or the HOA, with the date it went in."],
    [{ text: "Scheduled.", bold: true }, " Build date set, material ordered, dig locate requested if needed."],
    [{ text: "Built.", bold: true }, " Final inspection and payment, review request to send."],
    [{ text: "Lost.", bold: true }, " With a reason: price, timing, went with someone else, no reply."],
  ] },
  { kind: "p", text: "Resurfacing and repair jobs move faster and skip the permit. If you do a lot of them, give them their own short pipeline so they don't sit behind full builds." },
  { kind: "aside", tone: "tip", text: "When you book a site visit, ask the homeowner to text two photos first: one of the back of the house and one from the far end of the yard looking back. You arrive knowing the height, the doors and the slope, and the design is faster to start that evening." },

  { kind: "h2", text: "What to automate first" },
  { kind: "p", text: "Automation should send the repetitive messages so you only write the ones that need judgment. In order of what usually helps most:" },
  { kind: "list", items: [
    [{ text: "Instant reply.", bold: true }, " Every form and missed call gets a text within a minute, with two times for a site visit or a booking link."],
    [{ text: "Site visit reminder.", bold: true }, " A text the day before with the time window and a request for photos."],
    [{ text: "Design follow-up.", bold: true }, " Two or three short check-ins after the design goes out, stopping as soon as the customer replies."],
    [{ text: "Permit updates.", bold: true }, " A short message when the permit goes in, a check-in while it's pending, and one when it's approved."],
    [{ text: "Build prep.", bold: true }, " A message a few days before with what to move off the patio, where the crew will park, and what the first day looks like."],
    [{ text: "Review request.", bold: true }, " Sent after the final walkthrough, while the family is out on the new deck."],
  ] },
  { kind: "p", text: "Here's what an instant reply to a new deck request might look like:" },
  { kind: "aside", text: "Hi Mark, thanks for asking about a deck with stairs to the yard. We can come out and look Tuesday at 5pm or Saturday at 10am. Which works? If you can text a photo of the back of the house, we'll come with ideas already sketched." },
  { kind: "p", text: "It answers the request, offers a next step with real times, and asks for something useful. It doesn't give a price before anyone has seen the yard." },

  { kind: "h2", text: "After the build" },
  { kind: "p", text: [
    "A finished deck is the easiest moment to ask for a review: the customer is standing on it. A text with a direct link, sent the same day, is easier to act on than a request a month later. How to set that up is in ",
    { text: "how to get more Google reviews", href: "/how-to-get-more-google-reviews/" },
    ".",
  ] },
  { kind: "p", text: "Decks also bring back work. Wood decks need cleaning and sealing, some customers add a pergola or lighting the next season, and neighbors ask who built it. A note on the record (\"wants a pergola next spring\") and a reminder on that date turn a maybe into a booked visit." },
  { kind: "p", text: "Finally, save the source on every won job. Referrals, your website, yard signs and lead platforms cost different amounts and close at different rates, and you can only compare them if each record says where it came from." },

  { kind: "h2", text: "How to choose one" },
  { kind: "p", text: "There are deck and outdoor-living tools built around estimating, general field-service platforms with a deck page, and flexible CRMs you set up yourself. Instead of comparing feature lists, check them against how your season actually runs:" },
  { kind: "list", items: [
    [{ text: "One inbox.", bold: true }, " Calls, texts, forms, emails and lead-platform messages in one place, on your phone."],
    [{ text: "A pipeline you can change.", bold: true }, " Your stages, including a design stage and a permit stage."],
    [{ text: "Automations that stop.", bold: true }, " Follow-ups that end when the customer replies, so nobody gets a reminder after signing."],
    [{ text: "Room for photos and files.", bold: true }, " Site photos, sketches, the permit and the contract on the job record, not in your camera roll."],
    [{ text: "Your data, exportable.", bold: true }, " Customers, jobs and history you can take with you if you switch."],
  ] },
  { kind: "p", text: [
    "Some deck builders run this on GoHighLevel, set up for their stages and messages. What that involves is on the ",
    { text: "GoHighLevel automation", href: "/services/gohighlevel-automation/" },
    " page.",
  ] },
  { kind: "aside", tone: "important", text: "This is general guidance, not a recommendation for every business. The right setup depends on how many requests you get, whether you work with builders or homeowners, and the tools you already use. Rules on texting customers also vary by country and state, so check consent requirements before turning on automatic messages." },

  { kind: "h2", text: "FAQ" },
  { kind: "h3", text: "Do I need a deck-specific CRM?" },
  { kind: "p", text: "Not necessarily. What matters is that it holds the fields and stages a deck needs: size, height, material, site photos, a design stage and a permit stage. A general CRM set up well can do that; a deck tool set up badly won't." },
  { kind: "h3", text: "How do I handle the winter months?" },
  { kind: "p", text: "Winter is when next season's jobs are decided. Use the quiet months to reply to every request, send designs and get contracts signed for spring. A short message in late winter to everyone marked \"next year\" fills the first weeks of the calendar before the rush." },
  { kind: "h3", text: "Should resurfacing jobs go in the same pipeline?" },
  { kind: "p", text: "Only if you do a few. Resurfacing and repairs are quicker, rarely need a permit and close faster, so a separate pipeline keeps them moving and keeps your full builds easy to read." },
  { kind: "h3", text: "How long does setup take?" },
  { kind: "p", text: [
    "The basics (one inbox, the pipeline, an instant reply and a missed call text back) can run within days. Design follow-up, permit updates and review requests come next, once the stages match how you work. If you want to talk it through, ",
    { text: "get in touch", href: "/contact-us/" },
    ".",
  ] },
];

export const deckBuilderCrm: Post = {
  slug: "deck-builder-crm",
  title: "Deck Builder CRM: Designs, Permits and Quotes",
  description:
    "What a deck builder CRM should track: spring requests answered late, designs sent with no date to talk, permits nobody watches, and unchased quotes.",
  lede: "Every request, design and permit in one place, so no deck waits on a reply.",
  category: "CRM",
  published: "2026-12-25",
  // `alt` vacio como en el resto: la imagen va pegada al titular.
  image: {
    src: "/blog/deck-builder-crm.png",
    width: 1600,
    height: 900,
    alt: "",
  },
  body,
};
