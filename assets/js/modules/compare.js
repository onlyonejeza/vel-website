/**
 * Before / after slider. Drag anywhere on the stage, or use arrow keys on the handle.
 */
export function initCompare(stage) {
  if (!stage) return;
  const { gsap, ScrollTrigger } = window;
  const after = stage.querySelector("[data-compare-after]");
  const handle = stage.querySelector("[data-compare-handle]");
  const state = { pos: 88 };
  let dragging = false;

  const render = () => {
    after.style.clipPath = `inset(0 0 0 ${state.pos}%)`;
    handle.style.left = `${state.pos}%`;
    handle.setAttribute("aria-valuenow", String(Math.round(state.pos)));
  };
  const setFromEvent = (e) => {
    const r = stage.getBoundingClientRect();
    state.pos = gsap.utils.clamp(0, 100, ((e.clientX - r.left) / r.width) * 100);
    render();
  };

  stage.addEventListener("pointerdown", (e) => {
    dragging = true;
    stage.setPointerCapture(e.pointerId);
    gsap.killTweensOf(state);
    setFromEvent(e);
  });
  stage.addEventListener("pointermove", (e) => dragging && setFromEvent(e));
  stage.addEventListener("pointerup", () => (dragging = false));
  stage.addEventListener("pointercancel", () => (dragging = false));

  handle.addEventListener("keydown", (e) => {
    const step = e.shiftKey ? 10 : 4;
    if (e.key === "ArrowLeft") state.pos = Math.max(0, state.pos - step);
    else if (e.key === "ArrowRight") state.pos = Math.min(100, state.pos + step);
    else return;
    e.preventDefault();
    render();
  });

  render();
  // A gentle sweep the first time it comes into view, to show it can move
  ScrollTrigger.create({
    trigger: stage, start: "top 70%", once: true,
    onEnter: () => gsap.to(state, { pos: 50, duration: 1.8, ease: "expo.inOut", onUpdate: render }),
  });
}
