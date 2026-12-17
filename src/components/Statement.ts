import { h } from "../h";

const PARAS = [
  "At the start of this quarter I treated a draft as something to finish. I would find a pattern in a text, line up three examples, and call the pattern an argument. The three pieces in this portfolio show me learning a slower habit: staying with a claim long enough to see who pays for it. In the major essay I once wanted to end by praising the reader for reading better. Grace Hale's account of how the category of poor white was built made that ending look sentimental, so I added a paragraph arguing that the reader is trained on the same small, accurate readings that fail the characters. I did not want to write it, since the claim about the reader describes an effect no single quotation can prove. Keeping it made the essay harder to defend and more honest.",
  "Reading as a writer changed how I handle evidence. In the film essay my submitted draft ended with a verdict on the adaptation's cleverness. The revision asks instead what the film requires an audience to accept, which meant watching the scene as a series of choices about power and noticing how long the camera stays on a wound. With O'Connor, I stopped treating the grandmother's talk about a \u201Clady\u201D as local color and started asking what her words ask a listener to believe about class. Rhetorical awareness, for me, is now a question I bring to every text: who is being addressed, and what does that address make easy to believe?",
  "Working as a researcher on the major essay changed my idea of what an argument is. Cook's history of the poor white type, Yaeger's account of a shared grotesque body, and Hale's study of whiteness each explained a piece of the pattern, and none of them agreed with the others or with my first reading. As a critical thinker I had to decide where my claim could be wrong. In peer review, Jerry Li wrote that the role of the reader only became clear in my conclusion and asked how the reader judges the characters. I added a paragraph after the parrot-shirt scene to put that judgment inside the argument. The new paragraph says the story gives readers more information than the grandmother has, then asks whether that makes them better readers. It does not, because the habit of sorting people by signs is exactly what the story exposes. That response to feedback gave me a place to use the course's language about rhetorical situations without sounding as if I were reciting definitions.",
  "Revision is the outcome I can point to most clearly. In the film essay I cut an opening paragraph about the director's fidelity and added a paragraph that answers the obvious objection: dialogue is expensive, and a cut throat is what an audience paid for. Answering it made me name the evidence against my reading, which is the wound closing on camera. In the Addie essay I added the jar paragraph as a hinge and a closing paragraph about what the chapter asks a reader to do. My strongest habit is close reading; my weakest is over-explaining a reading after I have made it. The submitted film essay repeats points that its revision moves past faster, especially in the opening pages. In the next draft I want to trust a quotation and a short sentence more often, and to cut the paragraph that tells a reader what I have just shown.",
  "These habits are already carrying over into my other classes, and I will need them in future courses, my major, and work outside a classroom. When I read a secondary source now, I ask what it counts as evidence and what it leaves outside the frame. When I write a lab report or a memo, I try to state plainly what my claim asks a reader to accept. The stakes here are larger than a grade. The essays are about people whose bodies are read by others for signs of class, race, and trustworthiness, and those readings can turn into a way of dismissing them. Learning to notice when a description becomes a verdict does not make me immune to the habit, but it gives me a reason to ask who is describing whom and what the description leaves out. I want to keep writing with that question close.",
];

export function Statement() {
  return h.jsxs("section", {
    className: "statement",
    id: "reflection",
    "data-tone": "light",
    "data-snap": true,
    "data-scroll": true,
    children: [
      h.jsx("h2", { "data-reveal": true, children: "Final reflection" }),
      h.jsx("div", {
        className: "statement__body",
        "data-reveal": true,
        children: PARAS.map((p, i) => h.jsx("p", { children: p }, i)),
      }),
    ],
  });
}
