import type { Post } from "@/lib/posts";

/**
 * Articulo nuevo del agente de contenido (diciembre de 2026). Palabra clave:
 * "tree service crm". Sin cifras de terceros: no se cita ninguna.
 */
const body: Post["body"] = [
  { kind: "p", text: "It's Monday, 7:40am, and the crew is loading the chipper. Overnight, a homeowner filled in your website form about an oak leaning toward the garage. Someone left a voicemail asking for \"a price on the big pine, and the stumps too\". A property manager emailed about deadwood over a parking lot at two addresses. And on Friday you measured three maples for a woman called Linda, promised her a price by the weekend and haven't sent it." },
  { kind: "p", text: "None of that is unusual for a tree service. The work starts with a site visit, every job is a little different, and a good share of it comes back every year or two. A tree service CRM is the place where each of those requests lands, gets an answer and gets a next step, so the oak, the pine and Linda's maples don't depend on your memory." },

  { kind: "h2", text: "What a tree service CRM should track" },
  { kind: "p", text: "A CRM (customer relationship management system) keeps one record per customer and per property, with every call, form, text, email, photo and note on it, plus what happened last and what should happen next. Many tree care platforms also do scheduling, crew routing and invoicing. This article is about the front part: the request, the visit, the estimate and the customer who should call you again, because that's where most of the work is won or lost." },
  { kind: "p", text: "Tree work needs a few things a generic CRM doesn't ask for. On each job record, make room for:" },
  { kind: "list", items: [
    [{ text: "The trees, one by one.", bold: true }, " Species if you know it, rough height, where it stands (\"back left, over the shed\") and the work: removal, crown reduction, deadwood, stump."],
    [{ text: "Photos from the customer and from your visit.", bold: true }, " They price the job and they settle arguments later about which tree was agreed."],
    [{ text: "Access and hazards.", bold: true }, " Gate width, power lines, a septic tank under the drop zone, a neighbor's roof. Whoever runs the job reads this before the truck leaves."],
    [{ text: "Permits and approvals.", bold: true }, " Whether the city, an HOA or a landlord has to sign off, and who is getting it."],
    [{ text: "Equipment the job needs.", bold: true }, " Climb, bucket truck or crane. It changes the price and the date."],
  ] },
  { kind: "p", text: "A quick test: from the cab of the truck, can you see who is waiting for a reply, which estimates are open and since when, and what's on Linda's list? If not, the system is an address book with a monthly fee." },

  { kind: "h2", text: "Where tree service jobs get lost" },
  { kind: "h3", text: "Calls you can't take in a harness" },
  { kind: "p", text: [
    "Nobody answers the phone forty feet up a tree with a saw running. The caller doesn't know that. To them, nobody picked up, so they try the next company. An automatic text sent the moment a call is missed keeps the conversation open until someone on the ground can ring back. How it works, and where it stops, is in ",
    { text: "missed call text back", href: "/missed-call-text-back/" },
    ".",
  ] },
  { kind: "h3", text: "Site visits that never turn into a price" },
  { kind: "p", text: "Most tree estimates need someone to walk the property. The visit gets booked, the trees get measured, and then the notes sit in a notebook on the dashboard until Thursday. Meanwhile the customer had two other companies out the same week. When the visit notes go straight onto the job record, with photos, the estimate can be written that evening instead of whenever the notebook resurfaces." },
  { kind: "h3", text: "Estimates nobody chases" },
  { kind: "p", text: [
    "Removals are expensive and customers think about them. \"We need to talk it over\" is normal. Without a follow-up, though, talking it over turns into forgetting about it until the next windstorm, and then they call whoever answers first. Two or three short check-ins after the estimate settle most of them, one way or the other. What to send and when is covered in ",
    { text: "quote follow-up", href: "/quote-follow-up/" },
    ".",
  ] },
  { kind: "h3", text: "Storm days that bury everything else" },
  { kind: "p", text: [
    "After a storm, the phone doesn't stop, and every pruning estimate from the week before goes quiet on your side. A CRM can't cut trees faster, but it can keep the storm calls in their own column, sorted by urgency, while the regular estimates keep getting their follow-ups automatically. The reply side of storm days is in ",
    { text: "tree service lead follow up", href: "/tree-service-lead-follow-up/" },
    ".",
  ] },

  { kind: "h2", text: "Pipeline stages for tree work" },
  { kind: "p", text: "A pipeline is the row of columns each request moves through. For tree work it needs one stage most trades don't: the site visit. Eight stages are usually enough:" },
  { kind: "list", ordered: true, items: [
    [{ text: "New request.", bold: true }, " Arrived by any channel, no reply from a person yet."],
    [{ text: "Visit booked.", bold: true }, " Date and time agreed to walk the property."],
    [{ text: "Estimate to write.", bold: true }, " Visit done, notes and photos on the record, price not sent yet."],
    [{ text: "Estimate sent.", bold: true }, " With the date it went out and a follow-up scheduled."],
    [{ text: "Waiting on approval.", bold: true }, " Customer said yes, but a permit, an HOA or a landlord still has to sign off."],
    [{ text: "Scheduled.", bold: true }, " Date, crew and equipment set."],
    [{ text: "Done and paid.", bold: true }, " Work finished, invoice paid. This is where the review request starts."],
    [{ text: "Lost.", bold: true }, " Declined or gone quiet after the last follow-up, with a one-word reason."],
  ] },
  { kind: "p", text: "Two columns deserve a daily look: \"Estimate to write\" and \"Estimate sent\". The first is work you've already driven to and not priced. The second is work you've priced and not chased. Both are jobs you've half won." },
  { kind: "aside", tone: "tip", text: "In your first reply, ask for a photo of the whole tree taken from far enough back to show the house or fence next to it. It tells you height, lean and what's in the drop zone before anyone gets in the truck, and it decides whether the job needs a visit at all." },

  { kind: "h2", text: "What to automate first" },
  { kind: "p", text: "Automation should take the repetitive messages off your hands, not the conversation. In order of how much time they save, start with these:" },
  { kind: "list", items: [
    [{ text: "An instant reply to every new request.", bold: true }, " Sent within a minute, by text where the customer gave a number: it confirms you got the request, says when someone will call and asks for that photo. The customer has often contacted others too, so the first reply matters."],
    [{ text: "A missed call text back.", bold: true }, " For every call the crew can't take."],
    [{ text: "A visit confirmation and reminder.", bold: true }, " The day before, with the time window, and a note asking them to unlock the side gate if the trees are in the back."],
    [{ text: "Estimate follow-ups.", bold: true }, " Two or three short messages over about ten days, stopping the moment the customer replies."],
    [
      { text: "A review request after payment.", bold: true },
      " One text with a direct link, sent once the invoice is paid. What to write is in ",
      { text: "review request text", href: "/review-request-text/" },
      ".",
    ],
  ] },
  { kind: "aside", text: "Example instant reply: \"Hi Mark, thanks for getting in touch about the oak. We're out on a job right now and will call you before 5pm today. If you can, send a photo of the whole tree with the garage in the shot, it helps us tell you whether we need to come out first. Dan, Northside Tree Care\"" },

  { kind: "h2", text: "Keep the work that comes back" },
  { kind: "p", text: "Tree work repeats. Fruit trees get pruned, hedges get shaped, the customer who had one dead ash removed has four more on the same street. A lot of a tree service's year can come from people who have already paid you once, if you remember to ask." },
  { kind: "h3", text: "Seasonal reminders from the job record" },
  { kind: "p", text: "When you finish a pruning job, note on the record when that tree should be looked at again. The CRM can then send a short message ahead of the right season: \"Hi Linda, it's been about two years since we pruned your maples. Want us to take a look before spring?\" It's not marketing. It's the call you would have made if you'd remembered." },
  { kind: "h3", text: "Property managers and HOAs" },
  { kind: "p", text: "One property manager can mean a dozen addresses. Keep the manager as the contact and each property as its own record, with its own trees and history. When they ask \"when did you last do the oaks at Elm Court?\", the answer takes ten seconds instead of a search through old invoices." },
  { kind: "h3", text: "Know where booked jobs come from" },
  { kind: "p", text: [
    "Record where each request came from (website, Google, a marketplace, a neighbor, a property manager) and look at it by booked jobs, not just by calls. A source that brings lots of calls and few jobs costs more than it looks. More on that in ",
    { text: "lead source tracking", href: "/lead-source-tracking/" },
    ".",
  ] },

  { kind: "h2", text: "How to choose a tree service CRM" },
  { kind: "p", text: "There are tree care platforms that do everything from the estimate to the tree inventory, and general field service tools that cover several trades. Feature lists change often, so check the vendor's own page before deciding. Whatever you look at, test it against your own week:" },
  { kind: "list", items: [
    [{ text: "Can it work from a phone, in a truck, with gloves just off?", bold: true }, " If adding visit notes and photos takes more than a minute, the notebook wins."],
    [{ text: "Does every channel land in one inbox?", bold: true }, " Calls, voicemails, texts, website forms and email, attached to the customer."],
    [{ text: "Can it hold several trees and properties per customer?", bold: true }, " Without workarounds in a notes field."],
    [{ text: "Can it send texts automatically,", bold: true }, " for the instant reply, missed calls, reminders and follow-ups, and stop them when the customer replies?"],
    [{ text: "Do you own your data?", bold: true }, " You should be able to export customers, properties and history if you leave."],
  ] },
  { kind: "p", text: [
    "Some services pair a CRM with the website and set up the replies and follow-ups for you. That's what emmvi does with ",
    { text: "GoHighLevel automation", href: "/services/gohighlevel-automation/" },
    ". Whether you build it yourself or have it built, the stages and messages above are the part that matters.",
  ] },
  { kind: "aside", tone: "important", text: "This is general guidance, not a recommendation for every tree service. A crew that already replies within minutes and chases every estimate may not need a new system. Rules on automated texts and consent vary by state and country, so check what applies to you before sending them." },

  { kind: "h2", text: "FAQ" },
  { kind: "h3", text: "Is a spreadsheet enough for a small tree service?" },
  { kind: "p", text: "It can be, while one person handles every request and checks it every day. It stops working when two people answer the phone, when replies need to go out after hours, or when follow-ups depend on someone remembering to look at a date column." },
  { kind: "h3", text: "Should the CRM send estimates?" },
  { kind: "p", text: "It helps if it does, or at least records when each estimate was sent. That date is what starts the follow-up. An estimate sent from somewhere the CRM can't see is an estimate nobody will chase." },
  { kind: "h3", text: "How long does setup take?" },
  { kind: "p", text: [
    "The basics (one inbox, the pipeline, an instant reply and a missed call text back) can run within days. Visit reminders, follow-ups and seasonal messages come next, once the stages match how your crew actually works. If you want to talk it through, ",
    { text: "get in touch", href: "/contact-us/" },
    ".",
  ] },
];

export const treeServiceCrm: Post = {
  slug: "tree-service-crm",
  title: "Tree Service CRM: Visits, Estimates and Repeat Work",
  description:
    "What a tree service CRM should track: calls you miss up a tree, site visits that never become a price, estimates nobody chases and work that comes back.",
  lede: "Every request, site visit and estimate in one place, so no tree job slips.",
  category: "CRM",
  published: "2026-12-19",
  // `alt` vacio como en el resto: la imagen va pegada al titular.
  image: {
    src: "/blog/tree-service-crm.png",
    width: 1600,
    height: 900,
    alt: "",
  },
  body,
};
