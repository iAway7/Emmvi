import type { Post } from "@/lib/posts";

/**
 * Articulo nuevo del agente de contenido (diciembre de 2026). Palabra clave:
 * "pressure washing lead follow up". No se cita ninguna cifra ni fuente externa.
 */
const body: Post["body"] = [
  { kind: "p", text: "It's a Saturday morning in April. A homeowner walks out to the driveway, sees a winter of green on the siding and black streaks on the concrete, and sends a quote request to the first three pressure washing companies on the map. One texts back before the coffee is finished, asks for two photos and the rough size of the driveway, and sends a price by lunch. The other two call back on Monday. The first one already has a date on the calendar." },
  { kind: "p", text: "Pressure washing is a trade where the customer decides fast and forgets fast. The dirt bothers them today; by next week they have stopped seeing it. That makes the reply and the follow-up more important than the price. Here is how a pressure washing or soft washing business can answer first, quote from photos, chase quiet quotes politely and turn one wash into a yearly booking." },

  { kind: "h2", text: "Why pressure washing leads go cold" },
  { kind: "p", text: "Most requests come in a short burst: the first warm weekends of spring, before a graduation party, before a house goes on the market. The customer is looking at the problem right now, and that feeling fades quickly. A lead that waits two days is not lost to a competitor so much as to the customer's own to-do list." },
  { kind: "p", text: "Three things usually go wrong at the same time:" },
  { kind: "list", items: [
    [{ text: "Calls come in while you're working.", bold: true }, " A pressure washer is loud and you're holding a wand. Nobody hears the phone."],
    [{ text: "Quotes wait for the evening.", bold: true }, " After a full day on site, measuring a driveway on a map is the last thing anyone wants to do."],
    [{ text: "Nobody chases the quiet ones.", bold: true }, " A quote that gets no reply sits in a text thread until the season is over."],
  ] },
  { kind: "p", text: [
    "None of these is about skill. They are about having a system that answers when you can't. The general case for replying fast is in ",
    { text: "speed to lead", href: "/speed-to-lead/" },
    "; the rest of this article is what it looks like for a wash business.",
  ] },

  { kind: "h2", text: "Answer while the wand is running" },
  { kind: "h3", text: "Text back every missed call" },
  { kind: "p", text: [
    "Set the business line so that a call you can't take triggers a text within a minute: who you are, that you're on a job, and when you'll call back. The customer gets an answer before they dial the next company. If you haven't set one up yet, ",
    { text: "missed call text back", href: "/missed-call-text-back/" },
    " explains how it works and where it can go wrong.",
  ] },
  { kind: "aside", text: "Hi, it's Jake from Brightside Exterior Cleaning. Sorry I missed you, I'm on a job with the machine running. Is this about a quote? If you send a couple of photos of what needs washing, I can price it today." },
  { kind: "h3", text: "Ask for what you need to price it" },
  { kind: "p", text: "Web form and text replies should ask the same short set of questions, so the answers arrive before you have time to read them:" },
  { kind: "list", items: [
    [{ text: "What needs cleaning:", bold: true }, " house wash, driveway, patio, deck, fence, roof, gutters."],
    [{ text: "The surface:", bold: true }, " vinyl, brick, stucco, wood, pavers, concrete. It decides soft wash or pressure."],
    [{ text: "Rough size:", bold: true }, " stories for the house, a guess at the driveway (one car, two cars, long)."],
    [{ text: "Two or three photos,", bold: true }, " including the worst stain and anything delicate nearby: plants, windows, a painted fence."],
    [{ text: "Address,", bold: true }, " so you can check the property on a map and confirm you cover the area."],
  ] },
  { kind: "p", text: "Keep it short. Five questions on a phone screen get answered; fifteen don't." },

  { kind: "h2", text: "Quote from photos the same day" },
  { kind: "p", text: "Most residential wash jobs can be priced without a visit: photos, a satellite view for square footage and the customer's answers cover it. A price that arrives the same day lands while the customer still cares. One that arrives after a site visit next week competes with two quotes they've already read." },
  { kind: "h3", text: "Say what's included and what isn't" },
  { kind: "p", text: "List every surface by name, and say what the price does not cover: rust stains, oil spots that won't fully lift, sealing, gutter interiors, oxidation on old siding. Add one line on what could change the price on the day, such as surfaces that weren't in the photos. A quote that names its limits starts fewer arguments in the driveway than one that looks cheaper." },
  { kind: "h3", text: "Offer the bundle and the yearly price" },
  { kind: "p", text: "Put the house wash and the driveway side by side with a combined price, and add a line with the price if they book the same service every year. Many customers didn't know that was an option. The ones who take it are next spring's calendar, filled before the season starts." },
  { kind: "aside", tone: "tip", text: "Give every quote a one-step yes: reply \"yes\" to the text, or tap a link to pick a date. A customer who has to call during work hours to accept will often put it off until the dirt stops bothering them." },

  { kind: "h2", text: "A follow-up schedule that stops" },
  { kind: "p", text: [
    "Most wash quotes aren't turned down. They go quiet: the partner wants to see it, payday is next week, or the weekend got busy. A short sequence keeps you in the conversation. The general method is in ",
    { text: "quote follow-up", href: "/quote-follow-up/" },
    "; here is how it can look for a residential wash.",
  ] },
  { kind: "list", ordered: true, items: [
    [{ text: "Day 1:", bold: true }, " check the quote arrived and offer the next two open dates."],
    [{ text: "Day 3:", bold: true }, " one useful thing: the driveway-only price if the full job felt like a lot, or a photo of a similar house before and after."],
    [{ text: "Day 8:", bold: true }, " a plain question: still want it done this season, or should you check back in the fall?"],
  ] },
  { kind: "aside", text: "Hi Laura, Jake from Brightside again. Just checking the quote for the house wash and driveway reached you. If it's more than you planned, the driveway on its own is $180, and we have Thursday or Saturday open." },
  { kind: "p", text: "Every message stops the moment the customer replies, and the sequence ends after the third. A business that texts every other day for a month gets blocked, not booked. The quiet ones go into the CRM with a note and a date to try again before the next season." },
  { kind: "p", text: "Illustration: if you send 30 quotes in May and 10 of them go quiet, a three-step sequence that brings back even two of those is two jobs you had already done the work to price. The numbers here are made up; the point is that the follow-up costs a few minutes to set up once, and the quote has already cost you the time." },

  { kind: "h2", text: "Book it and prepare the customer" },
  { kind: "p", text: [
    "Once they say yes, book a date and a window of time, then send a reminder the day before with what you need from them: an outside tap you can use, cars off the driveway, windows closed, pets inside, patio furniture moved. That one message prevents most wasted trips. There are templates in ",
    { text: "appointment reminder texts", href: "/appointment-reminder-text/" },
    ".",
  ] },
  { kind: "h3", text: "Move rain days before the customer asks" },
  { kind: "p", text: "Weather moves outdoor work, and customers don't know your limits. When a job has to shift, send the text the evening before: what's changing, why, and the new date or when you'll confirm one. A customer who hears it from you is annoyed at the weather. One who moved two cars for a crew that never came is annoyed at you." },

  { kind: "h2", text: "Turn one wash into every spring" },
  { kind: "p", text: "Siding greens up again, driveways darken again, decks gray again. The customer you washed this April is the easiest booking you'll make next April, if you ask. Most never hear from the company again and book whoever shows up first in next year's search." },
  { kind: "h3", text: "Keep the job record and set the reminder" },
  { kind: "p", text: "Keep every finished job in the CRM with the date, surfaces, products used and price. Set an automatic message for about eleven months later: \"It's almost a year since we washed your house and driveway. Want us to book you in for next month?\" with two dates. Fall offers (gutters, a deck before winter) can go to the same list once, not every week." },
  { kind: "h3", text: "Ask for the review while it's still clean" },
  { kind: "p", text: [
    "The best moment to ask for a review is the evening of the wash, when the customer is looking at a driveway that finally looks new. A short message with a direct link makes it a ten-second job for them. More in ",
    { text: "review request texts", href: "/review-request-text/" },
    ".",
  ] },
  { kind: "aside", tone: "important", text: "This is general guidance, not a recommendation for every pressure washing business. Rules on texting customers, wash water runoff, chemical use and insurance vary by state, county and country, so check what applies where you work before you automate any messages or change how you quote." },
  { kind: "p", text: [
    "None of this needs a big system. It needs a CRM that knows which leads are new, which have a quote out, which are booked and which are due for next year, plus a few automatic messages. If you'd rather have it set up than build it, that's what ",
    { text: "GoHighLevel automation", href: "/services/gohighlevel-automation/" },
    " covers.",
  ] },

  { kind: "h2", text: "FAQ" },
  { kind: "h3", text: "Can I quote pressure washing without a site visit?" },
  { kind: "p", text: "For most homes, yes: a few photos, the surfaces, the number of stories and a satellite view are usually enough. Say clearly what could change the price on the day. Commercial jobs, roofs and anything with heavy staining or delicate surfaces may still need a look first." },
  { kind: "h3", text: "How fast should I reply to a pressure washing lead?" },
  { kind: "p", text: "Within minutes, even if the first reply is automatic and only asks for photos. The customer is usually contacting more than one company at once, and the first useful answer tends to set the pace." },
  { kind: "h3", text: "How many times should I follow up on a wash quote?" },
  { kind: "p", text: "Two or three times over about a week and a half, each with a reason, and stop as soon as the customer replies. After that, keep the lead and try again before the next season." },
  { kind: "h3", text: "Do automatic texts put customers off?" },
  { kind: "p", text: [
    "Not if they are short, sound like you and mention the actual job. If you'd like the replies, reminders and follow-ups set up for your wash business, ",
    { text: "talk to emmvi", href: "/contact-us/" },
    ".",
  ] },
];

export const pressureWashingLeadFollow: Post = {
  slug: "pressure-washing-lead-follow-up",
  title: "Pressure Washing Lead Follow Up: Quote and Rebook",
  description: "How a pressure washing business can follow up on leads: text back missed calls, quote from photos the same day, chase it three times, and rebook yearly.",
  lede: "Answer while the machine runs, quote from photos, and book next spring early.",
  category: "Lead Generation",
  published: "2026-12-17",
  // `alt` vacio como en el resto: la imagen va pegada al titular.
  image: {
    src: "/blog/pressure-washing-lead-follow-up.png",
    width: 1600,
    height: 900,
    alt: "",
  },
  body,
};
