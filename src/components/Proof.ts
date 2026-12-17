import { h } from "../h";
import { NAMES as Jf } from "../data";

export function Proof() {
  return h.jsxs("section", { className: "proof", id: "proof", "data-tone": "light", "data-snap": true, "data-scroll": true, children: [h.jsxs("div", { className: "proof__left", children: [h.jsx("h2", { "data-reveal": true, children: "Four texts, one question" }), h.jsx("ol", { className: "names", children: Jf.map((e, t) => h.jsx("li", { "data-reveal": true, style: { "--d": `${90 * t}ms` }, children: h.jsx("span", { className: "name", children: e }) }, e)) })] }), h.jsxs("figure", { "data-reveal": true, style: { "--d": "120ms" }, children: [h.jsx("img", { src: "img/landowner-in-moundville-alabama.jpg", alt: "A landowner in a light suit and patterned tie against a painted clapboard wall.", width: 1920, height: 2254, "data-parallax": true }), h.jsxs("figcaption", { children: ["Walker Evans, ", h.jsx("em", { children: "Landowner, Moundville, Alabama" }), ", 1936. Farm Security Administration / Library of Congress, public domain. Taken the same summer as the sharecropper photographs quoted in the essays."] })] })] });
}
