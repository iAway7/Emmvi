import type { Post } from "@/lib/posts";

/**
 * Articulo nuevo del agente de contenido (diciembre de 2026). Palabra clave:
 * "how to respond to angi leads". Fuentes citadas, leidas el 11 de diciembre
 * de 2026: tres articulos del centro de ayuda de Angi para profesionales
 * (llamar rapido, sacar partido a los leads, leads fuera de horario).
 */
const angiCallQuickly =
  "https://intercom.help/angi/en/articles/6213728-why-it-s-important-to-call-quickly";
const angiOffHours =
  "https://intercom.help/angi/en/articles/11159070-how-to-handle-off-hour-leads";
const angiMostOfLeads =
  "https://intercom.help/angi/en/articles/6229553-how-to-make-the-most-of-your-leads";

const body: Post["body"] = [
  { kind: "p", text: "Tuesday, 9:12pm. A homeowner fills in a request on Angi for a quote on a heat pump. Your phone buzzes on the kitchen counter while you're putting the kids to bed. By the time you look at it the next morning at 7:30, the homeowner has already spoken to someone else, booked a survey for Thursday, and doesn't pick up an unknown number. You paid for the lead. Someone else is quoting the job." },
  { kind: "p", text: "Most of what decides an Angi lead happens in the first few minutes, and most of it can be set up once instead of remembered every time. This article covers why speed matters so much on Angi, what to send in the first five minutes, messages you can adapt, what to do when the homeowner doesn't answer, and how to get those leads into the same system as the rest of your work." },

  { kind: "h2", text: "Why speed decides Angi leads" },
  { kind: "p", text: "A homeowner who submits a request on a marketplace is usually comparing. They expect several pros to get in touch, and they tend to talk to whoever reaches them first while the project is still on their mind. An hour later they're cooking dinner, and the first pro who did reach them has already asked the useful questions." },
  { kind: "p", text: [
    "Angi says this plainly in its own help center. Its page on ",
    { text: "why it's important to call quickly", href: angiCallQuickly },
    " recommends calling within 5 minutes, says that doing so makes you much more likely to reach the homeowner than waiting 30, and states that the majority of closed leads are won by the first pro to contact the homeowner. That's the platform describing its own data, not an outside study, but it matches what installers see on the ground.",
  ] },
  { kind: "p", text: "The problem is that five minutes is rarely compatible with installation work. You're on a roof, in a loft, under a sink, or driving between jobs. The answer isn't to check your phone more often. It's to make sure the first reply doesn't depend on you." },

  { kind: "h2", text: "The first five minutes" },
  { kind: "p", text: "The first reply has one job: let the homeowner know a real business has seen the request and will call. It doesn't need a price, a sales pitch or a full set of questions. It needs to arrive quickly and sound like a person." },
  { kind: "h3", text: "Text first, then call" },
  { kind: "p", text: [
    "Angi's page on ",
    { text: "making the most of your leads", href: angiMostOfLeads },
    " recommends texting the lead first, because most people won't answer a call from a number they don't recognize but will read a text. A short text with your business name means that when you do call, the number on their screen already has a name attached.",
  ] },
  { kind: "h3", text: "Use the automated reply, but rewrite it" },
  { kind: "p", text: [
    "Angi has a built-in automated message for new leads. Its guide to ",
    { text: "handling off-hour leads", href: angiOffHours },
    " recommends turning it on so homeowners get a reply within five minutes when you can't answer, and explains that you can pick a pre-built template or write your own (only one custom template at a time, as of December 2026). Write your own. The pre-built ones are written for every trade, and the homeowner may receive similar wording from other pros the same evening.",
  ] },
  { kind: "p", text: [
    "The same principle sits behind a ",
    { text: "missed call text back", href: "/missed-call-text-back/" },
    ": a quick, honest reply that buys you time until you can call properly. It's the core of ",
    { text: "speed to lead", href: "/speed-to-lead/" },
    ", wherever the lead comes from.",
  ] },

  { kind: "h2", text: "Messages you can adapt" },
  { kind: "p", text: "Replace the bracketed parts. Keep them short enough to read on a lock screen, and make sure every one of them tells the homeowner what happens next." },
  { kind: "h3", text: "During working hours" },
  { kind: "aside", text: "Hi [first name], it's [your name] at [business]. Thanks for your request about the [heat pump / solar / EV charger] on Angi. I'm finishing a job and will call you in the next [30] minutes. If texting is easier, reply here with a good time." },
  { kind: "h3", text: "Evenings and weekends" },
  { kind: "aside", text: "Hi [first name], [business] here. We've got your request about [project] and we'll call you tomorrow between [8 and 10am]. If you can, reply with a photo of [the electrical panel / the roof / the current unit] so we come prepared." },
  { kind: "h3", text: "One qualifying question" },
  { kind: "aside", text: "Thanks [first name]. One quick question so we quote the right thing: is this a [replacement or a new installation], and roughly when would you like it done?" },
  { kind: "p", text: "Ask one question per message, not five. A homeowner will answer one question from the sofa. A list of five looks like a form, and forms get left for later." },
  { kind: "aside", tone: "tip", text: "Ask for a photo in the first reply. A picture of the panel, the roof or the old unit tells you more than three questions, and a homeowner who sends one has already chosen to talk to you." },

  { kind: "h2", text: "When the homeowner doesn't answer" },
  { kind: "p", text: "Many won't, at least not straight away. That isn't a no. It usually means they're busy, comparing, or waiting for a quieter moment. What matters is that you're still there when they're ready, without becoming a nuisance." },
  { kind: "h3", text: "A simple follow-up rhythm" },
  { kind: "p", text: "Angi's guidance on calling quickly suggests following up in more than one way (a voicemail, then a message, email or another text) and calling again the next day if you didn't connect on the first. Turned into a schedule, that looks like this:" },
  { kind: "list", ordered: true, items: [
    [{ text: "Minute 0 to 5:", bold: true }, " the automated text goes out."],
    [{ text: "Within the hour:", bold: true }, " a call. If there's no answer, a short voicemail and a text saying you called."],
    [{ text: "Next day:", bold: true }, " a second call at a different time of day, morning if the first was afternoon."],
    [{ text: "Day 3:", bold: true }, " a short text: \"Still happy to help with the [project] if it's useful. Reply here whenever suits you.\""],
    [{ text: "Day 7:", bold: true }, " a last message, then stop and mark the lead as closed, with the reason if you know it."],
  ] },
  { kind: "p", text: "Five touches in a week is plenty. After that, more messages don't win the job; they only make sure the homeowner remembers you as the pro who wouldn't stop texting." },
  { kind: "h3", text: "Keep it from depending on memory" },
  { kind: "p", text: "Nobody remembers to make the Day 3 text on a Thursday afternoon with three jobs running. If the follow-up is a task in your head, it will happen for some leads and not for others, and you won't know which. If it's a sequence that stops automatically when the homeowner replies, it happens for every lead." },

  { kind: "h2", text: "Moving Angi leads into your CRM" },
  { kind: "p", text: "Angi's own app is where the lead arrives, but it's not where the rest of your work lives. Your website quote requests, phone calls and referrals sit somewhere else. If each source has its own inbox, the question \"who haven't we called back?\" has several answers and nobody has all of them." },
  { kind: "p", text: "The practical setup is to get every Angi lead into the same CRM as everything else, as a new contact with the source marked, at the moment it arrives. Depending on your plan and tools, that can happen through an integration, a forwarded notification email that the CRM reads, or, as a last resort, a quick manual entry. From there the same follow-up sequence, the same pipeline and the same quote reminders apply to all of them." },
  { kind: "p", text: [
    "Once the lead is quoted, it stops being an Angi problem and becomes a ",
    { text: "quote follow-up", href: "/quote-follow-up/" },
    " problem, and that should run the same way whether the homeowner found you on Angi or on Google.",
  ] },
  { kind: "aside", tone: "important", text: "This is general guidance, not a recommendation for every business. Integrations, automated replies and lead settings vary by Angi plan and change over time, so check what your account offers before building around it. Only add a homeowner to email marketing if they have agreed to receive it." },

  { kind: "h2", text: "Tracking what Angi leads are worth" },
  { kind: "p", text: "Lead platforms charge per lead or per month, and the bill is easy to see. What's harder to see is how many of those leads became jobs, and how that compares with leads from your website or your Google Business Profile." },
  { kind: "p", text: [
    "If every lead carries its source from the first second, the answer comes out of the CRM with no spreadsheet. Count the leads, the quotes sent and the jobs won for each source, and look at it monthly. The ",
    { text: "lead source tracking", href: "/lead-source-tracking/" },
    " guide covers how to set that up.",
  ] },
  { kind: "p", text: "Illustration: if a month brings 20 Angi leads and 3 of them become jobs, the cost of each won job is the monthly spend divided by 3. Do the same sum for your other sources. The numbers are yours; what matters is that the comparison uses the same definition for every source." },
  { kind: "p", text: "One thing this usually reveals: a lot of lost leads weren't lost on price. They were never reached, or never followed up after the quote. That part is fixable without spending more on leads." },

  { kind: "h2", text: "FAQ" },
  { kind: "h3", text: "Should I call or text an Angi lead first?" },
  { kind: "p", text: "Text first, then call. Angi itself recommends texting first because people read texts from unknown numbers more often than they answer calls from them. The text introduces you; the call is where you qualify the job." },
  { kind: "h3", text: "What if a lead comes in at night?" },
  { kind: "p", text: "Let the automated reply answer within minutes and say exactly when you'll call. A specific time, such as \"tomorrow between 8 and 10am\", is more reassuring than \"as soon as possible\", and you can actually keep it." },
  { kind: "h3", text: "How long should I keep following up?" },
  { kind: "p", text: "About a week, five touches at most, and stop as soon as the homeowner replies or says no. A clear last message is better than letting the thread die without one." },
  { kind: "h3", text: "Can this run on its own?" },
  { kind: "p", text: [
    "The first reply, the reminders and the sequence can, as long as a person makes the calls and reads the replies. That's the kind of setup covered in ",
    { text: "GoHighLevel automation", href: "/services/gohighlevel-automation/" },
    ", and if you'd rather have it built for you, ",
    { text: "get in touch", href: "/contact-us/" },
    ".",
  ] },
];

export const respondToAngiLeads: Post = {
  slug: "respond-to-angi-leads",
  title: "How to Respond to Angi Leads Before Anyone Else",
  description:
    "How to respond to Angi leads in the first five minutes, what to text, how to follow up when nobody answers, and how to track which leads turn into jobs.",
  lede: "What to send in the first five minutes, and how to follow up without relying on memory.",
  category: "Lead Generation",
  published: "2026-12-11",
  image: { src: "/blog/respond-to-angi-leads.png", width: 1600, height: 900, alt: "" },
  body,
};
