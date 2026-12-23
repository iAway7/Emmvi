import type { Post } from "@/lib/posts";

/**
 * Articulo nuevo del agente de contenido (diciembre de 2026). Palabra clave:
 * "window cleaning crm". Sin cifras de terceros: no se cita ninguna.
 */
const body: Post["body"] = [
  { kind: "p", text: "It's a Thursday in March, 7:40pm. You've finished a two-story house with screens and tracks, the van is unloaded, and your phone shows what came in while you were on the ladder: a form asking for a price on 24 windows inside and out, a missed call from a café that wants its storefront done every two weeks, a text from last spring's customer asking if you can come before Easter, and a reply to a quote from Monday that just says \"does that include the skylights?\"" },
  { kind: "p", text: "None of those is hard. Together, after a full day, they're easy to lose. A window cleaning CRM is the one place where every request lands, gets a reply and gets a next step, and where every customer who booked once is remembered when their next clean is due." },

  { kind: "h2", text: "What a window cleaning CRM is for" },
  { kind: "p", text: "A CRM (customer relationship management system) keeps one record per customer and per property, with every call, text, form, email, photo and quote on it, plus what happened last and what should happen next. Many window cleaning platforms bundle routing, scheduling and invoicing too. This article is about the front and the back of the job: the request, the quote, the follow-up, and the repeat booking. That's where most of the work is won, and where most of it slips." },
  { kind: "p", text: "Window cleaning has a pattern other trades don't. The first job is often small. The value is in the second, the fourth and the tenth clean, at the same house or shopfront, on a rhythm. A CRM that only tracks new requests misses the part of the business that pays the bills." },

  { kind: "h2", text: "Fields worth saving per property" },
  { kind: "p", text: "A generic CRM asks for a name, a phone number and an email. For window cleaning, the property record should answer the questions you'd otherwise ask again every visit:" },
  { kind: "list", items: [
    [{ text: "Count and type.", bold: true }, " Number of panes or windows, French panes, skylights, and any glass that needs a pole or a ladder over a roof."],
    [{ text: "Stories and access.", bold: true }, " One, two or three stories, sloped ground, a conservatory, and where the ladder can and can't go."],
    [{ text: "What's included.", bold: true }, " Outside only or inside and out, screens, tracks, sills, and any add-ons like gutters or solar panels."],
    [{ text: "Notes for the crew.", bold: true }, " Gate code, dog in the yard, parking, water access, and whether the customer wants to be home."],
    [{ text: "Glass condition.", bold: true }, " Hard water stains, paint or construction residue, so a quote doesn't change once you're on site."],
    [{ text: "Frequency.", bold: true }, " One-off, monthly, quarterly, twice a year, or every two weeks for a storefront."],
    [{ text: "Last clean and next due.", bold: true }, " The two dates that turn a list of contacts into a schedule."],
    [{ text: "Photos.", bold: true }, " The customer's photo of the front of the house, and yours of anything unusual."],
  ] },
  { kind: "p", text: "A quick test: standing next to the van, can you see who is waiting for a reply, which quotes are out and since when, and which regular customers are due this month and not yet booked? If not, the system is an address book with a monthly fee." },

  { kind: "h2", text: "Where window jobs slip away" },
  { kind: "h3", text: "Requests answered the next evening" },
  { kind: "p", text: [
    "Window cleaning requests come in while you're on a ladder, and spring brings a lot of them at once. A homeowner who asked three companies for a price often books with the first one that replies with a number or a time. An instant reply to every form, and an automatic text when a call is missed, keep the conversation open until you can answer properly. How the missed call part works is in ",
    { text: "missed call text back", href: "/missed-call-text-back/" },
    ".",
  ] },
  { kind: "h3", text: "Quotes sent once and never chased" },
  { kind: "p", text: [
    "A price for a whole house, inside and out, is enough money that people think about it. They compare, they ask a partner, and then the message sits under twenty others. A quote that nobody mentions again usually loses to the company that checked in, not to the cheapest. What to send and when is in ",
    { text: "quote follow-up", href: "/quote-follow-up/" },
    ".",
  ] },
  { kind: "h3", text: "Regulars who are never rebooked" },
  { kind: "p", text: "This is the costly one. A customer who was happy in April would gladly book again in September, but nobody asks, and in September a flyer from another company arrives first. Without a next due date on every record, the rebooking depends on memory, and memory runs out somewhere around the fortieth customer." },
  { kind: "h3", text: "Rain days nobody hears about" },
  { kind: "p", text: "When the weather moves a day's route, every customer on it needs to know, and needs a new date. Done by hand at 6am, some get a call, some get nothing, and the ones who get nothing are the ones who cancel." },

  { kind: "h2", text: "Stages for a window pipeline" },
  { kind: "p", text: "A pipeline is the row of columns each request moves through. Window cleaning needs one for new work and a separate view for the regulars, because the two behave differently. A simple version for new residential work:" },
  { kind: "list", ordered: true, items: [
    [{ text: "New request.", bold: true }, " Arrived by any channel, no reply from a person yet."],
    [{ text: "Details in.", bold: true }, " Window count, stories and what's included, from the customer's answers or a photo."],
    [{ text: "Quote sent.", bold: true }, " With the date it went out and a follow-up scheduled."],
    [{ text: "Booked.", bold: true }, " Date confirmed, reminder set, crew notes on the record."],
    [{ text: "Cleaned and paid.", bold: true }, " The review request and the next due date start here."],
    [{ text: "Lost.", bold: true }, " Declined or gone quiet after the last follow-up, with a one-word reason."],
  ] },
  { kind: "p", text: [
    "For regulars, the useful view is a list sorted by next due date: who is due in the next two weeks, who is overdue, and who has been asked but hasn't answered. Commercial accounts (a café, a dental office, a row of shops) can sit on one record per account with each site under it. More on stages that match how you work is in ",
    { text: "contractor sales pipeline", href: "/contractor-sales-pipeline/" },
    ".",
  ] },
  { kind: "aside", tone: "tip", text: "In the first reply to every request, ask for one photo of the front of the house and whether they want inside, outside or both. Those two answers are enough to give most homes a firm price without a visit, and they flag the jobs that need a look first." },

  { kind: "h2", text: "What to automate first" },
  { kind: "p", text: "Not everything needs automating on day one. In order, these are the messages that save the most work for the least setup:" },
  { kind: "list", ordered: true, items: [
    [{ text: "Instant reply to every request.", bold: true }, " Within a minute, from your business number, asking the two or three questions that shape the price."],
    [{ text: "Missed call text back.", bold: true }, " When you can't pick up on a ladder, the caller gets a text instead of a voicemail they won't leave."],
    [{ text: "Quote follow-up.", bold: true }, " Two or three short check-ins over about ten days, which stop as soon as the customer replies."],
    [{ text: "Booking reminder.", bold: true }, " The day before, with the time window, and a note if you need the gate unlocked or screens left out."],
    [{ text: "Rebooking message.", bold: true }, " Sent a couple of weeks before each regular's next due date, with two dates to pick from."],
  ] },
  { kind: "p", text: "Here's what the first reply can look like, written to sound like a person and to get the details you need:" },
  { kind: "aside", text: "Hi Jess, thanks for contacting Clearview Windows. For 24 windows, do you want inside and out, or outside only? If you can send a photo of the front of the house, we'll text you a firm price tonight. We have openings next Tuesday or Wednesday morning." },
  { kind: "p", text: [
    "The reply side in more detail, including how to price without a visit and offer the recurring option in the quote, is in ",
    { text: "window cleaning lead follow up", href: "/window-cleaning-lead-follow-up/" },
    ".",
  ] },

  { kind: "h2", text: "After the clean" },
  { kind: "p", text: "The job doesn't end when the squeegee goes back in the bucket. Three small things, all triggered by moving the card to \"Cleaned and paid\":" },
  { kind: "list", items: [
    [{ text: "A short thank-you with the invoice.", bold: true }, " And, for a one-off customer, the option to go on a regular schedule."],
    [{ text: "A review request.", bold: true }, " Sent the same day, while the glass is still clean, with a direct link to your Google profile. More in ", { text: "how to get more Google reviews", href: "/how-to-get-more-google-reviews/" }, "."],
    [{ text: "The next due date.", bold: true }, " Saved on the record, so the rebooking message goes out on its own."],
  ] },
  { kind: "p", text: "For storefronts on a two-week cycle, the same idea works in reverse: the visit is already scheduled, so the useful automation is a note to the manager after each clean and a heads-up if rain pushes it back." },

  { kind: "h2", text: "How to choose one" },
  { kind: "p", text: "There are window cleaning apps, general field service platforms and general CRMs that can be set up for the trade. Instead of comparing feature lists, run the same four tests on each trial with one of your own real customers:" },
  { kind: "list", items: [
    [{ text: "One inbox.", bold: true }, " Calls, texts, forms and emails land on the same customer record."],
    [{ text: "Next due dates.", bold: true }, " You can see and filter regulars by when they're due, not only by name."],
    [{ text: "Follow-ups that stop.", bold: true }, " Automatic messages end when the customer replies, so nobody gets a reminder after saying yes."],
    [{ text: "Works from the van.", bold: true }, " Replying, moving a card and checking the day's notes all work on a phone."],
  ] },
  { kind: "p", text: [
    "If your scheduling and invoicing tool already does the job well, you may only need the front and back parts added around it. That's the kind of setup emmvi builds with ",
    { text: "GoHighLevel automation", href: "/services/gohighlevel-automation/" },
    ", next to the tools a business already uses.",
  ] },
  { kind: "aside", tone: "important", text: "This is general guidance, not a recommendation for every window cleaning business. A business that already answers every request the same day and rebooks every regular on time may not need a new system. Rules on automated texts and consent vary by state and country, so check what applies to you before switching anything on." },

  { kind: "h2", text: "FAQ" },
  { kind: "h3", text: "Do I need a CRM if I already use routing software?" },
  { kind: "p", text: "Maybe not a separate one. Some routing and scheduling tools include a CRM. The question is whether yours handles the parts around the route: replies within a minute, quote follow-ups that stop when the customer answers, and rebooking messages based on next due dates. If those happen by hand today, that's the gap to close, in whichever tool you use." },
  { kind: "h3", text: "Should residential and commercial share a pipeline?" },
  { kind: "p", text: "Usually not. A homeowner decides in days and books a few times a year. A commercial account takes longer to win and then runs on a fixed schedule. Separate views keep the storefronts from hiding the house quotes that need chasing." },
  { kind: "h3", text: "When should the rebooking message go out?" },
  { kind: "p", text: "A couple of weeks before the next clean is due works for most customers: early enough to fit them on a route, late enough that they still remember the last visit. Offering two specific dates gets more answers than asking when suits them." },
  { kind: "h3", text: "How long does setup take?" },
  { kind: "p", text: [
    "The basics (one inbox, the pipeline, an instant reply and a missed call text back) can run within days. Quote follow-ups, reminders and rebooking come next, once the stages match how you actually work. If you want to talk it through, ",
    { text: "get in touch", href: "/contact-us/" },
    ".",
  ] },
];

export const windowCleaningCrm: Post = {
  slug: "window-cleaning-crm",
  title: "Window Cleaning CRM: Quotes, Routes and Rebooking",
  description:
    "What a window cleaning CRM should track: requests answered late, quotes nobody chases, and regular customers never asked to book their next clean.",
  lede: "Every request, quote and regular customer in one place, so no clean goes unbooked.",
  category: "CRM",
  published: "2026-12-23",
  // `alt` vacio como en el resto: la imagen va pegada al titular.
  image: {
    src: "/blog/window-cleaning-crm.png",
    width: 1600,
    height: 900,
    alt: "",
  },
  body,
};
