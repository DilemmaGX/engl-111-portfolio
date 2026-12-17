import { h } from "../h";

export function Spread() {
  return h.jsxs("section", { className: "spread", "data-tone": "light", "data-snap": true, "data-scroll": true, children: [h.jsxs("div", { "data-reveal": true, children: [h.jsx("blockquote", { children: "\u201CShe would of been a good woman if it had been somebody there to shoot her every minute of her life.\u201D" }), h.jsx("cite", { children: "Flannery O'Connor, \u201CA Good Man Is Hard to Find\u201D" })] }), h.jsxs("figure", { "data-reveal": true, style: { "--d": "90ms" }, children: [h.jsx("img", { src: "img/lucille-burroughs-daughter-of-a-cotton-sharecropper.jpg", alt: "A girl in a wide straw hat against a board wall, looking straight at the camera.", width: 1920, height: 1516, "data-parallax": true }), h.jsx("figcaption", { children: "Lucille Burroughs, daughter of a cotton sharecropper. Hale County, Alabama, June 1936. Walker Evans, Library of Congress, public domain." })] })] });
}
