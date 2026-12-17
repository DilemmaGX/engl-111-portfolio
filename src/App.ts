import { h } from "./h";
import { useReveal as th, usePaging as rh, useScene as nh, useViewportHeight } from "./hooks";
import { PIECES as Kf } from "./data";
import { Hero as Df } from "./components/Hero";
import { Facts as Ff } from "./components/Facts";
import { Words as Uf } from "./components/Words";
import { Band as Ks } from "./components/Band";
import { Spread as Xf } from "./components/Spread";
import { Piece as Ko } from "./components/Piece";
import { Proof as Zf } from "./components/Proof";
import { Statement as qf } from "./components/Statement";
import { Compendium as bf } from "./components/Compendium";
import { Footer as eh } from "./components/Footer";

export function App() {
  th(), nh(), rh();
  const [e, t, n] = Kf;
  return h.jsxs(h.Fragment, {
    children: [
      h.jsx("a", { className: "skip", href: "#essays", children: "Skip to the essays" }),
      h.jsxs("main", { id: "main", children: [
        h.jsx(Df, {}),
        h.jsx(Ff, {}),
        h.jsx(Uf, {}),
        h.jsx(Ks, { src: "img/home-of-bud-fields-alabama-sharecropper-hale.jpg", alt: "A weathered Alabama sharecropper's house with one curtained window.", note: "Bud Fields's house, Hale County, Alabama, 1936.", credit: "Walker Evans / Farm Security Administration, Library of Congress, public domain.", width: 1920, height: 1512 }),
        h.jsxs("div", { id: "essays", children: [
          h.jsx(Ko, { piece: e }),
          h.jsx(Xf, {}),
          h.jsx(Ko, { piece: t }),
          h.jsx(Ks, { src: "img/general-store-interior-alabama-walker-evans.jpg", alt: "A country store interior: shelving, lanterns, a 1936 calendar, sacks of flour.", note: "General store interior, Alabama, 1936.", credit: "Walker Evans / Farm Security Administration, Library of Congress, public domain.", width: 1920, height: 1515 }),
          h.jsx(Ko, { piece: n }),
        ] }),
        h.jsx(Zf, {}),
        h.jsx(qf, {}),
        h.jsx(bf, {}),
      ] }),
      h.jsx(eh, {}),
    ],
  });
}
