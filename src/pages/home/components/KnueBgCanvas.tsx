import { useEffect, useRef } from 'react';

/* ─────────────────────────────────────────────
   KNUE 로고 기하학 추상화 배경 캔버스
   - Deep Purple & Navy 베이스
   - 쉴드 + 원형 + 방사선 + 내부 다이아 패턴
   - Neon Blue 흐르는 빛(Flowing Light)
───────────────────────────────────────────── */

interface Pt { x: number; y: number }
interface FlowParticle {
  pathIdx: number;
  t: number;
  speed: number;
  len: number;   // trail length in t units
  alpha: number;
}
interface Star { x: number; y: number; r: number; twinkle: number; phase: number }

// ── 패스 포인트 보간 ─────────────────────────
function lerp(a: number, b: number, t: number) { return a + (b - a) * t; }

function ptOnPath(pts: Pt[], t: number): Pt {
  if (pts.length === 0) return { x: 0, y: 0 };
  const clamped = Math.max(0, Math.min(1, t));
  const seg = (pts.length - 1) * clamped;
  const i = Math.min(Math.floor(seg), pts.length - 2);
  const f = seg - i;
  return { x: lerp(pts[i].x, pts[i + 1].x, f), y: lerp(pts[i].y, pts[i + 1].y, f) };
}

// ── 원호 샘플링 ──────────────────────────────
function arcPts(cx: number, cy: number, rx: number, ry: number, startDeg: number, endDeg: number, n = 120): Pt[] {
  const pts: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const a = ((startDeg + (endDeg - startDeg) * (i / n)) * Math.PI) / 180;
    pts.push({ x: cx + Math.cos(a) * rx, y: cy + Math.sin(a) * ry });
  }
  return pts;
}

// ── 직선 샘플링 ──────────────────────────────
function linePts(x1: number, y1: number, x2: number, y2: number, n = 40): Pt[] {
  const pts: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    pts.push({ x: lerp(x1, x2, t), y: lerp(y1, y2, t) });
  }
  return pts;
}

// ── 쉴드 윤곽선 샘플링 ───────────────────────
function shieldPts(cx: number, cy: number, w: number, h: number, n = 200): Pt[] {
  const pts: Pt[] = [];
  const top = cy - h * 0.46;
  const bot = cy + h * 0.50;
  const left = cx - w * 0.46;
  const right = cx + w * 0.46;
  const mid = cy + h * 0.05;

  // Top-left → Top-right (flat top)
  for (let i = 0; i <= n / 5; i++) {
    const t = i / (n / 5);
    pts.push({ x: lerp(left, right, t), y: top });
  }
  // Top-right → right-mid (right side)
  for (let i = 0; i <= n / 5; i++) {
    const t = i / (n / 5);
    const x = lerp(right, right, t);
    const y = lerp(top, mid, t);
    // slight inward curve on right
    const curve = Math.sin(t * Math.PI) * w * 0.04;
    pts.push({ x: x - curve, y });
  }
  // right-mid → bottom point (bezier-like)
  for (let i = 0; i <= n / 4; i++) {
    const t = i / (n / 4);
    const x = lerp(right, cx, t) - Math.sin(t * Math.PI) * w * 0.05;
    const y = lerp(mid, bot, t);
    pts.push({ x, y });
  }
  // bottom point → left-mid (mirror)
  for (let i = 0; i <= n / 4; i++) {
    const t = i / (n / 4);
    const x = lerp(cx, left, t) + Math.sin(t * Math.PI) * w * 0.05;
    const y = lerp(bot, mid, t);
    pts.push({ x, y });
  }
  // left-mid → top-left
  for (let i = 0; i <= n / 5; i++) {
    const t = i / (n / 5);
    const x = lerp(left, left, t);
    const y = lerp(mid, top, t);
    const curve = Math.sin(t * Math.PI) * w * 0.04;
    pts.push({ x: x + curve, y });
  }
  return pts;
}

export default function KnueBgCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let W = 0, H = 0;
    let paths: Pt[][] = [];
    let particles: FlowParticle[] = [];
    let stars: Star[] = [];

    // ── 리사이즈 + 패스 재계산 ──────────────
    const init = () => {
      W = canvas.offsetWidth;
      H = canvas.offsetHeight;
      canvas.width = W;
      canvas.height = H;

      const cx = W * 0.60;   // 살짝 오른쪽 (텍스트가 왼쪽에 있으므로)
      const cy = H * 0.50;
      const shW = Math.min(W * 0.55, H * 0.80);
      const shH = shW * 1.18;

      paths = [
        // 0. 큰 쉴드 외곽
        shieldPts(cx, cy, shW, shH, 300),
        // 1. 작은 안쪽 쉴드
        shieldPts(cx, cy, shW * 0.60, shH * 0.60, 160),
        // 2. 외부 대원
        arcPts(cx, cy, shW * 0.62, shW * 0.62, 0, 360, 200),
        // 3. 외부 대원보다 약간 큰 장식 원
        arcPts(cx, cy, shW * 0.70, shW * 0.68, -10, 340, 180),
        // 4. 내부 작은 원
        arcPts(cx, cy, shW * 0.22, shW * 0.22, 0, 360, 120),
        // 5. 수평 중앙 분할선 (쉴드 안)
        linePts(cx - shW * 0.44, cy - shH * 0.05, cx + shW * 0.44, cy - shH * 0.05, 60),
        // 6. 방사선 - 위
        linePts(cx, cy, cx, cy - shH * 0.44, 40),
        // 7. 방사선 - 우상
        linePts(cx, cy, cx + shW * 0.40, cy - shH * 0.22, 40),
        // 8. 방사선 - 우하
        linePts(cx, cy, cx + shW * 0.40, cy + shH * 0.22, 40),
        // 9. 방사선 - 좌상
        linePts(cx, cy, cx - shW * 0.40, cy - shH * 0.22, 40),
        // 10. 방사선 - 좌하
        linePts(cx, cy, cx - shW * 0.40, cy + shH * 0.22, 40),
        // 11. 대각선 (다이아 형태 - 위)
        linePts(cx - shW * 0.30, cy - shH * 0.05, cx, cy - shH * 0.30, 40),
        linePts(cx, cy - shH * 0.30, cx + shW * 0.30, cy - shH * 0.05, 40),
        // 12. 대각선 (다이아 형태 - 아래)
        linePts(cx - shW * 0.30, cy - shH * 0.05, cx, cy + shH * 0.28, 40),
        linePts(cx, cy + shH * 0.28, cx + shW * 0.30, cy - shH * 0.05, 40),
        // 13. 상단 왕관 호
        arcPts(cx, cy - shH * 0.33, shW * 0.28, shW * 0.14, 200, 340, 80),
        // 14. 외부 장식 짧은 호들
        arcPts(cx, cy, shW * 0.76, shW * 0.76, 100, 150, 40),
        arcPts(cx, cy, shW * 0.76, shW * 0.76, 210, 260, 40),
        arcPts(cx, cy, shW * 0.76, shW * 0.76, 290, 340, 40),
      ];

      // ── 파티클 초기화 ──
      particles = [];
      const counts = [5, 3, 4, 2, 3, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 2, 1, 1, 1];
      paths.forEach((_, idx) => {
        const cnt = counts[idx] ?? 1;
        for (let i = 0; i < cnt; i++) {
          particles.push({
            pathIdx: idx,
            t: Math.random(),
            speed: 0.0008 + Math.random() * 0.0018,
            len: 0.06 + Math.random() * 0.10,
            alpha: 0.6 + Math.random() * 0.4,
          });
        }
      });

      // ── 별 필드 ──
      stars = Array.from({ length: 80 }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 0.4 + Math.random() * 1.2,
        twinkle: 0.3 + Math.random() * 0.7,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    init();
    window.addEventListener('resize', init);

    // ── 패스 그리기 (dim skeleton) ───────────
    const drawPath = (pts: Pt[], opacity: number, width: number, color: string) => {
      if (pts.length < 2) return;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
      ctx.strokeStyle = color;
      ctx.globalAlpha = opacity;
      ctx.lineWidth = width;
      ctx.stroke();
      ctx.globalAlpha = 1;
    };

    // ── 흐르는 빛 트레일 ────────────────────
    const drawTrail = (pts: Pt[], t: number, len: number, baseAlpha: number, time: number) => {
      const STEPS = 32;
      for (let i = 0; i < STEPS; i++) {
        const frac = i / STEPS;
        const tPos = ((t - len * frac + 10) % 1 + 1) % 1;
        const pt = ptOnPath(pts, tPos);
        const a = frac * baseAlpha * (0.8 + 0.2 * Math.sin(time * 2 + frac * 4));
        // head glow
        if (i === 0) {
          const grd = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, 14);
          grd.addColorStop(0, `rgba(100, 210, 255, ${a * 0.9})`);
          grd.addColorStop(0.5, `rgba(0, 160, 255, ${a * 0.4})`);
          grd.addColorStop(1, 'rgba(0, 80, 200, 0)');
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 14, 0, Math.PI * 2);
          ctx.fillStyle = grd;
          ctx.globalAlpha = 1;
          ctx.fill();
          // bright core dot
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 2.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(200, 240, 255, ${a})`;
          ctx.globalAlpha = 1;
          ctx.fill();
        }
        // trail line segments
        if (i < STEPS - 1) {
          const tNext = ((t - len * ((i + 1) / STEPS) + 10) % 1 + 1) % 1;
          const ptNext = ptOnPath(pts, tNext);
          ctx.beginPath();
          ctx.moveTo(pt.x, pt.y);
          ctx.lineTo(ptNext.x, ptNext.y);
          ctx.strokeStyle = `rgba(60, 180, 255, ${a * 0.7})`;
          ctx.lineWidth = 2.5 * (1 - frac * 0.7);
          ctx.globalAlpha = 1;
          ctx.stroke();
        }
      }
    };

    // ── 메인 루프 ────────────────────────────
    let time = 0;
    const draw = () => {
      animId = requestAnimationFrame(draw);
      time += 0.016;

      // background gradient
      const bg = ctx.createRadialGradient(W * 0.58, H * 0.46, 0, W * 0.58, H * 0.50, Math.max(W, H) * 0.85);
      bg.addColorStop(0, '#130828');
      bg.addColorStop(0.4, '#0A1030');
      bg.addColorStop(0.75, '#060B22');
      bg.addColorStop(1, '#030710');
      ctx.globalAlpha = 1;
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // vignette edges
      const vig = ctx.createRadialGradient(W * 0.5, H * 0.5, H * 0.28, W * 0.5, H * 0.5, H * 0.85);
      vig.addColorStop(0, 'rgba(0,0,0,0)');
      vig.addColorStop(1, 'rgba(2,3,14,0.72)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, W, H);

      // stars
      stars.forEach((s) => {
        const a = s.twinkle * (0.5 + 0.5 * Math.sin(time * 1.2 + s.phase));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(180,220,255,${a * 0.6})`;
        ctx.globalAlpha = 1;
        ctx.fill();
      });

      // skeleton paths (dim blue lines)
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      paths.forEach((pts, idx) => {
        const w = idx === 0 ? 1.2 : idx === 1 ? 0.8 : 0.6;
        const op = idx === 0 ? 0.18 : idx <= 4 ? 0.12 : 0.08;
        drawPath(pts, op, w, '#1A6FCC');
      });

      // subtle purple large shield fill-ish glow
      const cx2 = W * 0.60, cy2 = H * 0.50;
      const shW = Math.min(W * 0.55, H * 0.80);
      const shieldGlow = ctx.createRadialGradient(cx2, cy2, 0, cx2, cy2, shW * 0.55);
      shieldGlow.addColorStop(0, 'rgba(60, 20, 120, 0.10)');
      shieldGlow.addColorStop(0.5, 'rgba(30, 10, 80, 0.06)');
      shieldGlow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = shieldGlow;
      ctx.fillRect(0, 0, W, H);

      // flowing light particles
      particles.forEach((p) => {
        const pts = paths[p.pathIdx];
        if (!pts || pts.length < 2) return;
        drawTrail(pts, p.t, p.len, p.alpha, time);
        p.t = (p.t + p.speed) % 1;
      });

      // center emblem subtle glow
      const embGlow = ctx.createRadialGradient(cx2, cy2, 0, cx2, cy2, shW * 0.18);
      embGlow.addColorStop(0, `rgba(0,160,255,${0.06 + 0.03 * Math.sin(time)})`);
      embGlow.addColorStop(1, 'rgba(0,80,200,0)');
      ctx.fillStyle = embGlow;
      ctx.fillRect(0, 0, W, H);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', init);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ display: 'block' }}
    />
  );
}
