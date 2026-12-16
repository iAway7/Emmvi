import type { Post } from "@/lib/posts";

/**
 * Articulo nuevo del agente de contenido (diciembre de 2026). Palabra clave:
 * "facebook lead follow up". Fuentes citadas, leidas el 16 de diciembre de
 * 2026: dos paginas del centro de ayuda de Meta para empresas (descargar los
 * datos de clientes potenciales y practicas recomendadas para responder) y la
 * guia de Lead Ads de Meta para desarrolladores.
 */
const metaDownload = "https://www.facebook.com/business/help/734933888443065";
const metaBestPractices = "https://www.facebook.com/business/help/2246428158756947";
const metaDevLeadAds = "https://developers.facebook.com/docs/marketing-api/guides/lead-ads/";

const body: Post["body"] = [
  { kind: "p", text: "Sunday, 8:40pm. Someone scrolling Facebook sees your solar ad, taps it, and sends the form without leaving the app: name, phone, ZIP code, \"roughly how big is your electricity bill\". Your phone does nothing, because the lead is sitting inside Meta. On Tuesday you download the list, call the number, and the person on the other end has no idea who you are." },
  { kind: "p", text: "That is the usual way Facebook leads get lost. Nobody refused anything; the gap between the form and the first contact was simply long enough for the interest to fade. This article covers where Facebook leads wait, how to get them out the moment they arrive, what to send first, a follow-up schedule, and how to tell whether the ads are paying for themselves." },

  { kind: "h2", text: "Why Facebook leads go cold fast" },
  { kind: "p", text: "A Facebook lead form, which Meta calls an Instant Form, is filled in without leaving the app. That is why lead ads bring in volume, and also why those leads behave differently from a quote request on your own website. Someone who searched for an installer, found your site and filled in a form was already looking. Someone who tapped a form between two videos was interested for a moment." },
  { kind: "p", text: "That moment doesn't last. By the next day the person may have forgotten the ad, may not recognise your number, and may have filled in two other forms for the same job. None of this means Facebook leads are bad leads. It means the first contact has to land while they still remember asking." },
  { kind: "h3", text: "What Meta itself recommends" },
  { kind: "p", text: [
    "Meta's own page of ",
    { text: "best practices for responding to lead ad leads", href: metaBestPractices },
    " says it plainly: lead quality can improve when you contact people without delay, and downloading the data by hand from Ads Manager or Business Suite can stretch the time it takes. It recommends collecting leads through an integrated CRM or the Leads Center instead.",
  ] },
  { kind: "p", text: [
    "The general case for answering fast is in the guide on ",
    { text: "speed to lead", href: "/speed-to-lead/" },
    ". With Facebook the problem is sharper, because the default is that nobody gets told a lead has arrived.",
  ] },

  { kind: "h2", text: "Get leads out of Meta instantly" },
  { kind: "p", text: [
    "According to Meta's help page on ",
    { text: "downloading lead data", href: metaDownload },
    ", leads from Instant Forms can be downloaded as a CSV file from Ads Manager, from the Instant Forms page in Meta Business Suite, or from the Leads Center. They can also be requested through the API or reached through a connected CRM.",
  ] },
  { kind: "p", text: "Those options split into two groups. A CSV download is something a person has to remember to do. A connected CRM receives the lead on its own, which is the only version that works at 8:40pm on a Sunday." },
  { kind: "h3", text: "How a connected CRM gets the lead" },
  { kind: "p", text: [
    "Meta's ",
    { text: "Lead Ads guide for developers", href: metaDevLeadAds },
    " describes two technical routes: a bulk read that fetches leads a few times a day, and webhooks that deliver every new lead in real time. You don't need to build either. Most CRMs and connector tools that offer a Facebook lead ads integration use one of them, and the thing to check before you rely on it is which one. A sync that runs every few hours is better than a CSV, but it still leaves the evening lead waiting until morning.",
  ] },
  { kind: "h3", text: "Test it before you spend" },
  { kind: "p", text: "Once the connection is set up, submit a test lead and time it. The lead should appear in the CRM within a minute or two, with the answers to every question in the right fields, a source that says Facebook, and the name of the form or campaign. If it takes an hour, or the phone number lands in the notes, fix that first. Every dollar spent before then buys leads that wait." },

  { kind: "h2", text: "The first reply" },
  { kind: "p", text: "When the lead arrives, two things should happen without anyone touching a button: a short text goes to the customer, and someone on your side gets a notification with the details. Then a person calls." },
  { kind: "list", ordered: true, items: [
    [{ text: "Text first, within a minute.", bold: true }, " It says who you are and which ad they answered, so your call isn't from an unknown number."],
    [{ text: "Call while they still remember.", bold: true }, " Within the hour if you can. Ask the two or three questions that decide the price: for solar, the roof direction, the bill and whether they own the house."],
    [{ text: "End with a time.", bold: true }, " A survey slot or a call-back window, with two options. \"Let us know when suits\" leaves the next step to someone who has already half forgotten the ad."],
  ] },
  { kind: "h3", text: "Text that goes out straight away" },
  { kind: "aside", text: "Hi [first name], it's [name] from [business]. Thanks for asking about [solar panels] through our Facebook ad. We'll call you [in the next hour / tomorrow at 9am] to ask a couple of quick questions about [your roof]. If another time suits better, just reply here." },
  { kind: "h3", text: "Text after a missed call" },
  { kind: "aside", text: "Hi [first name], [name] from [business] here, I just tried calling about the [solar] form you sent on Facebook. To give you a proper idea of price we need to know [which way the roof faces] and [your rough monthly bill]. Happy to call back [this evening after 6pm or tomorrow before 9am], whichever is easier." },
  { kind: "aside", tone: "tip", text: "Add one question to your Instant Form: \"When is the best time to call you?\" Meta suggests using custom questions or its appointment request option to learn when and how people prefer to be contacted. It costs the customer one tap and tells you when the call will actually be answered." },
  { kind: "h3", text: "When the ads should run" },
  { kind: "p", text: [
    "Meta's ",
    { text: "best practices page", href: metaBestPractices },
    " also recommends scheduling lead ads for the hours when your business can respond, with business hours as its suggestion. If nobody can call at night and nothing automatic answers, turning the ads off at night is cheaper than paying for leads that wait twelve hours. With an instant text and a morning call booked in advance, the evening lead becomes much less of a problem.",
  ] },

  { kind: "h2", text: "A follow-up schedule" },
  { kind: "p", text: "Many Facebook leads won't pick up the first time. That is normal, and it is why the schedule matters more than any single message. A version that works for most installers:" },
  { kind: "list", ordered: true, items: [
    [{ text: "Minute zero:", bold: true }, " the automatic text, and a notification to whoever makes the calls."],
    [{ text: "Within the hour:", bold: true }, " the first call, and the missed-call text if it isn't answered."],
    [{ text: "Next day:", bold: true }, " a second call at a different time of day, plus a short email with photos of similar jobs."],
    [{ text: "Day 3:", bold: true }, " a text with one easy question, such as \"Is the roof facing south or west?\""],
    [{ text: "Day 7:", bold: true }, " a last message that lets them say they've gone elsewhere or want to wait. If they want to wait, note when to get back in touch."],
  ] },
  { kind: "p", text: [
    "The texts and email can be sent by the CRM; the calls are made by a person, with the CRM reminding them. Once a survey is done and a price is sent, the lead becomes a quote to chase, which is covered in ",
    { text: "quote follow-up", href: "/quote-follow-up/" },
    ". For solar specifically, the ",
    { text: "solar lead follow-up", href: "/solar-lead-follow-up/" },
    " guide goes into the questions and timing for that trade.",
  ] },
  { kind: "h3", text: "Leads that never answer" },
  { kind: "p", text: "Some numbers will be wrong and some people will never reply. Mark them as lost with a reason, rather than leaving them open. A pipeline full of leads that went nowhere hides the ones that still might." },

  { kind: "h2", text: "Measure what the ads bring in" },
  { kind: "p", text: [
    "Meta's reports count leads, which is the number the ad was paid to produce. What matters to you is jobs. If every Facebook lead enters the CRM with Facebook as its source and the campaign name, you can count each month how many leads arrived, how many you spoke to, how many surveys you booked and how many jobs you won. The ",
    { text: "lead source tracking", href: "/lead-source-tracking/" },
    " guide explains the setup.",
  ] },
  { kind: "p", text: "Illustration: say a month of ads brings 40 form leads. You speak to 18, book 6 surveys and win 2 jobs. The weak point is the first step, not the ad and not the quote: 22 people you paid for never had a conversation. A faster first text and a second call at a different time would be the first thing to fix. The numbers are made up; the method is what carries over." },
  { kind: "p", text: "Look at the form too. If many leads give wrong numbers or don't remember asking, the form may be too easy to send by accident. A question that takes a moment of thought, such as the monthly bill or the age of the boiler, tends to filter out people who weren't serious, at the cost of fewer leads." },
  { kind: "aside", tone: "important", text: "This is general guidance, not a recommendation for every business. Meta's lead ads options, integrations and help pages change over time, so check what your Ads Manager shows today. Text people only about the request they made, and add them to marketing messages only if they have agreed to receive them; the rules on consent for texts and calls differ by country and state." },

  { kind: "h2", text: "FAQ" },
  { kind: "h3", text: "How fast should I follow up a Facebook lead?" },
  { kind: "p", text: "An automatic text within a minute, and a call within the hour if you can. Meta's own guidance says lead quality can improve when you contact people without delay." },
  { kind: "h3", text: "Where do Facebook leads go?" },
  { kind: "p", text: "They stay in Meta until you collect them: in Ads Manager, the Instant Forms page or the Leads Center in Meta Business Suite. A connected CRM pulls them out automatically, which is what makes an instant reply possible." },
  { kind: "h3", text: "Why don't Facebook leads answer the phone?" },
  { kind: "p", text: "Often because they don't recognise the number or don't remember the form. A text first, naming your business and the ad, fixes much of that. Some leads are simply not serious, and a slightly harder form question filters them." },
  { kind: "h3", text: "Can the whole follow-up run on its own?" },
  { kind: "p", text: [
    "The texts, emails, reminders and CRM record can. A person should still make the calls and book the survey. That's the kind of setup covered in ",
    { text: "GoHighLevel automation", href: "/services/gohighlevel-automation/" },
    ", and if you'd rather have it built for you, ",
    { text: "get in touch", href: "/contact-us/" },
    ".",
  ] },
];

export const facebookLeadFollowUp: Post = {
  slug: "facebook-lead-follow-up",
  title: "Facebook Lead Follow Up: Reach Form Leads in Minutes",
  description:
    "Facebook lead follow up for installers: get Instant Form leads out of Meta the moment they arrive, what to text first, and a follow-up schedule that holds.",
  lede: "Get Facebook form leads out of Meta instantly, what to send first, and how to follow up.",
  category: "Lead Generation",
  published: "2026-12-16",
  image: { src: "/blog/facebook-lead-follow-up.png", width: 1600, height: 900, alt: "" },
  body,
};
