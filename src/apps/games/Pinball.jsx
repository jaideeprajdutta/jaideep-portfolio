import { useContext, useEffect, useRef, useState } from 'react';
import UseContext from '../../Context';
import PortfolioWindow from '../../components/PortfolioWindow';

const W = 320;
const H = 480;
const DEG = Math.PI / 180;

const BUMPERS = [
  { x: 100, y: 172, r: 16, points: 100 },
  { x: 220, y: 172, r: 16, points: 100 },
  { x: 160, y: 112, r: 14, points: 150 },
  { x: 132, y: 228, r: 12, points: 75 },
  { x: 188, y: 228, r: 12, points: 75 },
];

const WALLS = [
  [14, 40, 14, 380],
  [14, 380, 80, 430],
  [306, 40, 306, 460],
  [14, 40, 306, 40],
  [272, 120, 272, 460],
  [272, 380, 232, 430],
];

const SLINGSHOTS = [
  { a: [62, 352], b: [92, 326], side: 'left' },
  { a: [258, 352], b: [228, 326], side: 'right' },
];

const TARGET_SPOTS = [
  { x: 115, y: 300 },
  { x: 150, y: 300 },
  { x: 185, y: 300 },
];

const LANE_SPOTS = [
  { x: 118, y: 72 },
  { x: 152, y: 58 },
  { x: 186, y: 72 },
];

const RAMP_PATH = [
  [48, 300], [36, 250], [34, 196], [44, 146], [70, 106],
  [110, 78], [155, 62], [205, 60], [235, 78],
];

const STARFIELD = Array.from({ length: 90 }, (_, i) => ({
  x: (i * 97 + 13) % W,
  y: (i * 53 + 7) % (H - 60),
  big: i % 9 === 0,
}));

const initialGame = () => ({
  ball: { x: 292, y: 428, vx: 0, vy: 0, r: 6, alive: true },
  leftActive: false,
  rightActive: false,
  charging: false,
  power: 0,
  launched: false,
  score: 0,
  balls: 3,
  multiplier: 1,
  over: false,
  paused: false,
  message: 'hold space to charge, release to launch',
  messageTimer: 0,
  bumpers: BUMPERS.map(b => ({ ...b, cooldown: 0 })),
  targets: TARGET_SPOTS.map(t => ({ ...t, r: 8, down: false })),
  lanes: LANE_SPOTS.map(l => ({ ...l, r: 9, lit: false })),
  ramp: null,
  targetReset: 0,
  laneReset: 0,
});

function flipperGeometry(side, active) {
  if (side === 'left') {
    const angle = (active ? -20 : 25) * DEG;
    return { pivot: { x: 95, y: 405 }, tip: { x: 95 + 50 * Math.cos(angle), y: 405 + 50 * Math.sin(angle) }, active };
  }
  const angle = (active ? 200 : 155) * DEG;
  return { pivot: { x: 215, y: 405 }, tip: { x: 215 + 50 * Math.cos(angle), y: 405 + 50 * Math.sin(angle) }, active };
}

function rampPoint(t) {
  const scaled = t * (RAMP_PATH.length - 1);
  const i = Math.min(RAMP_PATH.length - 2, Math.floor(scaled));
  const frac = scaled - i;
  const a = RAMP_PATH[i];
  const b = RAMP_PATH[i + 1];
  return { x: a[0] + (b[0] - a[0]) * frac, y: a[1] + (b[1] - a[1]) * frac };
}

export default function Pinball() {
  const { PinballExpand, setPinballExpand } = useContext(UseContext);
  const canvasRef = useRef(null);
  const gameRef = useRef(initialGame());
  const hudRef = useRef({ score: 0, balls: 3, multiplier: 1, over: false, message: 'hold space to charge, release to launch' });
  const [hud, setHud] = useState(hudRef.current);

  const reset = () => {
    gameRef.current = initialGame();
    hudRef.current = { score: 0, balls: 3, multiplier: 1, over: false, message: 'hold space to charge, release to launch' };
    setHud(hudRef.current);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf;

    const say = (g, text) => {
      g.message = text;
      g.messageTimer = 150;
    };

    const collideSegment = (ball, x1, y1, x2, y2, restitution = 0.72, boost = 0) => {
      const abx = x2 - x1;
      const aby = y2 - y1;
      const len2 = abx * abx + aby * aby || 1;
      let t = ((ball.x - x1) * abx + (ball.y - y1) * aby) / len2;
      t = Math.max(0, Math.min(1, t));
      const px = x1 + abx * t;
      const py = y1 + aby * t;
      let dx = ball.x - px;
      let dy = ball.y - py;
      let dist = Math.hypot(dx, dy);
      const min = ball.r + 3;

      if (dist < min) {
        if (dist === 0) { dist = 0.01; dx = 0; dy = -1; }
        const nx = dx / dist;
        const ny = dy / dist;
        ball.x = px + nx * min;
        ball.y = py + ny * min;
        const dot = ball.vx * nx + ball.vy * ny;
        if (dot < 0) {
          ball.vx -= (1 + restitution) * dot * nx;
          ball.vy -= (1 + restitution) * dot * ny;
        }
        if (boost) {
          ball.vx += nx * boost;
          ball.vy += ny * boost - 1;
        }
        return true;
      }
      return false;
    };

    const step = (dt) => {
      const g = gameRef.current;
      if (g.over || g.paused) return;

      if (g.messageTimer > 0) g.messageTimer -= dt;

      if (g.charging) g.power = Math.min(1, g.power + 0.018 * dt);

      if (g.ramp) { // riding the orbit ramp
        g.ramp.t += 0.02 * dt;
        if (g.ramp.t >= 1) {
          const exit = RAMP_PATH[RAMP_PATH.length - 1];
          g.ball.x = exit[0];
          g.ball.y = exit[1];
          g.ball.vx = 2.2;
          g.ball.vy = 1.6;
          g.ramp = null;
          say(g, 'orbit complete! +2500');
        }
        return;
      }

      const ball = g.ball;
      if (!ball.alive) return;

      ball.vy += 0.16 * dt;
      ball.vx *= 0.999;
      ball.vy *= 0.999;

      const speed = Math.hypot(ball.vx, ball.vy);
      if (speed > 13) {
        ball.vx = (ball.vx / speed) * 13;
        ball.vy = (ball.vy / speed) * 13;
      }

      // launch chute: once the ball clears the top of the plunger lane,
      // nudge it left so it actually enters the playfield
      if (ball.x > 272 && ball.y < 140 && ball.vy < 0) {
        ball.vx = Math.min(ball.vx, -5);
      }

      ball.x += ball.vx * dt;
      ball.y += ball.vy * dt;

      for (const [x1, y1, x2, y2] of WALLS) collideSegment(ball, x1, y1, x2, y2);

      // slingshots
      for (const sling of SLINGSHOTS) {
        if (collideSegment(ball, sling.a[0], sling.a[1], sling.b[0], sling.b[1], 0.6, 4)) {
          g.score += 50;
        }
      }

      // bumpers
      for (const bumper of g.bumpers) {
        if (bumper.cooldown > 0) bumper.cooldown -= dt;
        const dx = ball.x - bumper.x;
        const dy = ball.y - bumper.y;
        const dist = Math.hypot(dx, dy);
        const min = bumper.r + ball.r;
        if (dist < min && dist > 0) {
          const nx = dx / dist;
          const ny = dy / dist;
          ball.x = bumper.x + nx * min;
          ball.y = bumper.y + ny * min;
          const dot = ball.vx * nx + ball.vy * ny;
          ball.vx -= 2 * dot * nx;
          ball.vy -= 2 * dot * ny;
          ball.vx *= 1.08;
          ball.vy *= 1.08;
          if (bumper.cooldown <= 0) {
            g.score += bumper.points * g.multiplier;
            bumper.cooldown = 10;
          }
        }
      }

      // drop targets
      for (const target of g.targets) {
        if (target.down) continue;
        const dx = ball.x - target.x;
        const dy = ball.y - target.y;
        const dist = Math.hypot(dx, dy);
        if (dist < target.r + ball.r) {
          const nx = dx / (dist || 1);
          const ny = dy / (dist || 1);
          ball.x = target.x + nx * (target.r + ball.r);
          ball.y = target.y + ny * (target.r + ball.r);
          const dot = ball.vx * nx + ball.vy * ny;
          ball.vx -= 1.7 * dot * nx;
          ball.vy -= 1.7 * dot * ny;

          target.down = true;
          g.score += 250 * g.multiplier;

          if (g.targets.every(t => t.down)) {
            g.score += 5000 * g.multiplier;
            g.multiplier = Math.min(3, g.multiplier + 1);
            say(g, 'target bank cleared! multiplier up');
            g.targetReset = 120;
          }
        }
      }

      if (g.targetReset > 0) {
        g.targetReset -= dt;
        if (g.targetReset <= 0) g.targets.forEach(t => { t.down = false; });
      }

      // top rollover lanes
      for (const lane of g.lanes) {
        const dx = ball.x - lane.x;
        const dy = ball.y - lane.y;
        if (!lane.lit && Math.hypot(dx, dy) < lane.r + ball.r) {
          lane.lit = true;
          g.score += 100 * g.multiplier;
          if (g.lanes.every(l => l.lit)) {
            g.score += 1000 * g.multiplier;
            say(g, 'all lanes lit! +1000');
            g.laneReset = 90;
          }
        }
      }

      if (g.laneReset > 0) {
        g.laneReset -= dt;
        if (g.laneReset <= 0) g.lanes.forEach(l => { l.lit = false; });
      }

      // orbit ramp entrance
      if (!g.ramp && ball.vy < -1.5) {
        const dx = ball.x - RAMP_PATH[0][0];
        const dy = ball.y - RAMP_PATH[0][1];
        if (Math.hypot(dx, dy) < 16) {
          g.ramp = { t: 0 };
          g.score += 2500 * g.multiplier;
        }
      }

      // flippers
      for (const side of ['left', 'right']) {
        const active = side === 'left' ? g.leftActive : g.rightActive;
        const f = flipperGeometry(side, active);
        collideSegment(ball, f.pivot.x, f.pivot.y, f.tip.x, f.tip.y, 0.6, active ? 5.5 : 0);
      }

      // drain
      if (ball.y > 465 && ball.x < 272) {
        g.balls -= 1;
        if (g.balls <= 0) {
          g.over = true;
          say(g, 'game over');
        } else {
          g.ball = { x: 292, y: 428, vx: 0, vy: 0, r: 6, alive: true };
          g.launched = false;
          g.power = 0;
          g.charging = false;
          say(g, `ball lost - ${g.balls} left`);
        }
      }

      // resting in the plunger lane
      if (ball.x > 272 && ball.y > 440) {
        ball.x = 292;
        ball.y = 428;
        ball.vx = 0;
        ball.vy = 0;
        if (g.launched) {
          g.launched = false;
          g.power = 0;
          say(g, 'hold space to charge, release to launch');
        }
      }

      const h = hudRef.current;
      if (h.score !== g.score || h.balls !== g.balls || h.multiplier !== g.multiplier || h.over !== g.over ||
          (g.messageTimer > 0 && h.message !== g.message)) {
        hudRef.current = { score: g.score, balls: g.balls, multiplier: g.multiplier, over: g.over, message: g.messageTimer > 0 ? g.message : '' };
        setHud(hudRef.current);
      }
    };

    const draw = () => {
      const g = gameRef.current;
      const ball = g.ball;

      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, '#050814');
      sky.addColorStop(0.6, '#0d1230');
      sky.addColorStop(1, '#170f2a');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      for (const star of STARFIELD) {
        ctx.fillStyle = star.big ? 'rgba(255,255,255,.9)' : 'rgba(255,255,255,.5)';
        ctx.fillRect(star.x, star.y, star.big ? 2 : 1, star.big ? 2 : 1);
      }

      // planet
      const planet = ctx.createRadialGradient(70, 70, 4, 70, 70, 34);
      planet.addColorStop(0, '#5c4b8a');
      planet.addColorStop(1, 'rgba(34,25,60,0)');
      ctx.fillStyle = planet;
      ctx.beginPath();
      ctx.arc(70, 70, 34, 0, Math.PI * 2);
      ctx.fill();

      // ramp
      ctx.strokeStyle = 'rgba(120, 220, 255, .45)';
      ctx.lineWidth = 7;
      ctx.beginPath();
      RAMP_PATH.forEach(([x, y], i) => i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y));
      ctx.stroke();
      ctx.strokeStyle = 'rgba(190, 240, 255, .7)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // walls
      ctx.strokeStyle = '#7e8ad6';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      for (const [x1, y1, x2, y2] of WALLS) {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }

      // slingshots
      for (const sling of SLINGSHOTS) {
        ctx.fillStyle = 'rgba(255, 120, 120, .25)';
        ctx.strokeStyle = '#d97e8a';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(sling.a[0], sling.a[1]);
        ctx.lineTo(sling.b[0], sling.b[1]);
        ctx.lineTo(sling.side === 'left' ? sling.a[0] : sling.a[0], 380);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      // bumpers
      for (const b of g.bumpers) {
        const glow = ctx.createRadialGradient(b.x, b.y, 2, b.x, b.y, b.r + 8);
        glow.addColorStop(0, '#b7c4ff');
        glow.addColorStop(0.6, '#4a5bc4');
        glow.addColorStop(1, 'rgba(74,91,196,0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r + 8, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#2a3577';
        ctx.strokeStyle = '#9aa8ff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // targets
      for (const t of g.targets) {
        ctx.fillStyle = t.down ? '#3a3a4a' : '#ff6b6b';
        ctx.strokeStyle = t.down ? '#222' : '#ffd0d0';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.rect(t.x - 6, t.y - 4, 12, 9);
        ctx.fill();
        ctx.stroke();
      }

      // lanes
      for (const lane of g.lanes) {
        ctx.fillStyle = lane.lit ? '#ffe28a' : 'rgba(255,255,255,.15)';
        ctx.strokeStyle = 'rgba(255,255,255,.6)';
        ctx.beginPath();
        ctx.arc(lane.x, lane.y, lane.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // flippers
      for (const side of ['left', 'right']) {
        const active = side === 'left' ? g.leftActive : g.rightActive;
        const f = flipperGeometry(side, active);
        ctx.strokeStyle = active ? '#ffd27a' : '#c0c0c0';
        ctx.lineWidth = 9;
        ctx.beginPath();
        ctx.moveTo(f.pivot.x, f.pivot.y);
        ctx.lineTo(f.tip.x, f.tip.y);
        ctx.stroke();
        ctx.fillStyle = '#444';
        ctx.beginPath();
        ctx.arc(f.pivot.x, f.pivot.y, 4, 0, Math.PI * 2);
        ctx.fill();
      }

      // ball (or ramp-rider)
      const pos = g.ramp ? rampPoint(g.ramp.t) : ball;
      if (ball.alive && pos) {
        const shine = ctx.createRadialGradient(pos.x - 2, pos.y - 2, 1, pos.x, pos.y, 7);
        shine.addColorStop(0, '#ffffff');
        shine.addColorStop(0.5, '#cfd6e6');
        shine.addColorStop(1, '#6b7489');
        ctx.fillStyle = shine;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 6, 0, Math.PI * 2);
        ctx.fill();
      }

      // plunger charge meter
      if (!g.launched && !g.over) {
        ctx.strokeStyle = '#7e8ad6';
        ctx.strokeRect(282, 320, 14, 110);
        ctx.fillStyle = '#66e0a3';
        ctx.fillRect(284, 428 - g.power * 106, 10, g.power * 106);
      }

      // message
      if (g.messageTimer > 0 && g.message) {
        ctx.fillStyle = 'rgba(0,0,0,.55)';
        ctx.fillRect(40, 8, 240, 18);
        ctx.fillStyle = '#ffe28a';
        ctx.font = '11px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(g.message, 160, 21);
        ctx.textAlign = 'left';
      }

      // multiplier
      ctx.fillStyle = '#8fd3ff';
      ctx.font = '10px monospace';
      ctx.fillText(`x${g.multiplier}`, 24, 26);

      if (g.over) {
        ctx.fillStyle = 'rgba(0,0,0,.7)';
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#e8eefc';
        ctx.font = '20px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('game over', 160, 210);
        ctx.font = '12px monospace';
        ctx.fillText(`final score: ${g.score}`, 160, 236);
        ctx.fillStyle = '#8fd3ff';
        ctx.fillText('press restart to play again', 160, 258);
        ctx.textAlign = 'left';
      }
    };

    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(2, (now - last) / 16.67);
      last = now;
      // sub-step for stabler collisions
      step(dt / 2);
      step(dt / 2);
      draw();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const launch = () => {
      const g = gameRef.current;
      if (g.over || g.launched) return;
      g.ball.vx = -2 - g.power * 1.5;
      g.ball.vy = -(6 + g.power * 7);
      g.launched = true;
      g.charging = false;
      g.power = 0;
    };

    const onDown = (e) => {
      const key = e.key;
      if (key === 'ArrowLeft') { gameRef.current.leftActive = true; e.preventDefault(); }
      if (key === 'ArrowRight') { gameRef.current.rightActive = true; e.preventDefault(); }
      if (key === ' ') {
        e.preventDefault();
        if (!gameRef.current.charging && !gameRef.current.launched) gameRef.current.charging = true;
      }
      if (key.toLowerCase() === 'p') gameRef.current.paused = !gameRef.current.paused;
      if (key.toLowerCase() === 'r') reset();
    };
    const onUp = (e) => {
      if (e.key === 'ArrowLeft') gameRef.current.leftActive = false;
      if (e.key === 'ArrowRight') gameRef.current.rightActive = false;
      if (e.key === ' ') {
        e.preventDefault();
        launch();
      }
    };

    document.addEventListener('keydown', onDown);
    document.addEventListener('keyup', onUp);
    return () => {
      document.removeEventListener('keydown', onDown);
      document.removeEventListener('keyup', onUp);
    };
  }, []);

  const setFlipper = (side, active) => {
    if (side === 'left') gameRef.current.leftActive = active;
    else gameRef.current.rightActive = active;
  };

  const startCharge = () => {
    if (!gameRef.current.launched && !gameRef.current.over) gameRef.current.charging = true;
  };

  const releaseLaunch = () => {
    const g = gameRef.current;
    if (g.over || g.launched) return;
    g.ball.vx = -2 - g.power * 1.5;
    g.ball.vy = -(6 + g.power * 7);
    g.launched = true;
    g.charging = false;
    g.power = 0;
  };

  return (
    <PortfolioWindow
      name="3d pinball"
      state={PinballExpand}
      setState={setPinballExpand}
      icon="pinball"
      width={420}
      height={600}
      statusLeft={`score: ${hud.score}`}
      statusRight={`balls: ${hud.balls} · x${hud.multiplier}`}
    >
      <div className="game_wrap pinball_wrap">
        <div className="game_hud">
          <span>score: {hud.score}</span>
          <span>balls: {hud.balls}</span>
          <span>multiplier: x{hud.multiplier}</span>
          <button className="win_btn" onClick={reset}>restart</button>
        </div>

        <canvas ref={canvasRef} width={W} height={H} className="pinball_canvas" />

        <div className="pinball_controls">
          <button
            onMouseDown={() => setFlipper('left', true)}
            onMouseUp={() => setFlipper('left', false)}
            onMouseLeave={() => setFlipper('left', false)}
            onTouchStart={(e) => { e.preventDefault(); setFlipper('left', true); }}
            onTouchEnd={() => setFlipper('left', false)}
          >
            left flipper
          </button>
          <button
            className="pinball_launch"
            onMouseDown={startCharge}
            onMouseUp={releaseLaunch}
            onTouchStart={(e) => { e.preventDefault(); startCharge(); }}
            onTouchEnd={releaseLaunch}
          >
            hold to launch
          </button>
          <button
            onMouseDown={() => setFlipper('right', true)}
            onMouseUp={() => setFlipper('right', false)}
            onMouseLeave={() => setFlipper('right', false)}
            onTouchStart={(e) => { e.preventDefault(); setFlipper('right', true); }}
            onTouchEnd={() => setFlipper('right', false)}
          >
            right flipper
          </button>
        </div>

        <p className="game_hint">
          {hud.message || 'left/right arrows for flippers. hold space to charge, release to launch. p pauses, r restarts.'}
        </p>
      </div>
    </PortfolioWindow>
  );
}
