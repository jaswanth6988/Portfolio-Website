// Sample each spine once per frame. A rotating cross section sweeps
// individual filaments along the spine, projected into the same view.
const { sin, cos, PI } = Math;
const TAU = 2 * PI,
  steps = 336;
const samples = Array.from({ length: steps }, (_, i) => (i * TAU) / steps);
const dust = samples.map((u) => [
  sin(u * 157 + 3) * 264,
  cos(u * 97 - 3) * 233,
  1 + sin(u * 37),
]);
const palettes = [
  ["#253aff", "#335fff", "#549bff", "#c4eeff", "#776bff", "#3734ef"],
  ["#f34118", "#ff711c", "#ffc17d", "#fff2ce", "#ff7185", "#d02c47"],
  ["#0a74aa", "#01cbbb", "#5de7cd", "#edfff6", "#69a3ff", "#1953aa"],
];
export function drawField(ctx, mix, time, mouseX, mouseY, light) {
  const scale = ctx.canvas.width / 600;
  ctx.setTransform(scale, 0, 0, scale, 300 * scale, 300 * scale);
  ctx.clearRect(-300, -300, 600, 600);
  const tick = time * 0.42;
  const a = 0.32 + sin(tick) * 0.17 + mouseY * 0.73,
    b = -0.18 + 0.22 * sin(tick * 0.8) + mouseX * 0.84;
  const ca = cos(a),
    sa = sin(a),
    cb = cos(b),
    sb = sin(b);
  const rot = -0.53 + 0.14 * sin(tick * 0.62),
    cr = cos(rot),
    sr = sin(rot);
  const spine = samples.map((u) => {
    const [knot, helix, orbit] = mix;
    const r = 127 + 49 * cos(3 * u + 0.5);
    const x = knot * r * cos(2 * u) + (148 * helix + 152 * orbit) * cos(u);
    const y = (knot * r + 103 * helix) * sin(2 * u) + 144 * orbit * sin(u);
    const z =
      knot * 80 * sin(3 * u + 0.5) +
      helix * 97 * sin(u) +
      orbit * 82 * sin(4 * u + tick * 0.4);
    const twist = 3 * u + tick;
    const w = 1 + 0.2 * cos(3 * u + tick);
    return { x, y, z, c: cos(twist) * w, s: sin(twist) * w };
  });
  // Construct a local normal and binormal from the central difference.
  for (let i = 0; i < steps; i++) {
    const p = spine[i],
      prev = spine[(i + steps - 1) % steps],
      next = spine[(i + 1) % steps];
    const dx = next.x - prev.x,
      dy = next.y - prev.y,
      dz = next.z - prev.z;
    const d = Math.max(1e-6, Math.sqrt(dx * dx + dy * dy)),
      len = Math.sqrt(d * d + dz * dz);
    p.nx = -dy / d;
    p.ny = dx / d;
    p.bx = (-p.ny * dz) / len;
    p.by = (p.nx * dz) / len;
    p.bz = d / len;
  }
  const palette = palettes[0].map((_, i) => {
    const channels = [16, 8, 0].map((shift) =>
      Math.round(
        mix.reduce(
          (sum, weight, j) =>
            sum +
            weight * ((parseInt(palettes[j][i].slice(1), 16) >> shift) & 255),
          0,
        ),
      ),
    );
    return "rgb(" + channels.join(",") + ")";
  });
  ctx.fillStyle = light ? "#234aaa" : "#98baff";
  for (const [x, y, r] of dust) {
    ctx.globalAlpha = 0.28 + 0.23 * cos(x + tick * 2);
    ctx.fillRect(
      x + sin(y + tick) * 5,
      y + cos(x + tick) * 5,
      r * 0.8,
      r * 0.8,
    );
  }
  ctx.globalCompositeOperation = light ? "multiply" : "lighter";
  for (let k = 0; k < 116; k++) {
    const f = k / 116,
      q = f * TAU;
    const outer = k % 17 === 0;
    const u = (outer ? 77 : 56) * cos(q),
      v = (outer ? 58 : 38) * sin(q);
    ctx.strokeStyle = palette[Math.floor(f * 6)];
    ctx.globalAlpha =
      (outer ? 0.23 : 0.38 + 0.16 * cos(q * 3 + tick)) * (light ? 0.7 : 1);
    ctx.lineWidth = outer ? 0.52 : 0.88;
    ctx.beginPath();
    for (let i = 0; i < steps; i++) {
      const p = spine[i],
        n = p.c * u - p.s * v,
        h = p.s * u + p.c * v;
      const x = p.x + p.nx * n + p.bx * h,
        y = p.y + p.ny * n + p.by * h,
        z = p.z + p.bz * h;
      const yy = y * ca - z * sa,
        zz = y * sa + z * ca,
        xx = x * cb + zz * sb;
      const depth = 935 / (980 - zz * cb + x * sb);
      ctx.lineTo((xx * cr - yy * sr) * depth, (xx * sr + yy * cr) * depth);
    }
    ctx.closePath();
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";
}
