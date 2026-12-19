import { useContext } from 'react';
import UseContext from '../Context';
import PortfolioWindow from '../components/PortfolioWindow';
import { imageMapping } from '../components/function/AppFunctions';

const games = [
  { name: 'minesweeper', label: 'minesweeper', blurb: 'classic mine field. left click reveals, right click flags, ego takes damage.' },
  { name: 'solitaire', label: 'solitaire', blurb: 'klondike. click a card to pick it up, click a pile to drop it.' },
  { name: '3d pinball', label: '3d pinball', blurb: 'space-cadet-flavoured pinball. flippers on arrow keys, launch with space.' },
  { name: 'snake', label: 'snake', blurb: 'eat, grow, do not crash. arrow keys or the on-screen pad.' },
];

export default function Games() {
  const { GamesExpand, setGamesExpand, handleShow } = useContext(UseContext);

  return (
    <PortfolioWindow
      name="games"
      state={GamesExpand}
      setState={setGamesExpand}
      icon="games"
      width={560}
      height={420}
      statusLeft="4 game(s)"
      statusRight="double click to play"
    >
      <div className="app_intro">
        <h2 className="app_title">games</h2>
        <p className="app_subtitle">the fun part of the computer. all of these actually work.</p>
      </div>

      <div className="game_grid">
        {games.map(game => (
          <div className="game_card" key={game.name} onDoubleClick={() => handleShow(game.name)}>
            <img src={imageMapping(game.name)} alt="" />
            <div className="game_card_body">
              <h3>{game.label}</h3>
              <p>{game.blurb}</p>
              <button className="win_btn" onClick={() => handleShow(game.name)}>play</button>
            </div>
          </div>
        ))}
      </div>
    </PortfolioWindow>
  );
}
