import type { Post } from "@/lib/posts";

/**
 * Articulo nuevo del agente de contenido (diciembre de 2026). Palabra clave:
 * "garage door crm". Sin cifras de terceros: no se cita ninguna.
 */
const body: Post["body"] = [
  { kind: "p", text: "It's Monday, 7:40am. Your first tech is already on a broken torsion spring across town when the phone rings twice: a homeowner whose car is stuck behind a door that won't open, and a builder asking when you can price twelve doors for a new street of houses. Over the weekend the website form collected a request for a new insulated double door with a photo attached, and a text arrived from a number you don't recognize: \"door makes a grinding noise, how much to look at it?\"" },
  { kind: "p", text: "Each of those is a different kind of job. One has to be booked within the hour, one needs a measured quote and two or three follow-ups, one is a builder account that could keep a crew busy for months, and one is a small service call that often turns into an opener replacement. A garage door CRM is the one place where all of them land, get a reply and get a next step, so the week doesn't depend on whoever happened to pick up the phone." },

  { kind: "h2", text: "What a garage door CRM should track" },
  { kind: "p", text: "A CRM (customer relationship management system) keeps one record per customer and per property, with every call, text, form, email, photo and note on it, plus what happened last and what should happen next. Most field service platforms add scheduling, dispatch and invoicing on top. This article is about the front part: the request, the quote, the follow-up and the customer who should call you again, because that's where most garage door work is won or lost." },
  { kind: "p", text: "Door work needs some fields a generic CRM won't ask for. On each property record, make room for:" },
  { kind: "list", items: [
    [{ text: "The door itself.", bold: true }, " Width and height, single or double, material, insulated or not, panel style and color. Enough to quote a replacement without measuring again."],
    [{ text: "Springs and hardware.", bold: true }, " Torsion or extension, spring size and wire gauge if you've measured them, cables, rollers, and the date each was last replaced."],
    [{ text: "The opener.", bold: true }, " Brand, model, drive type, roughly how old, and whether it has a battery backup or a keypad."],
    [{ text: "Photos.", bold: true }, " The customer's photo of the springs tells you what parts to load. Your own photos after the job settle any later question about the state of the track."],
    [{ text: "Warranty dates.", bold: true }, " On parts and labor, so a callback is handled as warranty work and not billed by mistake."],
    [{ text: "Access notes.", bold: true }, " Gate codes, side doors, who has the remote, a dog in the yard."],
  ] },
  { kind: "p", text: "A quick test: from the van, can you see who is waiting for a reply, which quotes are open and since when, and which customers had their door serviced about a year ago? If not, the system is an address book with a monthly fee." },

  { kind: "h2", text: "Where garage door jobs get lost" },
  { kind: "h3", text: "Emergency calls that go to voicemail" },
  { kind: "p", text: [
    "A door stuck closed with the car inside, or stuck open overnight, is an urgent problem. The homeowner calls down the list until someone confirms a time. If your techs are on ladders and the office line rings out, that job goes to the next company in the search results. An automatic text sent the moment a call is missed keeps the conversation alive until someone can ring back. How it works, and where it stops, is in ",
    { text: "missed call text back", href: "/missed-call-text-back/" },
    ".",
  ] },
  { kind: "h3", text: "New door quotes that nobody chases" },
  { kind: "p", text: [
    "A new door is a planned purchase. The customer collects two or three prices, looks at styles, talks it over at home, and decides some days later. A quote sent once and never mentioned again usually loses to the company that checked in, not to the cheapest. Two or three short messages over the following ten days settle most of them. What to send and when is in ",
    { text: "quote follow-up", href: "/quote-follow-up/" },
    ".",
  ] },
  { kind: "h3", text: "Repair visits that never become replacements" },
  { kind: "p", text: "Your tech fixes a cable on a door that is twenty years old and tells the customer, in the driveway, that the opener is on its way out and the panels are cracking. Nobody writes it down. Six months later the opener dies, and the customer searches again instead of calling you. When the tech's note becomes a follow-up task on the record, that conversation continues instead of ending in the driveway." },

  { kind: "h2", text: "Two pipelines, not one" },
  { kind: "p", text: "A pipeline is the row of columns each request moves through. Garage door companies usually do better with two, because a spring repair and a new door move at completely different speeds. Putting them in one board hides the slow, valuable quotes behind dozens of same-day repairs." },
  { kind: "h3", text: "Repairs and service" },
  { kind: "list", ordered: true, items: [
    [{ text: "New request.", bold: true }, " Arrived by any channel, no reply from a person yet."],
    [{ text: "Booked.", bold: true }, " Time window confirmed, parts noted from the photo."],
    [{ text: "Done and paid.", bold: true }, " Work finished, invoice paid. The review request and the tune-up reminder start here."],
    [{ text: "Upgrade suggested.", bold: true }, " The tech recommended a new opener or door. This is where the replacement conversation lives."],
  ] },
  { kind: "h3", text: "New doors and openers" },
  { kind: "list", ordered: true, items: [
    [{ text: "New request.", bold: true }, " With the photo and rough size, if the customer sent them."],
    [{ text: "Measure booked.", bold: true }, " For jobs that need a visit before a firm price."],
    [{ text: "Quote sent.", bold: true }, " With the date it went out and a follow-up scheduled."],
    [{ text: "Ordered.", bold: true }, " Deposit taken, door ordered, delivery date recorded."],
    [{ text: "Installed and paid.", bold: true }, " Warranty dates saved on the property."],
    [{ text: "Lost.", bold: true }, " Declined or gone quiet after the last follow-up, with a one-word reason."],
  ] },
  { kind: "p", text: "The column that deserves a daily look is \"Quote sent\". Every card there is a customer who wanted a door from you and hasn't heard since." },
  { kind: "aside", tone: "tip", text: "Ask for a photo of the springs and the opener in your first reply to every repair request. It tells the tech which parts to load before leaving, and it fills in the property record for the next visit without anyone typing it." },

  { kind: "h2", text: "What to automate first" },
  { kind: "p", text: "Not everything needs automating on day one. In order, these are the messages that save the most jobs for the least setup:" },
  { kind: "list", ordered: true, items: [
    [{ text: "The instant reply.", bold: true }, " Every form and text gets an answer within a minute, with the two questions that sort it: is the door stuck open, stuck closed or still working, and can they send a photo."],
    [{ text: "Missed call text back.", bold: true }, " Covered above. For an emergency trade, it's the cheapest fix there is."],
    [{ text: "Quote follow-ups.", bold: true }, " Two or three messages over about ten days after a new door quote, stopping the moment the customer replies."],
    [{ text: "Arrival and delivery updates.", bold: true }, " A text the day before an install and when the tech is on the way. The details are in ",
      { text: "appointment reminder text", href: "/appointment-reminder-text/" }, "."],
    [{ text: "Review requests.", bold: true }, " Sent after the invoice is paid, while the new door still looks new."],
  ] },
  { kind: "p", text: "Here is what an instant reply to an emergency request can look like:" },
  { kind: "aside", text: "Hi Laura, thanks for contacting Northside Doors. Sorry the door is stuck. Is it stuck open or closed? We can have a tech there today between 1pm and 3pm. Please don't try to lift it or touch the springs, and if you can, send a photo of the springs above the door so we bring the right parts." },
  { kind: "p", text: [
    "The reply side, including how to sort emergency repairs from planned purchases on the first call, is covered in more detail in ",
    { text: "garage door lead follow up", href: "/garage-door-lead-follow-up/" },
    ".",
  ] },

  { kind: "h2", text: "Bring customers back for tune-ups" },
  { kind: "p", text: "A garage door customer may not need you again for years, unless you give them a reason. Many door companies offer a yearly tune-up: lubricate, adjust, check the springs, cables and the opener's safety reverse. It's quick work, it catches worn parts before they fail, and it keeps your name on the customer's phone for the day something does break." },
  { kind: "h3", text: "Reminders driven by the last visit" },
  { kind: "p", text: "Set the CRM to send a short message about eleven months after each repair or install: what you did last time, that it's around the time for a check, and a link or a reply to book. Mention anything the tech flagged, like the old opener. Customers who don't reply get one more message a few weeks later, then nothing until the following year." },
  { kind: "h3", text: "Accounts on a schedule" },
  { kind: "p", text: "Storage facilities, apartment complexes, warehouses and dealerships often have many doors and want them checked on a set schedule. Treat each as an account with its sites, door list, access hours and the person who signs off the work. The CRM should create the next visit automatically and remind the site contact the day before, so the work keeps happening without anyone having to sell it again." },

  { kind: "h2", text: "How to choose a garage door CRM" },
  { kind: "p", text: "Search results for this term are mostly vendors ranking their own software, so read them as sales pages. Instead of comparing feature lists, check whether a system can do the work above:" },
  { kind: "list", items: [
    [{ text: "One inbox for calls, texts, forms and email,", bold: true }, " so an emergency request is never split across three apps."],
    [{ text: "Custom fields on the property,", bold: true }, " for door size, springs, opener model and warranty dates."],
    [{ text: "More than one pipeline,", bold: true }, " so repairs and new doors don't share a board."],
    [{ text: "Photos on the job record,", bold: true }, " sent by the customer and taken by the tech, easy to see from a phone."],
    [{ text: "Tasks from tech notes,", bold: true }, " so an upgrade suggestion becomes a follow-up with a date."],
    [{ text: "Automatic texts that stop when the customer replies,", bold: true }, " for the instant reply, missed calls, reminders and follow-ups."],
    [{ text: "Do you own your data?", bold: true }, " You should be able to export customers, properties and history if you leave."],
  ] },
  { kind: "p", text: [
    "Some services pair a CRM with the website and set up the replies and follow-ups for you. That's what emmvi does with ",
    { text: "GoHighLevel automation", href: "/services/gohighlevel-automation/" },
    ". Whether you build it yourself or have it built, the fields, stages and messages above are the part that matters.",
  ] },
  { kind: "aside", tone: "important", text: "This is general guidance, not a recommendation for every garage door business. A company that already answers every call live and chases every quote may not need a new system. Rules on automated texts and consent vary by state and country, so check what applies to you before sending them." },

  { kind: "h2", text: "FAQ" },
  { kind: "h3", text: "Do I need a CRM if I already use dispatch software?" },
  { kind: "p", text: "Maybe not a separate one. Many dispatch and field service platforms include a CRM. The question is whether yours handles the front part well: replies within a minute, quote follow-ups that stop when the customer answers, and reminders based on the last visit. If those happen by hand today, that's the gap to close, in whichever tool you use." },
  { kind: "h3", text: "How long does setup take?" },
  { kind: "p", text: [
    "The basics (one inbox, the two pipelines, an instant reply and a missed call text back) can run within days. Follow-ups, tune-up reminders and account schedules come next, once the stages match how you actually work. If you want to talk it through, ",
    { text: "get in touch", href: "/contact-us/" },
    ".",
  ] },
];

export const garageDoorCrm: Post = {
  slug: "garage-door-crm",
  title: "Garage Door CRM: Repairs, New Doors and Tune-Ups",
  description:
    "What a garage door CRM should track: emergency calls that go to voicemail, door quotes nobody chases and the yearly tune-up that brings customers back.",
  lede: "Every emergency call, door quote and yearly tune-up in one place, so no job slips.",
  category: "CRM",
  published: "2026-12-21",
  // `alt` vacio como en el resto: la imagen va pegada al titular.
  image: {
    src: "/blog/garage-door-crm.png",
    width: 1600,
    height: 900,
    alt: "",
  },
  body,
};
