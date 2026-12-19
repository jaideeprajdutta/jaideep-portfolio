import { useContext, useState } from 'react';
import UseContext from '../Context';
import PortfolioWindow from '../components/PortfolioWindow';
import { notes } from '../content/notes';

export default function Notepad() {
  const { NotepadExpand, setNotepadExpand } = useContext(UseContext);
  const [activeId, setActiveId] = useState(notes[0]?.id);
  const active = notes.find(note => note.id === activeId) || notes[0];

  const categories = [...new Set(notes.map(note => note.category))];

  return (
    <PortfolioWindow
      name="Notepad"
      state={NotepadExpand}
      setState={setNotepadExpand}
      icon="Notepad"
      width={720}
      height={480}
      bare
      statusLeft={`${notes.length} note(s)`}
      statusRight={active ? active.title : ''}
    >
      <div className="notepad_layout">
        <aside className="notepad_sidebar" aria-label="Notes">
          {categories.map(category => (
            <div className="notepad_group" key={category}>
              <h4>{category}</h4>
              {notes.filter(note => note.category === category).map(note => (
                <button
                  key={note.id}
                  className={note.id === activeId ? 'active' : ''}
                  onClick={() => setActiveId(note.id)}
                >
                  {note.title}
                </button>
              ))}
            </div>
          ))}
        </aside>

        <div className="notepad_main">
          {active ? (
            <article className="notepad_page">
              <h2>{active.title}</h2>
              <p className="notepad_meta">{active.category} · {active.date}</p>
              <p>{active.body}</p>
            </article>
          ) : (
            <p className="explorer_empty">No notes yet.</p>
          )}
        </div>
      </div>
    </PortfolioWindow>
  );
}
