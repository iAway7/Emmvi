import type { Post } from "@/lib/posts";

/**
 * Articulo nuevo del agente de contenido (diciembre de 2026). Palabra clave:
 * "fencing crm". Sin cifras de terceros: no se cita ninguna.
 */
const body: Post["body"] = [
  { kind: "p", text: "It's a Tuesday in April, 6:15pm. You've just finished setting posts on a cedar privacy fence and your phone shows four things you haven't answered: a website form for 180 feet of vinyl around a new pool, a text from a homeowner whose storm-damaged panels are leaning into the neighbor's yard, a voicemail from a property manager about chain link for two rental lots, and a reply to a quote you sent last week that just says \"can we talk about the gate?\"" },
  { kind: "p", text: "Each of those needs something different: a site visit, a fast repair slot, a commercial bid and a conversation that could close a job this week. A fencing CRM is the one place where all of them land, get a reply and get a next step, so spring doesn't turn into a pile of half-remembered messages in three different apps." },

  { kind: "h2", text: "What a fencing CRM should track" },
  { kind: "p", text: "A CRM (customer relationship management system) keeps one record per customer and per property, with every call, text, form, email, photo and note on it, plus what happened last and what should happen next. Many field service platforms add scheduling, crew dispatch and invoicing on top. This article is about the front part: the request, the measure, the quote, the follow-up and the customer who should send you the neighbors, because that's where most fence jobs are won or lost." },
  { kind: "p", text: "Fence work needs fields a generic CRM won't ask for. On each property record, make room for:" },
  { kind: "list", items: [
    [{ text: "The run.", bold: true }, " Linear feet, height, number of corners and ends, and any slope or grade change. Enough to price a change without going back out."],
    [{ text: "Material and style.", bold: true }, " Wood, vinyl, aluminum, chain link or composite, with the style and color the customer picked."],
    [{ text: "Gates.", bold: true }, " How many, single or double, width, and the hardware. Gates are where most quotes change after the first visit."],
    [{ text: "Property line and approvals.", bold: true }, " Whether there's a survey, the setback, and whether an HOA or a permit has to sign off before you dig."],
    [{ text: "Utility locate.", bold: true }, " The date the locate request went in and when the marks are valid, so a crew never shows up to an unmarked yard."],
    [{ text: "Photos and a sketch.", bold: true }, " The customer's photo of the yard, your measure sketch, and photos after install."],
    [{ text: "Install and warranty dates.", bold: true }, " So a callback about a sagging gate is handled as warranty work and not billed by mistake."],
  ] },
  { kind: "p", text: "A quick test: from the truck, can you see who is waiting for a reply, which quotes are out and since when, and which jobs are blocked on a permit or an HOA? If not, the system is an address book with a monthly fee." },

  { kind: "h2", text: "Where fence jobs get lost" },
  { kind: "h3", text: "Spring requests answered days late" },
  { kind: "p", text: [
    "Fence work bunches up when the weather turns, and so do the requests. While every crew is out setting posts, forms and texts pile up in the evening and get answered on Saturday, if at all. A homeowner who asked three companies for a price usually books a measure with the first one that replies with a time. An instant reply to every form, and an automatic text when a call is missed, keep those conversations alive until someone can follow up properly. How the missed call part works is in ",
    { text: "missed call text back", href: "/missed-call-text-back/" },
    ".",
  ] },
  { kind: "h3", text: "Quotes that nobody chases" },
  { kind: "p", text: [
    "A new fence is a planned purchase, often argued over at the kitchen table and sometimes shared with the neighbor who'll split the cost. The customer compares two or three prices and decides a week or two later. A quote sent once and never mentioned again usually loses to the company that checked in, not to the cheapest. What to send and when is in ",
    { text: "quote follow-up", href: "/quote-follow-up/" },
    ".",
  ] },
  { kind: "h3", text: "Jobs stuck between yes and install" },
  { kind: "p", text: "The customer has signed, and then the job sits: waiting for the HOA, the permit, the survey, the locate marks or the material. Nobody tells the customer, the customer starts wondering if they picked the wrong company, and sometimes they cancel. When each of those waits is a visible stage with a date, someone can send a short update before the customer has to ask." },

  { kind: "h2", text: "Stages for a fence pipeline" },
  { kind: "p", text: "A pipeline is the row of columns each request moves through. Fence companies usually need more stages after the \"yes\" than other trades, because so much can hold up an install. A simple version for residential work:" },
  { kind: "list", ordered: true, items: [
    [{ text: "New request.", bold: true }, " Arrived by any channel, no reply from a person yet."],
    [{ text: "Measure booked.", bold: true }, " Site visit confirmed, with the customer's photos attached."],
    [{ text: "Quote sent.", bold: true }, " With the date it went out and a follow-up scheduled."],
    [{ text: "Signed, waiting on approvals.", bold: true }, " Deposit taken, HOA, permit or survey pending."],
    [{ text: "Ready to install.", bold: true }, " Locate marks in, material ordered or in the yard, date booked."],
    [{ text: "Installed and paid.", bold: true }, " Warranty dates saved. The review request starts here."],
    [{ text: "Lost.", bold: true }, " Declined or gone quiet after the last follow-up, with a one-word reason."],
  ] },
  { kind: "p", text: "Repairs (a few storm-damaged panels, a gate that won't latch) move much faster and are worth their own short board, so they don't bury the larger quotes. Commercial and property manager work can live in a third, with the account and its sites on one record." },
  { kind: "p", text: [
    "The column that deserves a daily look is \"Quote sent\". Every card there is a customer who wanted a fence from you and hasn't heard since. More on setting up stages that match how you work is in ",
    { text: "contractor sales pipeline", href: "/contractor-sales-pipeline/" },
    ".",
  ] },
  { kind: "aside", tone: "tip", text: "In your first reply to every fence request, ask for a photo of the yard from the house, and whether they know where the property line is. It tells you what to bring to the measure, and it flags the jobs that will need a survey before anyone quotes a firm price." },

  { kind: "h2", text: "What to automate first" },
  { kind: "p", text: "Not everything needs automating on day one. In order, these are the messages that save the most jobs for the least setup:" },
  { kind: "list", ordered: true, items: [
    [{ text: "The instant reply.", bold: true }, " Every form and text gets an answer within a minute, with the questions that sort it: new fence or repair, rough length, and a photo of the yard."],
    [{ text: "Missed call text back.", bold: true }, " Covered above. During the spring rush, it's the cheapest fix there is."],
    [{ text: "Quote follow-ups.", bold: true }, " Two or three messages over about two weeks after a quote, stopping the moment the customer replies."],
    [{ text: "Status updates while you wait.", bold: true }, " A short text when the HOA or permit comes back, when the locate is booked and when the install date is set."],
    [{ text: "Install reminders.", bold: true }, " A text the day before, asking the customer to keep pets in, move cars and unlock the side gate. The details are in ",
      { text: "appointment reminder text", href: "/appointment-reminder-text/" }, "."],
    [{ text: "Review requests.", bold: true }, " Sent after the invoice is paid, while the new fence still looks new."],
  ] },
  { kind: "p", text: "Here is what an instant reply to a new fence request can look like:" },
  { kind: "aside", text: "Hi Dana, thanks for contacting Ridgeline Fence. A vinyl fence around the pool sounds good. Can you send a photo of the yard from the back door, and let us know if you have a survey or an HOA? We can come out to measure on Thursday between 4pm and 6pm or Saturday morning. Which suits you?" },
  { kind: "p", text: [
    "The reply side, including how to qualify a fence request on the first call, is covered in more detail in ",
    { text: "fencing lead follow up", href: "/fencing-lead-follow-up/" },
    ".",
  ] },

  { kind: "h2", text: "After the install" },
  { kind: "p", text: "A fence is on show to the whole street. The weeks after an install are when neighbors ask who did it, and when a happy customer is most likely to leave a review. A CRM can make sure both of those are followed up instead of left to chance." },
  { kind: "h3", text: "Reviews and neighbors" },
  { kind: "p", text: "Send the review request once the invoice is paid, with a direct link. If the customer mentions that a neighbor liked the fence, log the neighbor as a new request with the address, so someone actually calls. Some companies leave a yard sign for a few weeks, with permission; if you do, note the date so the crew collects it." },
  { kind: "h3", text: "Maintenance reminders" },
  { kind: "p", text: "Wood fences need staining or sealing every few years, and gates need adjusting as posts settle. Set the CRM to send a short message based on the install date and the material: what you built, that it may be time for a check or a fresh coat, and a reply to book. Customers who don't answer get one more message a few weeks later, then nothing until the next season." },

  { kind: "h2", text: "How to choose a fencing CRM" },
  { kind: "p", text: "Search results for this term are mostly vendors ranking their own software, so read them as sales pages. Instead of comparing feature lists, check whether a system can do the work above:" },
  { kind: "list", items: [
    [{ text: "One inbox for calls, texts, forms and email,", bold: true }, " so a request is never split across three apps."],
    [{ text: "Custom fields on the property,", bold: true }, " for footage, material, gates, approvals and locate dates."],
    [{ text: "Stages after the yes,", bold: true }, " so signed jobs waiting on an HOA or permit don't disappear."],
    [{ text: "Photos and sketches on the job record,", bold: true }, " easy to see from a phone at the measure."],
    [{ text: "Automatic texts that stop when the customer replies,", bold: true }, " for the instant reply, missed calls, updates and follow-ups."],
    [{ text: "Do you own your data?", bold: true }, " You should be able to export customers, properties and history if you leave."],
  ] },
  { kind: "p", text: [
    "Some services pair a CRM with the website and set up the replies and follow-ups for you. That's what emmvi does with ",
    { text: "GoHighLevel automation", href: "/services/gohighlevel-automation/" },
    ". Whether you build it yourself or have it built, the fields, stages and messages above are the part that matters.",
  ] },
  { kind: "aside", tone: "important", text: "This is general guidance, not a recommendation for every fence company. A business that already answers every request the same day and chases every quote may not need a new system. Rules on automated texts and consent vary by state and country, and so do permit and utility locate requirements, so check what applies to you." },

  { kind: "h2", text: "FAQ" },
  { kind: "h3", text: "Do I need a CRM if I already use estimating software?" },
  { kind: "p", text: "Maybe not a separate one. Some estimating and field service tools include a CRM. The question is whether yours handles the front part well: replies within a minute, quote follow-ups that stop when the customer answers, and visible stages for jobs waiting on approvals. If those happen by hand today, that's the gap to close, in whichever tool you use." },
  { kind: "h3", text: "Should repairs and new fences share a pipeline?" },
  { kind: "p", text: "Usually not. A repair is booked in a day or two, while a new fence can take weeks from request to install. Keeping them on separate boards stops dozens of small repairs from hiding the quotes that need chasing." },
  { kind: "h3", text: "How long does setup take?" },
  { kind: "p", text: [
    "The basics (one inbox, the pipeline, an instant reply and a missed call text back) can run within days. Follow-ups, status updates and maintenance reminders come next, once the stages match how you actually work. If you want to talk it through, ",
    { text: "get in touch", href: "/contact-us/" },
    ".",
  ] },
];

export const fencingCrm: Post = {
  slug: "fencing-crm",
  title: "Fencing CRM: Quotes, Approvals and Installs",
  description:
    "What a fencing CRM should track: spring requests answered late, quotes nobody chases and signed jobs stuck waiting on an HOA, a permit or locate marks.",
  lede: "Every fence request, quote and install in one place, so no job stalls after the yes.",
  category: "CRM",
  published: "2026-12-22",
  // `alt` vacio como en el resto: la imagen va pegada al titular.
  image: {
    src: "/blog/fencing-crm.png",
    width: 1600,
    height: 900,
    alt: "",
  },
  body,
};
