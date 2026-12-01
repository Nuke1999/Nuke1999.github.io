// The canvas animation loop. The renderer is kept out of Lustre's virtual DOM:
// Gleam computes the full curve of every path once (whenever the code or
// `shape_slider` changes) and pushes it here via `setDrawing`. A single
// requestAnimationFrame loop owns the clock and, each frame, reveals a growing
// prefix of the precomputed points straight to the 2D context. So per frame
// there is no geometry work and no vdom diffing — just canvas strokes — which
// is what lets many paths animate at high frames per second.
//
// Values cross the Gleam/JS boundary directly — no JSON: a Gleam record arrives
// as an object with named fields, and a Gleam list is iterable.


let canvas = null;
let ctx = null;
// { paths: [{ pts: Float64Array [x0,y0,...], thickness, color, start, end }] }
let drawing = null;
let rate = 1; // a multiple of normal speed; negative plays the drawing backward
let clock = 0; // the drawing's time, in tenths of a second, in [0, endClock]
let lastTs = 0;
let running = false;
let framesWithoutCanvas = 0;

// Rainbow gradient & neon glow settings
let rainbowMode = true;
let rainbowCycleRate = 0.6; // degrees of hue per world unit of arc length
let hueShiftEnabled = false;
let neonGlowEnabled = true;
let hueTime = 0; // elapsed seconds for continuous hue-shift animation

const TENTHS_PER_SECOND = 10;
// How many frames (about 10 seconds' worth) to wait for the canvas to appear
// before reporting that it hasn't.
const MAX_FRAMES_WITHOUT_CANVAS = 600;

// Replace the drawing being animated. `pathList` is the List(RenderPath) built
// by render.gleam; each path's points are packed into a flat Float64Array so
// the per-frame draw loop touches only contiguous numbers.
export function setDrawing(pathList) {
  const paths = [];
  for (const p of pathList) {
    const flat = [];
    for (const q of p.points) flat.push(q.x, q.y);
    paths.push({
      pts: new Float64Array(flat),
      thickness: p.thickness,
      color: p.color,
      start: p.start,
      end: p.end,
    });
  }
  // Keep the current clock across drawing swaps: dragging the shape slider on an
  // already-finished drawing shows the new shape complete, rather than restarting.
  // `endClock` is the moment the last path finishes drawing, past which the frame
  // loop holds time still (see frame).
  drawing = { paths, endClock: drawingEndClock(paths) };
  if (!running) {
    running = true;
    lastTs = performance.now();
    requestAnimationFrame(frame);
  }
}

// The clock at which every path has fully drawn — the largest per-path finish
// time (u = 1). A path finishes at its `end` time, or right at `start` when it
// has no positive duration (end ≤ start, an instant path). An empty drawing
// has nothing to finish, so time runs on unbounded (Infinity).
function drawingEndClock(paths) {
  let end = Infinity;
  for (const p of paths) {
    const finish = Math.max(p.start, p.end);
    end = end === Infinity ? finish : Math.max(end, finish);
  }
  return end;
}

export function setSpeed(r) {
  rate = r;
}

// Jump the animation back to the start (empty canvas).
export function resetClock() {
  clock = 0;
}

export function setRainbowMode(enabled) {
  rainbowMode = enabled;
}

export function setRainbowCycleRate(cycleRate) {
  rainbowCycleRate = cycleRate;
}

export function setHueShift(enabled) {
  hueShiftEnabled = enabled;
}

export function setNeonGlow(enabled) {
  neonGlowEnabled = enabled;
}

function frame(ts) {
  // Cap dt so a backgrounded/paused tab can't jump the clock far ahead.
  const dt = Math.min((ts - lastTs) / 1000, 0.1);
  lastTs = ts;
  if (hueShiftEnabled) {
    hueTime += dt;
  }
  // The clock runs forward, each path drawing in over its window and then
  // staying; there is no loop back to an empty canvas. It is bounded at both
  // ends: reverse rewinds only as far as the start (0), and forward stops the
  // instant the last path has fully drawn (endClock), so time never runs on past
  // a finished drawing.
  clock += dt * rate * TENTHS_PER_SECOND;
  clock = clamp(clock, 0, drawing.endClock);
  render();
  requestAnimationFrame(frame);
}

// Match the backing store to the element's CSS size (× device pixel ratio) so
// the drawing stays crisp; only touched when the size actually changes.
function ensureSize() {
  const dpr = window.devicePixelRatio || 1;
  const w = Math.round(canvas.clientWidth * dpr);
  const h = Math.round(canvas.clientHeight * dpr);
  if (w > 0 && h > 0 && (canvas.width !== w || canvas.height !== h)) {
    canvas.width = w;
    canvas.height = h;
  }
}

// Find the page's canvas, which Lustre can add to the page after the first drawing
// arrives. Returns whether it is there.
function findCanvas() {
  const el = document.getElementById("animation-canvas");
  if (!el) {
    framesWithoutCanvas += 1;
    if (framesWithoutCanvas === MAX_FRAMES_WITHOUT_CANVAS) {
      console.error('The page has no <canvas id="animation-canvas"> element to draw on.');
    }
    return false;
  }
  if (el !== canvas) {
    canvas = el;
    ctx = canvas.getContext("2d");
  }
  return true;
}

function render() {
  if (!findCanvas()) return;
  ensureSize();
  const w = canvas.width;
  const h = canvas.height;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, w, h);
  // Draw functions work in a 0..1000 world centred on the origin: scale it to
  // fill the canvas and translate (0, 0) to the middle, so positive coordinates
  // run toward the bottom-right corner.
  ctx.setTransform(w / 1000, 0, 0, h / 1000, w / 2, h / 2);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  for (const p of drawing.paths) {
    // Each path is revealed by a parameter u ∈ [0, 1] that advances at a steady
    // rate. A path is complete once u reaches 1.
    const u = penU(p);
    // `u` clamps to 0 both before a path starts and at the very instant it
    // does, so it can't tell "not yet" from "just begun". Gate on the start
    // time instead, so a just-begun path is shown at rest at u = 0
    // rather than staying hidden until the clock advances.
    if (clock >= p.start) {
      drawUpToU(p, u);
    }
  }
}

// How much of a path is revealed now: its parameter u ∈ [0, 1], advancing
// linearly from its start time to its end time — 0 before it starts, 1 once
// done. A path with no positive duration (end ≤ start) appears complete the
// moment it starts.
function penU(p) {
  const duration = p.end - p.start;
  if (duration <= 0) return clock >= p.start ? 1 : 0;
  const u = (clock - p.start) / duration;
  return u < 0 ? 0 : u > 1 ? 1 : u;
}

function clamp(x, lo, hi) {
  return x < lo ? lo : x > hi ? hi : x;
}

function hueAtDistance(dist, timeOffset) {
  const hue = (dist * rainbowCycleRate + timeOffset) % 360;
  return hue < 0 ? hue + 360 : hue;
}

function rainbowColor(hue) {
  return `hsl(${hue}, 100%, 55%)`;
}

// Stroke a single straight segment from (ax, ay) to (bx, by) with an arc-length
// rainbow gradient starting at `startDist`. Returns the cumulative distance at (bx, by).
function strokeRainbowSegment(ax, ay, bx, by, startDist, timeOffset, lineWidth) {
  const len = Math.hypot(bx - ax, by - ay);
  ctx.beginPath();
  ctx.moveTo(ax, ay);
  ctx.lineTo(bx, by);
  ctx.lineWidth = lineWidth;

  if (len <= 0.0001) {
    ctx.strokeStyle = rainbowColor(hueAtDistance(startDist, timeOffset));
    ctx.stroke();
    return startDist;
  }

  const hueSpan = len * rainbowCycleRate;
  const steps = Math.min(64, Math.max(1, Math.ceil(hueSpan / 28)));
  const grad = ctx.createLinearGradient(ax, ay, bx, by);
  for (let s = 0; s <= steps; s++) {
    const t = s / steps;
    grad.addColorStop(
      t,
      rainbowColor(hueAtDistance(startDist + len * t, timeOffset)),
    );
  }
  ctx.strokeStyle = grad;
  ctx.stroke();
  return startDist + len;
}

// Stroke the first `u` fraction of a path's polyline, interpolating the final
// partial segment so the curve reveals smoothly rather than a vertex at a time.
function drawUpToU(p, u) {
  const pts = p.pts;
  const count = pts.length / 2;
  if (count < 2) return;
  const segs = count - 1;
  const f = u * segs;
  const k = Math.min(segs, Math.floor(f));
  const frac = f - k;

  // Build the visible prefix vertices up to u.
  const visible = [pts[0], pts[1]];
  for (let i = 1; i <= k; i++) {
    visible.push(pts[2 * i], pts[2 * i + 1]);
  }
  if (k < segs && frac > 0) {
    const ax = pts[2 * k];
    const ay = pts[2 * k + 1];
    const bx = pts[2 * k + 2];
    const by = pts[2 * k + 3];
    visible.push(ax + (bx - ax) * frac, ay + (by - ay) * frac);
  }

  const vCount = visible.length / 2;
  const tipX = visible[visible.length - 2];
  const tipY = visible[visible.length - 1];
  const prevX = vCount >= 2 ? visible[visible.length - 4] : tipX;
  const prevY = vCount >= 2 ? visible[visible.length - 3] : tipY;

  let tipColor = p.color;

  if (rainbowMode) {
    const timeOffset = hueShiftEnabled ? hueTime * 120 : 0;
    let cumDist = 0;
    for (let i = 0; i < vCount - 1; i++) {
      cumDist = strokeRainbowSegment(
        visible[2 * i],
        visible[2 * i + 1],
        visible[2 * i + 2],
        visible[2 * i + 3],
        cumDist,
        timeOffset,
        p.thickness,
      );
    }
    if (vCount === 1) {
      ctx.beginPath();
      ctx.moveTo(tipX, tipY);
      ctx.lineTo(tipX, tipY);
      ctx.lineWidth = p.thickness;
      ctx.strokeStyle = rainbowColor(hueAtDistance(0, timeOffset));
      ctx.stroke();
    }
    tipColor = rainbowColor(hueAtDistance(cumDist, timeOffset));
  } else {
    ctx.beginPath();
    ctx.moveTo(visible[0], visible[1]);
    for (let i = 1; i < vCount; i++) {
      ctx.lineTo(visible[2 * i], visible[2 * i + 1]);
    }
    ctx.lineWidth = p.thickness;
    ctx.strokeStyle = p.color;
    ctx.stroke();
  }

  if (neonGlowEnabled) {
    ctx.save();
    ctx.shadowBlur = 18;
    ctx.shadowColor = tipColor;
    ctx.strokeStyle = tipColor;
    ctx.lineWidth = p.thickness;
    ctx.beginPath();
    // Glow a short cap at the growing tip so the glow follows the tip smoothly.
    const dx = tipX - prevX;
    const dy = tipY - prevY;
    const segLen = Math.hypot(dx, dy);
    if (segLen > 12) {
      const s = (segLen - 12) / segLen;
      ctx.moveTo(prevX + dx * s, prevY + dy * s);
    } else {
      ctx.moveTo(prevX, prevY);
    }
    ctx.lineTo(tipX, tipY);
    ctx.stroke();
    ctx.restore();
  }
}

