import type { Post } from "@/lib/posts";

/**
 * Articulo nuevo del agente de contenido (noviembre de 2026). Palabra clave:
 * "fencing lead follow up". La pagina de 811 se comprobo el dia de
 * publicacion; no se cita ninguna cifra.
 */
const body: Post["body"] = [
  { kind: "p", text: "It's a Sunday evening in March. A family has just moved into a house with a big back yard and a dog that has already found the gap under the old chain link. They want a six foot privacy fence along the back and one side, with a gate wide enough for the mower. They send a quote request to three fence companies from their phones and go back to unpacking. On Monday, the company that replies first with a time to walk the property line is the one that gets in the yard. The others may still be returning calls on Wednesday." },
  { kind: "p", text: "Fencing follow-up has its own problems. Jobs wait on things the installer doesn't control: a survey, an HOA approval, a utility locate, a neighbor who has to agree. Demand bunches up in spring, when everyone wants the fence before summer. And a quote for a few hundred feet of fence is easy to compare on price alone. This article covers how a fence company can reply first, book the site visit, keep a lead warm through the waiting, chase the quote and get ready for the spring rush." },

  { kind: "h2", text: "What fencing leads look like" },
  { kind: "p", text: "Most fence leads fit a few patterns. Spotting which one you're looking at from the first message tells you what to ask and how fast it needs to move." },
  { kind: "list", items: [
    [{ text: "The new homeowner.", bold: true }, " Just moved in, wants privacy or a safe yard for kids or a dog. Often has a rough budget and a vague idea of the material."],
    [{ text: "The pool owner.", bold: true }, " Needs a barrier around a new or existing pool, usually with a deadline set by the pool build or an inspection."],
    [{ text: "The repair after a storm.", bold: true }, " Panels down, posts snapped, sometimes a tree on the line. Urgent, and sometimes an insurer is involved."],
    [{ text: "The shared fence.", bold: true }, " Two neighbors splitting the cost of a boundary fence. Slower, because two households have to agree."],
    [{ text: "The HOA or commercial job.", bold: true }, " Approvals, specs and paperwork before anything is dug. Long, but often bigger."],
  ] },
  { kind: "p", text: "A single \"thanks for reaching out\" reply fits none of them. The storm repair wants to know when you can come, the pool owner wants to know you can meet the inspection, and the shared fence needs both neighbors in the conversation." },

  { kind: "h2", text: "Reply before the next fence company" },
  { kind: "p", text: [
    "A homeowner who sends three quote requests usually books the first company that answers with something useful. The general case for replying fast is in ",
    { text: "speed to lead", href: "/speed-to-lead/" },
    ". For fencing, the first reply doesn't need a price. It needs to show someone read the request and to collect what you need before the site visit.",
  ] },
  { kind: "h3", text: "Ask for the facts that change the price" },
  { kind: "p", text: "An automatic reply sent within a minute, by text and email, can ask four things: roughly how many feet of fence and where, the material and height they have in mind, how many gates, and whether there's an HOA or a deadline. Ask for a photo of the yard from the back door too. Whoever reads the answers in the morning knows whether this is a short run of chain link or a long privacy fence on a slope." },
  { kind: "aside", text: "Hi Dana, it's Luis from Ridgeline Fence. Thanks for the request for the back and side fence. To price it properly we'll walk the line with you. Could you send a photo of the yard and tell us if you're in an HOA? We'll text you two visit times tomorrow morning." },
  { kind: "h3", text: "Don't let calls from the yard go unanswered" },
  { kind: "p", text: [
    "Fence crews spend the day setting posts and running an auger, which is not when anyone answers a phone. A ",
    { text: "missed call text back", href: "/missed-call-text-back/" },
    " sends a message within a minute saying the crew is on a job and when someone will call back. Give a time you can keep. \"Before 5pm\" is a promise; \"right away\" usually isn't.",
  ] },

  { kind: "h2", text: "Book the site visit with the facts" },
  { kind: "p", text: "In fencing, the sale usually gets real in the yard. Until someone has walked the line, checked the slope, seen where the gate goes and spotted the tree roots, every quote is a guess. The company that does the walk is the company that knows the job." },
  { kind: "p", text: "So the first conversation should end in a booked visit with a date and a time window. Offer two specific slots instead of asking when suits them. If both neighbors are paying for a shared fence, ask for a time when both can be there, or you'll do the walk twice." },
  { kind: "aside", tone: "tip", text: "Before the visit, ask whether the homeowner has a property survey or a plat showing the lot lines, and ask them to have it ready. A fence built on the wrong side of the line is the kind of problem nobody wants, and knowing early whether a survey exists changes the timeline you quote." },
  { kind: "h3", text: "Remind them, and say what to prepare" },
  { kind: "p", text: "A text the day before and an hour before the visit gives the homeowner a chance to move it instead of not being home. It can also remind them to unlock the side gate, keep the dog inside and have the survey or HOA rules to hand." },

  { kind: "h2", text: "Follow up through HOA and permit waits" },
  { kind: "p", text: "A lot of fence jobs don't stall because the customer lost interest. They stall because they're waiting: for the HOA board to meet, for a permit, for a survey, for the neighbor to agree. If nobody keeps in touch during that wait, the customer may feel the company forgot them, and the job can drift to whoever calls next." },
  { kind: "h3", text: "Give the wait a stage of its own" },
  { kind: "p", text: "In the CRM, a quote that's waiting on an approval shouldn't sit in the same column as a quote nobody has answered. Give it its own stage, \"Waiting on HOA\" or \"Waiting on permit\", with a date to check in. Then the follow-up asks about the approval, not about the price, which is the right question at that point." },
  { kind: "aside", text: "Hi Dana, it's Luis from Ridgeline. Just checking whether the HOA has come back on the fence plans. If they asked for anything, like a different height or color, send it over and we'll update the drawing. We're holding a slot for early April." },
  { kind: "h3", text: "Plan the dig around the utility locate" },
  { kind: "p", text: [
    "Every fence job means digging post holes, so the install date also depends on the utility locate. The national ",
    { text: "811 before-you-dig service", href: "https://811beforeyoudig.com/" },
    " is free and says to contact it a few business days before any digging, and it names installing fences as one of the projects that needs it. Telling the customer about that step when you book the install, and why, means a short wait reads as care rather than delay.",
  ] },

  { kind: "h2", text: "Chase the quote without nagging" },
  { kind: "p", text: "Fence quotes often end in silence rather than a no. The customer is waiting for another price, a partner's opinion or a tax refund. Silence isn't a decision, and a short, useful follow-up often gets the answer. For most fence quotes, three messages over about two weeks are enough:" },
  { kind: "list", ordered: true, items: [
    [{ text: "Two days after the quote:", bold: true }, " check it arrived and offer to go through it, especially the gate, the slope and the old fence removal."],
    [{ text: "About a week later:", bold: true }, " something useful. An install week that's still open, a second option in a different material, or a note on how long the chosen material takes to arrive."],
    [{ text: "About two weeks later:", bold: true }, " a direct question. Still going ahead, or should the quote be closed? A clear no frees the slot for someone else."],
  ] },
  { kind: "p", text: [
    "Wording for each of those is in ",
    { text: "estimate follow up texts", href: "/estimate-follow-up-text/" },
    ". The sequence should stop by itself as soon as the customer replies, books or says no.",
  ] },
  { kind: "h3", text: "Make the quote hard to undercut" },
  { kind: "p", text: "A single price per foot is easy to beat on paper with a quote that leaves things out. A fence quote that spells out the material and height, the number and width of gates, post spacing and how posts are set, old fence removal and haul away, how slopes are handled, and who deals with the HOA paperwork is harder to beat with a cheaper number. It also gives the follow-up something to talk about besides \"just checking in\"." },

  { kind: "h2", text: "Plan for the spring rush" },
  { kind: "p", text: "Fence demand bunches up when the weather turns warm. That's when replies slow down, because the same people who answer the phone are out building fence. It's also when a missed request costs the most, because the homeowner can find someone else the same afternoon." },
  { kind: "p", text: "The time to set up the automatic reply, the reminders and the follow-up sequence is before the rush, not during it. Winter is also a good time to message last year's quotes that never closed. A short note saying spring install slots are opening can bring back customers who simply ran out of time." },
  { kind: "h3", text: "Ask for the review when the gate closes" },
  { kind: "p", text: [
    "The best moment to ask for a review is the day the fence is finished, when the customer is standing in a yard that looks different. A short text with a direct link, sent when the job is marked complete, works better than a request weeks later. The details are in ",
    { text: "how to get more Google reviews", href: "/how-to-get-more-google-reviews/" },
    ". Fences also lead to more work: a gate opener, a second side, a neighbor who asks who built it. Note it in the CRM with a date so it isn't left to memory.",
  ] },
  { kind: "p", text: [
    "None of this needs special software, but it does need one place where every request, visit, approval, quote and reminder lives. Most of it can be set up in a CRM with automations, such as the ",
    { text: "GoHighLevel setups emmvi builds", href: "/services/gohighlevel-automation/" },
    ", or handled with a shared inbox and a calendar if you only get a few leads a week.",
  ] },
  { kind: "aside", tone: "important", text: "This is general guidance, not a recommendation for every business. How fast you can reply, how many follow-ups make sense and which tools to use depend on your crews, your area and how many leads you get. Check the rules on texting customers where you work, since consent requirements vary by state and country, and follow your local rules on permits, surveys and utility locates." },

  { kind: "h2", text: "FAQ" },
  { kind: "h3", text: "How fast should a fence company reply to a lead?" },
  { kind: "p", text: "Within minutes for the first reply, which can be automatic and ask about length, material, gates and any HOA. A person should follow up by the next working morning with visit times, as long as the first reply says when." },
  { kind: "h3", text: "Should I give a price before the site visit?" },
  { kind: "p", text: "A rough range per foot can help if the customer asks, but say clearly that slopes, gates, removal and ground conditions change it. The firm price comes after the walk." },
  { kind: "h3", text: "What if the job is waiting on the HOA?" },
  { kind: "p", text: "Move it to a separate stage with a check-in date, and ask about the approval rather than the price. Offer to update the drawing if the HOA asks for changes." },
  { kind: "h3", text: "How many times should I follow up on a fence quote?" },
  { kind: "p", text: [
    "Two or three times over about two weeks, each with a reason, and stop as soon as the customer answers. If you'd like the replies, reminders and follow-ups set up for your fence company, ",
    { text: "talk to emmvi", href: "/contact-us/" },
    ".",
  ] },
];

export const fencingLeadFollowUp: Post = {
  slug: "fencing-lead-follow-up",
  title: "Fencing Lead Follow Up: From Quote Request to Install",
  description: "How a fence company can follow up on leads: a reply in minutes, a booked site visit, check-ins through HOA waits, and a quote chased without nagging.",
  lede: "Site visits, HOA waits and quotes that go quiet. How to reply first and get the job.",
  category: "Lead Generation",
  published: "2026-11-30",
  // `alt` vacio como en el resto: la imagen va pegada al titular.
  image: {
    src: "/blog/fencing-lead-follow-up.png",
    width: 1600,
    height: 900,
    alt: "",
  },
  body,
};
