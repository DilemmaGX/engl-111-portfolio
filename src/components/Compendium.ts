import { h } from "../h";
import { ROWS as Ys } from "../data";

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
    ],
  });
}
