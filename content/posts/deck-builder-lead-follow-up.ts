import type { Post } from "@/lib/posts";

/**
 * Articulo nuevo del agente de contenido (diciembre de 2026). Palabra clave:
 * "deck builder lead follow up". La pagina de 811 se comprobo el dia de
 * publicacion; no se cita ninguna cifra.
 */
const body: Post["body"] = [
  { kind: "p", text: "It's 9pm on a Tuesday in February. A couple has spent the evening looking at photos of composite decks and decided this is the year they replace the soft, gray boards behind the kitchen. They fill in a quote request on three deck builders' websites: about 300 square feet, stairs down to the lawn, maybe a railing with cable infill. By the weekend, one builder has measured the old frame and booked a design meeting. The other two are still leaving voicemails." },
  { kind: "p", text: "Deck leads move slowly and then all at once. The homeowner researches for weeks, the decision often waits on a design, a material choice, a permit and a partner's opinion, and then everyone wants the deck built before the first warm weekend. Here is how a deck builder can reply first, design, wait and chase without losing the job." },

  { kind: "h2", text: "What deck leads look like" },
  { kind: "p", text: "Most deck requests fall into a few groups. Spotting which one you have from the first message tells you what to ask and how quickly it needs to move." },
  { kind: "list", items: [
    [{ text: "The replacement.", bold: true }, " An old wood deck with soft boards or a wobbly railing. The homeowner knows roughly what they want and may be worried about safety, which makes it more urgent."],
    [{ text: "The new build.", bold: true }, " A new house or a bare patio door. More open questions: size, height, shape and stairs."],
    [{ text: "The resurface.", bold: true }, " The frame is sound but the boards are not. Often a question about switching from wood to composite."],
    [{ text: "The add-on.", bold: true }, " A pergola, a cover, new stairs, lighting or a railing upgrade on an existing deck. Smaller, but often a way in."],
    [{ text: "The dreamer.", bold: true }, " Collecting ideas for next year with no budget yet. Worth keeping, but not worth a site visit this week."],
  ] },
  { kind: "p", text: "One generic \"thanks for reaching out\" fits none of them. The replacement wants to know when you can look at it, the new build wants to know how design works, and the dreamer wants something to read, not a sales call." },

  { kind: "h2", text: "Reply before the next deck builder" },
  { kind: "p", text: [
    "A homeowner who sends several quote requests tends to talk seriously with whoever answers first with something useful. The general case for replying fast is in ",
    { text: "speed to lead", href: "/speed-to-lead/" },
    ". For a deck builder, the first reply doesn't need a price. It needs to show that someone read the request, and it should gather what you need before you drive out.",
  ] },
  { kind: "h3", text: "Ask the questions that shape the quote" },
  { kind: "p", text: "An automatic reply sent within a minute, by text and email, can ask a handful of things: rough size, how high the deck sits off the ground, wood or composite (or not sure yet), stairs and railings, and when they'd like it built. Ask for two photos too: one of the space from the back door and one of the old deck or the ground underneath. Whoever reads the answers in the morning can tell a ground-level resurface from a second-story deck on a slope." },
  { kind: "aside", text: "Hi Megan, it's Chris from Northfield Decks. Thanks for the request for the new composite deck. To price it properly we'll measure on site. Could you send a photo of the space from the back door and one of the old deck? We'll text you two visit times tomorrow morning." },
  { kind: "h3", text: "Answer the calls you miss on site" },
  { kind: "p", text: [
    "Deck crews spend the day framing, not answering phones. A ",
    { text: "missed call text back", href: "/missed-call-text-back/" },
    " sends a message within a minute saying the crew is on a job and when someone will call back. Give a time you can keep. \"Before 5pm\" is a promise; \"right away\" usually isn't.",
  ] },

  { kind: "h2", text: "Turn the site visit into a design" },
  { kind: "p", text: "Few homeowners can picture a deck from a line on a quote. What sells it is seeing it: a sketch or a simple 3D drawing with the stairs where they'll actually walk, the board color they picked and the railing they liked. So the site visit isn't the end of the sales process. It's where you collect what the design needs." },
  { kind: "p", text: "End the first conversation with a booked visit: two specific slots rather than \"when suits you\". If two people will decide, ask for a time when both can be there. A reminder text the day before cuts the visits where nobody is home." },
  { kind: "aside", tone: "tip", text: "Bring board and railing samples to the visit and leave them with the customer. A sample sitting on the kitchen table for a week keeps the project in front of them, and it gives your follow-up a natural question: which color are they leaning towards?" },
  { kind: "h3", text: "Send the design with a date to talk" },
  { kind: "p", text: "Don't just email the design and wait. Send it with a short call or meeting already booked to go through it. Most changes happen in that conversation (a bigger landing, a different stair direction, one fewer step) and each one moves the customer from \"thinking about it\" to \"this is our deck\"." },

  { kind: "h2", text: "Keep in touch through permit waits" },
  { kind: "p", text: "Many deck jobs stall after the customer says yes. Decks often need a building permit, and some need HOA approval as well, so there can be weeks between a signed quote and the first footing. If nobody keeps in touch, the customer starts to wonder whether they picked the right company, and a lead that felt won can still go cold." },
  { kind: "h3", text: "Give the wait its own stage" },
  { kind: "p", text: "In the CRM, a job waiting on a permit shouldn't sit in the same column as a quote nobody has answered. Give it a stage of its own, \"Permit submitted\" or \"Waiting on HOA\", with a date to check in. Then the follow-up talks about the permit, not the price, which is the right subject at that point." },
  { kind: "aside", text: "Hi Megan, it's Chris from Northfield. Quick update: the permit for your deck was submitted on Monday and we're waiting on the review. Nothing needed from you for now. We'll text as soon as it's back so we can lock in the build week." },
  { kind: "h3", text: "Explain the dig before you dig" },
  { kind: "p", text: [
    "Deck footings mean digging, so the build date also depends on the utility locate. The national ",
    { text: "811 before-you-dig service", href: "https://811beforeyoudig.com/" },
    " is free and says to contact it a few business days before any digging, however shallow. Telling the customer about that step when you schedule the build, and why it matters, turns a short wait into a sign of care rather than a delay.",
  ] },

  { kind: "h2", text: "Chase the quote without nagging" },
  { kind: "p", text: "Deck quotes often end in silence rather than a no. The customer is waiting for another price, a design tweak, a financing answer or a tax refund. Silence isn't a decision, and a short, useful follow-up often gets the answer. For most deck quotes, three messages over about two weeks are enough:" },
  { kind: "list", ordered: true, items: [
    [{ text: "Two days after the quote:", bold: true }, " check it arrived and offer to go through it, especially the stairs, the railing and what happens to the old deck."],
    [{ text: "About a week later:", bold: true }, " something useful. A build week that's still open, the same design in a second material, or a note on how long the chosen boards take to arrive."],
    [{ text: "About two weeks later:", bold: true }, " a direct question. Still going ahead, or should the quote be closed? A clear no frees the slot for someone else."],
  ] },
  { kind: "p", text: [
    "More on timing and wording is in ",
    { text: "quote follow up", href: "/quote-follow-up/" },
    ". The sequence should stop by itself as soon as the customer replies, books or says no.",
  ] },
  { kind: "h3", text: "Make the quote hard to undercut" },
  { kind: "p", text: "A single price per square foot is easy to beat with a quote that leaves things out. A deck quote that spells out the size and height, the framing and footings, the board and railing products, stairs and landings, removal of the old deck, who handles the permit and when the build can start is much harder to beat with a cheaper number." },

  { kind: "h2", text: "Fill the calendar before spring" },
  { kind: "p", text: "Deck demand bunches up as the weather warms, and the same people who answer the phone are out building. That's when replies slow down, and when a missed request costs the most, because the homeowner can find someone else that afternoon." },
  { kind: "p", text: "So set up the automatic reply, the visit reminders and the follow-up sequence in winter, not in May. Winter is also the time to message last year's quotes that never closed and the dreamers who asked for ideas. A short note saying spring build slots are opening, and how far ahead designs and permits need to start, can bring back customers who simply ran out of time." },
  { kind: "h3", text: "Ask for the review on the new deck" },
  { kind: "p", text: [
    "The best moment to ask for a review is the day the deck is finished, when the customer is standing on it. A short text with a direct link, sent when the job is marked complete, works better than a request weeks later. The details are in ",
    { text: "how to get more Google reviews", href: "/how-to-get-more-google-reviews/" },
    ". Decks also lead to more work, such as lighting or a pergola: note it in the CRM with a date.",
  ] },
  { kind: "p", text: [
    "None of this needs special software, but it does need one place where every request, visit, design, permit, quote and reminder lives. Most of it can be set up in a CRM with automations, such as the ",
    { text: "GoHighLevel setups emmvi builds", href: "/services/gohighlevel-automation/" },
    ", or handled with a shared inbox and a calendar if you only get a few leads a week.",
  ] },
  { kind: "aside", tone: "important", text: "This is general guidance, not a recommendation for every business. How fast you can reply, how many follow-ups make sense and which tools to use depend on your crews, your area and how many leads you get. Check the rules on texting customers where you work, since consent requirements vary by state and country, and follow your local rules on permits, HOAs and utility locates." },

  { kind: "h2", text: "FAQ" },
  { kind: "h3", text: "How fast should a deck builder reply to a lead?" },
  { kind: "p", text: "Within minutes for the first reply, which can be automatic and ask about size, height, material and timing. A person should follow up by the next working morning with visit times, as long as the first reply says when." },
  { kind: "h3", text: "Should I give a price before the site visit?" },
  { kind: "p", text: "A rough range per square foot can help if the customer asks, but say clearly that height, stairs, railings, footings and material change it. The firm price comes after the measure and the design." },
  { kind: "h3", text: "What should I do with leads planning for next year?" },
  { kind: "p", text: "Keep them in the CRM with a note on what they want and a date to get back in touch, usually late winter. Send them something useful in the meantime, such as material options, rather than repeated sales messages." },
  { kind: "h3", text: "How many times should I follow up on a deck quote?" },
  { kind: "p", text: [
    "Two or three times over about two weeks, each with a reason, and stop as soon as the customer answers. If you'd like the replies, reminders and follow-ups set up for your deck business, ",
    { text: "talk to emmvi", href: "/contact-us/" },
    ".",
  ] },
];

export const deckBuilderLeadFollow: Post = {
  slug: "deck-builder-lead-follow-up",
  title: "Deck Builder Lead Follow Up: From Request to Build",
  description: "How a deck builder can follow up on leads: a reply in minutes, a site visit that becomes a design, check-ins through permit waits, and quotes chased.",
  lede: "Designs, permits and quotes that go quiet. How to reply first and book the build.",
  category: "Lead Generation",
  published: "2026-12-01",
  // `alt` vacio como en el resto: la imagen va pegada al titular.
  image: {
    src: "/blog/deck-builder-lead-follow-up.png",
    width: 1600,
    height: 900,
    alt: "",
  },
  body,
};
