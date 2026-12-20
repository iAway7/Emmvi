import type { Post } from "@/lib/posts";

/**
 * Articulo nuevo del agente de contenido (diciembre de 2026). Palabra clave:
 * "pressure washing crm". Sin cifras de terceros: no se cita ninguna.
 */
const body: Post["body"] = [
  { kind: "p", text: "It's Tuesday in May, 6:15pm, and you've just rolled the hose back onto the trailer. While you were washing a two-story house, three quote requests came in: a driveway and walkway through the website form, a text from a number you don't know asking \"how much for the deck\", and a voicemail from a restaurant manager about the dumpster pad and the drive-thru lane. Thursday's rain forecast means two of this week's jobs need moving. And the couple you washed last spring asked you to remind them in April. April came and went." },
  { kind: "p", text: "That's a normal week in pressure washing. The requests arrive while the machine is running, most prices are given from photos, the weather rearranges the calendar, and the best customers are the ones who book again every year. A pressure washing CRM is the place where each of those lands, gets a reply and gets a next step, so none of it depends on a pile of text threads and your memory." },

  { kind: "h2", text: "What a pressure washing CRM should track" },
  { kind: "p", text: "A CRM (customer relationship management system) keeps one record per customer and per property, with every call, form, text, email, photo and note on it, plus what happened last and what should happen next. Many field service platforms add scheduling, routing and invoicing on top. This article is about the front part: the quote request, the quote, the rebooking and the customer who should come back next year, because that's where most wash work is won or lost." },
  { kind: "p", text: "Wash work needs a few things a generic CRM doesn't ask for. On each job record, make room for:" },
  { kind: "list", items: [
    [{ text: "Surfaces and services.", bold: true }, " House wash, driveway, patio, deck, fence, roof, gutters, each with its material: vinyl, brick, stucco, wood, pavers, concrete. The material decides soft wash or pressure, and the price."],
    [{ text: "Sizes.", bold: true }, " Stories for the house, rough square footage for flat work, linear feet for fences. Enough to quote the same property again next year without measuring."],
    [{ text: "Photos, before and after.", bold: true }, " The customer's photos price the job. Yours settle any later question about a stain that was already there."],
    [{ text: "Site notes.", bold: true }, " Where the outside tap is, plants to wet down, a painted fence near the drive, a dog in the yard, a gate code."],
    [{ text: "The last wash date.", bold: true }, " This one field is what turns a single job into repeat work, as explained below."],
  ] },
  { kind: "p", text: "A quick test: standing next to the trailer, can you see who is waiting for a reply, which quotes are open and since when, and which customers are due for their yearly wash? If not, the system is an address book with a monthly fee." },

  { kind: "h2", text: "Where wash jobs slip away" },
  { kind: "h3", text: "Calls nobody hears over the machine" },
  { kind: "p", text: [
    "A surface cleaner and a gas engine drown out any ringtone. The caller doesn't know that. To them, nobody picked up, so they try the next company on the map. An automatic text sent the moment a call is missed keeps the conversation open until you can ring back. How it works, and where it stops, is in ",
    { text: "missed call text back", href: "/missed-call-text-back/" },
    ".",
  ] },
  { kind: "h3", text: "Photo quotes that wait for the evening" },
  { kind: "p", text: "Most residential wash jobs can be priced from photos and a map. The photos arrive at noon, but the quote gets written at 9pm, or on Sunday, after a long day on site. By then the customer has had a price from someone else. When the photos land straight on the job record, next to the service and size questions, the quote can go out from the truck between jobs." },
  { kind: "h3", text: "Quotes nobody chases" },
  { kind: "p", text: [
    "Pressure washing is an easy purchase to put off. The dirt bothers people on the day they notice it and fades from their mind within a week. A quote with no follow-up usually dies quietly, not because the price was wrong but because nobody asked again. Two or three short check-ins settle most of them. What to send and when is in ",
    { text: "quote follow-up", href: "/quote-follow-up/" },
    ".",
  ] },
  { kind: "h3", text: "Rain days that scramble the week" },
  { kind: "p", text: "Rain, wind and freezing nights move wash jobs more than they move most trades. Rescheduling five customers by hand, one text thread at a time, is where someone gets missed and turns up to an empty driveway, or worse, never hears from you again. A CRM that knows who is booked on which day lets you message everyone on Thursday's list at once and track who has picked a new date." },

  { kind: "h2", text: "Pipeline stages for wash work" },
  { kind: "p", text: "A pipeline is the row of columns each request moves through. For wash work it can stay short, because most jobs are quoted from photos without a visit. Seven stages are usually enough:" },
  { kind: "list", ordered: true, items: [
    [{ text: "New request.", bold: true }, " Arrived by any channel, no reply from a person yet."],
    [{ text: "Waiting on photos.", bold: true }, " You've asked for photos or details and the customer hasn't sent them."],
    [{ text: "Quote sent.", bold: true }, " With the date it went out and a follow-up scheduled."],
    [{ text: "Booked.", bold: true }, " Date set. If the weather moves it, it stays here with the new date."],
    [{ text: "Done and paid.", bold: true }, " Work finished, invoice paid. This is where the review request and the rebook date start."],
    [{ text: "Due again.", bold: true }, " Customers whose last wash was close to a year ago, ready for a reminder."],
    [{ text: "Lost.", bold: true }, " Declined or gone quiet after the last follow-up, with a one-word reason."],
  ] },
  { kind: "p", text: "Two columns deserve a daily look: \"Waiting on photos\" and \"Quote sent\". The first is a customer who wanted a price and stalled on a small step. The second is a price that nobody has chased. Both are jobs you've half won." },
  { kind: "aside", tone: "tip", text: "When you quote one surface, add a line for the one next to it: the walkway beside the driveway, the fence along the patio. Record whether the customer said yes or no on the job. A no today is a natural first line in next year's reminder." },

  { kind: "h2", text: "What to automate first" },
  { kind: "p", text: "Not everything needs automating on day one. In order, these are the messages that save the most jobs for the least setup:" },
  { kind: "list", ordered: true, items: [
    [{ text: "The instant reply.", bold: true }, " Every form and text gets an answer within a minute, with the questions you need to price it: what needs washing, the surface, the rough size and two or three photos."],
    [{ text: "Missed call text back.", bold: true }, " Covered above. It's the cheapest fix for the loudest trade."],
    [{ text: "Quote follow-ups.", bold: true }, " Two or three messages over about ten days after the quote, stopping the moment the customer replies."],
    [{ text: "Day-before reminders.", bold: true }, " Time window, a request to leave the outside tap working and cars off the driveway, and a note about rain. The details are in ",
      { text: "appointment reminder text", href: "/appointment-reminder-text/" }, "."],
    [{ text: "Review requests.", bold: true }, " Sent after the invoice is paid, while the driveway still looks new."],
  ] },
  { kind: "p", text: "Here is what an instant reply to a quote request can look like:" },
  { kind: "aside", text: "Hi Dana, thanks for getting in touch with Clearline Exterior Cleaning. To price the driveway and walkway, could you send two photos (one of the whole area, one of the worst stain) and tell me roughly how many cars fit on the driveway? I'll get you a price today." },
  { kind: "p", text: [
    "The reply side, including what to say on the first call, is covered in more detail in ",
    { text: "pressure washing lead follow up", href: "/pressure-washing-lead-follow-up/" },
    ".",
  ] },

  { kind: "h2", text: "Turn one wash into a yearly booking" },
  { kind: "p", text: "Houses, driveways and decks get dirty again. The customer who was happy last spring is the easiest booking you'll make next spring, but only if someone reminds them before the dirt reminds them to search again. This is where the last wash date earns its place on the record." },
  { kind: "h3", text: "Rebook reminders" },
  { kind: "p", text: "Set the CRM to move each finished job to \"Due again\" about eleven months later and send a short message: what you washed last time, that it's around the time to do it again, and a link or a reply to book. Mention anything they said no to last time, like the fence. Customers who don't reply get one more message a few weeks later, then nothing until the following year." },
  { kind: "h3", text: "Commercial accounts on a schedule" },
  { kind: "p", text: "Restaurants, storefronts, apartment complexes and gas stations often want the same work monthly or quarterly. Treat each one as an account with a recurring schedule, the site contact, access hours and any rules about when the area can be closed off. The CRM should create the next visit automatically and remind the site contact the day before, so the work keeps happening without anyone having to sell it again." },

  { kind: "h2", text: "How to choose a pressure washing CRM" },
  { kind: "p", text: "Search results for this term are mostly vendors ranking their own software, so read them as sales pages. Instead of comparing feature lists, check whether a system can do the work above:" },
  { kind: "list", items: [
    [{ text: "One inbox for calls, texts, forms and email,", bold: true }, " so a request is never split across three apps."],
    [{ text: "Photos on the job record,", bold: true }, " sent by the customer and taken by you, easy to see from a phone."],
    [{ text: "A pipeline you can rename,", bold: true }, " so the stages match the ones above and not a sales team's."],
    [{ text: "Bulk rescheduling messages,", bold: true }, " for the rain days."],
    [{ text: "Recurring jobs and rebook reminders,", bold: true }, " driven by the last wash date."],
    [{ text: "Automatic texts that stop when the customer replies,", bold: true }, " for the instant reply, missed calls, reminders and follow-ups."],
    [{ text: "Do you own your data?", bold: true }, " You should be able to export customers, properties and history if you leave."],
  ] },
  { kind: "p", text: [
    "Some services pair a CRM with the website and set up the replies and follow-ups for you. That's what emmvi does with ",
    { text: "GoHighLevel automation", href: "/services/gohighlevel-automation/" },
    ". Whether you build it yourself or have it built, the stages and messages above are the part that matters.",
  ] },
  { kind: "aside", tone: "important", text: "This is general guidance, not a recommendation for every pressure washing business. A solo operator who already replies within minutes and chases every quote may not need a new system. Rules on automated texts and consent vary by state and country, so check what applies to you before sending them." },

  { kind: "h2", text: "FAQ" },
  { kind: "h3", text: "Is a spreadsheet enough for a small wash business?" },
  { kind: "p", text: "It can be, while one person handles every request and checks it every day. It stops working when replies need to go out while you're on a job, when rain moves half the week, or when rebook reminders depend on someone remembering to sort a date column in March." },
  { kind: "h3", text: "Should I quote from photos or visit every job?" },
  { kind: "p", text: "Most residential jobs can be quoted from photos and a map, which is faster for both sides. Large commercial sites, roofs and anything unusual are worth a visit. Either way, the CRM should hold the photos and the measurements, so next year's quote takes a minute." },
  { kind: "h3", text: "How long does setup take?" },
  { kind: "p", text: [
    "The basics (one inbox, the pipeline, an instant reply and a missed call text back) can run within days. Reminders, follow-ups and rebook messages come next, once the stages match how you actually work. If you want to talk it through, ",
    { text: "get in touch", href: "/contact-us/" },
    ".",
  ] },
];

export const pressureWashingCrm: Post = {
  slug: "pressure-washing-crm",
  title: "Pressure Washing CRM: Quotes, Rain Days and Repeat Washes",
  description:
    "What a pressure washing CRM should track: photo quotes that wait, calls missed over the machine, jobs moved by rain and the house wash that comes back.",
  lede: "Every quote request, rain delay and yearly rewash in one place, so no job slips.",
  category: "CRM",
  published: "2026-12-20",
  // `alt` vacio como en el resto: la imagen va pegada al titular.
  image: {
    src: "/blog/pressure-washing-crm.png",
    width: 1600,
    height: 900,
    alt: "",
  },
  body,
};
