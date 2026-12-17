import { h } from "../h";
import { SUBMITTED } from "../data";

function Blocks({ blocks }: { blocks: { kind: string; text: string }[] }) {
  return h.jsx(h.Fragment, {
    children: blocks.map((o, l) =>
      h.jsx(
        "p",
        {
          className: o.kind === "added" ? "added-mark" : o.kind === "list" ? "list-item" : undefined,
          children: o.text,
        },
        l,
      ),
    ),
  });
}

export function Piece({ piece: e }) {
  const pairs = e.blocks
    .filter((o) => o.kind === "added")
    .map((o) => {
      const idx = e.blocks.indexOf(o);
      const prev = [...e.blocks.slice(0, idx)].reverse().find((s) => s.kind === "p" || s.kind === "list");
      return { block: o, before: prev };
    });
  const label = e.meta.slice(0, 2).join(", ") + ", revised";
  const sub = SUBMITTED[e.id];

  return h.jsxs("article", {
    className: "piece",
    id: e.id,
    "data-tone": "light",
    "data-snap": true,
    "data-scroll": true,
    children: [
      h.jsxs("header", {
        className: "piece__head",
        "data-reveal": true,
        children: [h.jsx("h2", { children: e.heading }), h.jsx("p", { className: "piece__meta", children: label })],
      }),
      h.jsx("p", { className: "piece__thesis", "data-reveal": true, children: e.thesis }),
      h.jsx("div", { className: "essay", "data-reveal": true, children: h.jsx(Blocks, { blocks: e.blocks }) }),
      pairs.length
        ? h.jsxs("section", {
            className: "changes",
            children: [
              h.jsx("p", { className: "rule-title", children: "Revision" }),
              h.jsx("p", { className: "changes__note", children: e.addedNote }),
              pairs.map(({ block: o, before: l }, i) =>
                h.jsxs(
                  "div",
                  {
                    className: "pair",
                    children: [
                      h.jsxs("div", {
                        className: "pair__side",
                        children: [
                          h.jsx("p", { className: "pair__label", children: "Original" }),
                          h.jsx("p", {
                            className: "pair__before",
                            "data-reveal": true,
                            children: l ? l.text : "This paragraph opens the submitted essay.",
                          }),
                        ],
                      }),
                      h.jsxs("div", {
                        className: "pair__side pair__side--after",
                        children: [
                          h.jsx("p", { className: "pair__label", children: "Revised" }),
                          h.jsx("p", {
                            className: "pair__after",
                            "data-reveal": true,
                            style: { "--d": "80ms" },
                            children: o.text,
                          }),
                        ],
                      }),
                    ],
                  },
                  i,
                ),
              ),
            ],
          })
        : null,
      e.cites.length
        ? h.jsxs("section", {
            className: "works",
            children: [
              h.jsx("p", { className: "rule-title", children: "Works cited" }),
              h.jsx("ol", {
                children: e.cites.map((o) =>
                  h.jsx("li", { "data-reveal": true, children: o }, o.slice(0, 40)),
                ),
              }),
            ],
          })
        : null,
      h.jsxs("div", {
        className: "reflection",
        children: [
          h.jsx("p", { className: "reflection__label", children: "Critical reflection" }),
          h.jsx("div", {
            className: "reflection__body",
            "data-reveal": true,
            children: e.reflections.map((o, k) =>
              h.jsx("p", { style: { "--d": k * 70 + "ms" }, children: o }, o.slice(0, 24)),
            ),
          }),
        ],
      }),
      sub
        ? h.jsxs("section", {
            className: "submitted",
            children: [
              h.jsx("p", { className: "rule-title", children: "As submitted" }),
              h.jsx("h3", { className: "submitted__title", children: sub.title }),
              h.jsx("div", { className: "essay", children: h.jsx(Blocks, { blocks: sub.blocks }) }),
              e.cites.length
                ? h.jsxs("section", {
                    className: "works",
                    children: [
                      h.jsx("p", { className: "rule-title", children: "Works cited" }),
                      h.jsx("ol", { children: e.cites.map((o) => h.jsx("li", { children: o }, "sub-" + o.slice(0, 30))) }),
                    ],
                  })
                : null,
            ],
          })
        : null,
    ],
  });
}
