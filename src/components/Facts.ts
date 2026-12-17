import { h } from "../h";

const LABELS: Array<[string, string]> = [
  ["Course", "Composition: Literature of the American South"],
  ["Quarter", "Autumn 2026"],
];

export function Facts() {
  return h.jsxs("section", {
    className: "section facts",
    id: "about",
    "data-tone": "light",
    "data-snap": true,
    "data-scroll": true,
    children: [
      h.jsxs("div", { className: "facts__labels", children: [
        h.jsx("h2", { children: "Introduction" }),
        ...LABELS.map(([term, value]) =>
          h.jsxs("dl", { className: "facts__pair", children: [
            h.jsx("dt", { children: term }),
            h.jsx("dd", { children: value }),
          ] }),
        ),
      ] }),

      h.jsxs("div", { className: "facts__column", children: [
        h.jsx("p", { className: "facts__body", children: "This portfolio collects three essays from Composition: Literature of the American South and prints each one twice, in the submitted draft and in my revision. Each revised essay is followed by the draft it replaces and by a reflection on what changed and why. The question that repeats across all six assignments is who gets to define the South by reading a body, and what that reading costs the person being read." }),

        h.jsx("p", { className: "facts__body", children: "The revisions show what I learned in the four course outcomes. Rhetorical awareness mattered most in the film essay, where I had to explain how a 1994 movie turns a spoken threat from the novel into a cut the audience watches on Lestat's face. Inquiry and research shaped the major essay, where I used Cook, Yaeger, and Hale as arguments to test and disagree with instead of background to summarize. Argumentation changed when I started making claims a reader could dispute, and revision taught me to answer the objections those claims invite inside the essay rather than only in a reflection." }),

        h.jsxs("p", { className: "facts__body", children: [
          "The showcase pieces are \u201CThe corpse explains the words,\u201D a short reading of Addie Bundren's chapter in ",
          h.jsx("em", { children: "As I Lay Dying" }),
          "; \u201CProof on the skin,\u201D an argument about the cut in the 1994 film of ",
          h.jsx("em", { children: "Interview with the Vampire" }),
          "; and \u201CWho gets to read the body,\u201D the major essay on Faulkner and O'Connor. I put the two short essays first because each tests a method on one piece of evidence before the major essay applies it to three texts. What I want a reader to notice is how often the evidence is a body that someone else describes, prices, or dismisses, and how my revisions make the reader take part in that judgment.",
        ] }),

        h.jsx("p", { className: "facts__body", children: "The photograph shows a corner of the house Walker Evans photographed in Hale County, Alabama, in 1936. The house returns later in the portfolio as the image for the major essay. Evans inventoried a house; this portfolio inventories six assignments." }),
      ] }),

      h.jsxs("figure", { className: "facts__figure", "data-reveal": true, children: [
        h.jsx("img", {
          src: "img/kitchen-corner-bud-fields.jpg",
          alt: "A corner of a tenant kitchen: a stove, a table, a window, tins on a shelf.",
          width: 1200,
          height: 900,
        }),
        h.jsx("figcaption", { children: "Corner of the kitchen in the Bud Fields house, Hale County, Alabama, 1936. Walker Evans, Library of Congress, public domain. Evans inventoried a house; this portfolio inventories six assignments." }),
      ] }),
    ],
  });
}
