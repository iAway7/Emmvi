import type { Post } from "@/lib/posts";

/**
 * Articulo nuevo del agente de contenido (diciembre de 2026). Palabra clave:
 * "review request email". Hermano de review-request-text, igual que
 * estimate-follow-up-email lo es de estimate-follow-up-text. Las paginas de
 * ayuda de Google y la nota de prensa de la FTC se comprobaron el dia de
 * publicacion.
 */
const body: Post["body"] = [
  { kind: "p", text: "The heat pump went in on a Tuesday. On Friday you sent the handover pack by email: the warranty registration, the commissioning sheet, the manual nobody will read. The customer opened it, filed it in a folder called \"House\", and that was the last time anyone thought about the job until they needed a service. Somewhere in that email, if it was there at all, was a request for a review that nobody noticed." },
  { kind: "p", text: [
    "Email is the slower, quieter cousin of the ",
    { text: "review request text", href: "/review-request-text/" },
    ". It gets fewer instant replies, but it has room for things a text doesn't: a proper thank you, the documents the customer needs, and a link they can come back to when they have five minutes on a Sunday. This article covers when email is the better channel, what to put in it, and templates you can adapt.",
  ] },

  { kind: "h2", text: "When email beats a text" },
  { kind: "p", text: "For most quick jobs a text is better: it's read within minutes, and the link opens on the phone in the customer's hand. Email earns its place in a few specific situations." },
  { kind: "list", items: [
    [{ text: "Long projects with a handover.", bold: true }, " A kitchen, a full solar system with a battery, a loft conversion. There are documents to send anyway, and the review request rides along with them."],
    [{ text: "Customers who only gave an email.", bold: true }, " Some people fill in the quote request form with an email and no mobile, or ask you not to text. Respect that."],
    [{ text: "Commercial and landlord jobs.", bold: true }, " The person who signs off the job often works from an inbox, not a phone, and forwards things to colleagues."],
    [{ text: "As the reminder.", bold: true }, " A text first, then an email a few days later, reaches the customer in a second place without feeling like you're chasing on the same channel."],
  ] },
  { kind: "p", text: "If none of those apply, send the text. The two articles are meant to be used together, not as a choice between camps." },

  { kind: "h2", text: "What the email needs to contain" },
  { kind: "p", text: "A review request email is not a newsletter. It has one job, and everything in it should either help the customer leave the review or reassure them that the job is properly finished." },
  { kind: "h3", text: "A subject line that names the job" },
  { kind: "p", text: "\"Your EV charger install, and one small favor\" gets opened by someone who remembers you. \"We value your feedback!\" looks like every automated survey they've ever deleted. Use the job, the street or the date, something that proves a person sent it." },
  { kind: "h3", text: "One link, near the top" },
  { kind: "p", text: [
    "Google gives every Business Profile a direct link that opens the review form. Google's help page ",
    { text: "Create a Google link or QR code to request reviews", href: "https://support.google.com/business/answer/16816815" },
    " shows where to find it (under Read reviews, then Get more reviews) and suggests putting it in thank-you emails. Put it in a button or a plain link in the first few lines, not at the bottom under your signature, and test it in a browser where you're not logged in to your business account.",
  ] },
  { kind: "h3", text: "A sender name they recognize" },
  { kind: "p", text: "Send it from a person at the business, \"Sofia at Northside Solar\", not from a no-reply address. Customers reply to review emails with questions about their system, and those replies need to land in an inbox someone reads." },

  { kind: "h2", text: "Templates you can adapt" },
  { kind: "p", text: "These are starting points. Change the wording until it sounds like you, keep the job details specific, and keep each one short enough to read on a phone without scrolling much." },
  { kind: "h3", text: "The handover email" },
  { kind: "p", text: "For a project with documents to send. The review request comes after the useful part, so the email is worth opening even for a customer who never leaves a review." },
  { kind: "aside", text: "Subject: Your solar system at 14 Elm Road, documents and one favor. Hi Mark, thanks again for having us last week. Attached are your warranty certificate, the commissioning report and the inverter manual, so you have everything in one place. If you have a couple of minutes, a short Google review about how the install went would really help other homeowners choose an installer: [review link]. Any questions about the system, just reply to this email and it comes straight to me. Sofia, Northside Solar" },
  { kind: "h3", text: "The short thank-you" },
  { kind: "p", text: "For a smaller job, a repair or a service visit where the customer gave an email and no mobile." },
  { kind: "aside", text: "Subject: Your boiler service today. Hi Jen, thanks for having Luis round this morning. Everything is working as it should and your next service is due next December. If you have a minute, a few lines on Google would mean a lot to a local business like ours: [review link]. Thanks, Clearflow Heating" },
  { kind: "h3", text: "The commercial customer" },
  { kind: "p", text: "For a facilities manager or a landlord. Keep it businesslike and make it easy to forward." },
  { kind: "aside", text: "Subject: EV chargers at Riverside Business Park, sign-off and a request. Hi Daniel, the four chargers are commissioned and the sign-off sheet is attached. If you were happy with how the project ran, a short Google review would help other site managers who are weighing up an installer: [review link]. Feel free to pass this to anyone on your team who dealt with us. Tom, Brightwire Electrical" },
  { kind: "h3", text: "The reminder" },
  { kind: "p", text: "One reminder, four or five days after the first email, if no review has come in and the customer hasn't replied. Lighter than the first message, never more insistent." },
  { kind: "aside", text: "Subject: Re: Your solar system at 14 Elm Road. Hi Mark, just bringing this back to the top of your inbox in case it got buried. Here's the review link again: [review link]. No pressure at all, and thanks either way. Sofia" },
  { kind: "p", text: "Then stop. A second reminder for a favor costs more goodwill than the review is worth. If the customer replied to anything, even \"will do\", the reminder shouldn't go out at all." },

  { kind: "h2", text: "Timing for each kind of job" },
  { kind: "p", text: "The best time is when the job is finished, working, and still fresh. What that means depends on the work." },
  { kind: "list", items: [
    [{ text: "Install with a clear finish:", bold: true }, " solar, EV chargers, heat pumps. The handover email, once the system is commissioned and the customer has seen it working, usually within a day or two."],
    [{ text: "Repair or service visit:", bold: true }, " the same day, ideally the same evening."],
    [{ text: "Long renovation:", bold: true }, " only once the snag list is closed. Asking while a door still sticks gets you a review about the door."],
    [{ text: "Job with an open complaint:", bold: true }, " fix the problem first, then send the same request you'd send anyone else."],
  ] },
  { kind: "p", text: [
    "That last point matters because of the rules below. Holding the request until a fault is fixed is fair. Never sending it to the customers who had a problem is not. If a review does come in that you disagree with, ",
    { text: "how to respond to negative reviews", href: "/respond-to-negative-reviews/" },
    " covers what to write.",
  ] },

  { kind: "h2", text: "Rules you can't bend" },
  { kind: "p", text: "Review platforms are strict about how businesses ask, and the rules are easy to break by accident with a well-meant automation." },
  { kind: "h3", text: "Ask everyone, not only happy customers" },
  { kind: "p", text: [
    "Google's ",
    { text: "rating manipulation policy", href: "https://support.google.com/contributionpolicy/answer/16597280" },
    " bars businesses from discouraging negative reviews or selectively asking for positive ones. That rules out the common setup where a \"how did we do?\" email sends five-star answers to Google and everyone else to a private form. Every finished job gets the same request.",
  ] },
  { kind: "h3", text: "No discounts or gifts for reviews" },
  { kind: "p", text: [
    "The same Google help page that gives you the review link warns that offering free or discounted goods or services in exchange for reviews counts as fake engagement. In the US, the ",
    { text: "FTC's final rule on fake reviews", href: "https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials" },
    ", announced in August 2024, also bans incentives conditioned on a review expressing a particular sentiment. \"10% off your next service for a five-star review\" breaks both. A plain thank you breaks neither.",
  ] },
  { kind: "h3", text: "Don't write the review for them" },
  { kind: "p", text: "Suggesting what the customer could mention is fine in conversation. Sending them a pre-written review to paste is not, and it reads as fake to anyone who sees three reviews with the same sentence." },

  { kind: "h2", text: "Sending them without remembering" },
  { kind: "p", text: "Review emails get forgotten for the same reason they matter: they're sent after the job, when the crew is already on the next one. The fix is to tie the email to something that already happens." },
  { kind: "list", items: [
    [{ text: "The trigger.", bold: true }, " The job being marked complete in your CRM, or the final invoice being paid. Both are events you record anyway."],
    [{ text: "The pause.", bold: true }, " A tag or a stage that holds the request when there's an open issue, released by hand once it's fixed, so nothing goes out mid-complaint and no customer is skipped for good."],
    [{ text: "The stop.", bold: true }, " The reminder cancels itself when the customer replies or a review comes in."],
    [{ text: "The inbox.", bold: true }, " Replies go to a person, with the job attached, because \"the app shows an error\" is not a reply that should sit unread."],
  ] },
  { kind: "p", text: [
    "If you already run a ",
    { text: "post-job follow-up", href: "/post-job-follow-up/" },
    ", the review email is one step of it, not a separate system. And ",
    { text: "how to get more Google reviews", href: "/how-to-get-more-google-reviews/" },
    " covers the wider habit: asking in person, QR codes on the paperwork, and replying to the reviews you get.",
  ] },
  { kind: "p", text: "Illustration: an installer finishing 20 jobs a month sends at most 40 review emails, the first request and one reminder each. That's a small volume, which is exactly why it's easy to automate and easy to forget." },
  { kind: "aside", tone: "tip", text: "Before you automate anything, send the template to yourself and open it on your phone. If the review link is below the first screen, or the subject line gets cut off before the job name, move things up." },
  { kind: "aside", tone: "important", text: "This is general guidance, not a recommendation for every business. Timing that suits an installer may not suit a clinic or an emergency trade, and platform policies and email rules change and differ by country. Check the current rules where you work before you automate anything." },

  { kind: "h2", text: "FAQ" },
  { kind: "h3", text: "Is email or text better for review requests?" },
  { kind: "p", text: "Text for quick jobs and same-day requests, because it's read faster. Email for long projects with a handover, commercial customers, and anyone who only gave an email. Many installers use a text first and an email as the reminder." },
  { kind: "h3", text: "What subject line should a review request email use?" },
  { kind: "p", text: "One that names the job, such as \"Your EV charger install, and one small favor\". Generic lines like \"We value your feedback\" look automated and get ignored." },
  { kind: "h3", text: "How many review request emails should I send?" },
  { kind: "p", text: "Two at most: the request and one reminder four or five days later. Stop as soon as the customer replies or leaves a review." },
  { kind: "h3", text: "Can I send review request emails automatically?" },
  { kind: "p", text: [
    "Yes, triggered by the job being marked complete or the invoice being paid, with a way to hold it while an issue is open and replies going to a person. If you'd like that set up in your CRM, ",
    { text: "talk to emmvi", href: "/contact-us/" },
    ".",
  ] },
];

export const reviewRequestEmail: Post = {
  slug: "review-request-email",
  title: "Review Request Email: Templates for Contractors",
  description: "Review request email templates for installers and contractors: when email beats a text, subject lines, the handover email, one reminder and the rules.",
  lede: "When to ask for a review by email, and templates that fit the handover.",
  category: "Automation",
  published: "2026-12-05",
  // `alt` vacio como en el resto: la imagen va pegada al titular.
  image: {
    src: "/blog/review-request-email.png",
    width: 1600,
    height: 900,
    alt: "",
  },
  body,
};
