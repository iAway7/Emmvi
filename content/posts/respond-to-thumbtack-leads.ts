import type { Post } from "@/lib/posts";

/**
 * Articulo nuevo del agente de contenido (diciembre de 2026). Palabra clave:
 * "how to respond to thumbtack leads". Fuentes citadas, leidas el 12 de
 * diciembre de 2026: dos articulos del centro de ayuda de Thumbtack para
 * profesionales (responder a leads, que hacer cuando el cliente no contesta).
 */
const ttRespond = "https://help.thumbtack.com/article/respond-to-leads";
const ttNoReply =
  "https://help.thumbtack.com/article/what-to-do-when-a-customer-doesnt-respond";

const body: Post["body"] = [
  { kind: "p", text: "Saturday, 2:40pm. You're halfway through fitting an EV charger in a garage when a Thumbtack lead comes in: a homeowner wants a quote for a second charger at a rental property. You see the notification, think \"I'll answer when I'm done\", and finish the job at 5. By then the homeowner has had three replies from other pros, picked one who asked a sensible question, and stopped opening the app. You've paid for the lead either way." },
  { kind: "p", text: "Thumbtack leads are won or lost on two things: how quickly the first reply arrives, and whether anyone follows up when the customer goes quiet. Both can be set up once instead of remembered every time. This article covers why response time matters on Thumbtack, what to put in the first reply, messages you can adapt, how to follow up, and how to keep these leads in the same place as the rest of your work." },

  { kind: "h2", text: "Why response time matters on Thumbtack" },
  { kind: "p", text: "A customer on Thumbtack is usually comparing. They've sent their project to you and often to other pros as well, and they tend to talk to whoever replies first with something useful. A reply three hours later lands in a conversation that has already moved on." },
  { kind: "p", text: [
    "Thumbtack also ties speed to visibility. Its help article on ",
    { text: "how to respond to leads", href: ttRespond },
    " says that responding quickly helps your rank in customers' search results, and that acting on each lead affects your response time even if you're not interested in the job. So a slow reply costs you twice: the lead in front of you, and some of the leads you would have been shown next.",
  ] },
  { kind: "h3", text: "Decline fast, too" },
  { kind: "p", text: "If a lead is outside your area or not your kind of work, select \"Can't do it\" straight away rather than leaving it sitting. Thumbtack asks pros not to make the customer wait, and it counts acting on a lead toward your response time even when you decline. The same article reminds pros that leads matching your job preferences are charged automatically, so it's worth reviewing those preferences every few weeks so fewer of the wrong leads arrive at all." },

  { kind: "h2", text: "Your first reply on a new lead" },
  { kind: "p", text: "The first reply has one job: show the customer that a real business has read their request and knows what comes next. It doesn't need a price. It needs to arrive quickly, mention their actual project, and end with something easy to answer." },
  { kind: "h3", text: "Rewrite the AI draft" },
  { kind: "p", text: "When you tap Reply on a new lead, Thumbtack prepares a draft message using details from the customer's request (as of December 2026, you can edit it or switch the draft off). It's a reasonable starting point, but other pros get a similar draft for the same request. Add one detail only you would mention: what you'd need to check on site, a photo you'd like to see, or when you could visit." },
  { kind: "h3", text: "Look for \"Only picked you\"" },
  { kind: "p", text: "Thumbtack labels leads where the customer hasn't contacted any other pros yet as \"Only picked you\". Those deserve your fastest reply of the day. The customer chose you after reading your profile, so a prompt, specific answer is often all it takes to start the conversation." },
  { kind: "h3", text: "End with one question" },
  { kind: "p", text: "A single question is easy to answer from the sofa. Five questions look like a form, and forms get left for later. Ask the one that decides whether the job is viable, and save the rest for the call." },

  { kind: "h2", text: "Messages you can adapt" },
  { kind: "p", text: "Replace the bracketed parts and keep each message short enough to read on a lock screen. Save them as quick replies in the Thumbtack app so they're one tap away." },
  { kind: "h3", text: "When you're on a job" },
  { kind: "aside", text: "Hi [first name], thanks for sending your [EV charger / heat pump / bathroom] project. I'm [your name] at [business]. I'm finishing a job now and can call you after [4pm] today. Quick question so I come prepared: is this [a replacement or a new installation]?" },
  { kind: "h3", text: "Evenings and weekends" },
  { kind: "aside", text: "Hi [first name], [business] here. We've got your request about [project] and can call you tomorrow between [8 and 10am]. If it's easy, send a photo of [the panel / the roof / the current unit] and we'll have a rough idea before we speak." },
  { kind: "h3", text: "After you've sent a quote" },
  { kind: "aside", text: "Hi [first name], just checking the quote for [project] came through. Happy to go over any line on a quick call, or adjust it if something doesn't fit. Is there anything you'd like changed?" },
  { kind: "aside", tone: "tip", text: "Ask for a photo in the first message. A picture of the panel, the roof or the old unit tells you more than three questions, and a customer who sends one has already decided to talk to you." },

  { kind: "h2", text: "When the customer goes quiet" },
  { kind: "p", text: [
    "Many won't reply at first, and that isn't always a no. Thumbtack's article on ",
    { text: "what to do when a customer doesn't respond", href: ttNoReply },
    " explains two common causes: customers who are new to Thumbtack and never installed the app, so they miss notifications, and customers who reply to the email notification instead of the message itself, so they believe they answered when you never saw it.",
  ] },
  { kind: "p", text: "The same article suggests contacting customers on the method they prefer (a text, if you have their number), sending a friendly follow-up that asks whether they saw your message, and giving a clear next step. It also points out that a Thumbtack lead doesn't expire: you can reach out now and later." },
  { kind: "h3", text: "A follow-up schedule that holds" },
  { kind: "list", ordered: true, items: [
    [{ text: "Minutes after the lead:", bold: true }, " your first reply in Thumbtack, with one question."],
    [{ text: "Same day:", bold: true }, " if you have their number, a short text using your business name, so the call that follows isn't from an unknown number."],
    [{ text: "Day 2:", bold: true }, " a check-in: did they see your message, and when suits them for a call."],
    [{ text: "Day 5:", bold: true }, " a reminder of their project and that you're still available."],
    [{ text: "Day 10:", bold: true }, " a last message that invites an update, even if they've gone with someone else, then close the lead with a reason."],
  ] },
  { kind: "p", text: "Thumbtack's own example follow-up asks customers who hired someone else for feedback on why. That answer is worth having: \"too expensive\", \"you were too slow\" and \"they could start sooner\" each point to a different fix." },
  { kind: "h3", text: "Don't rely on memory" },
  { kind: "p", text: "Nobody remembers the Day 5 message on a Friday with three installs running. If follow-up lives in your head, it happens for some leads and not for others, and you won't know which. If it's a sequence that stops when the customer replies, it happens for every lead." },

  { kind: "h2", text: "Keeping Thumbtack leads in one place" },
  { kind: "p", text: "Thumbtack is where the lead arrives, but your website quote requests, phone calls and referrals sit somewhere else. If every source has its own inbox, the question \"who haven't we called back?\" has several answers and nobody has all of them." },
  { kind: "p", text: "The practical setup is to add each Thumbtack lead to the same CRM as everything else, with the source marked, as soon as it arrives. Depending on your tools that can be an integration, a notification email the CRM reads, or a quick manual entry. From there the same pipeline, reminders and follow-up apply to every lead, wherever it came from." },
  { kind: "h3", text: "Mind the refund rules" },
  { kind: "p", text: "Copying a lead into your CRM is not the same as moving the conversation off Thumbtack. As of December 2026, Thumbtack says that with Thumbtack numbers you may be refunded automatically when a customer doesn't reply to any pro within 72 hours, but only if you responded within four business hours and kept the conversation on Thumbtack. Check the current refund policy before sending customers to another channel, and keep a copy of what was said in your own records either way." },
  { kind: "aside", tone: "important", text: "This is general guidance, not a recommendation for every business. Thumbtack's features, lead pricing and refund rules change over time and differ by service, so check what applies to your account before building around them. Only text a customer who has shared their number for this project, and only add them to marketing messages if they have agreed to receive them." },
  { kind: "p", text: [
    "The same first-reply principle applies to other marketplaces; the guide to ",
    { text: "responding to Angi leads", href: "/respond-to-angi-leads/" },
    " covers the differences there, and ",
    { text: "speed to lead", href: "/speed-to-lead/" },
    " explains why the first few minutes matter wherever the lead comes from.",
  ] },

  { kind: "h2", text: "Knowing which leads pay off" },
  { kind: "p", text: "Thumbtack's bill is easy to see. What's harder to see is how many of those leads became jobs, and how that compares with leads from your website or your Google Business Profile." },
  { kind: "p", text: [
    "If every lead carries its source from the start, the answer comes straight out of the CRM. Count leads, quotes sent and jobs won for each source, monthly. The ",
    { text: "lead source tracking", href: "/lead-source-tracking/" },
    " guide covers the setup, and once a lead has a price attached, ",
    { text: "quote follow-up", href: "/quote-follow-up/" },
    " is where most of the remaining jobs are won or lost.",
  ] },
  { kind: "p", text: "Illustration: if a month brings 25 Thumbtack leads, 8 of them get a quote and 3 become jobs, the cost of each won job is the month's lead spend divided by 3. Do the same sum for your other sources using the same definitions. The numbers are yours; the point is that the comparison is fair." },
  { kind: "p", text: "What this usually shows is that many lost leads weren't lost on price. They were answered late, or nobody followed up after the first message. That part is fixable without buying more leads." },

  { kind: "h2", text: "FAQ" },
  { kind: "h3", text: "How fast should I reply to a Thumbtack lead?" },
  { kind: "p", text: "As fast as you can make it without lowering the quality of the reply. Thumbtack says quick responses help your rank in search results, and customers who are comparing pros tend to talk to the first useful reply. Saved quick replies make minutes realistic even on a job." },
  { kind: "h3", text: "Should I reply to leads I don't want?" },
  { kind: "p", text: "Yes, with \"Can't do it\". Thumbtack counts every lead you act on toward your response time, and declining quickly lets the customer move on. Then adjust your job preferences so fewer of those leads arrive." },
  { kind: "h3", text: "Is it worth following up on old leads?" },
  { kind: "p", text: "Often, yes. Thumbtack notes that a lead doesn't expire, and a short message weeks later can catch a customer whose first choice fell through. Keep it brief and give them an easy way to say no." },
  { kind: "h3", text: "Can the first reply and follow-up run on their own?" },
  { kind: "p", text: [
    "The reminders and the sequence can, as long as a person makes the calls and reads the replies. That's the kind of setup covered in ",
    { text: "GoHighLevel automation", href: "/services/gohighlevel-automation/" },
    ", and if you'd rather have it built for you, ",
    { text: "get in touch", href: "/contact-us/" },
    ".",
  ] },
];

export const respondToThumbtackLeads: Post = {
  slug: "respond-to-thumbtack-leads",
  title: "How to Respond to Thumbtack Leads and Win the Job",
  description:
    "How to respond to Thumbtack leads fast, what to write in the first reply, how to follow up when customers go quiet, and how to track which leads pay off.",
  lede: "What to send first, how to follow up, and how to see which leads become jobs.",
  category: "Lead Generation",
  published: "2026-12-12",
  image: { src: "/blog/respond-to-thumbtack-leads.png", width: 1600, height: 900, alt: "" },
  body,
};
