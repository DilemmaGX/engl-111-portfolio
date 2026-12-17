import { h } from "../h";

export function Band({ src: e, alt: t, note: n, credit: r, width: o, height: l }) {
  return h.jsxs("figure", { className: "band", "data-reveal": true, "data-tone": "light", "data-snap": true, "data-scroll": true, children: [h.jsx("div", { className: "band__frame", children: h.jsx("img", { src: e, alt: t, width: o, height: l, "data-parallax": true }) }), h.jsxs("figcaption", { className: "band__cap", children: [h.jsx("span", { className: "band__note", children: n }), h.jsx("span", { className: "band__credit", children: r })] })] });
}
