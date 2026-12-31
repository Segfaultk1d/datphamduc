/* Nền: lưới lò xo, gói tin neon bay lên, tia lửa và sóng xung kích. */
type Node = { x: number; y: number; vx: number; vy: number };
type Spark = Node & { life: number; color: string };
/* max: bán kính xa nhất sóng lan tới (px) */
type Ring = { x: number; y: number; r: number; max: number; color: string };
type Packet = { x: number; y: number; v: number; end: number; color: string; t: number; dead?: boolean };

export function createGrid(cv: HTMLCanvasElement, onFps: (fps: number | null) => void) {
  const cx = cv.getContext('2d')!;
  const COLORS = ['#5CFFB0', '#FF3D5A', '#3DE8FF', '#FFC23D'];
  const GAP = 46;
  const WAVE_SPEED = 620; // px mỗi giây
  const WAVE_GAP = 62; // khoảng cách giữa các gợn
  const WAVE_TAIL = WAVE_GAP * 4; // độ dài chuỗi gợn phía sau đầu sóng
  let W = 0, H = 0, cols = 0, rows = 0, nodes: Node[] = [];
  let sparks: Spark[] = [], rings: Ring[] = [], packets: Packet[] = [];
  const mouse = { x: -999, y: -999 };
  let running = false, last = 0, nextPacket = 0, raf = 0;
  let frames = 0, fpsAt = 0;
  const rnd = (a: number, b: number) => a + Math.random() * (b - a);
  const pick = (a: string[]) => a[Math.floor(Math.random() * a.length)];

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(W / GAP) + 1; rows = Math.ceil(H / GAP) + 1;
    nodes = Array.from({ length: cols * rows }, () => ({ x: 0, y: 0, vx: 0, vy: 0 }));
    if (!running) draw();
  }

  function burst(x: number, y: number, color = pick(COLORS), power = 1) {
    if (!running) return;
    // cú click lan gần hết màn hình, gói tin tự nổ thì chỉ gợn nhẹ quanh chỗ nổ
    const max = power < 1 ? 230 : Math.min(1300, Math.max(620, Math.hypot(W, H) * .72));
    rings.push({ x, y, r: 8, max, color });
    if (rings.length > 10) rings.shift();
    push(x, y, 200 * power, 520 * power);
    for (let i = 0; i < 34 * power; i++) {
      const a = rnd(0, 7), s = rnd(60, 330) * power;
      sparks.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: rnd(.5, 1), color: pick(COLORS) });
    }
    if (sparks.length > 500) sparks.splice(0, sparks.length - 500);
  }

  function push(x: number, y: number, radius: number, force: number) {
    const c0 = Math.max(0, Math.floor((x - radius) / GAP)), c1 = Math.min(cols - 1, Math.ceil((x + radius) / GAP));
    const r0 = Math.max(0, Math.floor((y - radius) / GAP)), r1 = Math.min(rows - 1, Math.ceil((y + radius) / GAP));
    for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) {
      const n = nodes[r * cols + c], dx = c * GAP + n.x - x, dy = r * GAP + n.y - y, d = Math.hypot(dx, dy) || 1;
      if (d < radius) { const f = force * (1 - d / radius) / d; n.vx += dx * f; n.vy += dy * f; }
    }
  }

  /* chuỗi gợn: đầu sóng đẩy lưới ra, phía sau kéo vào đẩy ra xen kẽ và yếu dần */
  function ripple(w: Ring, dt: number) {
    const fade = 1 - w.r / w.max;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const dx = c * GAP - w.x, dy = r * GAP - w.y, d = Math.hypot(dx, dy) || 1, behind = w.r - d;
      if (behind < -30 || behind > WAVE_TAIL) continue;
      const f = 4200 * dt * fade * (1 - Math.max(behind, 0) / WAVE_TAIL) * Math.cos(behind / WAVE_GAP * Math.PI) / d;
      const n = nodes[r * cols + c];
      n.vx += dx * f; n.vy += dy * f;
    }
  }

  function step(dt: number, now: number) {
    push(mouse.x, mouse.y, 150, 900 * dt);
    if (now > nextPacket && packets.length < 5) {
      packets.push({ x: rnd(.04, .96) * W, y: H + 20, v: rnd(70, 150), end: rnd(.12, .6) * H, color: pick(COLORS), t: rnd(0, 9) });
      nextPacket = now + rnd(900, 2600);
    }
    for (const p of packets) {
      p.y -= p.v * dt; p.t += dt; p.x += Math.sin(p.t * 1.6) * 10 * dt;
      push(p.x, p.y, 80, 700 * dt);
      if (p.y < p.end) { p.dead = true; burst(p.x, p.y, p.color, .7); }
    }
    for (const r of rings) {
      r.r += WAVE_SPEED * dt;
      ripple(r, dt);
    }
    for (const s of sparks) { s.x += s.vx * dt; s.y += s.vy * dt; s.vx *= 1 - 1.8 * dt; s.vy *= 1 - 1.8 * dt; s.life -= .9 * dt; }
    packets = packets.filter(p => !p.dead); rings = rings.filter(r => r.r < r.max); sparks = sparks.filter(s => s.life > 0);
    const damp = Math.exp(-4 * dt);
    for (const n of nodes) {
      n.vx = (n.vx - n.x * 70 * dt) * damp; n.vy = (n.vy - n.y * 70 * dt) * damp;
      n.x += n.vx * dt; n.y += n.vy * dt;
    }
  }

  function draw() {
    cx.clearRect(0, 0, W, H);
    const glow = cx.createRadialGradient(W / 2, H * .5, 0, W / 2, H * .5, Math.max(W, H) * .5);
    glow.addColorStop(0, 'rgba(32,34,120,.32)'); glow.addColorStop(1, 'rgba(32,34,120,0)');
    cx.fillStyle = glow; cx.fillRect(0, 0, W, H);

    // các đoạn đứng yên vẽ mờ một lượt, đoạn bị kéo thì sáng lên
    cx.lineWidth = 1;
    const calm = new Path2D(), warm = new Path2D(), hot = new Path2D();
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const a = nodes[r * cols + c], ax = c * GAP + a.x, ay = r * GAP + a.y;
      const link = (b: Node, bx: number, by: number) => {
        const pull = Math.abs(a.x) + Math.abs(a.y) + Math.abs(b.x) + Math.abs(b.y);
        const p = pull > 22 ? hot : pull > 7 ? warm : calm;
        p.moveTo(ax, ay); p.lineTo(bx + b.x, by + b.y);
      };
      if (c < cols - 1) link(nodes[r * cols + c + 1], (c + 1) * GAP, r * GAP);
      if (r < rows - 1) link(nodes[(r + 1) * cols + c], c * GAP, (r + 1) * GAP);
    }
    cx.strokeStyle = 'rgba(120,130,255,.085)'; cx.stroke(calm);
    cx.strokeStyle = 'rgba(92,255,176,.22)'; cx.stroke(warm);
    cx.strokeStyle = 'rgba(92,255,176,.42)'; cx.stroke(hot);

    cx.globalCompositeOperation = 'lighter';
    cx.lineWidth = 2;
    for (const s of sparks) {
      cx.globalAlpha = Math.max(s.life, 0); cx.strokeStyle = s.color;
      cx.beginPath(); cx.moveTo(s.x, s.y); cx.lineTo(s.x - s.vx * .05, s.y - s.vy * .05); cx.stroke();
    }
    for (const r of rings) {
      const fade = Math.max(1 - r.r / r.max, 0);
      cx.strokeStyle = r.color;
      for (let k = 0; k < 4; k++) {
        const rad = r.r - k * WAVE_GAP;
        if (rad <= 0) break;
        const alpha = fade * [.95, .45, .24, .12][k];
        cx.beginPath(); cx.arc(r.x, r.y, rad, 0, 7);
        cx.lineWidth = 10; cx.globalAlpha = alpha * .2; cx.stroke();
        cx.lineWidth = k ? 1.5 : 2.5; cx.globalAlpha = alpha; cx.stroke();
      }
    }
    for (const p of packets) {
      cx.strokeStyle = p.color;
      cx.setLineDash([7, 6]); cx.lineDashOffset = -p.t * 60; cx.lineWidth = 2;
      const tail = cx.createLinearGradient(0, p.y, 0, p.y + 120);
      tail.addColorStop(0, '#fff'); tail.addColorStop(.3, p.color); tail.addColorStop(1, 'transparent');
      cx.globalAlpha = .45; cx.strokeStyle = tail;
      cx.beginPath(); cx.moveTo(p.x, p.y + 14); cx.lineTo(p.x, p.y + 120); cx.stroke(); cx.setLineDash([]);
      cx.strokeStyle = p.color;
      for (const [w, a] of [[8, .12], [2, .65]]) {
        cx.lineWidth = w; cx.globalAlpha = a;
        cx.beginPath(); cx.moveTo(p.x, p.y - 13); cx.lineTo(p.x + 6, p.y); cx.lineTo(p.x, p.y + 11); cx.lineTo(p.x - 6, p.y); cx.closePath(); cx.stroke();
      }
    }
    cx.globalAlpha = 1; cx.globalCompositeOperation = 'source-over';
  }

  function loop(now: number) {
    const dt = Math.min((now - last) / 1000, .033); last = now;
    step(dt, now); draw();
    frames++;
    if (now - fpsAt > 1000) { onFps(Math.round(frames * 1000 / (now - fpsAt))); frames = 0; fpsAt = now; }
    raf = requestAnimationFrame(loop);
  }

  function start() {
    if (running) return;
    running = true; last = fpsAt = performance.now(); frames = 0; raf = requestAnimationFrame(loop);
  }
  function stop() {
    running = false; cancelAnimationFrame(raf);
    sparks = []; rings = []; packets = [];
    for (const n of nodes) n.x = n.y = n.vx = n.vy = 0;
    onFps(null);
    draw();
  }

  const onMove = (e: PointerEvent) => { if (e.pointerType === 'mouse') { mouse.x = e.clientX; mouse.y = e.clientY; } };
  const onLeave = () => { mouse.x = mouse.y = -999; };
  addEventListener('resize', resize);
  addEventListener('pointermove', onMove);
  document.documentElement.addEventListener('pointerleave', onLeave);
  resize();

  function destroy() {
    stop();
    removeEventListener('resize', resize);
    removeEventListener('pointermove', onMove);
    document.documentElement.removeEventListener('pointerleave', onLeave);
  }
  return { start, stop, burst, destroy };
}
