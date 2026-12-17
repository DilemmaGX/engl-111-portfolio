import { h } from "../h";
import { ROWS as Ys } from "../data";
import { OTHER } from "../other";

const ORDER = ["sa2", "sa3", "ma1", "inclass"];

export function Compendium() {
  const revised = Ys.filter((r) => r.status === "revised");
  const rest = Ys.filter((r) => r.status !== "revised");

  const row = ({ row: r, i = 0 }: { row: (typeof Ys)[number]; i?: number }) =>
    h.jsxs("div", {
      className: "table__row",
      "data-reveal": true,
      style: { "--d": (i % 6) * 45 + "ms" },
      children: [
        h.jsx("div", { className: "table__col table__col--time", children: r.when }),
        h.jsx("div", { className: "table__col table__col--title", children: r.title }),
        h.jsx("div", { className: "table__col table__col--kind", children: r.kind }),
        h.jsx("div", {
          className: "table__col table__col--state",
          children:
            r.status === "revised"
              ? h.jsx("span", { className: "revised-mark", children: "revised" })
              : "as submitted",
        }),
      ],
    });

  return h.jsxs("section", {
    className: "compendium",
    id: "compendium",
    "data-tone": "light",
    "data-snap": true,
    "data-scroll": true,
    children: [
      h.jsxs("div", {
        className: "compendium__top",
        children: [
          h.jsx("h2", { "data-reveal": true, children: "Compendium" }),
          h.jsxs("p", {
            className: "compendium__pdfs",
            children: [
              h.jsxs("a", {
                href: "originals/portfolio.pdf",
                target: "_blank",
                rel: "noopener",
                children: [
                  "Download PDF",
                  h.jsx("span", { className: "compendium__pdfs-arrow", "aria-hidden": true, children: " \u2197" }),
                ],
              }),
            ],
          }),
        ],
      }),
      h.jsxs("div", {
        className: "table",
        children: [
          h.jsx("h3", { className: "table__group", children: "Revised" }),
          revised.map((r, i) => h.jsx(row, { row: r, i }, r.title)),
          h.jsx("h3", { className: "table__group", children: "Other assignments" }),
          rest.map((r, i) => h.jsx(row, { row: r, i }, r.title)),
        ],
      }),
      h.jsxs("div", {
        className: "compendium__texts",
        children: ORDER.map((id) => {
          const other = OTHER[id];
          const meta = {
            sa2: { label: "Short Assignment 2", title: "Memory, History & Perspective" },
            sa3: { label: "Short Assignment 3", title: "Part 1: Research Question" },
            ma1: { label: "Major Assignment 1", title: "Who and what to believe" },
            inclass: { label: "In-class writing", title: "The Southern Imaginary" },
          }[id];
          return h.jsxs("article", {
            className: "other",
            id: "other-" + id,
            children: [
              h.jsx("p", { className: "other__kind", children: meta.label }),
              h.jsx("h3", { className: "other__title", children: meta.title }),
              other.title !== meta.title
                ? h.jsx("p", { className: "other__essay-title", children: other.title })
                : null,
              other.blocks
                .filter((b) => b.k !== "h1")
                .map((b, i) =>
                  h.jsx(b.k === "h2" ? "h4" : b.k === "quote" ? "blockquote" : "p", {
                    className: b.k === "h2" ? "other__h2" : b.k === "quote" ? "other__quote" : "other__p",
                    dangerouslySetInnerHTML: { __html: b.html },
                  }, i),
                ),
            ],
          });
        }),
      }),
    ],
  });
}
