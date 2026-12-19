import { useContext, useEffect, useRef, useState } from 'react';
import UseContext from '../Context';
import PortfolioWindow from '../components/PortfolioWindow';

const HELP_LINES = [
  'available commands:',
  '  help ......... show this list',
  '  about ........ open my story',
  '  story ........ open my story',
  '  experience ... open experience',
  '  projects ..... open projects',
  '  growth ....... open growth & gtm',
  '  education .... open education',
  '  resume ....... open resume',
  '  contact ...... open mail',
  '  github ....... open github',
  '  dir .......... list the desktop',
  '  win .......... version info',
  '  clear ........ clear the screen',
];

const NAV = {
  about: 'my story',
  story: 'my story',
  experience: 'experience',
  projects: 'projects',
  growth: 'growth & gtm',
  education: 'education',
  resume: 'resume',
  contact: 'mail',
  github: 'github',
};

export default function CommandPrompt() {
  const { CommandPromptExpand, setCommandPromptExpand, handleShow, desktopIcon } = useContext(UseContext);

  const [lines, setLines] = useState([
    { type: 'out', text: 'microsoft(r) windows 95' },
    { type: 'out', text: '   (c)copyright jai edition 1995-2026.' },
    { type: 'out', text: '' },
    { type: 'out', text: 'type "help" to see what this thing can do.' },
  ]);
  const [value, setValue] = useState('');
  const [history, setHistory] = useState([]);
  const [histIndex, setHistIndex] = useState(-1);

  const inputRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: 'end' });
  }, [lines]);

  const print = (...texts) => {
    setLines(prev => [...prev, ...texts.map(text => ({ type: 'out', text }))]);
  };

  const run = (raw) => {
    const cmd = raw.trim().toLowerCase();

    setLines(prev => [...prev, { type: 'in', text: raw }]);
    if (raw.trim()) setHistory(prev => [...prev, raw]);
    setHistIndex(-1);

    if (NAV[cmd]) {
      handleShow(NAV[cmd]);
      print(`Opening ${NAV[cmd]}...`);
      return;
    }

    switch (cmd) {
      case '':
        break;

      case 'help':
        print(...HELP_LINES);
        break;

      case 'clear':
        setLines([]);
        break;

      case 'dir':
        print(' directory of c:\\desktop', '');
        print(...desktopIcon
          .filter(icon => icon.folderId === 'Desktop')
          .map(icon => `${icon.name.padEnd(22)} ${icon.type}`));
        break;

      case 'win':
        print('windows 95', 'jai edition - it is a vibe, not a version.');
        break;

      case 'hello':
        print('hello from 1995. mind the modem.');
        break;

      case 'coffee':
        print('coffee.exe not found. try again after graduation.');
        break;

      case 'clippy':
        print("he didn't make the move to this machine. you're welcome.");
        break;

      case 'sudo':
        print('you are already the admin of this computer. with great power, etc.');
        break;

      case 'rm -rf /':
        print('nice try. this computer is a portfolio, not a dare.');
        break;

      default:
        print(`bad command or file name: ${raw}`);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      run(value);
      setValue('');
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const next = histIndex === -1 ? history.length - 1 : Math.max(0, histIndex - 1);
      setHistIndex(next);
      setValue(history[next]);
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (histIndex === -1) return;
      const next = histIndex + 1;
      if (next >= history.length) {
        setHistIndex(-1);
        setValue('');
      } else {
        setHistIndex(next);
        setValue(history[next]);
      }
    }
  };

  return (
    <PortfolioWindow
      name="command prompt"
      state={CommandPromptExpand}
      setState={setCommandPromptExpand}
      icon="command prompt"
      width={620}
      height={420}
      bare
      statusLeft="ms-dos prompt"
      statusRight="c:\\jai"
    >
      <div className="terminal" onClick={() => inputRef.current?.focus()}>
        <div className="terminal_scroll">
          {lines.map((line, index) => (
            <div key={index} className={`terminal_line ${line.type === 'in' ? 'terminal_in' : ''}`}>
              {line.type === 'in' ? <><span className="terminal_prompt">c:\jai&gt;</span> {line.text}</> : line.text || '\u00a0'}
            </div>
          ))}
          <div className="terminal_input_line">
            <span className="terminal_prompt">c:\jai&gt;</span>
            <input
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={handleKeyDown}
              aria-label="Command input"
              autoCapitalize="off"
              autoComplete="off"
              spellCheck={false}
            />
          </div>
          <div ref={bottomRef} />
        </div>
      </div>
    </PortfolioWindow>
  );
}
