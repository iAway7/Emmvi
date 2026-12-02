import type { Post } from "@/lib/posts";

/**
 * Articulo nuevo del agente de contenido (diciembre de 2026). Palabra clave:
 * "concrete contractor lead follow up". La pagina de 811 se comprobo el dia de
 * publicacion; no se cita ninguna cifra.
 */
const body: Post["body"] = [
  { kind: "p", text: "It's 9pm on a Thursday. A homeowner has just watched the car tires sink into another crack in the driveway and decided it's time. They fill in a quote request on three concrete contractors' websites: tear out the old driveway, pour a new one, maybe a broom finish, maybe stamped. One contractor texts back that night and books a measure for Saturday. The other two call on Monday, during a pour, and leave voicemails nobody returns." },
  { kind: "p", text: "Concrete work has its own rhythm. Pours depend on the weather and the ready-mix schedule, quotes depend on a measure and a look at the ground, and in cold places half the year is spent lining up work for the warm half. Here is how a concrete contractor can reply first, measure, quote and chase without losing the job to whoever answered sooner." },

  { kind: "h2", text: "What concrete leads look like" },
  { kind: "p", text: "Most residential concrete requests fall into a few groups. Spotting which one you have from the first message tells you what to ask and how quickly it needs to move." },
  { kind: "list", items: [
    [{ text: "The replacement.", bold: true }, " A cracked or sunken driveway, sidewalk or patio. The homeowner usually knows the size and wants to know when you can look at it."],
    [{ text: "The new slab.", bold: true }, " A patio, a shed or garage pad, a hot tub base. More open questions: size, thickness, access for the truck."],
    [{ text: "The decorative job.", bold: true }, " Stamped, colored or exposed aggregate. A longer decision, usually with photos from somewhere else."],
    [{ text: "The repair.", bold: true }, " Steps, a trip hazard, a cracked section. Smaller, often urgent, and a way into a bigger job later."],
    [{ text: "The commercial bid.", bold: true }, " A parking area, a warehouse floor, a sidewalk for a builder. Longer approval, more people involved, and a different follow-up pace."],
  ] },
  { kind: "p", text: "One generic \"thanks for reaching out\" fits none of them. The repair wants a date, the decorative job wants to see your past work, and the commercial bid wants a clear scope and a contact who will answer." },

  { kind: "h2", text: "Reply before the next contractor" },
  { kind: "p", text: [
    "A homeowner who sends three quote requests tends to talk seriously with whoever answers first with something useful. The general case for replying fast is in ",
    { text: "speed to lead", href: "/speed-to-lead/" },
    ". For a concrete contractor, the first reply doesn't need a price. It needs to show someone read the request, and it should collect what you need before you drive out to measure.",
  ] },
  { kind: "h3", text: "Ask what shapes the quote" },
  { kind: "p", text: "An automatic reply sent within a minute, by text and email, can ask a handful of things: rough size, what's there now (old concrete, asphalt, grass), the finish they have in mind, and when they'd like it done. Ask for two photos: one of the whole area from the street or the back door, and one close up of the worst cracks. Whoever reads the answers in the morning can tell a sidewalk patch from a full tear-out with a slope problem." },
  { kind: "aside", text: "Hi Dana, it's Luis from Ridgeline Concrete. Thanks for the request for the new driveway. We'll measure on site before we price it. Could you send a photo of the whole driveway from the street and one of the worst cracks? We'll text you two times for the measure tomorrow morning." },
  { kind: "h3", text: "Answer the calls you miss mid-pour" },
  { kind: "p", text: [
    "Nobody answers the phone while the truck is unloading and the crew is screeding. A ",
    { text: "missed call text back", href: "/missed-call-text-back/" },
    " sends a message within a minute saying the crew is on a pour and when someone will call back. Give a time you can keep. \"Before 5pm\" is a promise; \"right away\" usually isn't.",
  ] },

  { kind: "h2", text: "Book the measure, then quote fast" },
  { kind: "p", text: "The measure is where most concrete jobs are won. You see the ground, the slope, the drainage and where the truck can reach, and the homeowner sees who would be doing the work. End the first conversation with a booked visit: two specific slots rather than \"when suits you\". A reminder text the day before cuts the visits where nobody is home." },
  { kind: "h3", text: "Send the quote while the visit is fresh" },
  { kind: "p", text: "A quote that arrives the same day or the next morning lands while the homeowner still remembers the conversation. One that arrives a week later competes with two others they've already read. A template for your common jobs (driveway replacement, patio, sidewalk) with the measured numbers filled in is usually enough to send it from the truck." },
  { kind: "h3", text: "Say what the price depends on" },
  { kind: "p", text: "Spell out what's included and what could change: removal and haul-away, base preparation, thickness, reinforcement, finish, sealing, and what happens if the ground under the old slab turns out to be worse than it looks. A quote that names its limits causes fewer arguments than one that looks cheaper and grows on the day." },
  { kind: "aside", tone: "tip", text: "Put two or three photos of similar jobs you've done in the quote itself: a driveway next to a driveway quote, a stamped patio next to a stamped patio quote. A homeowner comparing three prices remembers the one they could picture." },

  { kind: "h2", text: "Chase the quote without nagging" },
  { kind: "p", text: [
    "Most concrete quotes aren't turned down. They go quiet: the homeowner is comparing, waiting for a partner, or waiting for a bonus. A short sequence keeps you in the conversation. The general method is in ",
    { text: "quote follow-up", href: "/quote-follow-up/" },
    "; here is how it can look for a concrete job.",
  ] },
  { kind: "list", ordered: true, items: [
    [{ text: "Day 2:", bold: true }, " check the quote arrived and offer to walk through it by phone."],
    [{ text: "Day 5 to 7:", bold: true }, " one useful thing, such as how long before they can drive on the new slab, or a photo of a similar finish."],
    [{ text: "Day 14:", bold: true }, " a plain question: still planning it this season, or should you check back later?"],
  ] },
  { kind: "aside", text: "Hi Dana, Luis from Ridgeline again. Just checking you had a chance to look at the driveway quote. If the stamped border is what's holding it up, we can price it with a plain broom finish too. Happy to talk it through." },
  { kind: "p", text: "Every message stops the moment the customer replies, and the sequence ends after the third. A contractor who texts every two days for a month gets blocked, not booked." },

  { kind: "h2", text: "Plan around weather and the season" },
  { kind: "p", text: "Concrete is one of the few trades where the weather can cancel a job the day before. Rain, freezing nights and heat all change what can be poured and when, and the homeowner rarely knows that. Telling them early saves a lot of confused calls." },
  { kind: "h3", text: "Tell customers before the forecast does" },
  { kind: "p", text: "When a pour moves, send the text yourself, the evening before if you can: what's changing, why, and the new date or when you'll confirm one. A customer who hears it from you is annoyed at the weather. One who finds out when nobody shows up is annoyed at you." },
  { kind: "h3", text: "Use the slow months to fill spring" },
  { kind: "p", text: "In cold climates, the winter quote requests are often for spring. Keep them in the CRM with the job type and the month they want it, and set a reminder to get back in touch in late winter. The homeowner who asked in December and heard back in March with an open date is easy to book. The one who heard nothing has hired someone else by April." },
  { kind: "p", text: [
    "Before any job that involves digging, from a driveway tear-out to fence posts around a patio, the national ",
    { text: "811 before-you-dig service", href: "https://811beforeyoudig.com/" },
    " is free and asks to be contacted a few business days before work starts. Building that into the schedule, and telling the customer, avoids a pour date that can't be kept.",
  ] },
  { kind: "aside", tone: "important", text: "This is general guidance, not a recommendation for every concrete business. Rules on texting customers, permits for driveways and curb cuts, HOA approvals and utility locates vary by state and town, so check what applies where you work before you automate anything." },

  { kind: "h2", text: "Turn finished slabs into reviews" },
  { kind: "p", text: [
    "A new driveway is something the neighbors see every day. The best time to ask for a review is when the customer first drives on it, not on the day of the pour when the slab is still roped off. An automatic message timed for when the slab is ready, with a direct link, makes it a ten-second job for them. More on how in ",
    { text: "how to get more Google reviews", href: "/how-to-get-more-google-reviews/" },
    ".",
  ] },
  { kind: "p", text: [
    "None of this needs a big system. It needs a CRM that knows which leads are new, which have a measure booked, which have a quote out and which are waiting for spring, plus a few automatic messages. If you'd rather have it set up than build it, that's what ",
    { text: "GoHighLevel automation", href: "/services/gohighlevel-automation/" },
    " covers.",
  ] },

  { kind: "h2", text: "FAQ" },
  { kind: "h3", text: "Should I give a price in the first reply?" },
  { kind: "p", text: "A rough range is fine if the customer asks, but say clearly that size, removal, base preparation, thickness and finish change it. The firm price comes after the measure." },
  { kind: "h3", text: "What should I do with leads asking in winter?" },
  { kind: "p", text: "Reply the same way, book the measure if the ground allows it, and keep the lead in the CRM with a date to get back in touch before your season starts. Send something useful in between, such as finish options, rather than repeated sales messages." },
  { kind: "h3", text: "How many times should I follow up on a concrete quote?" },
  { kind: "p", text: "Two or three times over about two weeks, each with a reason, and stop as soon as the customer answers. Commercial bids can take longer, so check in less often and ask when a decision is expected." },
  { kind: "h3", text: "Can I automate follow-up without sounding like a robot?" },
  { kind: "p", text: [
    "Yes, if the messages are short, written the way you talk, and mention the actual job. If you'd like the replies, reminders and follow-ups set up for your concrete business, ",
    { text: "talk to emmvi", href: "/contact-us/" },
    ".",
  ] },
];

export const concreteContractorLeadFollow: Post = {
  slug: "concrete-contractor-lead-follow-up",
  title: "Concrete Contractor Lead Follow Up: Measure to Pour",
  description: "How a concrete contractor can follow up on leads: a reply in minutes, a measure booked fast, quotes sent the same day and chased, and spring filled early.",
  lede: "Measures, quotes and weather delays. How to reply first and book the pour.",
  category: "Lead Generation",
  published: "2026-12-02",
  // `alt` vacio como en el resto: la imagen va pegada al titular.
  image: {
    src: "/blog/concrete-contractor-lead-follow-up.png",
    width: 1600,
    height: 900,
    alt: "",
  },
  body,
};
