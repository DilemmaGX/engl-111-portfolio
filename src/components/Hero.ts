import { h } from "../h";
import { Masthead as Of } from "./Masthead";

export function Hero() {
  return h.jsxs("section", {
    className: "hero",
    id: "top",
    "data-tone": "light",
    "data-snap": true,
    children: [
      h.jsxs("div", { className: "hero__panel hero__panel--title", children: [
        h.jsx(Of, {}),
        h.jsxs("h1", { className: "hero__statement", "data-reveal": true, children: [
          h.jsx("span", { className: "hero__line hero__line--pale", children: "Who gets to" }),
          h.jsx("span", { className: "hero__line hero__line--dark", children: "read the body" }),
        ] }),
      ] }),
    ],
  });
}
