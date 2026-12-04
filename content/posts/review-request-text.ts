import type { Post } from "@/lib/posts";

/**
 * Articulo nuevo del agente de contenido (diciembre de 2026). Palabra clave:
 * "review request text". Formato de plantillas por situacion, hermano de
 * how-to-get-more-google-reviews y post-job-follow-up. Las paginas de ayuda de
 * Google y la nota de prensa de la FTC se comprobaron el dia de publicacion.
 */
const body: Post["body"] = [
  { kind: "p", text: "The panels went live at 3pm. The customer stood in the driveway watching the app show its first kilowatts and said, twice, that the crew had been brilliant. By 6pm you were on the next job and the moment had gone. Three weeks later there's still no review, not because they changed their mind, but because nobody sent them the link while they still felt that way." },
  { kind: "p", text: [
    "A review request text fixes that. It is short, it arrives on the phone the customer already has in their hand, and the link opens straight onto the review box. ",
    { text: "How to get more Google reviews", href: "/how-to-get-more-google-reviews/" },
    " covers the overall approach. This article is the practical half: the texts themselves, adjusted for the situations an installer actually runs into.",
  ] },

  { kind: "h2", text: "What a good review text contains" },
  { kind: "p", text: "Every review request text, whatever the trade, needs the same few parts. Leave one out and the reply rate drops for a reason you can see." },
  { kind: "list", items: [
    [{ text: "Who it's from.", bold: true }, " Your first name and the business name. The customer may not have your number saved, and an unknown number with a link looks like spam."],
    [{ text: "The job, in plain words.", bold: true }, " \"The charger in the garage\", not \"your recent service\". It proves a person sent it."],
    [{ text: "One direct link.", bold: true }, " The link should open the review form, not your profile page, so there's no searching for a button."],
    [{ text: "A small, honest ask.", bold: true }, " \"A couple of lines\" is easier to say yes to than \"a review\", which sounds like homework."],
  ] },
  { kind: "h3", text: "Getting the direct link" },
  { kind: "p", text: [
    "Google gives every Business Profile a link and a QR code that open the review form directly. The steps are in Google's help page ",
    { text: "Create a Google link or QR code to request reviews", href: "https://support.google.com/business/answer/16816815" },
    ". Copy it once, save it as a text shortcut on your phone or as a field in your CRM, and test it on a phone that isn't logged in to your business account.",
  ] },

  { kind: "h2", text: "Templates for the common jobs" },
  { kind: "p", text: "These are starting points. Rewrite them in the way you talk to customers, and keep them under about 300 characters so they don't split into several messages on older phones." },
  { kind: "h3", text: "Same day, after an install" },
  { kind: "p", text: "Send it once the job is signed off and the customer has seen it working, ideally within a couple of hours. This is the text for solar, EV chargers, heat pumps and anything else with a clear finish line." },
  { kind: "aside", text: "Hi Mark, it's Sofia from Northside Solar. Thanks for having us today, the system is live and looking good. If you've got a minute, a couple of lines about the install would help other homeowners pick an installer: [link]. Any problems at all, reply here." },
  { kind: "h3", text: "After a repair or a callout" },
  { kind: "p", text: "Repairs are quick, and the customer's relief is greatest the same evening. Keep the text even shorter than the install one, because the job was smaller." },
  { kind: "aside", text: "Hi Jen, Luis from Clearflow Plumbing. Glad the leak's sorted. If you have a moment, a short review really helps a local business like ours: [link]. Thanks again." },
  { kind: "h3", text: "At the end of a long project" },
  { kind: "p", text: "For a kitchen, a loft conversion or a full rewire, wait until the snag list is closed. Asking while a cabinet door still doesn't shut gets you a review about the cabinet door." },
  { kind: "aside", text: "Hi Priya, it's Tom from Oakline Renovations. Now the last bits are done, thank you for putting up with us for six weeks. If you'd be willing to write a few lines about how the project went, here's the link: [link]. It makes a real difference to us." },
  { kind: "h3", text: "When they praised you in person" },
  { kind: "p", text: "If the customer already said something kind on site, quote it back gently. They've done the hard part, which is deciding what to say." },
  { kind: "aside", text: "Hi Dave, Anna from Brightwire Electrical. You said Sam did a really tidy job on the board today, which he was glad to hear. If you'd be happy to say that on Google, it would mean a lot: [link]." },

  { kind: "h2", text: "The reminder, and when to stop" },
  { kind: "p", text: "Plenty of customers mean to leave a review and forget. One reminder, three to five days after the first text, catches most of them. Make it lighter than the first message, not more insistent." },
  { kind: "aside", text: "Hi Mark, Sofia again. No pressure at all, just resending the review link in case it got buried: [link]. Thanks either way." },
  { kind: "p", text: "Then stop. Two texts is the limit. A third reminder for a favor starts to cost you the goodwill you were asking them to write about. If the customer replies with anything at all, even \"will do\", the reminder shouldn't go out." },
  { kind: "aside", tone: "tip", text: "Save the review link and both texts as templates in whatever you send from, phone or CRM. If sending a review request takes more than ten seconds, it won't happen on a busy Friday." },

  { kind: "h2", text: "Rules you can't bend" },
  { kind: "p", text: "Review requests are one of the few places where the platform's rules are clear and the penalties are real. Three are worth knowing before you set anything up." },
  { kind: "h3", text: "Ask everyone, not only happy customers" },
  { kind: "p", text: [
    "Google's ",
    { text: "prohibited and restricted content policy", href: "https://support.google.com/contributionpolicy/answer/7400114" },
    " lists discouraging negative reviews and selectively soliciting positive reviews as banned practices. That rules out the common trick of sending a \"how did we do?\" survey and only passing the happy customers on to Google. Send the same request to every finished job.",
  ] },
  { kind: "h3", text: "No incentives" },
  { kind: "p", text: [
    "Google's ",
    { text: "tips for getting more reviews", href: "https://support.google.com/business/answer/7035772" },
    " say business owners shouldn't offer incentives for reviews. That includes a discount on the next service or entry into a prize draw. In the US, the FTC's rule on consumer reviews, announced in ",
    { text: "this FTC press release", href: "https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials" },
    ", also bans buying reviews and certain forms of review suppression.",
  ] },
  { kind: "h3", text: "Only text people who expect it" },
  { kind: "p", text: [
    "A customer you just worked for expects to hear from you. Someone whose number you found elsewhere does not. Send review requests from your business number, honor any \"stop\" straight away, and if you haven't set texting up properly yet, start with ",
    { text: "business texting for contractors", href: "/business-texting-for-contractors/" },
    ".",
  ] },

  { kind: "h2", text: "When the job didn't go well" },
  { kind: "p", text: "Sometimes the reply to a review request is a complaint: the inverter is beeping, there's a scuff on the wall, the invoice was higher than expected. That reply is the most useful message you'll get all week." },
  { kind: "p", text: "Answer it like a service call, not a review problem. Acknowledge it the same day, say what you'll do and when, and do it. Don't send the reminder while a problem is open, because a reminder on top of an unanswered complaint reads as if nobody read it." },
  { kind: "p", text: [
    "Once it's fixed, you don't need to ask again or ask them to change anything. If they leave a critical review anyway, the way you reply is what future customers will judge. There's a full guide in ",
    { text: "how to respond to negative reviews", href: "/respond-to-negative-reviews/" },
    ".",
  ] },

  { kind: "h2", text: "Sending them without remembering" },
  { kind: "p", text: "The reason most installers have fewer reviews than happy customers isn't the wording. It's that the request depends on someone remembering to send it, at the end of a long day, for every job." },
  { kind: "p", text: "The fix is to tie the text to something that already happens. When a job is marked complete in your CRM, or the final invoice is paid, the first text is scheduled automatically and the reminder is queued for a few days later. If the customer replies, the reminder is cancelled and the reply goes to a person." },
  { kind: "p", text: "Illustration: a business that finishes 25 jobs a month sends at most 50 review texts a month under this setup, and fewer once replies cancel the reminders. Done by hand, that is a list somebody has to keep. Done by the system, the only work left is answering the replies." },
  { kind: "h3", text: "What still needs a person" },
  { kind: "list", items: [
    [{ text: "Replies.", bold: true }, " A complaint or a question in reply to a review text needs a human answer the same day."],
    [{ text: "Exceptions.", bold: true }, " A job with an open warranty issue should be held back until it's resolved, then sent the normal request."],
    [{ text: "Replying to reviews.", bold: true }, " A short, specific thank-you under each review is the part customers read, and it can't be a template."],
  ] },
  { kind: "aside", tone: "important", text: "This is general guidance, not a recommendation for every business. Timing that suits an installer may not suit a clinic or an emergency trade, and platform policies and texting rules change and differ by country and US state. Check the current rules where you work before you automate anything." },

  { kind: "h2", text: "FAQ" },
  { kind: "h3", text: "When is the best time to send a review request text?" },
  { kind: "p", text: "Within a few hours of the job being finished and working, while the customer still remembers the crew. For long projects, wait until the snag list is closed." },
  { kind: "h3", text: "Should the text include a link?" },
  { kind: "p", text: "Yes, the direct review link from your Business Profile. Asking customers to search for you and find the review button loses most of them along the way." },
  { kind: "h3", text: "How many times can I ask?" },
  { kind: "p", text: "Twice: the first request and one reminder a few days later. Stop as soon as the customer replies, whatever the reply says." },
  { kind: "h3", text: "Can I send review requests automatically?" },
  { kind: "p", text: [
    "Yes, triggered by the job being marked complete or the invoice being paid, with replies going to a person. If you'd like the trigger, the texts and the CRM set up for you, ",
    { text: "talk to emmvi", href: "/contact-us/" },
    ".",
  ] },
];

export const reviewRequestText: Post = {
  slug: "review-request-text",
  title: "Review Request Text: Templates for Installers",
  description: "Review request texts for installers and contractors: what to send after an install, a repair or a long project, the one reminder, and the rules to keep.",
  lede: "Short texts that turn a happy customer into a Google review, and when to send them.",
  category: "Automation",
  published: "2026-12-04",
  // `alt` vacio como en el resto: la imagen va pegada al titular.
  image: {
    src: "/blog/review-request-text.png",
    width: 1600,
    height: 900,
    alt: "",
  },
  body,
};
