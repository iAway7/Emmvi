import type { Post } from "@/lib/posts";

/**
 * Articulo nuevo del agente de contenido (diciembre de 2026). Palabra clave:
 * "how to respond to houzz leads". Fuentes citadas, leidas el 14 de diciembre
 * de 2026: tres paginas de Houzz Pro (buenas practicas de seguimiento, el
 * articulo del badge "Responds Quickly" y la ayuda de mensajes SMS).
 */
const houzzFollowUp =
  "https://pro.houzz.com/pro-help/r/best-practices-for-following-up-on-your-leads";
const houzzBadge =
  "https://pro.houzz.com/pro-learn/blog/earn-a-responds-quickly-badge--win-more-projects";
const houzzSms = "https://pro.houzz.com/pro-help/r/how-to-use-texting-sms-for-leads";

const body: Post["body"] = [
  { kind: "p", text: "Wednesday, 8:30pm. A homeowner saves a photo of a walnut kitchen from your Houzz profile and sends a message: they want to redo their own kitchen in the spring, the budget is still loose, and they'd like to talk. You're on the way home from a job and mean to reply in the morning. The next morning turns into a site visit, then a supplier call, and by the time you answer on Friday the homeowner has already met another remodeler who replied the same evening." },
  { kind: "p", text: "Houzz leads behave like most quote requests, with two differences. The customer often arrives after browsing your photos, so they already have an idea of your work. And Houzz measures how quickly you respond, then shows the result on your profile. This article covers what Houzz tracks, what to say in the first reply, a follow-up schedule that uses more than one channel, and how to keep these leads next to the rest of your work." },

  { kind: "h2", text: "What Houzz measures" },
  { kind: "p", text: [
    "Houzz gives pros a \"Responds Quickly\" badge. According to the Houzz Pro article on ",
    { text: "earning the Responds Quickly badge", href: houzzBadge },
    ", you get it by responding to at least 80% of eligible Houzz leads within one business day. The badge is shown or hidden automatically based on how you responded over the past seven days, and it appears on your Houzz profile and website. Leads you mark as spam or not a fit are left out of the count.",
  ] },
  { kind: "p", text: "Houzz also says that Ultimate pros who earned the badge saw 10% more leads and 13% more replies. That is Houzz's own figure about its top plan, not a result you can count on for your account, but it tells you which way the platform leans: it rewards the pros who answer." },
  { kind: "h3", text: "What counts as a response" },
  { kind: "p", text: "The same article lists the actions that count: a call through Houzz Pro's click-to-call, a text sent through Houzz Pro, a message from the message composer or the Gmail extension, a meeting scheduled, an estimate or proposal sent, or updating the lead's stage. A call made from your own phone, outside Houzz Pro, does not count. If you prefer to call from your mobile, log the call or move the lead to the next stage afterwards, so the work you did shows up." },

  { kind: "h2", text: "Your first reply" },
  { kind: "p", text: [
    "Houzz's own help page on ",
    { text: "following up on your leads", href: houzzFollowUp },
    " is short on rules and long on one idea: respond as soon as possible, because the quicker a pro responds, the better the chance of getting hired. Speed only helps if the reply is worth reading, though. A good first message on Houzz does three things.",
  ] },
  { kind: "list", items: [
    [{ text: "Shows you read the request.", bold: true }, " Mention the room, the rough timing and anything the homeowner said about the budget."],
    [{ text: "Uses the photo.", bold: true }, " Houzz suggests mentioning the project photo the lead liked. It is the easiest way to show the reply isn't a template, and it opens a real conversation about materials and price."],
    [{ text: "Offers a next step with a time.", bold: true }, " A short call or a visit, with two options. \"Let us know if you have questions\" leaves the decision with the customer, and most of them won't make it."],
  ] },
  { kind: "p", text: "Remodeling and design projects rarely get a price in the first message, and that's fine. A range only helps when the request is specific (a bathroom of a given size, a deck with known dimensions). For a whole kitchen, the honest answer is that you need to see it, and the reply's job is to get you there." },

  { kind: "h2", text: "Messages you can adapt" },
  { kind: "p", text: "Replace the bracketed parts and keep each message short. Houzz Pro lets you save message templates, and the iPhone message extension has quick replies you edit before sending, so these can live where you'll actually use them." },
  { kind: "h3", text: "When they liked a photo" },
  { kind: "aside", text: "Hi [first name], thanks for getting in touch. The [walnut kitchen] you saved was a [six-week] project, and a lot of it came down to [the cabinet layout and the worktop]. We'd like to see your kitchen before talking numbers. Could we visit on [Friday at 9am or Monday at 4pm]?" },
  { kind: "h3", text: "When the request is vague" },
  { kind: "aside", text: "Hi [first name], [business] here. Thanks for your message about [the bathroom]. To give you a useful answer we need two things: roughly when you'd like the work done, and whether you're keeping [the layout / the bath]. A couple of photos would help too. If it's easier, we can call you [tomorrow between 12 and 1]." },
  { kind: "h3", text: "After hours" },
  { kind: "aside", text: "Hi [first name], thanks for your message about [project]. We've read it and will call you tomorrow between [8 and 10am]. In the meantime, if you have photos of [the room] or a picture of a finish you like, send them over and we'll come to the call prepared." },
  { kind: "aside", tone: "tip", text: "If you call from your own phone, move the lead's stage in Houzz Pro straight after the call. Houzz counts a stage update as a response, while a call outside Houzz Pro doesn't, so the work you've done stays visible on your badge." },

  { kind: "h2", text: "Following up on Houzz leads" },
  { kind: "p", text: "Many homeowners on Houzz are early: they're collecting ideas and talking to a few pros before they commit to a budget or a date. Silence after your first message usually means they haven't decided yet, not that they've chosen someone else." },
  { kind: "p", text: "Houzz's advice is to reach out several times and through more than one channel: a call, a text and an email. It also suggests asking how the lead heard about you, which helps the conversation and tells you which channel is working. Texting a lead from Houzz Pro is available for Houzz leads and leads you add yourself, with a note on the help page that the feature is available only in the US and Canada." },
  { kind: "p", text: [
    "The ",
    { text: "Houzz Pro texting help page", href: houzzSms },
    " also notes that once a message is sent, you can't change how it was delivered, so pick text or email deliberately. Texts can carry photos, documents and meeting links, and they can be scheduled.",
  ] },
  { kind: "h3", text: "A schedule that holds" },
  { kind: "list", ordered: true, items: [
    [{ text: "Same day:", bold: true }, " your first message in Houzz, with two times for a call or a visit."],
    [{ text: "Day 1:", bold: true }, " a short text, so your name is on their phone and not only in an app."],
    [{ text: "Day 3:", bold: true }, " a call. If they don't pick up, leave a short voicemail with one detail from their project."],
    [{ text: "Day 7:", bold: true }, " an email with one or two photos of similar finished work, and the next dates you have free."],
    [{ text: "Day 21:", bold: true }, " a last check-in that makes it easy to say they've gone elsewhere or put the project off. If they've put it off, note when to get back in touch."],
  ] },
  { kind: "p", text: [
    "Remodeling leads can take months to turn into a job, so the last step matters more than it does for an urgent repair. The guide on ",
    { text: "remodeling lead follow-up", href: "/remodeling-lead-follow-up/" },
    " covers longer sequences, and the one on ",
    { text: "quote follow-up", href: "/quote-follow-up/" },
    " covers the stage after a price is on the table.",
  ] },

  { kind: "h2", text: "Keeping Houzz leads in your CRM" },
  { kind: "p", text: "Houzz Pro has its own lead stages, and if Houzz is where most of your work comes from, it can be enough. The trouble starts when leads also arrive from your website, your phone and other directories. Each one sits in a different inbox, and nobody sees the week as a whole." },
  { kind: "p", text: [
    "The simple fix is a rule: every Houzz lead gets a contact in your CRM on the day it arrives, with Houzz as its source and a pipeline stage (new, replied, meeting set, quote sent, won, lost). The conversation can stay in Houzz if you want the badge to count it; the record and the reminders live in the CRM. The same approach for other marketplaces is in the guides on ",
    { text: "Yelp leads", href: "/respond-to-yelp-leads/" },
    " and ",
    { text: "Angi leads", href: "/respond-to-angi-leads/" },
    ".",
  ] },
  { kind: "h3", text: "Know what Houzz brings in" },
  { kind: "p", text: [
    "Once the source is recorded, you can count leads, meetings, quotes and jobs from Houzz each month and compare them with what you pay for the listing. The ",
    { text: "lead source tracking", href: "/lead-source-tracking/" },
    " guide explains how to set that up.",
  ] },
  { kind: "p", text: "Illustration: if Houzz sends 10 leads in a quarter, you meet 5 and win 2 kitchens, while your website sends 8 leads that turn into 2 smaller jobs, you can see which channel fills the diary and where the gap is: the reply, the meeting or the quote. The numbers are made up; the method is what carries over." },
  { kind: "aside", tone: "important", text: "This is general guidance, not a recommendation for every business. Houzz Pro features, plans and badge rules change over time and can differ by country and plan, so check what applies to your account in the Houzz Pro help center. Only text a homeowner who has shared their number for this project, and only add them to marketing messages if they have agreed to receive them." },

  { kind: "h2", text: "FAQ" },
  { kind: "h3", text: "How fast should I respond to a Houzz lead?" },
  { kind: "p", text: "Within one business day keeps you inside Houzz's badge window, and the same evening is better when you can manage it. Saved templates make a fast reply realistic without making it generic." },
  { kind: "h3", text: "Does a phone call count for the Responds Quickly badge?" },
  { kind: "p", text: "A call made through Houzz Pro's click-to-call counts. A call from your own phone outside Houzz Pro doesn't, so log it or update the lead's stage afterwards." },
  { kind: "h3", text: "Should I give a price in my first Houzz reply?" },
  { kind: "p", text: "Only when the project is specific enough for an honest range. For larger remodels, acknowledge the details, ask one or two questions and offer times for a visit or a call." },
  { kind: "h3", text: "Can the follow-up run on its own?" },
  { kind: "p", text: [
    "The reminders, the follow-up texts and emails, and the CRM record can, as long as a person writes the first reply and makes the calls. That's the kind of setup covered in ",
    { text: "GoHighLevel automation", href: "/services/gohighlevel-automation/" },
    ", and if you'd rather have it built for you, ",
    { text: "get in touch", href: "/contact-us/" },
    ".",
  ] },
];

export const respondToHouzzLeads: Post = {
  slug: "respond-to-houzz-leads",
  title: "How to Respond to Houzz Leads and Set the Meeting",
  description:
    "How to respond to Houzz leads: what the Responds Quickly badge tracks, first messages to adapt, and a follow-up schedule for homeowners who go quiet.",
  lede: "What Houzz tracks, what to send first, and how to follow up until the meeting is set.",
  category: "Lead Generation",
  published: "2026-12-14",
  image: { src: "/blog/respond-to-houzz-leads.png", width: 1600, height: 900, alt: "" },
  body,
};
