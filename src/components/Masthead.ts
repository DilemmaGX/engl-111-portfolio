import { h } from "../h";

export function Masthead() {
  return h.jsxs("header", {
    className: "masthead",
    "data-masthead": true,
    "data-tone": "light",
    children: [
      h.jsx("span", { className: "masthead__mark", children: "Yiming Chen" }),
      h.jsx("a", {
        className: "masthead__pdf",
        href: "originals/portfolio.pdf",
        target: "_blank",
        rel: "noopener",
        children: "Download PDF",
      }),
    ],
  });
}
