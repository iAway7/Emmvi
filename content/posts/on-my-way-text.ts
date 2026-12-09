import type { Post } from "@/lib/posts";

/**
 * Articulo nuevo del agente de contenido (diciembre de 2026). Palabra clave:
 * "on my way text". Fuentes citadas, comprobadas el 9 de diciembre de 2026:
 * la ayuda de Housecall Pro sobre notificaciones SMS y la pagina de Twilio
 * sobre A2P 10DLC.
 */
const body: Post["body"] = [
  { kind: "p", text: "Thursday, 8:40am. A customer has taken the morning off work for a heat pump survey booked \"between 8 and 12\". The kettle is on, the dog is shut in the kitchen, and nobody has said a word since the confirmation two days ago. At 10:15 they call the office to ask if anyone is coming. The technician is ten minutes away, but the customer doesn't know that, and the office has to find out before it can say so." },
  { kind: "p", text: "An on my way text removes that call. It goes out when the technician sets off, says who is coming and roughly when, and tells the customer what to do if something has changed. This article covers what to put in it, templates you can adapt, when to send it, the running late version, and how to send it without relying on anyone's memory." },

  { kind: "h2", text: "What the on my way text does" },
  { kind: "p", text: "It answers the three questions a customer has on the day of a visit: is someone coming, who, and when. A booking confirmation answers them days in advance. A reminder answers them the day before. The on my way text answers them at the only moment the answer is precise, because the technician has finished the previous job and is actually driving." },
  { kind: "p", text: "It also does something less obvious: it gives the customer a chance to tell you about a problem before the van arrives. The gate code changed, the dog is loose, they had to step out for twenty minutes. Those are small things, but each one found out at the door costs the technician time and sometimes a second visit." },
  { kind: "p", text: [
    "It is one message in a short chain around each visit. The ",
    { text: "appointment reminder text", href: "/appointment-reminder-text/" },
    " comes before it, and the ",
    { text: "job completion text", href: "/job-completion-text/" },
    " closes the visit after it. This article stays on the one in the middle.",
  ] },

  { kind: "h2", text: "What to put in it" },
  { kind: "p", text: "Five things, in as few words as you can manage:" },
  { kind: "list", ordered: true, items: [
    [{ text: "Who it's from.", bold: true }, " The business name in the first line, so it isn't mistaken for spam."],
    [{ text: "Who is coming.", bold: true }, " The technician's first name. A photo helps if your tool can add one, because the customer is about to open the door to a stranger."],
    [{ text: "When.", bold: true }, " An honest arrival window, such as \"around 10:30\" or \"in about 25 minutes\". Not a promise to the minute."],
    [{ text: "One thing to prepare, if any.", bold: true }, " Access to the attic, the electrical panel cleared, the car out of the garage. Only if it matters for this job."],
    [{ text: "How to reply.", bold: true }, " \"Reply to this text if anything has changed.\" And someone has to read the replies."],
  ] },
  { kind: "p", text: "That's all. No marketing line, no link to your social pages, no review request. The customer reads this standing in the hallway; give them what they need for the next half hour." },
  { kind: "h3", text: "Give a window you can keep" },
  { kind: "p", text: "The most common mistake is an arrival time copied from the GPS. Traffic, parking and a slow previous customer all add minutes. Round up and give a short range. A technician who arrives at 10:20 after saying \"around 10:30\" looks punctual; one who arrives at 10:20 after saying \"10:05\" looks late, for the same drive." },

  { kind: "h2", text: "Templates you can adapt" },
  { kind: "p", text: "Replace the bracketed parts and cut anything that doesn't apply. Read each one aloud; if it sounds like an automated parcel update, make it warmer and shorter." },
  { kind: "h3", text: "Standard service visit" },
  { kind: "aside", text: "Hi [first name], it's [business]. [Tech name] is on the way to you now and should arrive around [time]. If anything has changed (access, parking, timing), just reply to this text." },
  { kind: "h3", text: "Survey or quote visit" },
  { kind: "aside", text: "Hi [first name], [business] here. [Tech name] is heading to you for the [solar / heat pump / EV charger] survey and should be there in about [minutes] minutes. It helps if they can see the electrical panel and, if possible, a recent energy bill. Reply here if you need to change anything." },
  { kind: "h3", text: "Installation day" },
  { kind: "aside", text: "Hi [first name], it's [business]. [Tech name] and the crew are on the way and should arrive around [time]. They'll need space to park the van close to the house and access to [attic / garage / panel]. Any questions before they arrive, reply to this text." },
  { kind: "h3", text: "Emergency call-out" },
  { kind: "aside", text: "Hi [first name], [business] here. [Tech name] is on the way to your [leak / no heating] call and should be with you in about [minutes] minutes. If water is still running, turn off the main water valve if you can. Reply here if the situation changes." },
  { kind: "p", text: "Notice that each one has a single preparation note at most. If a job needs a long checklist, send it with the reminder the day before, when the customer has time to act on it." },

  { kind: "h2", text: "When to send it" },
  { kind: "p", text: "Send it when the technician actually sets off, not on a timer. A text sent at 8am saying \"on the way\" for a technician who leaves at 9:30 is worse than no text, because the customer starts watching the window. The trigger should be an action the technician already takes: tapping \"en route\" on the job in the app, or the job status changing in the CRM." },
  { kind: "p", text: "If your technicians don't mark anything when they leave, that's the habit to build first. One tap in an app is easy to keep up; a separate text typed by hand at a red light is not, and it shouldn't be." },
  { kind: "h3", text: "The first visit of the day" },
  { kind: "p", text: "The first job often starts from home, and the technician may set off before office hours. That's fine as long as the arrival window is inside the time you booked. Avoid sending anything before about 7am unless the customer asked for an early slot." },

  { kind: "h2", text: "The running late text" },
  { kind: "p", text: "This is the one that matters most and the one that most often isn't sent. A technician stuck on a job that's running over is focused on that job, not on the next customer. Nobody tells the next customer, and their morning off becomes a morning wasted." },
  { kind: "p", text: "Write it now, while nothing is late, and make it as easy to send as the on my way text: one tap, with the new time filled in." },
  { kind: "aside", text: "Hi [first name], it's [business]. [Tech name]'s previous job is taking longer than planned, so they will be with you around [new time] instead. Sorry for the wait. If that no longer works, reply here and we'll find another slot today or tomorrow." },
  { kind: "p", text: "Two things make it work. It gives a new time, not just an apology. And it offers a way out, so a customer who can't wait any longer rebooks instead of simply not opening the door." },
  { kind: "aside", tone: "tip", text: "Agree a rule with your technicians: if they'll be more than 30 minutes past the window they gave, the running late text goes out before they start the last task on the current job, not after." },

  { kind: "h2", text: "Sending it automatically" },
  { kind: "p", text: "An on my way text that depends on a technician typing it from their own phone will go out on quiet days and not on busy ones, and the customer's reply lands on a personal phone the office can't see. It should come from a business number, be triggered by the job status and use the same wording every time." },
  { kind: "p", text: [
    "Most field-service tools and CRMs can do this. For example, Housecall Pro's help center describes an automatic \"On my way\" text that goes out when the technician is on the way, with variables such as customer first name, company name and technician name, and an option to show the technician's photo (",
    { text: "Housecall Pro, customize SMS notifications", href: "https://help.housecallpro.com/en/articles/12417565-customize-sms-notifications" },
    ", as of December 2026). The same page notes that the wording is the same for every customer, so write it to fit all of your job types.",
  ] },
  { kind: "p", text: [
    "In a CRM such as GoHighLevel, the same idea is a workflow: the technician changes the job stage or taps a button, and the workflow sends the text from the business number and logs it on the contact. Replies come back into the same conversation the office already uses. We cover the wider texting setup in ",
    { text: "business texting for contractors", href: "/business-texting-for-contractors/" },
    ", and what we build is on the ",
    { text: "GoHighLevel automation page", href: "/services/gohighlevel-automation/" },
    ".",
  ] },
  { kind: "h3", text: "Registration in the US" },
  { kind: "p", text: [
    "If you send texts from software to US numbers, your number usually has to be registered. Twilio's documentation says anyone sending SMS from an application over a standard 10-digit number to US recipients must register for A2P 10DLC, and that unregistered traffic gets extra carrier fees (",
    { text: "Twilio, A2P 10DLC", href: "https://www.twilio.com/docs/messaging/compliance/a2p-10dlc" },
    "). Most CRMs and field-service tools walk you through it, but it takes time, so start before you need the texts live.",
  ] },
  { kind: "aside", tone: "important", text: "This is general guidance, not a recommendation for every business. Which tool you use, how your number is registered and what consent you need depend on your country, your platform and how customers gave you their number. Check with your texting provider before you switch anything on." },

  { kind: "h2", text: "What to leave out" },
  { kind: "list", items: [
    [{ text: "A tracking link you can't support.", bold: true }, " A live map is useful when it works. When the technician's phone loses signal, the dot stops and the customer calls anyway. If you add one, keep the arrival window in the text too."],
    [{ text: "The technician's personal number.", bold: true }, " Replies belong with the business, where someone can answer them if the technician is driving."],
    [{ text: "Prices and invoices.", bold: true }, " The customer is about to meet someone. That's not the moment to remind them of the bill."],
    [{ text: "Reviews and offers.", bold: true }, " The job hasn't happened yet. Ask for a review after it's done and you know they're happy."],
  ] },
  { kind: "p", text: "Illustration: a business with 30 visits a week where one customer in ten calls to ask where the technician is has three calls a week the office has to stop for, look up and answer. The on my way text doesn't make the technician faster; it answers the question before the customer has to ask it." },

  { kind: "h2", text: "FAQ" },
  { kind: "h3", text: "Should the technician send it from their own phone?" },
  { kind: "p", text: "No. Send it from the business number, signed with the technician's first name if you like. Replies need to reach the office, and the technician shouldn't be texting while driving." },
  { kind: "h3", text: "Is a reminder the day before enough?" },
  { kind: "p", text: "It confirms the day, not the time. For visits booked in a window of two hours or more, the on my way text is what stops the customer waiting by the door." },
  { kind: "h3", text: "What if the customer replies that they're not home?" },
  { kind: "p", text: "That reply has to reach someone straight away, which is why the text comes from a monitored number. The automation can notify the office and the technician the moment a reply arrives, so the route can change before the van gets there." },
  { kind: "h3", text: "Do I need a different text for every job type?" },
  { kind: "p", text: [
    "Usually two or three are enough: a standard visit, an installation day and a running late version. If you'd rather have the texts around each visit set up and running for you, ",
    { text: "get in touch", href: "/contact-us/" },
    ".",
  ] },
];

export const onMyWayText: Post = {
  slug: "on-my-way-text",
  title: "On My Way Text: What to Send Before You Arrive",
  description:
    "What an on my way text should say, when to send it and how to automate it, with templates for service visits, surveys, installs and running late.",
  lede: "The text that tells a customer who is coming, when, and what to do if plans change.",
  category: "Automation",
  published: "2026-12-09",
  image: { src: "/blog/on-my-way-text.png", width: 1600, height: 900, alt: "" },
  body,
};
