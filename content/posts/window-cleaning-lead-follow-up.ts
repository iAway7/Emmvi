import type { Post } from "@/lib/posts";

/**
 * Articulo nuevo del agente de contenido (diciembre de 2026). Palabra clave:
 * "window cleaning lead follow up". No se cita ninguna cifra ni fuente externa.
 */
const body: Post["body"] = [
  { kind: "p", text: "It's a sunny Sunday in March. A homeowner notices the streaks on the living room windows, searches for window cleaners nearby and sends the same quote request to three companies. One texts back within a minute, asks for the number of windows and a photo of the back of the house, and sends a price that evening. The other two reply on Tuesday. By then the first one has the job on the calendar, and probably the next three cleans as well." },
  { kind: "p", text: "Window cleaning looks like a small ticket, and one clean is. The value is in the customer who books you twice a year for the next five years, adds screens and tracks, and tells the neighbors. That is why a slow reply costs more than one job. Here is how a window cleaning business can answer first, price fast, follow up without nagging and turn one clean into a recurring route." },

  { kind: "h2", text: "What window cleaning leads look like" },
  { kind: "p", text: "Most requests fall into a few groups. Spotting which one you have from the first message tells you what to ask and how quickly it needs to move." },
  { kind: "list", items: [
    [{ text: "The one-off clean.", bold: true }, " Spring, before a party, before selling the house. The customer wants a price and a date, often within the week."],
    [{ text: "The move-in or move-out.", bold: true }, " Tight deadline set by a closing date or a landlord. Speed matters more than price."],
    [{ text: "The add-on shopper.", bold: true }, " Windows plus screens, tracks, gutters or skylights. A bigger ticket and more questions."],
    [{ text: "The storefront.", bold: true }, " A shop, office or restaurant that wants a regular schedule. Smaller each visit, steady every month."],
    [{ text: "The returning customer.", bold: true }, " Someone you cleaned for last year who is asking again. The easiest job to win and the easiest to lose by ignoring them."],
  ] },
  { kind: "p", text: "One generic \"thanks for reaching out\" fits none of them. The move-out wants a date, the storefront wants a schedule and a price per visit, and the returning customer wants to hear that you remember the house." },

  { kind: "h2", text: "Reply first, with a useful question" },
  { kind: "p", text: [
    "A homeowner who sends three quote requests tends to go with whoever answers first with something useful. The general case for replying fast is in ",
    { text: "speed to lead", href: "/speed-to-lead/" },
    ". For a window cleaner, the first reply doesn't need to be the price. It needs to show someone read the request and collect what you need to quote without a visit.",
  ] },
  { kind: "h3", text: "Ask what shapes the price" },
  { kind: "p", text: "An automatic reply sent within a minute, by text and email, can ask four things: how many stories, roughly how many windows or panes, inside and out or outside only, and whether they want screens and tracks done too. Ask for one photo of the front and one of the back of the house. Many residential jobs can be priced from that, and the ones that can't (very tall, hard access, a conservatory) are easy to spot." },
  { kind: "aside", text: "Hi Megan, it's Sam from Clearview Windows. Thanks for the request. To price it today, could you send a photo of the front and back of the house and tell me if you want inside and out, plus screens? I'll text you a price this evening." },
  { kind: "h3", text: "Catch the calls you miss on a ladder" },
  { kind: "p", text: "Nobody answers the phone halfway up a ladder or with a squeegee in each hand. A text that goes out automatically within a minute of a missed call, saying you're on a job and when you'll call back, keeps the lead from dialing the next company on the map. Give a time you can keep. \"By 5pm\" is a promise; \"right away\" usually isn't." },

  { kind: "h2", text: "Send the quote the same day" },
  { kind: "p", text: "Window cleaning is one of the few trades where most residential quotes can go out the same day, without a visit. A quote that arrives that evening lands while the customer still cares about the streaks. One that arrives four days later competes with two others they've already read, and with the thought that maybe they'll just do it themselves." },
  { kind: "h3", text: "Make the price easy to read" },
  { kind: "p", text: "List what's included and what isn't: inside and out, screens, tracks, sills, hard water stains, second-floor access. Add one line on what could change the price on the day, such as windows that weren't in the photos or paint and stickers that need scraping. A quote that names its limits causes fewer arguments than one that looks cheaper and grows on the doorstep." },
  { kind: "h3", text: "Offer the recurring option in the quote" },
  { kind: "p", text: "Put two lines in every residential quote: the price for this clean, and the price per clean if they book a regular schedule, twice a year or every quarter. Many customers didn't know it was an option. The ones who pick it fill your calendar months ahead, which is worth more than winning the next one-off." },
  { kind: "aside", tone: "tip", text: "Give every quote a direct way to say yes: a reply of \"yes\" by text, or a link to pick a date. A customer who has to call during work hours to accept will often put it off until someone else has already booked them." },

  { kind: "h2", text: "Follow up without nagging" },
  { kind: "p", text: [
    "Most window cleaning quotes aren't turned down. They go quiet: the customer is busy, waiting for a partner, or waiting for better weather. A short sequence keeps you in the conversation. The general method is in ",
    { text: "quote follow-up", href: "/quote-follow-up/" },
    "; here is how it can look for a residential clean.",
  ] },
  { kind: "list", ordered: true, items: [
    [{ text: "Day 1:", bold: true }, " check the quote arrived and offer the next two open dates."],
    [{ text: "Day 4:", bold: true }, " one useful thing, such as the outside-only price if the full job felt like a lot, or a note that screens can be done at the same visit."],
    [{ text: "Day 10:", bold: true }, " a plain question: still want it done this spring, or should you check back in the fall?"],
  ] },
  { kind: "aside", text: "Hi Megan, Sam from Clearview again. Just checking the quote reached you. If inside and out is more than you planned, outside only is a lot less, and we have Thursday or Saturday open next week." },
  { kind: "p", text: "Every message stops the moment the customer replies, and the sequence ends after the third. A cleaner who texts every two days for a month gets blocked, not booked. The quiet ones go into the CRM with a note and a date to try again next season." },

  { kind: "h2", text: "Book it, remind them, plan for rain" },
  { kind: "p", text: [
    "Once they say yes, book a specific date and a window of time, and send a reminder the day before with what you need from them: gates unlocked, pets inside, blinds open for the inside clean. That one text saves a lot of wasted trips. There are templates in ",
    { text: "appointment reminder texts", href: "/appointment-reminder-text/" },
    ".",
  ] },
  { kind: "h3", text: "Tell customers before the weather does" },
  { kind: "p", text: "Rain and wind move outside jobs, and customers rarely know where your limit is. When a clean has to move, send the text yourself the evening before: what's changing, why, and the new date or when you'll confirm one. A customer who hears it from you is annoyed at the weather. One who waits in for a van that never comes is annoyed at you." },

  { kind: "h2", text: "Turn one clean into a route" },
  { kind: "p", text: "The follow-up that matters most in window cleaning happens after the job. A customer who was happy in April is the easiest booking you'll make in October, if you ask. Most never hear from the company again and book whoever shows up first in their search next time." },
  { kind: "h3", text: "Schedule the next clean before you leave" },
  { kind: "p", text: "Keep every finished job in the CRM with the date, what was done and the price. Set an automatic message for five or six months later: \"It's been about six months since we did your windows. Want us to book you in for next month?\" with two dates. For storefronts, a fixed schedule with a reminder the day before does the same job every month." },
  { kind: "h3", text: "Ask for the review while the glass is clean" },
  { kind: "p", text: [
    "The best moment to ask for a review is the evening of the clean, when the customer is looking at windows they can finally see through. A short message with a direct link makes it a ten-second job for them. More on how in ",
    { text: "how to get more Google reviews", href: "/how-to-get-more-google-reviews/" },
    ".",
  ] },
  { kind: "aside", tone: "important", text: "This is general guidance, not a recommendation for every window cleaning business. Rules on texting customers, insurance for work at height and local licensing vary by state and country, so check what applies where you work before you automate any messages." },
  { kind: "p", text: [
    "None of this needs a big system. It needs a CRM that knows which leads are new, which have a quote out, which are booked and which are due for their next clean, plus a few automatic messages. If you'd rather have it set up than build it, that's what ",
    { text: "GoHighLevel automation", href: "/services/gohighlevel-automation/" },
    " covers.",
  ] },

  { kind: "h2", text: "FAQ" },
  { kind: "h3", text: "Can I quote window cleaning without a visit?" },
  { kind: "p", text: "For most homes, yes: the number of stories, a rough window count, what they want done and a couple of photos are usually enough. Say clearly what could change the price on the day. Large, tall or awkward buildings and most commercial work still deserve a look first." },
  { kind: "h3", text: "How many times should I follow up on a quote?" },
  { kind: "p", text: "Two or three times over about ten days, each with a reason, and stop as soon as the customer answers. After that, keep the lead and try again at the start of the next season." },
  { kind: "h3", text: "How do I get one-off customers to book again?" },
  { kind: "p", text: "Offer the recurring price in the first quote, then send a reminder about five to six months after the clean with two dates to choose from. Most customers don't think about their windows until someone reminds them." },
  { kind: "h3", text: "Will automatic texts sound robotic?" },
  { kind: "p", text: [
    "Not if they are short, written the way you talk and mention the actual job. If you'd like the replies, reminders and follow-ups set up for your window cleaning business, ",
    { text: "talk to emmvi", href: "/contact-us/" },
    ".",
  ] },
];

export const windowCleaningLeadFollow: Post = {
  slug: "window-cleaning-lead-follow-up",
  title: "Window Cleaning Lead Follow Up: Quote to Route",
  description: "How a window cleaning business can follow up on leads: reply in a minute, quote the same day, chase it three times, and turn one-off cleans into a route.",
  lede: "Price it the same day, chase it politely, and book the next clean early.",
  category: "Lead Generation",
  published: "2026-12-03",
  // `alt` vacio como en el resto: la imagen va pegada al titular.
  image: {
    src: "/blog/window-cleaning-lead-follow-up.png",
    width: 1600,
    height: 900,
    alt: "",
  },
  body,
};
