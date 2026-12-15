import type { Post } from "@/lib/posts";

/**
 * Articulo nuevo del agente de contenido (diciembre de 2026). Palabra clave:
 * "how to respond to bark leads". Fuentes citadas, leidas el 15 de diciembre
 * de 2026: cuatro paginas del centro de ayuda de Bark para profesionales (que
 * pasa al comprar un lead, como responder, cuantas respuestas recibe un
 * cliente y leads que no contestan).
 */
const barkAfterBuying =
  "https://help.bark.com/hc/en-us/articles/27934374780060-What-happens-after-you-buy-a-lead";
const barkRespond =
  "https://help.bark.com/hc/en-us/articles/27934472443164-How-to-respond-to-a-lead";
const barkFiveResponses =
  "https://help.bark.com/hc/en-us/articles/28463866842652-How-many-responses-can-a-customer-receive";
const barkUnresponsive =
  "https://help.bark.com/hc/en-us/articles/27615531698716-Understanding-and-handling-unresponsive-leads";

const body: Post["body"] = [
  { kind: "p", text: "Tuesday, 9:10pm. A request comes in on Bark: a homeowner wants an EV charger fitted on the outside wall of their garage, the car arrives in three weeks, and they'd like a price. You spend the credits, see their phone number and decide to call in the morning. By 8am two other installers have already called and one has booked a survey. Your credits are gone, and you never got to speak to them." },
  { kind: "p", text: "Bark works differently from a quote request on your own website. You pay before you talk to the customer, and you are not the only one who can pay. This article covers how a Bark lead works once you buy it, what to do in the first ten minutes, messages you can adapt, a follow-up schedule, and how to judge whether the credits are paying off." },

  { kind: "h2", text: "How a Bark lead works" },
  { kind: "p", text: [
    "On Bark you browse matched leads and choose which ones to contact. According to Bark's help page on ",
    { text: "what happens after you buy a lead", href: barkAfterBuying },
    ", the credit cost is shown before you confirm, the credits are deducted straight away, and you receive the customer's name, phone number and email address on the lead in your dashboard. Bark then tells the customer that a professional is interested in their request.",
  ] },
  { kind: "p", text: [
    "You are also competing on that lead. Bark's page on ",
    { text: "how many responses a customer can receive", href: barkFiveResponses },
    " says each customer can get up to 5 responses from professionals, that you can see how many have already responded before you buy, and that leads with fewer responses carry a \"1st to respond\" tag.",
  ] },
  { kind: "h3", text: "What that means for your reply" },
  { kind: "p", text: "Put those rules together and the order of events is clear. The moment you buy, the customer hears that someone is interested, and up to four other businesses may be about to call them too. The first useful conversation usually sets the terms for the rest: the installer who books the survey is the one the customer compares everybody else against." },
  { kind: "p", text: [
    "That is the same idea behind ",
    { text: "speed to lead", href: "/speed-to-lead/" },
    " for your own website, with one difference: on Bark you have already paid, so a slow reply wastes money as well as a job.",
  ] },

  { kind: "h2", text: "The first ten minutes" },
  { kind: "p", text: [
    "Bark's own advice in ",
    { text: "how to respond to a lead", href: barkRespond },
    " is to reach out immediately, call first and then follow up with a message or email, and reference details from the request. It also points out that customers check your profile before they respond, so a complete profile matters more than it seems.",
  ] },
  { kind: "list", ordered: true, items: [
    [{ text: "Only buy what you can answer now.", bold: true }, " If you are on a roof and can't call for three hours, leave the lead for later or let it go. Spending credits on a request you can't answer is the most expensive way to use Bark."],
    [{ text: "Call first.", bold: true }, " A short call is where you ask the two or three questions that decide the price: for a charger, the distance from the consumer unit and whether the wall is brick or cladding."],
    [{ text: "Send a text straight after.", bold: true }, " Whether they answered or not, a text puts your name and number on their phone, which is easier to find later than a message inside an app."],
    [{ text: "Offer a next step with a time.", bold: true }, " A survey slot or a call-back window, with two options. A reply that ends with \"let us know\" hands the decision back to someone who is talking to four other businesses."],
  ] },
  { kind: "h3", text: "When a price makes sense" },
  { kind: "p", text: "Some Bark requests are specific enough for an honest range: a standard charger on a wall close to the fuse board, a boiler service, a single radiator swap. Give it, and say what would change it. Larger jobs, like a solar system or a bathroom refit, need a visit, and saying so plainly is better than a number you will have to walk back." },

  { kind: "h2", text: "Messages you can adapt" },
  { kind: "p", text: "Replace the bracketed parts and keep each message short. Save them where you reply from, so a fast answer doesn't depend on finding the words at 9pm." },
  { kind: "h3", text: "Text after a call that went through" },
  { kind: "aside", text: "Hi [first name], it's [name] from [business], thanks for the chat just now. As agreed, we'll come round on [Thursday at 10am] to check [the wall and the fuse board]. If that time stops working, just reply here with a better one." },
  { kind: "h3", text: "Text after a missed call" },
  { kind: "aside", text: "Hi [first name], [name] from [business] here, I just tried calling about your [EV charger] request on Bark. To give you a proper price we need two details: [how far the garage is from the fuse board] and [whether the wall is brick]. Happy to call back [today after 6pm or tomorrow before 9am], whichever suits." },
  { kind: "h3", text: "Email with the detail" },
  { kind: "aside", text: "Hi [first name], following up on your Bark request for [project]. Based on what you've told us, a job like this usually takes [one day] and the price depends mostly on [cable length and the mounting wall]. Here are [two photos] of similar installs we've done. We have survey slots on [Thursday morning] and [Saturday at 9am]. Which works better?" },
  { kind: "aside", tone: "tip", text: "Fill in your Bark profile before you buy your next lead: photos of finished work, your service area and a few reviews. Bark says customers look at your profile before replying, so it does part of the selling while you're still on the phone with the last job." },

  { kind: "h2", text: "When the customer goes quiet" },
  { kind: "p", text: [
    "Silence is normal on Bark, and the platform says so. Its page on ",
    { text: "unresponsive leads", href: barkUnresponsive },
    " lists the usual reasons: the customer is talking to several professionals, their plans have changed, or they asked before they were ready to act. Its suggestions are practical: use more than one channel, space out the follow-ups, contact consumers in the evening or at the weekend, include links to your reviews, and give the customer an easy way to say they have already hired someone.",
  ] },
  { kind: "h3", text: "A schedule that holds" },
  { kind: "list", ordered: true, items: [
    [{ text: "Minute zero:", bold: true }, " a call, then a text whether or not they picked up."],
    [{ text: "Same evening:", bold: true }, " an email with the detail, photos of similar work and two times for a survey."],
    [{ text: "Day 2:", bold: true }, " a second call at a different time of day than the first."],
    [{ text: "Day 5:", bold: true }, " a short text that asks one question about the job, so replying is easy."],
    [{ text: "Day 14:", bold: true }, " a last message that lets them say they've gone with someone else or put it off. If they've put it off, note when to get back in touch."],
  ] },
  { kind: "p", text: [
    "Once a survey is done and a price is out, the job moves into a different kind of chasing. The guides on ",
    { text: "quote follow-up", href: "/quote-follow-up/" },
    " and the ",
    { text: "estimate follow-up text", href: "/estimate-follow-up-text/" },
    " cover that stage.",
  ] },
  { kind: "h3", text: "What Bark will and won't refund" },
  { kind: "p", text: "Bark is clear that unresponsive leads are not covered by its credit return policy. Its help pages say that incorrect contact details, duplicates and fraudulent requests may be, and that you report them from the lead in your dashboard. So the follow-up is on you: the credits buy the contact details and the chance to pitch, not a conversation." },

  { kind: "h2", text: "Keeping Bark leads in your CRM" },
  { kind: "p", text: "Bark has its own leads dashboard, and Bark's help pages mention connecting a CRM through its integrations settings to handle reminders and contact logging. Whichever route you take, the important part is that Bark leads don't live in a separate place from the requests that come through your website, your phone and other directories." },
  { kind: "p", text: [
    "A simple rule works: every Bark lead you buy becomes a contact in your CRM the same day, with Bark as its source and a pipeline stage (contacted, survey booked, quote sent, won, lost). The reminders for the schedule above then come from the CRM, not from memory. The same approach for other marketplaces is in the guides on ",
    { text: "Thumbtack leads", href: "/respond-to-thumbtack-leads/" },
    " and ",
    { text: "Angi leads", href: "/respond-to-angi-leads/" },
    ".",
  ] },
  { kind: "h3", text: "Know what the credits bring in" },
  { kind: "p", text: [
    "With the source recorded, you can count each month how many Bark leads you bought, how many you spoke to, how many surveys you booked and how many jobs you won, and set that against what you spent on credits. The ",
    { text: "lead source tracking", href: "/lead-source-tracking/" },
    " guide explains the setup.",
  ] },
  { kind: "p", text: "Illustration: if you buy 12 Bark leads in a month, speak to 7, survey 4 and win 2, the gap is in the first step, not the quote. Five people you paid for never heard your voice, and a faster first call is the cheapest fix. The numbers are made up; the method is what carries over." },
  { kind: "aside", tone: "important", text: "This is general guidance, not a recommendation for every business. Bark's credit prices, lead rules and return policy change over time and can differ by country, so check what applies to your account in Bark's help center. Text a customer only about the request they made, and add them to marketing messages only if they have agreed to receive them." },

  { kind: "h2", text: "FAQ" },
  { kind: "h3", text: "How fast should I respond to a Bark lead?" },
  { kind: "p", text: "As soon as you buy it, ideally with a call in the first few minutes. Bark notifies the customer when you buy, and up to five professionals can respond, so the first useful conversation has an advantage." },
  { kind: "h3", text: "Should I call or message first?" },
  { kind: "p", text: "Bark's own advice is to call first and then follow up with a message or email. A call answers the questions that decide the price; the text afterwards keeps your number on their phone." },
  { kind: "h3", text: "Can I get my credits back if the customer never replies?" },
  { kind: "p", text: "No. Bark's help center says unresponsive leads are not covered by its credit return policy. Wrong contact details, duplicates and fraudulent requests may be, and you report them from the lead." },
  { kind: "h3", text: "Can the follow-up run on its own?" },
  { kind: "p", text: [
    "The texts, emails and reminders after the first call can, along with the CRM record. A person should still make the calls and book the survey. That's the kind of setup covered in ",
    { text: "GoHighLevel automation", href: "/services/gohighlevel-automation/" },
    ", and if you'd rather have it built for you, ",
    { text: "get in touch", href: "/contact-us/" },
    ".",
  ] },
];

export const respondToBarkLeads: Post = {
  slug: "respond-to-bark-leads",
  title: "How to Respond to Bark Leads and Win the Job",
  description:
    "How to respond to Bark leads: what happens when you buy one, what to say in the first ten minutes, messages to adapt and a follow-up schedule that holds.",
  lede: "What happens when you buy a Bark lead, what to send first, and how to follow up.",
  category: "Lead Generation",
  published: "2026-12-15",
  image: { src: "/blog/respond-to-bark-leads.png", width: 1600, height: 900, alt: "" },
  body,
};
