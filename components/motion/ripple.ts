/**
 * Click ripple for any element marked `data-ripple` (all <Button>s).
 *
 * One delegated pointerdown listener on the document, so buttons stay plain
 * server-renderable elements. Each press adds a short-lived clipping layer
 * inside the button that holds the expanding circle; it removes itself when
 * the animation ends. Styles live in globals.css (`.su-ripple`).
 */
export function installRipple(): () => void {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const onPointerDown = (event: PointerEvent) => {
    if (reduceMotion.matches || event.button !== 0) return;
    const target = (event.target as Element | null)?.closest<HTMLElement>("[data-ripple]");
    if (!target || target.matches(":disabled, [aria-disabled='true']")) return;

    // The clipping layer is absolutely positioned, so the button must be a containing block.
    if (getComputedStyle(target).position === "static") target.style.position = "relative";

    const rect = target.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    // Big enough to cover the farthest corner from the press point.
    const radius = Math.hypot(Math.max(x, rect.width - x), Math.max(y, rect.height - y));

    const host = document.createElement("span");
    host.className = "su-ripple-host";
    host.setAttribute("aria-hidden", "true");
    const wave = document.createElement("span");
    wave.className = "su-ripple";
    wave.style.width = wave.style.height = `${radius * 2}px`;
    wave.style.left = `${x - radius}px`;
    wave.style.top = `${y - radius}px`;
    host.appendChild(wave);
    target.appendChild(host);

    const cleanup = () => host.remove();
    wave.addEventListener("animationend", cleanup, { once: true });
    window.setTimeout(cleanup, 1000); // safety net if animationend never fires
  };

  document.addEventListener("pointerdown", onPointerDown);
  return () => document.removeEventListener("pointerdown", onPointerDown);
}
