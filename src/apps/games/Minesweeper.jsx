import { useContext, useEffect, useState } from 'react';
import UseContext from '../../Context';
import PortfolioWindow from '../../components/PortfolioWindow';

const LEVELS = {
  beginner: { rows: 9, cols: 9, mines: 10 },
  intermediate: { rows: 12, cols: 12, mines: 24 },
};

const emptyBoard = (rows, cols) =>
  Array.from({ length: rows }, (_, r) =>
    Array.from({ length: cols }, (_, c) => ({
      r, c, mine: false, revealed: false, flagged: false, n: 0,
    }))
  );

function plantMines(board, mines, safeR, safeC) {
  const rows = board.length;
  const cols = board[0].length;
  const next = board.map(row => row.map(cell => ({ ...cell })));

  let placed = 0;
  while (placed < mines) {
    const r = Math.floor(Math.random() * rows);
    const c = Math.floor(Math.random() * cols);
    if (next[r][c].mine) continue;
    if (Math.abs(r - safeR) <= 1 && Math.abs(c - safeC) <= 1) continue;
    next[r][c].mine = true;
    placed += 1;
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (next[r][c].mine) continue;
      let n = 0;
      for (let i = -1; i <= 1; i++) {
        for (let j = -1; j <= 1; j++) {
          const rr = r + i, cc = c + j;
          if (rr >= 0 && rr < rows && cc >= 0 && cc < cols && next[rr][cc].mine) n += 1;
        }
      }
      next[r][c].n = n;
    }
  }
  return next;
}

function floodReveal(board, r, c) {
  const rows = board.length;
  const cols = board[0].length;
  const next = board.map(row => row.map(cell => ({ ...cell })));
  const stack = [{ r, c }];

  while (stack.length) {
    const { r: rr, c: cc } = stack.pop();
    const cell = next[rr][cc];
    if (cell.revealed || cell.flagged || cell.mine) continue;
    cell.revealed = true;

    if (cell.n === 0) {
      for (let i = -1; i <= 1; i++) {
        for (let j = -1; j <= 1; j++) {
          const nr = rr + i, nc = cc + j;
          if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && !next[nr][nc].revealed) {
            stack.push({ r: nr, c: nc });
          }
        }
      }
    }
  }
  return next;
}

export default function Minesweeper() {
  const { MinesweeperExpand, setMinesweeperExpand } = useContext(UseContext);
  const [levelName, setLevelName] = useState('beginner');
  const level = LEVELS[levelName];
  const [board, setBoard] = useState(() => emptyBoard(level.rows, level.cols));
  const [status, setStatus] = useState('ready'); // ready | playing | won | lost
  const [time, setTime] = useState(0);
  const [flagMode, setFlagMode] = useState(false);

  const reset = (nextLevel = levelName) => {
    const lv = LEVELS[nextLevel];
    setBoard(emptyBoard(lv.rows, lv.cols));
    setStatus('ready');
    setTime(0);
  };

  useEffect(() => {
    if (status !== 'playing') return;
    const id = setInterval(() => setTime(t => t + 1), 1000);
    return () => clearInterval(id);
  }, [status]);

  const flags = board.flat().filter(cell => cell.flagged).length;

  const checkWin = (b) => {
    const total = b.length * b[0].length;
    const revealed = b.flat().filter(cell => cell.revealed).length;
    return revealed === total - level.mines;
  };

  const reveal = (r, c) => {
    if (status === 'won' || status === 'lost') return;
    let current = board;

    if (status === 'ready') {
      current = plantMines(board, level.mines, r, c);
      setStatus('playing');
    }

    const cell = current[r][c];
    if (cell.revealed || cell.flagged) return;

    if (cell.mine) {
      const boom = current.map(row => row.map(c => c.mine ? { ...c, revealed: true } : c));
      setBoard(boom);
      setStatus('lost');
      return;
    }

    const next = floodReveal(current, r, c);
    setBoard(next);
    if (checkWin(next)) setStatus('won');
  };

  const flag = (r, c) => {
    if (status === 'won' || status === 'lost') return;
    if (board[r][c].revealed) return;
    const next = board.map(row => row.map(cell =>
      cell.r === r && cell.c === c ? { ...cell, flagged: !cell.flagged } : cell
    ));
    setBoard(next);
  };

  const handleCellClick = (r, c) => {
    if (flagMode) flag(r, c);
    else reveal(r, c);
  };

  const face = status === 'lost' ? 'x_x' : status === 'won' ? '^_^' : ':)';

  return (
    <PortfolioWindow
      name="minesweeper"
      state={MinesweeperExpand}
      setState={setMinesweeperExpand}
      icon="minesweeper"
      width={430}
      height={500}
      statusLeft={`mines: ${Math.max(0, level.mines - flags)}`}
      statusRight={`time: ${time}s`}
    >
      <div className="game_wrap minesweeper_wrap">
        <div className="game_hud">
          <button className="win_btn" onClick={() => { setLevelName('beginner'); reset('beginner'); }}>beginner</button>
          <button className="win_btn" onClick={() => { setLevelName('intermediate'); reset('intermediate'); }}>intermediate</button>
          <button className="win_btn" onClick={() => setFlagMode(prev => !prev)}>
            {flagMode ? 'flag mode: on' : 'flag mode: off'}
          </button>
        </div>

        <div className="ms_panel">
          <div className="ms_top">
            <span className="ms_counter">{String(Math.max(0, level.mines - flags)).padStart(3, '0')}</span>
            <button className="ms_face" onClick={() => reset()} aria-label="new game">{face}</button>
            <span className="ms_counter">{String(time).padStart(3, '0')}</span>
          </div>

          <div className="ms_board" style={{ gridTemplateColumns: `repeat(${level.cols}, 1fr)` }}>
            {board.flat().map(cell => {
              const showMine = cell.revealed && cell.mine;
              const cls = [
                'ms_cell',
                cell.revealed ? 'ms_revealed' : '',
                showMine ? 'ms_mine' : '',
                cell.flagged && !cell.revealed ? 'ms_flagged' : '',
                cell.revealed && !cell.mine && cell.n > 0 ? `ms_n${cell.n}` : '',
              ].join(' ');
              return (
                <button
                  key={`${cell.r}-${cell.c}`}
                  className={cls}
                  onClick={() => handleCellClick(cell.r, cell.c)}
                  onContextMenu={(e) => { e.preventDefault(); flag(cell.r, cell.c); }}
                  aria-label={`cell ${cell.r},${cell.c}`}
                >
                  {cell.flagged && !cell.revealed ? '⚑' : showMine ? '✹' : cell.revealed && cell.n > 0 ? cell.n : ''}
                </button>
              );
            })}
          </div>
        </div>

        {status === 'won' && <p className="game_msg">cleared it. suspiciously competent of you.</p>}
        {status === 'lost' && <p className="game_msg">boom. that one is on you.</p>}
        <p className="game_hint">left click reveals, right click flags. on a phone, use flag mode.</p>
      </div>
    </PortfolioWindow>
  );
}
