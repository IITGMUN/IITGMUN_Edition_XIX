import { useEffect, useMemo, useRef } from "react";

// Deterministic PRNG so the stipple particles stay identical across resizes
const createRng = (seed) => {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const DEFAULT_NODES = [
  { x: 0.26, y: 0.17, sectionBottom: 0.34 },
  { x: 0.72, y: 0.40, sectionBottom: 0.54 },
  { x: 0.26, y: 0.60, sectionBottom: 0.76 },
  { x: 0.72, y: 0.82, sectionBottom: 0.96 },
];

// Ordered from shadowed back-face (0) to illuminated front twist/edges (6)
// Drawing in this order acts as fast z-layering so front folds sit cleanly over back folds
const RIBBON_PALETTE = [
  "rgba(24, 46, 102, 0.42)",
  "rgba(38, 70, 148, 0.58)",
  "rgba(58, 102, 196, 0.72)",
  "rgba(92, 142, 232, 0.82)",
  "rgba(142, 184, 248, 0.88)",
  "rgba(198, 222, 255, 0.94)",
  "rgba(242, 248, 255, 0.98)",
];

const GOLD_PALETTE = [
  "rgba(184, 145, 72, 0.55)",
  "rgba(214, 176, 98, 0.78)",
  "rgba(238, 206, 136, 0.90)",
  "rgba(252, 236, 186, 0.98)",
];

const STAR_PALETTE = [
  "rgba(140, 176, 235, 0.14)",
  "rgba(185, 210, 250, 0.22)",
  "rgba(225, 236, 255, 0.30)",
];

// Monotone cubic Hermite spline (Fritsch-Carlson): silky smooth with zero overshoot
const buildSmoothSampler = (knots) => {
  const n = knots.length;
  if (n < 2) return () => knots[0]?.x ?? 0;

  const dy = new Array(n - 1);
  const delta = new Array(n - 1);
  for (let i = 0; i < n - 1; i++) {
    dy[i] = Math.max(1, knots[i + 1].y - knots[i].y);
    delta[i] = (knots[i + 1].x - knots[i].x) / dy[i];
  }

  const m = new Array(n).fill(0);
  m[0] = delta[0] * 0.5;
  m[n - 1] = delta[n - 2] * 0.3;

  for (let i = 1; i < n - 1; i++) {
    if (delta[i - 1] * delta[i] <= 0) {
      m[i] = 0;
    } else {
      m[i] = (delta[i - 1] + delta[i]) * 0.5;
    }
  }

  for (let i = 0; i < n - 1; i++) {
    if (Math.abs(delta[i]) < 1e-6) {
      m[i] = 0;
      m[i + 1] = 0;
    } else {
      const a = m[i] / delta[i];
      const b = m[i + 1] / delta[i];
      const h = Math.hypot(a, b);
      if (h > 3) {
        const t = 3 / h;
        m[i] = t * a * delta[i];
        m[i + 1] = t * b * delta[i];
      }
    }
  }

  return (y) => {
    if (y <= knots[0].y) return knots[0].x;
    if (y >= knots[n - 1].y) return knots[n - 1].x;

    let i = 0;
    while (i < n - 2 && y > knots[i + 1].y) i++;

    const p0 = knots[i];
    const p1 = knots[i + 1];
    const h = p1.y - p0.y || 1;
    const u = (y - p0.y) / h;
    const u2 = u * u;
    const u3 = u2 * u;

    const h00 = 2 * u3 - 3 * u2 + 1;
    const h10 = u3 - 2 * u2 + u;
    const h01 = -2 * u3 + 3 * u2;
    const h11 = u3 - u2;

    return h00 * p0.x + h10 * h * m[i] + h01 * p1.x + h11 * h * m[i + 1];
  };
};

const MemoryLaneRibbon = ({ nodes = DEFAULT_NODES, className = "" }) => {
  const canvasRef = useRef(null);
  const nodesKey = useMemo(() => JSON.stringify(nodes), [nodes]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;

    const activeNodes = JSON.parse(nodesKey);

    const draw = () => {
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      if (!width || !height) return;

      let dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (width * dpr * height * dpr > 24_000_000) dpr = 1.25;
      if (width * dpr * height * dpr > 30_000_000) dpr = 1;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // 1. Build smooth spine waypoints passing through every edition marker
      const knots = [{ y: 0, x: width * 0.80 }];
      if (activeNodes.length > 0) {
        const firstY = activeNodes[0].y;
        knots.push({
          y: height * Math.max(0.035, firstY * 0.45),
          x: width * 0.77,
        });
      }

      activeNodes.forEach((node, idx) => {
        const nodeY = height * node.y;
        const nodeX = width * node.x;
        knots.push({ y: nodeY, x: nodeX });

        if (idx < activeNodes.length - 1) {
          const next = activeNodes[idx + 1];
          const nextY = height * next.y;
          const fallbackBottom = node.y + (next.y - node.y) * 0.72;
          const bottomY = height * (node.sectionBottom ?? fallbackBottom);
          const safeBottomY = Math.min(
            nextY - 90,
            Math.max(nodeY + 80, bottomY - 25)
          );

          const isLeft = node.x < 0.5;
          const swayX = isLeft
            ? Math.max(0.15, node.x - 0.05)
            : Math.min(0.85, node.x + 0.05);

          const midY = nodeY + (safeBottomY - nodeY) * 0.55;
          if (midY > nodeY + 40 && midY < safeBottomY - 30) {
            knots.push({ y: midY, x: width * swayX });
          }

          if (safeBottomY > nodeY + 60 && safeBottomY < nextY - 60) {
            knots.push({
              y: safeBottomY,
              x: width * (isLeft ? node.x - 0.01 : node.x + 0.01),
            });
          }
        }
      });

      const lastNode = activeNodes[activeNodes.length - 1];
      const lastY = lastNode?.y ?? 0.80;
      const lastX = lastNode?.x ?? 0.72;
      const lastIsLeft = lastX < 0.5;
      knots.push({
        y: height * Math.min(0.94, lastY + (1 - lastY) * 0.55),
        x: width * (lastIsLeft ? Math.max(0.17, lastX - 0.035) : Math.min(0.83, lastX + 0.035)),
      });
      knots.push({
        y: height,
        x: width * (lastIsLeft ? lastX + 0.02 : lastX - 0.02),
      });

      const cleanKnots = [knots[0]];
      for (let i = 1; i < knots.length; i++) {
        if (knots[i].y > cleanKnots[cleanKnots.length - 1].y + 8) {
          cleanKnots.push(knots[i]);
        }
      }

      const sampleRawX = buildSmoothSampler(cleanKnots);
      const sampleX = (y) =>
        Math.min(width * 0.92, Math.max(width * 0.08, sampleRawX(y)));

      // 2. Pre-sample spine & heavily smoothed normals by arc length (zero kinks)
      const steps = Math.max(600, Math.ceil(height / 4));
      const xs = new Float32Array(steps + 1);
      const ys = new Float32Array(steps + 1);
      const nxs = new Float32Array(steps + 1);
      const nys = new Float32Array(steps + 1);
      const verts = new Float32Array(steps + 1);
      const cumS = new Float32Array(steps + 1);

      let totalLength = 0;
      for (let i = 0; i <= steps; i++) {
        const y = (i / steps) * height;
        const x = sampleX(y);
        xs[i] = x;
        ys[i] = y;
        if (i > 0) {
          totalLength += Math.hypot(x - xs[i - 1], y - ys[i - 1]);
        }
        cumS[i] = totalLength;
      }

      // Wide tangent window (~110px) keeps the ribbon's normal silky around bends
      const tanWin = Math.max(12, Math.round(steps * 0.02));
      for (let i = 0; i <= steps; i++) {
        const i0 = Math.max(0, i - tanWin);
        const i1 = Math.min(steps, i + tanWin);
        const dx = xs[i1] - xs[i0];
        const dy = ys[i1] - ys[i0] || 1;
        const len = Math.hypot(dx, dy) || 1;
        // Blend slightly toward horizontal so wide sheets stay graceful on diagonal sweeps
        const rawNx = dy / len;
        const rawNy = -dx / len;
        const bx = rawNx * 0.86 + 0.14;
        const by = rawNy * 0.72;
        const blen = Math.hypot(bx, by) || 1;
        nxs[i] = bx / blen;
        nys[i] = by / blen;
        verts[i] = Math.abs(dy) / len;
      }

      // Arc-length lookup helper
      const sampleSpine = (targetS) => {
        let lo = 0;
        let hi = steps;
        while (lo < hi) {
          const mid = (lo + hi) >> 1;
          if (cumS[mid] < targetS) lo = mid + 1;
          else hi = mid;
        }
        const i1 = Math.max(1, lo);
        const i0 = i1 - 1;
        const segLen = cumS[i1] - cumS[i0] || 1;
        const frac = (targetS - cumS[i0]) / segLen;

        return {
          cx: xs[i0] + (xs[i1] - xs[i0]) * frac,
          cy: ys[i0] + (ys[i1] - ys[i0]) * frac,
          nx: nxs[i0] + (nxs[i1] - nxs[i0]) * frac,
          ny: nys[i0] + (nys[i1] - nys[i0]) * frac,
          vert: verts[i0] + (verts[i1] - verts[i0]) * frac,
        };
      };

      // 3D twist angle along page: pinches tightly above 2026 & between sections,
      // opens into broad sculpted veils beside each edition's committees
      const getTwistAngle = (t) => 0.32 + t * Math.PI * 5.65;

      const baseHalf = Math.max(66, Math.min(138, width * 0.098));
      const rng = createRng(19022027);

      // 3. Soft borderless radial aura ONLY where the 3D ribbon pinches bright (no tube outline!)
      for (let s = 0; s <= totalLength; s += 34) {
        const pt = sampleSpine(s);
        const t = pt.cy / height;
        const fade = t > 0.88 ? Math.max(0, 1 - (t - 0.88) / 0.12) : 1;
        if (fade <= 0.05) continue;

        const theta = getTwistAngle(t);
        const pinchIntensity = 1 - Math.abs(Math.cos(theta));
        const alpha = (0.018 + 0.045 * Math.pow(pinchIntensity, 1.8)) * fade;
        const radius = baseHalf * (0.95 - 0.35 * pinchIntensity);

        const grad = ctx.createRadialGradient(
          pt.cx,
          pt.cy,
          0,
          pt.cx,
          pt.cy,
          radius
        );
        grad.addColorStop(0, `rgba(92, 152, 255, ${alpha.toFixed(4)})`);
        grad.addColorStop(0.55, `rgba(52, 102, 205, ${(alpha * 0.35).toFixed(4)})`);
        grad.addColorStop(1, "rgba(52, 102, 205, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(pt.cx, pt.cy, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Subtle ambient background stardust
      const starBuckets = STAR_PALETTE.map(() => []);
      const starCount = Math.min(1800, Math.floor((width * height) / 7000));
      for (let i = 0; i < starCount; i++) {
        const sx = rng() * width;
        const sy = rng() * height;
        const size = rng() < 0.8 ? 1.05 : 1.45;
        const idx = Math.floor(rng() * STAR_PALETTE.length);
        starBuckets[idx].push(sx, sy, size);
      }
      for (let c = 0; c < starBuckets.length; c++) {
        const b = starBuckets[c];
        ctx.fillStyle = STAR_PALETTE[c];
        for (let k = 0; k < b.length; k += 3) {
          ctx.fillRect(b[k], b[k + 1], b[k + 2], b[k + 2]);
        }
      }

      // 5. True 3D twisted ribbon built from flowing stipple strands + atmospheric mist
      const buckets = RIBBON_PALETTE.map(() => []);
      const strandCount = 46;

      // Project a single 3D surface point (s, v) onto the 2D canvas with depth & grazing light
      const pushRibbonParticle = (pt, v, isMist = false) => {
        const t = pt.cy / height;
        const fade = t > 0.88 ? Math.max(0, 1 - (t - 0.88) / 0.12) : 1;
        if (fade <= 0.02 || (fade < 1 && rng() > fade)) return;

        const theta = getTwistAngle(t);
        const cosT = Math.cos(theta);
        const sinT = Math.sin(theta);

        // Slim slightly on horizontal sweeps so wide sheets stay clear of text columns
        const sweepScale = 0.62 + 0.38 * pt.vert;
        const bottomDisperse = t > 0.85 ? 1 + (t - 0.85) * 2.4 : 1;
        const W = baseHalf * sweepScale * bottomDisperse;

        // 3D curved silk cross-section: gently arched & rippling out of the screen plane
        const wavePhase = t * Math.PI * 7.5;
        const u0 = v;
        const z0 =
          0.32 * Math.sin(v * Math.PI) +
          0.11 * Math.sin(v * Math.PI * 2 + wavePhase);

        // Rotate in 3D around the ribbon spine
        const uRot = u0 * cosT - z0 * sinT;
        const zRot = u0 * sinT + z0 * cosT;

        // Subtle 3D perspective (front fold slightly wider, back fold slightly recessed)
        const persp = 1 + zRot * 0.14;
        const scatter = isMist ? (rng() - 0.5) * W * 0.55 : (rng() - 0.5) * 2.2;
        const disp = uRot * W * persp + scatter;

        const px = pt.cx + pt.nx * disp + (rng() - 0.5) * 1.6;
        const py = pt.cy + pt.ny * disp + (rng() - 0.5) * 1.6;

        // Foreshortening derivative: small |du/dv| = grazing 3D edge/twist = glowing caustic
        const dz0dv =
          0.32 * Math.PI * Math.cos(v * Math.PI) +
          0.22 * Math.PI * Math.cos(v * Math.PI * 2 + wavePhase);
        const duDv = Math.abs(cosT - dz0dv * sinT);
        const grazing = Math.min(1, 0.24 / (0.16 + duDv));

        // 3D lighting: front-facing zRot is bright, back-facing zRot is deep shadowed cobalt
        const depthNorm = Math.max(0, Math.min(1, (zRot + 1.05) / 2.1));
        const edgeBoost = Math.pow(Math.abs(v), 3.2) * 0.22;
        const twistBoost = Math.pow(1 - Math.abs(cosT), 1.6) * 0.28;

        let lum =
          depthNorm * 0.52 +
          grazing * 0.34 +
          edgeBoost +
          twistBoost +
          (rng() - 0.5) * 0.22;

        if (isMist) lum *= 0.42;

        const colorIdx = Math.max(
          0,
          Math.min(RIBBON_PALETTE.length - 1, Math.floor(lum * RIBBON_PALETTE.length))
        );

        const size =
          !isMist && colorIdx >= 5 && rng() > 0.58
            ? 1.65
            : colorIdx <= 1
            ? 1.05
            : 1.3;

        buckets[colorIdx].push(px, py, size);
      };

      // A. Coherent 3D longitudinal strands (creates the flowing Figma silk texture)
      const stepAlong = Math.max(3.4, totalLength / 1550);
      for (let st = 0; st < strandCount; st++) {
        const uNorm = (st / (strandCount - 1)) * 2 - 1;
        // Slightly denser threads near the silhouette edges for crisp 3D ribbon rims
        const baseV = Math.sin(uNorm * Math.PI * 0.5);
        const strandPhase = rng() * Math.PI * 2;

        for (let s = rng() * stepAlong; s < totalLength; s += stepAlong * (0.65 + rng() * 0.7)) {
          const pt = sampleSpine(s);
          const vJitter =
            baseV +
            Math.sin(s * 0.004 + strandPhase) * 0.014 +
            (rng() - 0.5) * 0.022;
          pushRibbonParticle(pt, Math.max(-1, Math.min(1, vJitter)), false);
        }
      }

      // B. Delicate outer stardust spray clinging to the 3D silk folds
      const mistCount = Math.min(14000, Math.floor(totalLength * 2.1));
      for (let i = 0; i < mistCount; i++) {
        const pt = sampleSpine(rng() * totalLength);
        const v = rng() * 2 - 1;
        pushRibbonParticle(pt, v, true);
      }

      // Paint back-to-front by brightness/depth bucket
      for (let c = 0; c < buckets.length; c++) {
        const b = buckets[c];
        ctx.fillStyle = RIBBON_PALETTE[c];
        for (let k = 0; k < b.length; k += 3) {
          ctx.fillRect(b[k], b[k + 1], b[k + 2], b[k + 2]);
        }
      }

      // 6. Warm gold stardust halos around each edition square
      const haloRadius = Math.max(52, Math.min(84, width * 0.058));
      const goldBuckets = GOLD_PALETTE.map(() => []);

      activeNodes.forEach((node) => {
        const gx = sampleX(height * node.y);
        const gy = height * node.y;

        const grad = ctx.createRadialGradient(
          gx,
          gy,
          2,
          gx,
          gy,
          haloRadius * 0.78
        );
        grad.addColorStop(0, "rgba(232, 194, 114, 0.25)");
        grad.addColorStop(0.5, "rgba(184, 146, 72, 0.08)");
        grad.addColorStop(1, "rgba(184, 146, 72, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(gx, gy, haloRadius * 0.78, 0, Math.PI * 2);
        ctx.fill();

        for (let j = 0; j < 480; j++) {
          const angle = rng() * Math.PI * 2;
          const r = Math.pow(rng(), 1.95) * haloRadius;
          const px = gx + Math.cos(angle) * r;
          const py = gy + Math.sin(angle) * r;
          const size = rng() < 0.72 ? 1.25 : 1.8;
          const idx = Math.floor(rng() * GOLD_PALETTE.length);
          goldBuckets[idx].push(px, py, size);
        }
      });

      for (let c = 0; c < goldBuckets.length; c++) {
        const b = goldBuckets[c];
        ctx.fillStyle = GOLD_PALETTE[c];
        for (let k = 0; k < b.length; k += 3) {
          ctx.fillRect(b[k], b[k + 1], b[k + 2], b[k + 2]);
        }
      }
    };

    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(parent);
    return () => observer.disconnect();
  }, [nodesKey]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none absolute inset-0 w-full h-full z-0 ${className}`}
    />
  );
};

export default MemoryLaneRibbon;