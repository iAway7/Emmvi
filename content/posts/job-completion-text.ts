import type { Post } from "@/lib/posts";

/**
 * Articulo nuevo del agente de contenido (diciembre de 2026). Palabra clave:
 * "job completion text". Fuentes citadas, comprobadas el 9 de diciembre de
 * 2026: la pagina de Twilio sobre A2P 10DLC y la ayuda de Housecall Pro sobre
 * notificaciones SMS.
 */
const body: Post["body"] = [
  { kind: "p", text: "Tuesday, 3:15pm. The EV charger is mounted, tested and charging the customer's car. The electrician packs up, the customer waves from the porch, and the van leaves for the next address. That evening the customer opens the charging app, sees a setting they don't understand, and has no idea whether to call the office, the electrician or the manufacturer." },
  { kind: "p", text: "A job completion text fixes that in one message. It goes out when the work is verified as done, says what was done, says what is normal, and gives the customer one place to reply. This article covers what to put in it, templates you can adapt by trade, when to send it, and how to send it without anyone having to remember." },

  { kind: "h2", text: "What the completion text is for" },
  { kind: "p", text: "The completion text has one job: close the visit cleanly. It confirms the work from your side, so the customer isn't left guessing, and it opens a channel for problems before they turn into a complaint or a bad review." },
  { kind: "p", text: "It is not a sales message, not a review request and not a payment reminder. Each of those has its place, and each works better as its own message. A completion text that also asks for a review, a referral and payment within seven days reads like a form letter, and the one thing that mattered (who to call if something's wrong) gets lost." },
  { kind: "p", text: [
    "It is the first step of a short sequence after the job, not the whole of it. The full sequence (completion, check-in, review request, longer follow-up) is set out in ",
    { text: "post-job follow-up for installers", href: "/post-job-follow-up/" },
    ". This article goes deeper on the first message, because it's the one most businesses send inconsistently or not at all.",
  ] },

  { kind: "h2", text: "What to put in it" },
  { kind: "p", text: "Five things, in this order, in as few words as you can manage:" },
  { kind: "list", ordered: true, items: [
    [{ text: "Who it's from.", bold: true }, " The business name, in the first line. Customers get texts from unknown numbers all day."],
    [{ text: "What was done.", bold: true }, " One line, in the customer's words. \"Your new water heater is installed\", not a model number."],
    [{ text: "What is normal.", bold: true }, " The one or two things that might worry them in the first days: a noise, a smell, a reading on an app, a setting that should stay as it is."],
    [{ text: "Where the paperwork is.", bold: true }, " Warranty, certificate, manual, invoice. A link or \"in your email\"."],
    [{ text: "Who to contact, and how.", bold: true }, " One reply channel that someone actually monitors. \"Reply to this text\" works if replies land somewhere the office sees."],
  ] },
  { kind: "p", text: "Name a person if you can. \"Reply here and Dana will get back to you today\" tells the customer that a human reads the replies. Only promise a reply time you can keep on your busiest week." },
  { kind: "h3", text: "Keep it short enough to read" },
  { kind: "p", text: "Aim for something that fits on a phone screen without scrolling. If you need to explain more (how to read an inverter app, how to bleed a radiator), put it on a page or in a PDF and link to it. The text points; it doesn't teach." },

  { kind: "h2", text: "Templates by trade" },
  { kind: "p", text: "These are starting points. Replace the bracketed parts, cut anything that doesn't apply, and read each one aloud before you save it. If it sounds like a bank, rewrite it." },
  { kind: "h3", text: "Solar installation" },
  { kind: "aside", text: "Hi [first name], it's [business] here. Your solar system is installed and producing. It can take a day or two for the monitoring app to show full data, so don't worry if the numbers look low tonight. Your warranty and system details are in your email. Any questions, reply to this text and [name] will get back to you today." },
  { kind: "h3", text: "HVAC and heat pumps" },
  { kind: "aside", text: "Hi [first name], [business] here. Your new heat pump is installed and running. A soft hum from the outdoor unit is normal, and please leave the thermostat on the schedule we set for the first week. Warranty and invoice are in your email. If anything doesn't feel right, reply here and we'll sort it." },
  { kind: "h3", text: "Plumbing" },
  { kind: "aside", text: "Hi [first name], it's [business]. The leak under your kitchen sink is fixed and we've tested it under pressure. Please check the cabinet floor is dry tomorrow morning, just to be sure. Your invoice is in your email. If you see any water at all, reply to this text and we'll come back." },
  { kind: "h3", text: "EV charger" },
  { kind: "aside", text: "Hi [first name], [business] here. Your charger is installed, tested and paired with your car. If the app asks you to accept a firmware update in the next few days, that's expected. Your installation certificate is in your email. Questions about the app or the charger, reply here and [name] will help." },
  { kind: "h3", text: "Renovation or multi-day job" },
  { kind: "aside", text: "Hi [first name], [business] here. The bathroom is finished. Please give the new sealant around the shower 24 hours before using it. We'll send the final paperwork by email tomorrow. If you spot anything you'd like us to look at, reply to this text and we'll arrange a visit." },
  { kind: "p", text: "Notice what isn't there: no \"we hope you enjoyed\", no star emojis, no link to a review page. Those come later, once you know the customer is happy." },

  { kind: "h2", text: "When to send it" },
  { kind: "p", text: "Send it after the work is verified as finished, not when the van leaves. The trigger should be whatever your team already does to mark a job done: a completion sheet signed, a job status changed in the CRM, a final photo uploaded. If nothing marks a job as done today, that is the first thing to fix, because every follow-up after this one depends on it." },
  { kind: "p", text: "Timing within the day matters less than consistency. Within an hour of completion is a good rule. If a job finishes at 8pm, it's fine to hold the text until the next morning; a customer who just watched the crew leave doesn't need a message at 8:05pm telling them what they saw." },
  { kind: "h3", text: "Jobs that aren't really finished" },
  { kind: "p", text: "Some jobs end with something outstanding: a part on order, a utility inspection, a permission to connect. Don't send the normal completion text. Send one that says what is done, what is still pending and who is waiting on whom. \"The panels are installed; we're waiting on the utility to approve the connection, which we'll chase and update you on\" is a completion text too, and it saves a call to the office." },
  { kind: "aside", tone: "tip", text: "Write the \"not quite finished\" version at the same time as the normal one. It's the message nobody wants to write on the day, so if it isn't ready, the customer gets silence instead." },

  { kind: "h2", text: "Sending it automatically" },
  { kind: "p", text: "A completion text that depends on a technician remembering to send it from their own phone will go out on quiet days and not on busy ones. It also lands in a personal inbox the office can't see. The text should come from a business number and be triggered by the job status, so it goes out the same way every time." },
  { kind: "p", text: [
    "Most field-service and CRM tools can do this. For example, Housecall Pro's help centre describes a \"Job finished\" text you can switch on and edit, with variables such as customer first name, company name and technician name (",
    { text: "Housecall Pro, customize SMS notifications", href: "https://help.housecallpro.com/en/articles/12417565-customize-sms-notifications" },
    ", as of December 2026). The same article points out a limit worth knowing: the text is the same for every customer and can't be edited job by job. That's why the templates above stay general and put job-specific detail in the paperwork.",
  ] },
  { kind: "p", text: [
    "If you're building it in a CRM such as GoHighLevel, the setup is a workflow: job moves to \"Complete\", wait until business hours if needed, send the text for that job type, create a task for the office if the customer replies. We set this up as part of ",
    { text: "GoHighLevel automation", href: "/services/gohighlevel-automation/" },
    ", but any tool that can trigger a message from a status change will do.",
  ] },
  { kind: "h3", text: "Texting from a business number in the US" },
  { kind: "p", text: [
    "If you send business texts to US customers from a regular 10-digit number through a software platform, the number needs to be registered. Twilio's documentation says that anyone sending SMS from an application over a 10DLC number to the US must register for A2P 10DLC, which means registering the brand and the campaign (",
    { text: "Twilio, A2P 10DLC", href: "https://www.twilio.com/docs/messaging/compliance/a2p-10dlc" },
    "). Unregistered traffic gets extra carrier fees, and registered traffic gets less filtering. Your texting tool usually walks you through it; the setup is covered in more detail in ",
    { text: "business texting for contractors", href: "/business-texting-for-contractors/" },
    ".",
  ] },
  { kind: "aside", tone: "important", text: "This is general guidance, not a recommendation for every business. Which tool you use, how your numbers are registered and what consent you need depend on your country, your platform and how customers gave you their number. Check with your texting provider before you switch anything on." },

  { kind: "h2", text: "What to leave out" },
  { kind: "list", items: [
    [{ text: "The review request.", bold: true }, " Ask once the check-in confirms the customer is happy. The wording and timing are in ", { text: "review request text templates", href: "/review-request-text/" }, "."],
    [{ text: "Payment pressure.", bold: true }, " If the invoice is due, say where it is. Chasing it belongs in a separate message."],
    [{ text: "Upsells.", bold: true }, " A maintenance plan offer on the day of the install reads as a sales script. It can wait for the longer follow-up."],
    [{ text: "Anything you can't promise.", bold: true }, " \"We'll respond within the hour\" is a promise. If the office closes at 5pm, say \"today\" or \"next working day\" instead."],
    [{ text: "Long legal text.", bold: true }, " Terms and warranty conditions go in the document you link to, not in the SMS."],
  ] },
  { kind: "p", text: "Illustration: if a business finishes 20 jobs a week and one customer in twenty has a question in the first days, that's one call a week that either lands as a reply to your text, where the office sees it, or lands nowhere and comes back later as a complaint. The text doesn't remove the question; it decides where it goes." },

  { kind: "h2", text: "FAQ" },
  { kind: "h3", text: "Should the completion text come from the technician or the business?" },
  { kind: "p", text: "From the business number, signed with the technician's or coordinator's first name if you like. Replies need to land where the office can see them, not on one person's phone." },
  { kind: "h3", text: "Can I send it by email instead of text?" },
  { kind: "p", text: "Yes, and many businesses send both: a short text with the essentials and an email with the paperwork attached. The text gets read on the day; the email is where the documents live." },
  { kind: "h3", text: "What if the customer replies with a problem?" },
  { kind: "p", text: "Treat it like a new quote request: someone owns it and answers the same day. The automation should create a task or notify the office the moment a reply comes in, so it doesn't sit unread in a shared inbox." },
  { kind: "h3", text: "Do I need a different text for every job type?" },
  { kind: "p", text: [
    "One per main job type is enough for most businesses, plus the \"not quite finished\" version. If you'd rather have the whole after-job sequence set up and running for you, ",
    { text: "get in touch", href: "/contact-us/" },
    ".",
  ] },
];

export const jobCompletionText: Post = {
  slug: "job-completion-text",
  title: "Job Completion Text: What to Send When Work Is Done",
  description:
    "What a job completion text should say, when to send it and how to automate it, with templates for solar, HVAC, plumbing and EV charger installers.",
  lede: "The text that closes a job: what's done, what's normal, and who to reply to if it isn't.",
  category: "Automation",
  published: "2026-12-09",
  image: { src: "/blog/job-completion-text.png", width: 1600, height: 900, alt: "" },
  body,
};
