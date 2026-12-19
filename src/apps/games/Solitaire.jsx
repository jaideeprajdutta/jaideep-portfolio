import { useContext, useState } from 'react';
import UseContext from '../../Context';
import PortfolioWindow from '../../components/PortfolioWindow';

const SUITS = [
  { symbol: '♠', red: false },
  { symbol: '♥', red: true },
  { symbol: '♦', red: true },
  { symbol: '♣', red: false },
];
const RANKS = ['', 'a', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'j', 'q', 'k'];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function deal() {
  const deck = [];
  for (let s = 0; s < 4; s++) {
    for (let r = 1; r <= 13; r++) {
      deck.push({ id: `${s}-${r}`, suit: s, rank: r, faceUp: false });
    }
  }
  const shuffled = shuffle(deck);
  const tableau = Array.from({ length: 7 }, () => []);
  for (let col = 0; col < 7; col++) {
    for (let row = 0; row <= col; row++) {
      const card = shuffled.pop();
      tableau[col].push({ ...card, faceUp: row === col });
    }
  }
  return {
    tableau,
    foundations: [[], [], [], []],
    stock: shuffled,
    waste: [],
    won: false,
  };
}

const isRed = (card) => SUITS[card.suit].red;

function canPlaceOnTableau(card, pile) {
  const top = pile[pile.length - 1];
  if (!top) return card.rank === 13;
  return top.faceUp && top.rank === card.rank + 1 && isRed(top) !== isRed(card);
}

function canPlaceOnFoundation(card, foundation) {
  if (foundation.length === 0) return card.rank === 1;
  const top = foundation[foundation.length - 1];
  return top.suit === card.suit && top.rank === card.rank - 1;
}

function isRunStart(pile, index) {
  const cards = pile.slice(index);
  if (!cards.length || !cards.every(c => c.faceUp)) return false;
  for (let i = 0; i < cards.length - 1; i++) {
    if (cards[i].rank !== cards[i + 1].rank + 1) return false;
    if (isRed(cards[i]) === isRed(cards[i + 1])) return false;
  }
  return true;
}

function Card({ card, style, selected, onClick, onDoubleClick, emptySlot }) {
  if (!card) {
    return <div className="sol_card sol_empty" style={style} onClick={onClick}>{emptySlot || ''}</div>;
  }
  if (!card.faceUp) {
    return <div className="sol_card sol_back" style={style} onClick={onClick} />;
  }
  const suit = SUITS[card.suit];
  return (
    <div
      className={`sol_card sol_front${suit.red ? ' red' : ''}${selected ? ' selected' : ''}`}
      style={style}
      onClick={onClick}
      onDoubleClick={onDoubleClick}
    >
      <span className="sol_rank">{RANKS[card.rank]}</span>
      <span className="sol_suit">{suit.symbol}</span>
    </div>
  );
}

export default function Solitaire() {
  const { SolitaireExpand, setSolitaireExpand } = useContext(UseContext);
  const [game, setGame] = useState(deal);
  const [sel, setSel] = useState(null);
  const [moves, setMoves] = useState(0);

  const newGame = () => {
    setGame(deal());
    setSel(null);
    setMoves(0);
  };

  const checkWin = (foundations) => foundations.every(f => f.length === 13);

  const selectedCards = sel
    ? (sel.type === 'tableau'
        ? game.tableau[sel.pile].slice(sel.index)
        : [game.waste[game.waste.length - 1]]).filter(Boolean)
    : [];

  const moveToTableau = (pileIndex) => {
    if (!sel || selectedCards.length === 0) return false;
    const dest = game.tableau[pileIndex];
    if (!canPlaceOnTableau(selectedCards[0], dest)) return false;
    if (sel.type === 'tableau' && sel.pile === pileIndex) return false;

    setGame(prev => {
      const tableau = prev.tableau.map(p => [...p]);
      let waste = prev.waste;

      if (sel.type === 'waste') {
        waste = waste.slice(0, -1);
      } else {
        tableau[sel.pile] = tableau[sel.pile].slice(0, sel.index);
        const exposed = tableau[sel.pile][tableau[sel.pile].length - 1];
        if (exposed && !exposed.faceUp) {
          tableau[sel.pile][tableau[sel.pile].length - 1] = { ...exposed, faceUp: true };
        }
      }

      tableau[pileIndex] = [...tableau[pileIndex], ...selectedCards.map(c => ({ ...c, faceUp: true }))];
      return { ...prev, tableau, waste };
    });
    setSel(null);
    setMoves(m => m + 1);
    return true;
  };

  const moveToFoundation = (fIndex) => {
    if (!sel || selectedCards.length !== 1) return false;
    if (!canPlaceOnFoundation(selectedCards[0], game.foundations[fIndex])) return false;

    setGame(prev => {
      const foundations = prev.foundations.map(f => [...f]);
      const tableau = prev.tableau.map(p => [...p]);
      let waste = prev.waste;

      if (sel.type === 'waste') {
        waste = waste.slice(0, -1);
      } else {
        tableau[sel.pile] = tableau[sel.pile].slice(0, sel.index);
        const exposed = tableau[sel.pile][tableau[sel.pile].length - 1];
        if (exposed && !exposed.faceUp) {
          tableau[sel.pile][tableau[sel.pile].length - 1] = { ...exposed, faceUp: true };
        }
      }

      foundations[fIndex] = [...foundations[fIndex], { ...selectedCards[0], faceUp: true }];
      return { ...prev, tableau, foundations, waste, won: checkWin(foundations) };
    });
    setSel(null);
    setMoves(m => m + 1);
    return true;
  };

  const sendToFoundation = (card) => {
    if (!card || !card.faceUp) return;
    const fIndex = game.foundations.findIndex(f => canPlaceOnFoundation(card, f));
    if (fIndex !== -1) {
      setGame(prev => {
        const foundations = prev.foundations.map(f => [...f]);
        const tableau = prev.tableau.map(p => [...p]);
        let waste = prev.waste;
        let stock = prev.stock;
        let found = false;

        for (let p = 0; p < 7; p++) {
          const pile = tableau[p];
          if (pile.length && pile[pile.length - 1].id === card.id) {
            pile.pop();
            const exposed = pile[pile.length - 1];
            if (exposed && !exposed.faceUp) pile[pile.length - 1] = { ...exposed, faceUp: true };
            found = true;
            break;
          }
        }
        if (!found && waste.length && waste[waste.length - 1].id === card.id) {
          waste = waste.slice(0, -1);
          found = true;
        }
        if (!found) return prev;
        foundations[fIndex] = [...foundations[fIndex], { ...card, faceUp: true }];
        return { ...prev, tableau, foundations, waste, stock, won: checkWin(foundations) };
      });
      setSel(null);
      setMoves(m => m + 1);
    }
  };

  const handleStock = () => {
    setGame(prev => {
      if (prev.stock.length > 0) {
        const stock = [...prev.stock];
        const card = stock.pop();
        return { ...prev, stock, waste: [...prev.waste, { ...card, faceUp: true }] };
      }
      if (prev.waste.length === 0) return prev;
      const stock = [...prev.waste].reverse().map(c => ({ ...c, faceUp: false }));
      return { ...prev, stock, waste: [] };
    });
    setSel(null);
  };

  const handleWaste = () => {
    if (!game.waste.length) return;
    setSel({ type: 'waste' });
  };

  const handleTableauCard = (pileIndex, cardIndex, card) => {
    if (sel) {
      if (sel.type === 'tableau' && sel.pile === pileIndex) {
        if (sel.index === cardIndex) setSel(null);
        else if (card.faceUp && isRunStart(game.tableau[pileIndex], cardIndex)) setSel({ type: 'tableau', pile: pileIndex, index: cardIndex });
        return;
      }
      if (moveToTableau(pileIndex)) return;
    }
    if (card.faceUp && isRunStart(game.tableau[pileIndex], cardIndex)) {
      setSel({ type: 'tableau', pile: pileIndex, index: cardIndex });
    } else {
      setSel(null);
    }
  };

  const handleEmptyTableau = (pileIndex) => {
    if (sel) {
      if (!moveToTableau(pileIndex)) setSel(null);
    }
  };

  const tableauOffsets = (pile) => {
    let top = 0;
    return pile.map((card, i) => {
      const style = { top };
      top += card.faceUp ? 22 : 10;
      if (i === pile.length - 1) style.zIndex = 50;
      return style;
    });
  };

  return (
    <PortfolioWindow
      name="solitaire"
      state={SolitaireExpand}
      setState={setSolitaireExpand}
      icon="solitaire"
      width={720}
      height={520}
      statusLeft={`moves: ${moves}`}
      statusRight={game.won ? 'you won' : sel ? 'card selected' : 'klondike'}
    >
      <div className="solitaire">
        <div className="sol_top_row">
          <div className="sol_slot" onClick={handleStock}>
            {game.stock.length > 0
              ? <Card card={{ faceUp: false }} />
              : <Card card={null} emptySlot="↺" onClick={handleStock} />}
          </div>
          <div className="sol_slot" onClick={handleWaste}>
            <Card card={game.waste[game.waste.length - 1]} onClick={handleWaste}
              onDoubleClick={() => sendToFoundation(game.waste[game.waste.length - 1])} />
          </div>
          <div className="sol_spacer" />
          {game.foundations.map((foundation, i) => (
            <div className="sol_slot" key={i} onClick={() => (sel ? moveToFoundation(i) : null)}>
              <Card card={foundation[foundation.length - 1]}
                emptySlot={SUITS[i].symbol}
                onClick={() => (sel ? moveToFoundation(i) : null)}
                onDoubleClick={() => sendToFoundation(foundation[foundation.length - 1])}
              />
            </div>
          ))}
        </div>

        <div className="sol_tableau">
          {game.tableau.map((pile, pileIndex) => {
            const offsets = tableauOffsets(pile);
            return (
              <div className="sol_column" key={pileIndex}
                onClick={() => handleEmptyTableau(pileIndex)}
              >
                {pile.map((card, cardIndex) => (
                  <Card
                    key={card.id}
                    card={card}
                    style={{ ...offsets[cardIndex], position: 'absolute' }}
                    selected={sel?.type === 'tableau' && sel.pile === pileIndex && cardIndex >= sel.index}
                    onClick={(e) => { e.stopPropagation(); handleTableauCard(pileIndex, cardIndex, card); }}
                    onDoubleClick={() => sendToFoundation(card)}
                  />
                ))}
                {pile.length === 0 && (
                  <Card card={null} emptySlot="k"
                    onClick={() => handleEmptyTableau(pileIndex)} />
                )}
              </div>
            );
          })}
        </div>

        <div className="sol_footer">
          <button className="win_btn" onClick={newGame}>new game</button>
          {game.won && <span className="game_msg">you won. genuinely.</span>}
        </div>
      </div>
    </PortfolioWindow>
  );
}
