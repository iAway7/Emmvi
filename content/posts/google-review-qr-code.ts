import type { Post } from "@/lib/posts";

/**
 * Articulo nuevo del agente de contenido (diciembre de 2026). Palabra clave:
 * "google review qr code". Tercera pieza de la serie de resenas, despues de
 * review-request-text y review-request-email. La pagina de ayuda de Google se
 * comprobo el dia de publicacion.
 */
const body: Post["body"] = [
  { kind: "p", text: "The heat pump is running, the customer is happy, and you're standing in the hallway with the handover folder. They say they'll leave you a review tonight. Tonight they'll search for your business, find two companies with similar names, give up on the second page and watch television instead. A QR code on the folder they're holding would have taken them straight to the review box." },
  { kind: "p", text: [
    "That's the whole job of a Google review QR code: remove the searching. It doesn't make anyone want to review you, and it won't replace a direct ask. It works best printed on the things a customer keeps after the crew leaves, next to a text that sends the same link. ",
    { text: "How to get more Google reviews", href: "/how-to-get-more-google-reviews/" },
    " covers the wider habit. This article is about the code itself: how to make it, where an installer should put it, and what it can't do.",
  ] },

  { kind: "h2", text: "What the QR code does, and doesn't" },
  { kind: "p", text: "Scanning the code opens the same direct review link Google gives every Business Profile. On the customer's phone, that means the review form for your business, without a search and without picking the right company from a list. Nothing more happens than that, which is the point." },
  { kind: "h3", text: "Where it beats a link" },
  { kind: "p", text: "A link needs a channel: a text, an email, a chat. A QR code needs only paper or a surface. That makes it the right tool for physical things that stay in the home: the handover pack, the warranty card, the sticker on the inverter or the charger, the invoice that goes in a drawer. The customer finds it again months later, which a text from June does not manage." },
  { kind: "h3", text: "Where it loses" },
  { kind: "p", text: "A code relies on the customer deciding, on their own, to pick up their phone and scan it. A text arrives already on the phone, with the link one tap away, at the moment you choose. For most installers the text is the main request and the code is the backup that catches the people who meant to do it later." },

  { kind: "h2", text: "Making the code from your profile" },
  { kind: "p", text: [
    "You don't need a third-party generator. Google's help page ",
    { text: "Create a Google link or QR code to request reviews", href: "https://support.google.com/business/answer/16816815?hl=en" },
    " gives the steps (as of December 2026):",
  ] },
  { kind: "list", ordered: true, items: [
    "Open your Business Profile while signed in to the account that manages it.",
    [{ text: "Select Read reviews, then Get more reviews.", bold: true }, " This shows the review link and the QR code."],
    "Select Copy to keep the link for texts and emails.",
    "Right-click the QR code and choose Save image as to download it.",
  ] },
  { kind: "p", text: "The same page says the QR code can currently only be generated in a computer browser, not on a phone. If you're doing this from the van between jobs, you'll get the link but not the code, so set aside ten minutes at a desk." },
  { kind: "h3", text: "Test it before you print" },
  { kind: "p", text: "Scan the downloaded code with a phone that isn't signed in to your business account, and check it opens the review form for the right business. If you run two profiles (two branches, or an old one nobody closed), this is where you find out the code points at the wrong one, before 500 stickers carry the mistake." },
  { kind: "aside", tone: "tip", text: "Print a test copy at the real size and scan it from where the customer would stand: across a kitchen counter, or from the drive at a garage wall charger. A code that scans on your monitor can fail on a small sticker in poor light." },

  { kind: "h2", text: "Where it goes on an installer's job" },
  { kind: "p", text: "The rule is simple: put the code on the things the customer keeps and looks at after the job is finished. A few places that work for installers and home-service trades:" },
  { kind: "list", items: [
    [{ text: "The handover pack.", bold: true }, " Inside the front cover or on the last page, next to the warranty details. The customer opens it on the day and again whenever something needs checking."],
    [{ text: "The invoice and receipt.", bold: true }, " Google's own page suggests receipts. A paid invoice arrives at the moment the job is officially done, which is a reasonable moment to ask."],
    [{ text: "A sticker on the equipment.", bold: true }, " On the inverter, the charger, the boiler or the consumer unit, alongside your phone number for service. It has to share space with the service details, so keep the label short."],
    [{ text: "A leave-behind card.", bold: true }, " For repairs and callouts with no paperwork, a card left on the counter does the same job as the handover pack."],
    [{ text: "The final email.", bold: true }, " A QR code in an email is mostly for people reading on a laptop; on a phone the link is easier. Include both."],
  ] },
  { kind: "h3", text: "Places that rarely work" },
  { kind: "p", text: "A code on the side of the van is seen by people who haven't hired you yet, so it can't produce an honest review. A code on a yard sign is the same. Those surfaces should carry your phone number and website, not a review request." },

  { kind: "h2", text: "What to print next to it" },
  { kind: "p", text: "A bare QR code is a puzzle. People scan what they understand. Put one short line above it and one below." },
  { kind: "list", items: [
    [{ text: "Above:", bold: true }, " what it's for, in plain words. \"Happy with the install? Tell other homeowners.\""],
    [{ text: "Below:", bold: true }, " what happens when they scan. \"Opens our Google review page.\" People are rightly wary of codes they can't explain."],
    [{ text: "Your business name,", bold: true }, " as it appears on Google, so the page they land on matches what they expected."],
  ] },
  { kind: "p", text: "Leave the logo and the five stars out of the middle of the code. Decorated codes look friendly in a design tool and scan worse on a real phone in a real hallway." },
  { kind: "aside", text: "Happy with your new charger? A couple of lines on Google helps other homeowners choose an installer. [QR code] Scan to open our Google review page. Northside Electric." },

  { kind: "h2", text: "Pairing the code with a text" },
  { kind: "p", text: [
    "The code and the text are two routes to the same link, and they work better together. The text is the ask, sent within a few hours of the job being signed off. The code is on the paperwork for anyone who didn't act on the text. Templates for the text are in ",
    { text: "review request text", href: "/review-request-text/" },
    ", and the same logic for email is in ",
    { text: "review request email", href: "/review-request-email/" },
    ".",
  ] },
  { kind: "h3", text: "What an installer's day looks like" },
  { kind: "p", text: "The crew finishes the solar install at 2pm and marks the job complete. That status triggers the review request text from the CRM, with the link. The handover folder left on the kitchen table has the QR code inside the cover. The customer ignores the text because they're on a call, finds the folder that evening while reading about the monitoring app, and scans the code. Neither route needed anyone at the office to remember." },
  { kind: "h3", text: "What you can and can't track" },
  { kind: "p", text: "Google's code always points to the same link as your text and your email. That means you'll see reviews arrive, but you won't know which route brought each one. Some third-party generators make \"dynamic\" codes that count scans, by sending the customer through their own redirect first. That adds a dependency: if that account lapses, the printed code can stop working. For most installers, knowing that reviews are coming in matters more than knowing which piece of paper produced them." },

  { kind: "h2", text: "Rules and limits" },
  { kind: "p", text: "A QR code changes how a customer reaches the review form. It doesn't change the rules about how you ask." },
  { kind: "h3", text: "No incentives, in print or in person" },
  { kind: "p", text: "Google's help page is explicit: offering incentives, such as free or discounted goods or services, in exchange for reviews counts as fake engagement and is prohibited. So no \"scan and review for a discount on your next service\" on the card. The line next to the code should ask for an honest review and nothing else." },
  { kind: "h3", text: "Ask every customer the same way" },
  { kind: "p", text: [
    "Put the code in every handover pack, not only the ones for customers who seemed happy. Google's ",
    { text: "prohibited and restricted content policy", href: "https://support.google.com/contributionpolicy/answer/7400114?hl=en" },
    " says businesses may not selectively solicit positive reviews, and it also rules out pressuring customers to review while you're on site. So leave the code with them; don't stand in the hallway waiting while they scan it. If someone uses the code to leave a bad review, ",
    { text: "responding to negative reviews", href: "/respond-to-negative-reviews/" },
    " covers what to say.",
  ] },
  { kind: "aside", tone: "important", text: "This is general guidance, not a recommendation for every business. Some trades have little paperwork to print a code on, and some customers never open a handover pack. Use the places that match how your jobs end, and check Google's current help pages, because the steps and the policies change." },

  { kind: "h2", text: "FAQ" },
  { kind: "h3", text: "Is the Google review QR code free?" },
  { kind: "p", text: "Yes. It comes from your Business Profile under Read reviews, then Get more reviews. You only pay if you choose a third-party generator with scan tracking." },
  { kind: "h3", text: "Why can't I find the QR code on my phone?" },
  { kind: "p", text: "Google's help page says review QR codes can currently only be generated in a computer browser, not on mobile devices. You can copy the link from a phone, but download the code from a computer." },
  { kind: "h3", text: "Does a review left through a QR code count the same?" },
  { kind: "p", text: "The code just opens your review form, the same one customers reach by searching. The review is posted the same way." },
  { kind: "h3", text: "Can I put the QR code on my van?" },
  { kind: "p", text: "You can, but the people who see a van mostly haven't hired you yet. Put the code on the paperwork and equipment that customers keep after the job, and use the van for your phone number." },
  { kind: "h3", text: "Can the review request be sent automatically?" },
  { kind: "p", text: [
    "Yes. The text can go out when a job is marked complete in your CRM, and the same link can sit in the handover email. If you'd like that set up for you, ",
    { text: "talk to emmvi", href: "/contact-us/" },
    ".",
  ] },
];

export const googleReviewQrCode: Post = {
  slug: "google-review-qr-code",
  title: "Google Review QR Code: Where Installers Should Use It",
  description: "How to make a Google review QR code from your Business Profile, where installers should print it after a job, what to write next to it, and its limits.",
  lede: "Make the code from your profile and print it where customers look after the job.",
  category: "Automation",
  published: "2026-12-07",
  // `alt` vacio como en el resto: la imagen va pegada al titular.
  image: {
    src: "/blog/google-review-qr-code.png",
    width: 1600,
    height: 900,
    alt: "",
  },
  body,
};
