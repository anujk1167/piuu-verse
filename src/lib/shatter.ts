/*
 * Nav-tab shatter: the clicked link breaks into shards that shimmer and fall,
 * then the section you land on gets one light sweep.
 *
 * Each shard is a small window onto a copy of the link, so the pieces carry the
 * real text. Everything is a fixed overlay animated with WAAPI (transform and
 * opacity only), so it stays smooth on mid-range phones and survives the link's
 * own menu closing or a route change.
 */

const COLS = 7;
const ROWS = 3;

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function rand(min: number, max: number) {
  return min + Math.random() * (max - min);
}

export function shatter(el: HTMLElement) {
  if (typeof window === "undefined" || reducedMotion()) return;
  const r = el.getBoundingClientRect();
  if (!r.width || !r.height) return;

  const cs = getComputedStyle(el);
  const layer = document.createElement("div");
  layer.className = "shatter-layer";
  document.body.appendChild(layer);

  const sw = r.width / COLS;
  const sh = r.height / ROWS;
  const pending: Promise<unknown>[] = [];

  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const shard = document.createElement("div");
      shard.className = "shatter-shard";
      shard.style.left = `${r.left + col * sw}px`;
      shard.style.top = `${r.top + row * sh}px`;
      shard.style.width = `${Math.ceil(sw) + 0.5}px`;
      shard.style.height = `${Math.ceil(sh) + 0.5}px`;

      const copy = el.cloneNode(true) as HTMLElement;
      copy.removeAttribute("id");
      copy.style.cssText = `position:absolute;left:${-col * sw}px;top:${-row * sh}px;width:${r.width}px;height:${r.height}px;margin:0;color:${cs.color};font:${cs.font};display:${cs.display === "inline" ? "inline-block" : cs.display};pointer-events:none;`;
      shard.appendChild(copy);
      layer.appendChild(shard);

      // pieces nearer the click side go first; everything drifts outward from the centre
      const fromCentre = (col + 0.5) / COLS - 0.5;
      const delay = row * 25 + Math.abs(fromCentre) * 120 + rand(0, 60);
      pending.push(
        shard.animate(
          [
            { transform: "translate(0,0) rotate(0deg)", opacity: 1, filter: "brightness(1)" },
            { offset: 0.18, transform: `translate(${fromCentre * 6}px, -3px) rotate(0deg)`, opacity: 1, filter: "brightness(2.2) drop-shadow(0 0 4px rgb(61 220 132 / .9))" },
            {
              transform: `translate(${fromCentre * rand(40, 90)}px, ${rand(60, 130)}px) rotate(${rand(-110, 110)}deg) scale(${rand(0.4, 0.8)})`,
              opacity: 0,
              filter: "brightness(1.4) drop-shadow(0 0 2px rgb(61 220 132 / .6))",
            },
          ],
          { duration: rand(650, 900), delay, easing: "cubic-bezier(.3,.05,.6,1)", fill: "both" },
        ).finished,
      );
    }
  }

  // a few green sparks fall with the pieces
  for (let i = 0; i < 10; i++) {
    const spark = document.createElement("div");
    spark.className = "shatter-spark";
    spark.style.left = `${r.left + rand(0, r.width)}px`;
    spark.style.top = `${r.top + rand(0, r.height)}px`;
    layer.appendChild(spark);
    pending.push(
      spark.animate(
        [
          { transform: "translate(0,0)", opacity: 1 },
          { transform: `translate(${rand(-30, 30)}px, ${rand(50, 120)}px)`, opacity: 0 },
        ],
        { duration: rand(500, 800), delay: rand(0, 160), easing: "ease-in", fill: "both" },
      ).finished,
    );
  }

  // hide the real link while its pieces fall, then fade it back in place
  el.style.visibility = "hidden";
  Promise.allSettled(pending).then(() => {
    layer.remove();
    el.style.visibility = "";
    el.animate([{ opacity: 0, filter: "blur(4px)" }, { opacity: 1, filter: "blur(0)" }], { duration: 320, easing: "ease-out" });
  });
}

/** One light sweep across the viewport once a same-page jump finishes scrolling. */
export function shimmerOnArrival(hash: string) {
  if (typeof window === "undefined" || reducedMotion()) return;
  const target = document.getElementById(hash.replace(/^#/, ""));
  if (!target) return;

  let done = false;
  const run = () => {
    if (done) return;
    done = true;
    window.removeEventListener("scrollend", run);
    const sweep = document.createElement("div");
    sweep.className = "arrival-shimmer";
    document.body.appendChild(sweep);
    sweep
      .animate([{ transform: "translateX(-110%) skewX(-18deg)" }, { transform: "translateX(110%) skewX(-18deg)" }], {
        duration: 900,
        easing: "cubic-bezier(.4,0,.2,1)",
      })
      .finished.then(() => sweep.remove(), () => sweep.remove());
  };
  window.addEventListener("scrollend", run, { once: true });
  setTimeout(run, 1100); // browsers without scrollend, or no scroll needed
}
