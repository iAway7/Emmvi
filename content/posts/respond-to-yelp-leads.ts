import type { Post } from "@/lib/posts";

/**
 * Articulo nuevo del agente de contenido (diciembre de 2026). Palabra clave:
 * "how to respond to yelp leads". Fuentes citadas, leidas el 13 de diciembre
 * de 2026: dos articulos del centro de ayuda de Yelp for Business (responder a
 * una solicitud de presupuesto, preguntas frecuentes del Response Quality
 * Score).
 */
const yelpRespond =
  "https://biz.yelp.com/support-center/Yelp_Business_Page/Messages_Notifications/How-do-I-respond-to-a-quote-request-for-my-business/en-US";
const yelpQuality =
  "https://biz.yelp.com/support-center/Yelp_Business_Page/Messages_Notifications/Response-Quality-Score-Frequently-Asked-Questions/en-US";

const body: Post["body"] = [
  { kind: "p", text: "Tuesday, 8:50pm. A homeowner on Yelp sends a quote request for a heat pump to replace an old boiler. Their message mentions the size of the house, the radiators they'd like to keep and that they're free on Thursday. You see the notification on the sofa and decide it can wait until the morning. At 7:30am you reply \"Thanks for reaching out, give us a call\". By then two other businesses have answered with a rough price range and a time to visit, and the homeowner has booked one of them." },
  { kind: "p", text: "Yelp leads are won the same way as most quote requests: a quick reply that shows you read the project, then a follow-up when the customer goes quiet. Yelp adds a few rules of its own, including scores that customers can see. This article covers how Yelp judges your replies, the three reply options and when to use each, messages you can adapt, and how to keep these leads in the same place as the rest of your work." },

  { kind: "h2", text: "How Yelp judges your replies" },
  { kind: "p", text: [
    "Yelp tracks two separate things about the way you answer quote requests. The first is speed: your response time and response rate. Yelp's help article on ",
    { text: "how to respond to a quote request", href: yelpRespond },
    " says businesses with a response time of less than a day see four times more requests than businesses that wait longer. That figure is Yelp's own internal data from 2017, so read it as Yelp's view of the trend rather than a promise for your account.",
  ] },
  { kind: "p", text: [
    "The second is content. Yelp gives each business a response quality score, visible in the Yelp for Business inbox. According to its ",
    { text: "Response Quality Score FAQ", href: yelpQuality },
    ", the score is based on your first reply to each new request, and a top score needs three things: don't just suggest a phone call, acknowledge the customer's project details and questions, and give pricing or availability. Businesses rated \"Excellent\" get a badge on their Yelp page and in search results. Yelp also says response time and rate are calculated separately from this score, so you need both: fast and useful.",
  ] },
  { kind: "h3", text: "The rule that switches messaging off" },
  { kind: "p", text: "The same help article explains a rule that catches out busy owners. If you don't reply within 7 days of receiving a new message and haven't replied to any message in 30 days, Yelp turns messaging off for your business automatically. To turn it back on, you have to find the unread messages and mark them as replied. A business that only checks Yelp once a month can lose the channel without noticing." },

  { kind: "h2", text: "The three reply buttons" },
  { kind: "p", text: "Under each quote request, Yelp shows three ways to answer (as of December 2026, these buttons can't be switched off or customized). Picking the right one does a lot of the work for you." },
  { kind: "h3", text: "Send an Estimate and Availability" },
  { kind: "p", text: "Use it when the request has enough detail for a range. Yelp lets you send a flat rate, a range or an hourly rate, with your available times and a short message. A range with a clear condition (\"between X and Y, depending on what we find at the panel\") is honest and still gives the customer something to compare." },
  { kind: "h3", text: "Need More Information" },
  { kind: "p", text: "Use it when a price would be a guess. It lets you request a call, request a visit or ask a question. Yelp's FAQ says you can still earn a high quality score without a price if you acknowledge the project details, ask clarifying questions and offer specific times for a follow-up. \"Can you call me?\" on its own is the reply that scores worst." },
  { kind: "h3", text: "Unable to Service" },
  { kind: "p", text: "Use it the moment a request is outside your area or not your kind of work. You choose a reason from a list and can add a line. It takes seconds, it lets the customer move on, and it stops the request from sitting unanswered in your inbox." },

  { kind: "h2", text: "First replies you can adapt" },
  { kind: "p", text: "Replace the bracketed parts and keep each message short. Save them somewhere you can paste from on your phone, so a reply from a roof or an attic takes a minute rather than a free evening." },
  { kind: "h3", text: "When you can give a range" },
  { kind: "aside", text: "Hi [first name], thanks for the details on your [heat pump / EV charger / bathroom]. For a [house of that size / single charger on the drive], jobs like this usually come in between [range], depending on [the panel / the pipework / access]. We could visit on [Thursday at 10am or Friday at 2pm] to confirm. Which suits you better?" },
  { kind: "h3", text: "When you need to see it first" },
  { kind: "aside", text: "Hi [first name], [business] here. You mentioned [the radiators you'd like to keep / the distance from the panel to the drive], which affects the price, so we'd rather not guess. Could you send a photo of [the boiler / the panel]? We also have [Thursday at 10am] free for a short visit if that's easier." },
  { kind: "h3", text: "After hours" },
  { kind: "aside", text: "Hi [first name], thanks for your request about [project]. We're done for the day, but we've read it and will call you tomorrow between [8 and 10am]. If you can, send a photo of [the current unit] tonight and we'll have a rough idea before we speak." },
  { kind: "aside", tone: "tip", text: "Repeat one detail from the customer's own message in your first line. It shows you read the request, which is exactly what Yelp's quality score looks for, and it's the thing a copy-and-paste reply from a competitor won't have." },

  { kind: "h2", text: "Following up on Yelp leads" },
  { kind: "p", text: "Plenty of customers send a request, read the replies and then get busy. Silence after your first message isn't a no. It usually means nobody has given them a reason to answer yet." },
  { kind: "p", text: "Yelp's help article notes one detail that matters here: you can reply to the first quote request straight from the notification email, but later messages in the conversation have to be answered in the Yelp for Business inbox or app. If you work from email, you can miss the customer's reply entirely. Turn on push notifications in the app, and if the account has several users, note that later notifications only go to the people who have already replied to that request." },
  { kind: "h3", text: "A follow-up schedule that holds" },
  { kind: "list", ordered: true, items: [
    [{ text: "Within the hour:", bold: true }, " your first reply in Yelp, with a range or a specific time to visit."],
    [{ text: "Day 1:", bold: true }, " if they shared a phone number, a short text using your business name, so your call isn't from an unknown number."],
    [{ text: "Day 3:", bold: true }, " a check-in in Yelp: did the range work, and would they like the visit."],
    [{ text: "Day 7:", bold: true }, " a reminder of their project and the next time you're in their area."],
    [{ text: "Day 14:", bold: true }, " a last message that makes it easy to say they've gone elsewhere, then close the lead with a reason."],
  ] },
  { kind: "p", text: [
    "Once a price is on the table, the job is usually won or lost in the follow-up. The ",
    { text: "quote follow-up", href: "/quote-follow-up/" },
    " guide covers that stage in more detail.",
  ] },

  { kind: "h2", text: "Keeping Yelp leads in your CRM" },
  { kind: "p", text: "The Yelp inbox works for the conversation, but it isn't where the rest of your work lives. Leads from your website, your phone and other directories sit somewhere else, and nobody can see the whole week at a glance." },
  { kind: "p", text: [
    "A simple rule fixes most of it: every Yelp request gets a contact in your CRM within the hour, with Yelp as its source and a pipeline stage (new, replied, visit booked, quote sent, won, lost). The conversation can stay in Yelp; the record and the reminders live in the CRM. That way a follow-up on day 3 is a task someone sees, not something you hope to remember. The same approach for other marketplaces is in the guides on ",
    { text: "Angi leads", href: "/respond-to-angi-leads/" },
    " and ",
    { text: "Thumbtack leads", href: "/respond-to-thumbtack-leads/" },
    ".",
  ] },
  { kind: "h3", text: "Know what Yelp brings in" },
  { kind: "p", text: [
    "With the source recorded from the start, you can count requests, quotes sent and jobs won from Yelp each month and compare them with your other channels. The ",
    { text: "lead source tracking", href: "/lead-source-tracking/" },
    " guide explains the setup.",
  ] },
  { kind: "p", text: "Illustration: if Yelp sends 20 quote requests in a month, you visit 7 and win 3, and your website sends 12 requests that turn into 4 jobs, you have a fair comparison of where the work comes from, and you can see whether the gap is in the reply, the visit or the quote. The numbers are made up; the method is what carries over." },
  { kind: "aside", tone: "important", text: "This is general guidance, not a recommendation for every business. Yelp's features, scores and messaging rules change over time and can differ by category and account, so check what applies to yours in the Yelp for Business help center before building around them. Only text a customer who has shared their number for this project, and only add them to marketing messages if they have agreed to receive them." },

  { kind: "h2", text: "FAQ" },
  { kind: "h3", text: "How fast should I reply to a Yelp quote request?" },
  { kind: "p", text: "As fast as you can while still saying something useful. Yelp shows your response time on your page and says faster businesses get more requests. Saved replies and push notifications make a reply within the hour realistic, even on a busy day." },
  { kind: "h3", text: "Do I have to give a price in the first reply?" },
  { kind: "p", text: "No. Yelp's FAQ says you can score well without a price if you acknowledge the project, ask clarifying questions and offer specific times. What scores badly is only asking the customer to call you." },
  { kind: "h3", text: "Why did my Yelp messaging stop working?" },
  { kind: "p", text: "If a new message goes unanswered for 7 days and you haven't replied to any message in 30 days, Yelp switches messaging off. Find the unread messages, mark them as replied, and it can be turned back on." },
  { kind: "h3", text: "Can the reminders and follow-up run on their own?" },
  { kind: "p", text: [
    "The reminders, the follow-up sequence and the CRM record can, as long as a person writes the first reply to the project and makes the calls. That's the kind of setup covered in ",
    { text: "GoHighLevel automation", href: "/services/gohighlevel-automation/" },
    ", and if you'd rather have it built for you, ",
    { text: "get in touch", href: "/contact-us/" },
    ".",
  ] },
];

export const respondToYelpLeads: Post = {
  slug: "respond-to-yelp-leads",
  title: "How to Respond to Yelp Leads and Book the Visit",
  description:
    "How to respond to Yelp leads: how Yelp scores replies, which reply button to use, first messages to adapt, and how to follow up when customers go quiet.",
  lede: "What Yelp scores, what to send first, and how to follow up until the visit is booked.",
  category: "Lead Generation",
  published: "2026-12-13",
  image: { src: "/blog/respond-to-yelp-leads.png", width: 1600, height: 900, alt: "" },
  body,
};
