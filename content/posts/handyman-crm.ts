import type { Post } from "@/lib/posts";

/**
 * Articulo nuevo del agente de contenido (diciembre de 2026). Palabra clave:
 * "handyman crm". Sin cifras de terceros: no se cita ninguna.
 */
const body: Post["body"] = [
  { kind: "p", text: "It's Tuesday, 8:50pm. A landlord texts a photo of a sagging gutter and adds three more things: a sticking door, a dripping tap and a smoke alarm that chirps. A homeowner fills in your website form about a TV mount. A realtor emails a list of eleven repairs that need to be done before a listing goes live on the 9th. By Wednesday morning you have three conversations in three places, and the one with the most work in it is buried in an inbox you check twice a week." },
  { kind: "p", text: "That is the shape of handyman work: lots of small jobs, lists that grow while you're quoting them, and a few customers who send work again and again. A handyman CRM is the place where every one of those requests lands, gets an answer and gets a next step. This article covers what it should track, where handyman jobs slip, which pipeline stages fit, what to automate first, how to handle repeat customers and how to choose one." },

  { kind: "h2", text: "What a handyman CRM should track" },
  { kind: "p", text: "A CRM (customer relationship management system) keeps one record per customer, with every call, form, text, email, photo and note attached, plus what happened last and what should happen next. Many handyman tools also do scheduling and invoicing. This article is about the front part: the request, the price, the booking and the customer who should come back, because that's where most of the work is won or lost." },
  { kind: "p", text: "A simple test: can you answer these four questions from your phone, in a driveway, in under a minute?" },
  { kind: "list", items: [
    [{ text: "Who is waiting for a reply?", bold: true }, " Every call, voicemail, form, text and email that no person has answered yet."],
    [{ text: "Which prices are still open?", bold: true }, " Sent, not accepted, not declined, with the date they went out."],
    [{ text: "What's on each customer's list?", bold: true }, " The items they asked for, the ones you priced and the ones they added on the day."],
    [{ text: "Where did your booked jobs come from?", bold: true }, " Website, Google, a marketplace, a property manager, a neighbor. Booked jobs, not just calls."],
  ] },
  { kind: "p", text: "If the system can't answer those, it's an address book with a monthly fee." },

  { kind: "h2", text: "Where handyman jobs get lost" },
  { kind: "h3", text: "Calls you can't take on a ladder" },
  { kind: "p", text: [
    "You're halfway through hanging a door, the phone rings and you let it ring. The caller doesn't know why. To them, nobody answered, so they try the next name on the list. An automatic text sent the moment a call is missed keeps the conversation open until you can ring back. How that works, and where it stops, is in ",
    { text: "missed call text back", href: "/missed-call-text-back/" },
    ".",
  ] },
  { kind: "h3", text: "Requests spread over five apps" },
  { kind: "p", text: "Texts on your personal phone, forms in an email inbox, messages in a marketplace app, a voicemail, a note on the back of a receipt. Each one is easy to answer. The trouble is remembering which ones you haven't. A CRM pulls them into one inbox and one list, so the question \"who's waiting?\" has one answer instead of five places to look." },
  { kind: "h3", text: "Lists that change after the price" },
  { kind: "p", text: "Handyman jobs grow. The customer who asked for a shelf adds a curtain rail, then asks if you can look at the fence. If the list lives in your head or across a text thread, the price, the time booked and the invoice stop matching. Keeping the list on the customer's record, item by item, means the next person who reads it (including you, three weeks later) sees what was agreed." },
  { kind: "h3", text: "Prices nobody chases" },
  { kind: "p", text: [
    "You send a price for the gutter, the door and the tap on Wednesday. The customer says \"looks good, I'll let you know\". Nothing happens. Most of those are not a no. They're a yes that got pushed behind work, school and dinner. Two or three short check-ins settle most of them. What to send and when is covered in ",
    { text: "quote follow-up", href: "/quote-follow-up/" },
    ".",
  ] },

  { kind: "h2", text: "Pipeline stages for small jobs" },
  { kind: "p", text: "A pipeline is the row of columns each request moves through. For handyman work it should be short, because the jobs are short. Seven stages are usually enough:" },
  { kind: "list", ordered: true, items: [
    [{ text: "New request.", bold: true }, " Arrived by any channel, no reply from a person yet."],
    [{ text: "Waiting on details.", bold: true }, " You asked for photos, measurements or the full list."],
    [{ text: "Price sent.", bold: true }, " A written price is with the customer, with the date it went out."],
    [{ text: "Booked.", bold: true }, " Date and time agreed, materials noted."],
    [{ text: "Done.", bold: true }, " Work finished, invoice sent."],
    [{ text: "Paid.", bold: true }, " Money in. This is where the review request starts."],
    [{ text: "Lost.", bold: true }, " Declined or gone quiet after the last follow-up, with a reason."],
  ] },
  { kind: "p", text: "Small jobs priced on the phone can skip \"Price sent\" and go straight to \"Booked\". That's fine. What matters is that nothing sits in \"New request\" overnight and nothing sits in \"Price sent\" without a follow-up scheduled." },
  { kind: "h3", text: "Record why jobs are lost" },
  { kind: "p", text: "A one-word reason (price, timing, went with someone else, no reply) takes two seconds to pick. After a few months it tells you something a guess can't: whether you're losing work on price, or on speed, or on silence." },
  { kind: "aside", tone: "tip", text: "Ask for photos in your first reply, every time. A photo of the gutter, the door frame or the leak usually lets you price the job without a site visit, and it turns \"can you take a look?\" into a price the customer can say yes to the same day." },

  { kind: "h2", text: "What to automate first" },
  { kind: "p", text: "Automation should take the repetitive messages off your hands, not replace the conversation. In order of how much time they save, these are the first four:" },
  { kind: "list", items: [
    [{ text: "An instant reply to every new request.", bold: true }, " Sent within a minute, by text where the customer gave a number: it confirms you got it, says when you'll reply properly and asks for photos. Why the first minutes matter: the customer has often asked others too."],
    [{ text: "A missed call text back.", bold: true }, " For the calls you can't take on the job."],
    [{ text: "Price follow-ups that stop on a reply.", bold: true }, " Two or three short messages over about ten days, which end the moment the customer answers."],
    [{ text: "A reminder the day before the job.", bold: true }, " With the time window and anything the customer needs to do, such as clearing the area or leaving a key."],
  ] },
  { kind: "p", text: "Here is an example of the first reply. Write it in your own words:" },
  { kind: "aside", text: "Hi Sam, thanks, got your message about the gutter and the door. I'm on a job until 4. Can you send a photo of each? I'll send you a price by tonight. Dan, Northside Handyman" },
  { kind: "p", text: "What not to automate: the price itself, anything after the customer has replied, and any message to someone who is unhappy. Those need a person reading and writing." },

  { kind: "h2", text: "Repeat customers and property managers" },
  { kind: "p", text: "Handyman businesses lean on repeat work more than most trades. The homeowner with a list every spring, the landlord with four rentals, the property manager with sixty doors and the realtor with a pre-sale punch list every month. A CRM should make those customers easier to serve, not just easier to find." },
  { kind: "h3", text: "One account, many addresses" },
  { kind: "p", text: "A property manager is one customer with many properties, and sometimes a different tenant to call at each one. Set it up as one company record with the properties underneath, and tag each job with its address. When the manager asks \"what did you do at Elm Street this year?\", the answer is one search away." },
  { kind: "h3", text: "Ask for the next list" },
  { kind: "p", text: [
    "A short message a few months after a job (\"anything on the list for spring?\") brings back customers who would otherwise search again. The CRM knows who you worked for and when, so the message goes to the right people at the right time. More on keeping customers for the next list is in ",
    { text: "handyman lead follow up", href: "/handyman-lead-follow-up/" },
    ".",
  ] },
  { kind: "h3", text: "Reviews after payment" },
  { kind: "p", text: [
    "The best moment to ask for a review is right after the job is paid, while the customer is happy and the fixed thing is in front of them. Moving a job to \"Paid\" can send that request automatically. Templates and timing are in ",
    { text: "review request text", href: "/review-request-text/" },
    ".",
  ] },

  { kind: "h2", text: "How to choose a handyman CRM" },
  { kind: "p", text: "There are many tools, and most handyman software lists look alike. Instead of comparing feature tables, test each one against your own week:" },
  { kind: "list", items: [
    [{ text: "Does every channel land in one inbox?", bold: true }, " Calls, texts, forms, email and, if you use them, marketplace messages."],
    [{ text: "Can you work it from your phone?", bold: true }, " Reply, move a card, add a photo and note a price in under a minute, with one hand."],
    [{ text: "Can it text from a business number?", bold: true }, " Customers reply to texts faster than to email, and your personal number stays yours."],
    [{ text: "Can it hold a list per job?", bold: true }, " Items, notes and photos on the record, not in a separate notes app."],
    [{ text: "Does it link companies to properties?", bold: true }, " If property managers or landlords are part of your work."],
    [{ text: "Can you see where booked jobs came from?", bold: true }, " By source, so you know which ads or listings pay for themselves. Count booked jobs, not just calls."],
  ] },
  { kind: "p", text: "Job management software (scheduling, invoicing, time tracking) and a CRM overlap. Some businesses run one tool for both. Others keep job software for the work and use a CRM for the front part: replies, prices and follow-up. Either works if the questions at the top of this article have one answer each." },
  { kind: "aside", tone: "important", text: "This is general guidance, not a recommendation for every business. Which tool fits depends on how many requests you get, who answers them, whether you work with property managers and what you already use for scheduling and invoicing. Texting customers automatically also has consent rules that vary by country and state, so check what applies to you before you turn it on." },
  { kind: "p", text: [
    "Many handyman businesses build this on GoHighLevel, because it combines the inbox, pipeline, texting and automations in one place. If you'd rather have it set up for you, that's what our ",
    { text: "GoHighLevel automation", href: "/services/gohighlevel-automation/" },
    " service covers.",
  ] },

  { kind: "h2", text: "FAQ" },
  { kind: "h3", text: "Do I need a CRM if I work alone?" },
  { kind: "p", text: "Often more than a bigger business does, because you're on the job when requests arrive. The CRM answers first, keeps the list and reminds you who to chase. The test is the four questions near the top of this article: if you can answer them today without one, you may not need it yet." },
  { kind: "h3", text: "Should the first reply include a price?" },
  { kind: "p", text: "Usually not. It should confirm you got the request, say when the price will arrive and ask for photos. A wrong price sent in a hurry causes more trouble than a short wait." },
  { kind: "h3", text: "How many times should I follow up a price?" },
  { kind: "p", text: "Two or three short messages over about ten days is a reasonable start. Stop as soon as the customer replies, and move the job to \"Lost\" with a reason if they never do." },
  { kind: "h3", text: "Can a CRM handle jobs from marketplaces?" },
  { kind: "p", text: [
    "Some marketplaces can forward requests by email or connect directly, and some can't. Where they can, the request should land in the same inbox and pipeline as the rest. Speed matters most there, because the customer has usually contacted several pros at once.",
  ] },
  { kind: "h3", text: "How long does setup take?" },
  { kind: "p", text: [
    "The basics (one inbox, the pipeline, an instant reply and a missed call text back) can run within days. Follow-ups and review requests come next, once the stages match how you actually work. If you want to talk it through, ",
    { text: "get in touch", href: "/contact-us/" },
    ".",
  ] },
];

export const handymanCrm: Post = {
  slug: "handyman-crm",
  title: "Handyman CRM: Track Every Request, Price and Repeat Job",
  description:
    "What a handyman CRM should track: missed calls on the job, requests in five apps, prices nobody chases, growing lists, and property managers who come back.",
  lede: "Every request, list and price in one place, so no small job slips away.",
  category: "CRM",
  published: "2026-12-18",
  // `alt` vacio como en el resto: la imagen va pegada al titular.
  image: {
    src: "/blog/handyman-crm.png",
    width: 1600,
    height: 900,
    alt: "",
  },
  body,
};
