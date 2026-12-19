import { useContext, useEffect, useRef, useState } from 'react';
import UseContext from '../../Context';
import PortfolioWindow from '../../components/PortfolioWindow';

const W = 320;
const H = 480;
const DEG = Math.PI / 180;

const BUMPERS = [
  { x: 100, y: 165, r: 17 },
  { x: 220, y: 165, r: 17 },
  { x: 160, y: 105, r: 15 },
  { x: 160, y: 240, r: 18 },
];

const WALLS = [
  [14, 36, 14, 400],
  [14, 400, 85, 455],
  [306, 36, 306, 460],
  [14, 36, 306, 36],
  [272, 110, 272, 460],
  [272, 400, 235, 455],
];

const initialGame = () => ({
  ball: { x: 289, y: 428, vx: 0, vy: 0, alive: true },
  leftActive: false,
  rightActive: false,
  launched: false,
  score: 0,
  balls: 3,
  over: false,
  message: 'press space to launch',
});

function flipperGeometry(side, active) {
  if (side === 'left') {
    const angle = (active ? -20 : 25) * DEG;
    return { pivot: { x: 95, y: 405 }, tip: { x: 95 + 50 * Math.cos(angle), y: 405 + 50 * Math.sin(angle) }, active };
  }
  const angle = (active ? 200 : 155) * DEG;
  return { pivot: { x: 215, y: 405 }, tip: { x: 215 + 50 * Math.cos(angle), y: 405 + 50 * Math.sin(angle) }, active };
}

export default function Pinball() {
  const { PinballExpand, setPinballExpand } = useContext(UseContext);
  const canvasRef = useRef(null);
  const gameRef = useRef(initialGame());
  const hudRef = useRef({ score: 0, balls: 3, message: 'press space to launch' });
  const [hud, setHud] = useState(hudRef.current);

  const reset = () => {
    gameRef.current = initialGame();
    hudRef.current = { score: 0, balls: 3, message: 'press space to launch' };
    setHud(hudRef.current);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf;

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
          ball.vy += ny * boost - 1.2;
        }
      }
    };

    const step = (dt) => {
      const g = gameRef.current;
      const ball = g.ball;
      if (!ball.alive || g.over) return;

      ball.r = 6;
      ball.vy += 0.16 * dt;
      ball.vx *= 0.999;
      ball.vy *= 0.999;

      const speed = Math.hypot(ball.vx, ball.vy);
      if (speed > 13) {
        ball.vx = (ball.vx / speed) * 13;
        ball.vy = (ball.vy / speed) * 13;
      }

      ball.x += ball.vx * dt;
      ball.y += ball.vy * dt;

      for (const [x1, y1, x2, y2] of WALLS) collideSegment(ball, x1, y1, x2, y2);

      for (const bumper of BUMPERS) {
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
          g.score += 100;
        }
      }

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
          g.message = 'game over - press restart';
        } else {
          g.ball = { x: 289, y: 428, vx: 0, vy: 0, alive: true };
          g.launched = false;
          g.message = `ball lost - ${g.balls} left`;
        }
      }

      if (ball.x > 272 && ball.y > 440) { // resting in the plunger lane
        ball.x = 289;
        ball.y = 428;
        ball.vx = 0;
        ball.vy = 0;
        if (g.launched) {
          g.launched = false;
          g.message = 'press space to launch';
        }
      }

      if (
        hudRef.current.score !== g.score ||
        hudRef.current.balls !== g.balls ||
        hudRef.current.message !== g.message
      ) {
        hudRef.current = { score: g.score, balls: g.balls, message: g.message };
        setHud(hudRef.current);
      }
    };

    const draw = () => {
      const g = gameRef.current;

      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, '#05060f');
      sky.addColorStop(0.55, '#0d1229');
      sky.addColorStop(1, '#1a1026');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      for (let i = 0; i < 70; i++) {
        const sx = (i * 97) % W;
        const sy = (i * 53) % (H - 80);
        ctx.fillRect(sx, sy, i % 7 === 0 ? 2 : 1, i % 7 === 0 ? 2 : 1);
      }

      // table walls
      ctx.strokeStyle = '#7e8ad6';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      for (const [x1, y1, x2, y2] of WALLS) {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }

      // bumpers
      for (const b of BUMPERS) {
        const glow = ctx.createRadialGradient(b.x, b.y, 2, b.x, b.y, b.r + 6);
        glow.addColorStop(0, '#b7c4ff');
        glow.addColorStop(0.6, '#4a5bc4');
        glow.addColorStop(1, 'rgba(74,91,196,0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r + 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#2a3577';
        ctx.strokeStyle = '#9aa8ff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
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

      // ball
      const ball = g.ball;
      if (ball.alive) {
        const shine = ctx.createRadialGradient(ball.x - 2, ball.y - 2, 1, ball.x, ball.y, 7);
        shine.addColorStop(0, '#ffffff');
        shine.addColorStop(0.5, '#cfd6e6');
        shine.addColorStop(1, '#6b7489');
        ctx.fillStyle = shine;
        ctx.beginPath();
        ctx.arc(ball.x, ball.y, 6, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = '#7e8ad6';
      ctx.font = '11px monospace';
      ctx.fillText('space cadet-ish', 20, 470);
    };

    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(2, (now - last) / 16.67);
      last = now;
      step(dt);
      draw();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const launch = () => {
      const g = gameRef.current;
      if (g.over) return;
      if (!g.launched) {
        g.ball.vx = -0.4;
        g.ball.vy = -11;
        g.launched = true;
        g.message = 'in play';
      }
    };

    const onDown = (e) => {
      const key = e.key;
      if (key === 'ArrowLeft') { gameRef.current.leftActive = true; e.preventDefault(); }
      if (key === 'ArrowRight') { gameRef.current.rightActive = true; e.preventDefault(); }
      if (key === ' ') { launch(); e.preventDefault(); }
    };
    const onUp = (e) => {
      if (e.key === 'ArrowLeft') gameRef.current.leftActive = false;
      if (e.key === 'ArrowRight') gameRef.current.rightActive = false;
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

  const launch = () => {
    const g = gameRef.current;
    if (g.over || g.launched) return;
    g.ball.vx = -0.4;
    g.ball.vy = -11;
    g.launched = true;
    g.message = 'in play';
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
      statusRight={`balls: ${hud.balls}`}
    >
      <div className="game_wrap pinball_wrap">
        <div className="game_hud">
          <span>score: {hud.score}</span>
          <span>balls: {hud.balls}</span>
          <button className="win_btn" onClick={launch}>launch</button>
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
            onMouseDown={() => setFlipper('right', true)}
            onMouseUp={() => setFlipper('right', false)}
            onMouseLeave={() => setFlipper('right', false)}
            onTouchStart={(e) => { e.preventDefault(); setFlipper('right', true); }}
            onTouchEnd={() => setFlipper('right', false)}
          >
            right flipper
          </button>
        </div>

        <p className="game_hint">{hud.message}</p>
      </div>
    </PortfolioWindow>
  );
}
