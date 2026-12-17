// @ts-nocheck
import * as React from "react";

const ln = React;

/** Reveal on enter — IntersectionObserver so it also reacts to inner scrolling. */
function setVh() {
  document.documentElement.style.setProperty("--vh", window.innerHeight + "px");
}

export function useViewportHeight() {
  useEffect(() => {
    setVh();
    window.addEventListener("resize", setVh);
    window.addEventListener("orientationchange", setVh);
    window.visualViewport?.addEventListener("resize", setVh);
    return () => {
      window.removeEventListener("resize", setVh);
      window.removeEventListener("orientationchange", setVh);
      window.visualViewport?.removeEventListener("resize", setVh);
    };
  }, []);
}

export function useReveal() {
  ln.useEffect(() => {
    const nodes = Array.from(document.querySelectorAll("[data-reveal]"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      nodes.forEach((n) => n.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08 },
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);
}

export function useScene() {
  ln.useEffect(() => {
    const px = Array.from(document.querySelectorAll("[data-parallax]")),
      blocks = Array.from(document.querySelectorAll("[data-snap], .piece, .band")),
      reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const paint = () => {
      frame = 0;
      const vh = window.innerHeight,
        mid = vh / 2;
      for (const el of px) {
        const r = el.getBoundingClientRect(),
          c = r.top + r.height / 2,
          p = Math.max(-1, Math.min(1, (mid - c) / (vh / 2 + r.height / 2)));
        el.style.setProperty("--p", p.toFixed(3));
      }
      const list = blocks.map((el, i) => (el.style.zIndex = String(i + 1), { el, rect: el.getBoundingClientRect() }));
      list.forEach(({ el, rect }, i) => {
        const enter = Math.max(0, Math.min(1, (vh - rect.top) / vh)),
          inMotion = enter > 0 && enter < 1;
        el.style.setProperty("--enter", enter.toFixed(3));
        el.classList.toggle("is-entering", inMotion && !reduced);
        el.classList.toggle("is-past", rect.bottom <= vh * 0.35);
        const soft = el.hasAttribute("data-snap") ? Math.max(0, (0.55 - enter) / 0.55) : 0,
          blur = reduced ? 0 : soft * 14;
        el.style.setProperty("--blur", blur.toFixed(2));
        el.classList.toggle("has-blur", blur > 0.4);
        let covered = false;
        for (let k = i + 1; k < list.length; k += 1)
          if (list[k].rect.top <= 1) {
            covered = true;
            break;
          }
        el.classList.toggle("is-covered", covered);
      });
    };
    const queue = () => {
      if (!frame) frame = window.requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    window.addEventListener("load", queue);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      window.removeEventListener("load", queue);
    };
  }, []);
}

/**
 * One page per gesture: wheel, trackpad, keyboard and touch all land on the next
 * full screen. Inner scrollable regions (essays) are consumed first.
 */
export function usePaging() {
  ln.useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const glide = reduced ? "auto" : ("smooth" as ScrollBehavior);

    type Slot = { top: number; el: HTMLElement };
    let slots: Slot[] = [];
    let lock = false;

    const measure = () => {
      const els = Array.from(document.querySelectorAll<HTMLElement>("[data-snap]"));
      const saved = els.map((el) => el.style.position);
      els.forEach((el) => (el.style.position = "static"));
      slots = els
        .map((el) => {
          let top = 0;
          let node: HTMLElement | null = el;
          while (node) {
            top += node.offsetTop;
            node = node.offsetParent as HTMLElement | null;
          }
          return { top: Math.round(top), el };
        })
        .sort((a, b) => a.top - b.top);
      els.forEach((el, i) => (el.style.position = saved[i]));
      slots.forEach((s, i) => (s.el.dataset.page = String(i + 1)));
    };

    const pageHash = (slot: Slot) => "#page" + (slot.top === 0 ? 1 : slots.indexOf(slot) + 1);

    /** the page currently under the viewport, and how far into it we are */
    const current = () => {
      let slot: Slot | null = null;
      for (const s of slots) if (s.top <= window.scrollY + 8) slot = s;
      if (!slot) return { slot: null, room: 0 };
      const room = slot.el.scrollHeight - slot.el.clientHeight - slot.el.scrollTop;
      return { slot, room };
    };

    const step = (dir: number) => {
      if (lock || slots.length === 0) return;
      const y = window.scrollY;
      const target =
        dir > 0
          ? slots.find((s) => s.top > y + 6)?.top
          : [...slots].reverse().find((s) => s.top < y - 6)?.top;
      if (target == null || Math.abs(target - y) < 6) return;
      lock = true;
      window.scrollTo({ top: target, behavior: glide });
      window.setTimeout(() => (lock = false), reduced ? 60 : 560);
      const slot = slots.find((s) => s.top === target);
      if (slot) {
        history.replaceState(null, "", pageHash(slot));
      }
    };

    /* ---------- #fragment targeting ---------- */
    const goToHash = (hash: string, smooth: boolean) => {
      measure();
      const html = document.documentElement;
      const prevBehavior = html.style.scrollBehavior;
      html.style.scrollBehavior = "auto";
      const jump = (top: number) => {
        window.scrollTo({ top, behavior: "instant" as ScrollBehavior });
        window.setTimeout(() => {
          html.style.scrollBehavior = prevBehavior;
        }, 0);
      };
      const id = decodeURIComponent(hash.replace(/^#/, ""));
      const pageMatch = /^page(\d+)$/i.exec(id);
      if (pageMatch && slots.length > 0) {
        const slot = slots[Number(pageMatch[1]) - 1];
        if (slot) {
          if (smooth) window.scrollTo({ top: slot.top, behavior: glide });
          else jump(slot.top);
        }
        return;
      }
      if (!id || id === "top" || slots.length === 0) {
        if (smooth) window.scrollTo({ top: 0, behavior: glide });
        else jump(0);
        return;
      }
      const target = document.getElementById(id);
      if (!target) return;
      const slot =
        slots.find((s) => s.el === target) ||
        slots.find((s) => s.el.contains(target)) ||
        slots.find((s) => target.contains(s.el));
      if (!slot) return;
      if (slot.el.hasAttribute("data-scroll") && slot.el.contains(target) && target !== slot.el) {
        const delta =
          target.getBoundingClientRect().top - slot.el.getBoundingClientRect().top + slot.el.scrollTop;
        slot.el.scrollTop = Math.max(0, delta - 28);
      }
      if (smooth) window.scrollTo({ top: slot.top, behavior: glide });
      else jump(slot.top);
    };

    const onHash = () => goToHash(location.hash, false);

    /* ---------- wheel / trackpad: one gesture, one page ---------- */
    let acc = 0;
    let lastEvent = 0;
    let settle: number | undefined;

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) return;

      const { slot, room } = current();
      if (slot?.el.hasAttribute("data-scroll")) {
        const need = Math.min(160, slot.el.clientHeight * 0.2);
        const canDown = room > need;
        const canUp = slot.el.scrollTop > need;
        if ((e.deltaY > 0 && canDown) || (e.deltaY < 0 && canUp)) return;
      }

      e.preventDefault();
      if (lock) return;

      const now = performance.now();
      if (now - lastEvent > 160) acc = 0;
      lastEvent = now;

      acc +=
        e.deltaMode === 1 ? e.deltaY * 18 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY;

      if (settle) window.clearTimeout(settle);
      settle = window.setTimeout(() => {
        acc = 0;
      }, 240);

      if (Math.abs(acc) < 44) return;
      const dir = acc > 0 ? 1 : -1;
      acc = 0;
      step(dir);
      window.setTimeout(() => {
        acc = 0;
      }, 120);
    };

    /* ---------- touch: a swipe is one page, once the essay has been read ---------- */
    let startY = 0;
    let tracking = false;
    let consumed = false;
    let box = null;

    const onTouchStart = (e) => {
      if (e.touches.length !== 1) return;
      startY = e.touches[0].clientY;
      tracking = true;
      consumed = false;
      box = e.target instanceof Element ? e.target.closest("[data-scroll]") : null;
    };

    const onTouchMove = (e) => {
      if (!tracking) return;
      const dy = startY - e.touches[0].clientY;
      if (box) {
        const down = box.scrollTop + box.clientHeight < box.scrollHeight - 2;
        const up = box.scrollTop > 2;
        if ((dy > 0 && down) || (dy < 0 && up)) {
          consumed = true;
          return;
        }
      }
      if (Math.abs(dy) > 6 && e.cancelable) e.preventDefault();
    };

    const onTouchEnd = (e) => {
      if (!tracking) return;
      tracking = false;
      const end = e.changedTouches[0];
      const dy = startY - (end ? end.clientY : startY);
      box = null;
      if (consumed || Math.abs(dy) < 46) return;
      step(dy > 0 ? 1 : -1);
    };

    /* ---------- keyboard ---------- */
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const keys = { ArrowDown: 1, PageDown: 1, " ": e.shiftKey ? -1 : 1, ArrowUp: -1, PageUp: -1 };
      if (e.key in keys) {
        const dir = keys[e.key];
        if (dir === undefined) return;
        const box = document.activeElement?.closest?.("[data-scroll]");
        if (box) {
          const down = box.scrollTop + box.clientHeight < box.scrollHeight - 2;
          const up = box.scrollTop > 2;
          if ((dir > 0 && down) || (dir < 0 && up)) return;
        }
        e.preventDefault();
        step(dir);
        return;
      }
      if (e.key === "Home") {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: glide });
      }
      if (e.key === "End") {
        e.preventDefault();
        window.scrollTo({ top: document.body.scrollHeight, behavior: glide });
      }
    };

    let syncFrame = 0;
    const syncHash = () => {
      if (syncFrame) return;
      syncFrame = window.requestAnimationFrame(() => {
        syncFrame = 0;
        if (slots.length === 0) return;
        const y = window.scrollY;
        let slot = slots[0];
        for (const s of slots) if (s.top <= y + window.innerHeight * 0.5) slot = s;
        const hash = pageHash(slot);
        if (location.hash !== hash) history.replaceState(null, "", hash);
      });
    };

    measure();
    if (location.hash) window.setTimeout(() => goToHash(location.hash, false), 60);
    window.addEventListener("hashchange", onHash);
    window.addEventListener("load", () => {
      measure();
      if (location.hash) goToHash(location.hash, false);
    });
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", syncHash, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("scroll", syncHash);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKey);
    };
  }, []);
}
