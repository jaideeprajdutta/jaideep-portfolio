import { useContext, useEffect, useRef, useState } from 'react';
import UseContext from '../../Context';
import PortfolioWindow from '../../components/PortfolioWindow';

const SIZE = 18;
const TICK = 140;

const initialGame = () => ({
  snake: [{ x: 8, y: 9 }, { x: 7, y: 9 }, { x: 6, y: 9 }],
  dir: { x: 1, y: 0 },
  food: { x: 13, y: 9 },
  score: 0,
  over: false,
});

export default function Snake() {
  const { SnakeExpand, setSnakeExpand } = useContext(UseContext);
  const [game, setGame] = useState(initialGame);
  const [running, setRunning] = useState(false);
  const dirQueue = useRef([]);

  const isVisible = SnakeExpand.show && !SnakeExpand.hide;

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setGame(prev => {
        if (prev.over) return prev;

        let dir = prev.dir;
        while (dirQueue.current.length) {
          const next = dirQueue.current.shift();
          if (next.x !== -dir.x || next.y !== -dir.y) {
            dir = next;
            break;
          }
        }

        const head = { x: prev.snake[0].x + dir.x, y: prev.snake[0].y + dir.y };

        if (head.x < 0 || head.y < 0 || head.x >= SIZE || head.y >= SIZE) {
          return { ...prev, dir, over: true };
        }
        if (prev.snake.some((s, i) => i < prev.snake.length - 1 && s.x === head.x && s.y === head.y)) {
          return { ...prev, dir, over: true };
        }

        const ate = head.x === prev.food.x && head.y === prev.food.y;
        const snake = [head, ...prev.snake];
        if (!ate) snake.pop();

        let food = prev.food;
        if (ate) {
          do {
            food = { x: Math.floor(Math.random() * SIZE), y: Math.floor(Math.random() * SIZE) };
          } while (snake.some(s => s.x === food.x && s.y === food.y));
        }

        return { snake, dir, food, score: prev.score + (ate ? 10 : 0), over: false };
      });
    }, TICK);
    return () => clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (game.over) setRunning(false);
  }, [game.over]);

  const turn = (x, y) => {
    dirQueue.current.push({ x, y });
    if (!running && !game.over) setRunning(true);
  };

  useEffect(() => {
    if (!isVisible) return;

    const onKey = (e) => {
      const key = e.key.toLowerCase();
      if (key === 'arrowup' || key === 'w') { e.preventDefault(); turn(0, -1); }
      if (key === 'arrowdown' || key === 's') { e.preventDefault(); turn(0, 1); }
      if (key === 'arrowleft' || key === 'a') { e.preventDefault(); turn(-1, 0); }
      if (key === 'arrowright' || key === 'd') { e.preventDefault(); turn(1, 0); }
      if (key === ' ') { e.preventDefault(); setRunning(prev => !prev); }
    };

    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isVisible, running, game.over]);

  const restart = () => {
    dirQueue.current = [];
    setGame(initialGame());
    setRunning(true);
  };

  const snakeSet = new Set(game.snake.map(s => `${s.x},${s.y}`));
  const head = game.snake[0];

  return (
    <PortfolioWindow
      name="snake"
      state={SnakeExpand}
      setState={setSnakeExpand}
      icon="snake"
      width={420}
      height={470}
      statusLeft={`score: ${game.score}`}
      statusRight={game.over ? 'game over' : running ? 'running' : 'paused'}
    >
      <div className="game_wrap">
        <div className="game_hud">
          <span>score: {game.score}</span>
          <span>{game.over ? 'game over' : running ? 'running' : 'paused'}</span>
          <button className="win_btn" onClick={running ? () => setRunning(false) : () => setRunning(true)}>
            {running ? 'pause' : 'play'}
          </button>
          <button className="win_btn" onClick={restart}>new game</button>
        </div>

        <div className="snake_board" aria-label="snake board">
          {Array.from({ length: SIZE * SIZE }, (_, i) => {
            const x = i % SIZE;
            const y = Math.floor(i / SIZE);
            const isSnake = snakeSet.has(`${x},${y}`);
            const isHead = head.x === x && head.y === y;
            const isFood = game.food.x === x && game.food.y === y;
            return (
              <div
                key={i}
                className={`snake_cell${isSnake ? ' snake_body' : ''}${isHead ? ' snake_head' : ''}${isFood ? ' snake_food' : ''}`}
              />
            );
          })}
        </div>

        {game.over && <p className="game_msg">crashed. that's the whole game.</p>}

        <div className="dpad" aria-label="snake controls">
          <button onClick={() => turn(0, -1)} aria-label="up">up</button>
          <div>
            <button onClick={() => turn(-1, 0)} aria-label="left">left</button>
            <button onClick={() => turn(0, 1)} aria-label="down">down</button>
            <button onClick={() => turn(1, 0)} aria-label="right">right</button>
          </div>
        </div>

        <p className="game_hint">arrow keys or wasd. space pauses.</p>
      </div>
    </PortfolioWindow>
  );
}
