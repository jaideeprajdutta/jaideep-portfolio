import React, { useState, useEffect, useRef } from 'react'
import UserContext from './Context'
import Footer from './components/Footer';
import Dragdrop from './components/Dragdrop';
import RightClickWindows from './components/RightClickWindows';
import BootScreen from './components/BootScreen';
import iconInfo from './icon.json'
import MyStory from './apps/MyStory';
import Experience from './apps/Experience';
import Projects from './apps/Projects';
import Growth from './apps/Growth';
import Education from './apps/Education';
import Resume from './apps/Resume';
import Github from './apps/Github';
import Mail from './apps/Mail';
import Notepad from './apps/Notepad';
import CommandPrompt from './apps/CommandPrompt';
import InternetExplorer from './apps/InternetExplorer';
import MyComputer from './apps/MyComputer';
import RecycleBin from './apps/RecycleBin';
import Games from './apps/Games';
import Minesweeper from './apps/games/Minesweeper';
import Solitaire from './apps/games/Solitaire';
import Pinball from './apps/games/Pinball';
import Snake from './apps/games/Snake';
import DisplayProperties from './apps/DisplayProperties';
import DocWindow from './apps/DocWindow';
import { documents } from './content/documents';
import { applyWallpaper, getWallpaper, loadWallpaperId, reapplyWallpaper } from './content/wallpapers';
import {
  StyleHide, imageMapping,
  iconContainerSize, iconImgSize, iconTextSize,
} from './components/function/AppFunctions';

const STORAGE_ICONS = 'jai_desktop_icons_v2';
const STORAGE_RESTORE = 'jai_recycle_restore_v2';

const windowState = () => ({
  expand: false, show: false, hide: false,
  focusItem: true, x: 0, y: 0, zIndex: 1,
});

function App() {

  // ---------------- desktop icons ----------------
  const [desktopIcon, setDesktopIcon] = useState(() => {
    const stored = localStorage.getItem(STORAGE_ICONS);
    if (!stored) return iconInfo;
    try {
      const parsed = JSON.parse(stored);
      if (!Array.isArray(parsed)) return iconInfo;

      const mapped = parsed.reduce((acc, item) => {
        const def = iconInfo.find(d => d.name.toLowerCase() === String(item.name).toLowerCase());
        if (!def) return acc;
        acc.push({ ...def, ...item, name: def.name, pic: def.pic });
        return acc;
      }, []);

      // newly added default icons (like readme) should still appear
      iconInfo.forEach(def => {
        if (def.name === 'readme' && !mapped.some(i => i.name === def.name)) {
          mapped.push(def);
        }
      });

      return mapped;
    } catch {
      return iconInfo;
    }
  });

  const [binRestoreArr, setBinRestoreArr] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_RESTORE);
      const parsed = stored ? JSON.parse(stored) : [];
      if (!Array.isArray(parsed)) return [];
      return parsed.map(entry => {
        const def = iconInfo.find(d => d.name.toLowerCase() === String(entry.name).toLowerCase());
        return def ? { ...entry, name: def.name } : entry;
      });
    } catch {
      return [];
    }
  });

  // ---------------- window registry ----------------
  const [MyStoryExpand, setMyStoryExpand] = useState(windowState());
  const [ExperienceExpand, setExperienceExpand] = useState(windowState());
  const [ProjectsExpand, setProjectsExpand] = useState(windowState());
  const [GrowthExpand, setGrowthExpand] = useState(windowState());
  const [EducationExpand, setEducationExpand] = useState(windowState());
  const [ResumeExpand, setResumeExpand] = useState(windowState());
  const [GithubExpand, setGithubExpand] = useState(windowState());
  const [MailExpand, setMailExpand] = useState(windowState());
  const [NotepadExpand, setNotepadExpand] = useState(windowState());
  const [CommandPromptExpand, setCommandPromptExpand] = useState(windowState());
  const [IEExpand, setIEExpand] = useState(windowState());
  const [MyComputerExpand, setMyComputerExpand] = useState(windowState());
  const [BinExpand, setBinExpand] = useState(windowState());
  const [GamesExpand, setGamesExpand] = useState(windowState());
  const [MinesweeperExpand, setMinesweeperExpand] = useState(windowState());
  const [SolitaireExpand, setSolitaireExpand] = useState(windowState());
  const [PinballExpand, setPinballExpand] = useState(windowState());
  const [SnakeExpand, setSnakeExpand] = useState(windowState());
  const [DisplayPropertiesExpand, setDisplayPropertiesExpand] = useState(windowState());

  // dynamic document windows (projects, photos, readme...)
  const [docWindows, setDocWindows] = useState([]);

  // ---------------- shell state ----------------
  const [startActive, setStartActive] = useState(false);
  const [time, setTime] = useState('');
  const [tap, setTap] = useState([]);
  const [lastTapTime, setLastTapTime] = useState(0);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [refresh, setRefresh] = useState(0);
  const [key, setKey] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [dropTargetFolder, setDropTargetFolder] = useState(null);
  const [rightClickDefault, setRightClickDefault] = useState(false);
  const [rightClickIcon, setRightClickIcon] = useState(false);
  const [rightClickPosition, setRightClickPosition] = useState({ x: 0, y: 0 });
  const [iconBeingRightClicked, setIconBeingRightClicked] = useState({});
  const [currentRightClickFolder, setCurrentRightClickFolder] = useState('Desktop');

  const maxZindexRef = useRef(2);
  const refBeingClicked = useRef(null);
  const timerRef = useRef(null);
  const DesktopRef = useRef(null);
  const BinRef = useRef(null);

  const themeDragBar = '#000080';
  const iconScreenSize = 3; // fixed icon size

  // ---------------- persistence ----------------
  useEffect(() => { // restore the chosen wallpaper as soon as the desktop loads
    applyWallpaper(getWallpaper(loadWallpaperId()));

    // keep the wallpaper geometry in sync with the real viewport (window resize,
    // devtools dock/undock, device rotation)
    const onResize = () => reapplyWallpaper();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_ICONS, JSON.stringify(desktopIcon));
  }, [desktopIcon]);

  useEffect(() => {
    localStorage.setItem(STORAGE_RESTORE, JSON.stringify(binRestoreArr));
  }, [binRestoreArr]);

  // ---------------- device detection ----------------
  useEffect(() => {
    setIsTouchDevice('ontouchstart' in document.documentElement);

    function handleKeyPress(event) {
      if (event.keyCode === 91 || event.keyCode === 92 || event.keyCode === 93) {
        setStartActive(prev => !prev);
      }
    }
    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, []);

  // ---------------- desktop right click ----------------
  useEffect(() => {
    const handleRightClick = (e) => {
      e.preventDefault();

      const insideWindow = e.target.closest('.folder_folder');
      const onIcon = e.target.closest('.icon');
      if (insideWindow && !onIcon) return;

      const iconRect = refBeingClicked.current?.getBoundingClientRect();
      setRightClickPosition({ x: e.clientX, y: e.clientY });

      const isIconRef =
        iconRect &&
        e.clientX > iconRect.left &&
        e.clientX < iconRect.right &&
        e.clientY > iconRect.top &&
        e.clientY < iconRect.bottom;

      if (!isIconRef) setRightClickIcon(false);

      setRightClickDefault(true);
    };

    document.addEventListener('contextmenu', handleRightClick);
    return () => document.removeEventListener('contextmenu', handleRightClick);
  }, []);

  // ---------------- long press (mobile right click) ----------------
  useEffect(() => {
    const handleTouchStart = (e) => {
      if (dragging) return;
      if (e.target.closest('.folder_folder') && !e.target.closest('.icon')) return;

      timerRef.current = setTimeout(() => {
        setRightClickPosition({ x: e.touches[0].clientX, y: e.touches[0].clientY });
        setRightClickDefault(true);
      }, 800);
    };

    const handleTouchEnd = () => {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    };

    document.addEventListener('touchstart', handleTouchStart);
    document.addEventListener('touchend', handleTouchEnd);
    document.addEventListener('touchmove', handleTouchEnd);
    document.addEventListener('touchcancel', handleTouchEnd);

    return () => {
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchend', handleTouchEnd);
      document.removeEventListener('touchmove', handleTouchEnd);
      document.removeEventListener('touchcancel', handleTouchEnd);
    };
  }, [dragging]);

  function handleMobileLongPress(e, icon) {
    if (dragging) return;
    timerRef.current = setTimeout(() => {
      setRightClickPosition({ x: e.touches[0].clientX, y: e.touches[0].clientY });
      setRightClickIcon(true);
      setIconBeingRightClicked(icon);
      setRightClickDefault(true);
    }, 800);
  }

  // ---------------- close context menu on outside click ----------------
  useEffect(() => {
    const handleInteraction = (e) => {
      if (e.button === 0 && !document.querySelector('.window_rightclick_container')?.contains(e.target)) {
        setRightClickDefault(false);
        setRightClickIcon(false);
        setIconBeingRightClicked({});
      }
    };

    const handleInteractionMobile = () => {
      if (rightClickDefault && !document.querySelector('.window_rightclick_container')?.contains(document.activeElement)) {
        // menus close on the next tap handled by the document listener below
      }
    };

    document.addEventListener('mousedown', handleInteraction);
    document.addEventListener('touchstart', handleInteractionMobile);

    return () => {
      document.removeEventListener('mousedown', handleInteraction);
      document.removeEventListener('touchstart', handleInteractionMobile);
    };
  }, [rightClickDefault]);

  // ---------------- icon focus ----------------
  function iconFocusIcon(name) {
    const passedName = name.toLowerCase().split(' ').join('');

    setDesktopIcon(prev => prev.map(icon => {
      const iconName = icon.name.toLowerCase().split(' ').join('');
      if ('focus' in icon) {
        return { ...icon, focus: iconName === passedName };
      }
      return { ...icon, focus: false };
    }));
  }

  // ---------------- window registry helpers ----------------
  function ObjectState() {
    const staticItems = [
      { name: 'my story', setter: setMyStoryExpand, usestate: MyStoryExpand },
      { name: 'experience', setter: setExperienceExpand, usestate: ExperienceExpand },
      { name: 'projects', setter: setProjectsExpand, usestate: ProjectsExpand },
      { name: 'growth & gtm', setter: setGrowthExpand, usestate: GrowthExpand },
      { name: 'education', setter: setEducationExpand, usestate: EducationExpand },
      { name: 'resume', setter: setResumeExpand, usestate: ResumeExpand },
      { name: 'github', setter: setGithubExpand, usestate: GithubExpand },
      { name: 'mail', setter: setMailExpand, usestate: MailExpand },
      { name: 'notepad', setter: setNotepadExpand, usestate: NotepadExpand },
      { name: 'command prompt', setter: setCommandPromptExpand, usestate: CommandPromptExpand },
      { name: 'internet explorer', setter: setIEExpand, usestate: IEExpand },
      { name: 'my computer', setter: setMyComputerExpand, usestate: MyComputerExpand },
      { name: 'recycle bin', setter: setBinExpand, usestate: BinExpand },
      { name: 'games', setter: setGamesExpand, usestate: GamesExpand },
      { name: 'minesweeper', setter: setMinesweeperExpand, usestate: MinesweeperExpand },
      { name: 'solitaire', setter: setSolitaireExpand, usestate: SolitaireExpand },
      { name: '3d pinball', setter: setPinballExpand, usestate: PinballExpand },
      { name: 'snake', setter: setSnakeExpand, usestate: SnakeExpand },
      { name: 'display properties', setter: setDisplayPropertiesExpand, usestate: DisplayPropertiesExpand },
    ];

    const docItems = docWindows.map(doc => ({
      name: doc.title,
      type: 'doc',
      usestate: doc,
      setter: (updater) => setDocWindows(prev => prev.map(item => {
        if (item.id !== doc.id) return item;
        const next = typeof updater === 'function' ? updater(item) : updater;
        return { ...item, ...next };
      })),
    }));

    return [...staticItems, ...docItems];
  }

  function handleShow(name) {
    setRightClickDefault(false);
    if (name === '' || !name) return;

    const lowerCaseName = name.toLowerCase().split(' ').join('');
    const allSetItems = ObjectState();

    const item = allSetItems.find(i => i.name.toLowerCase().split(' ').join('') === lowerCaseName);
    if (!item) {
      // documents (like the desktop readme) are not part of the window registry
      const docEntry = Object.entries(documents).find(([, doc]) =>
        doc.title.toLowerCase().split(' ').join('') === lowerCaseName
      );
      if (docEntry) openDocument(docEntry[0]);
      return;
    }

    const newZ = maxZindexRef.current + 1;
    item.setter(prev => ({
      ...prev,
      show: true,
      focusItem: true,
      hide: false,
      zIndex: newZ,
    }));
    maxZindexRef.current = newZ;

    setStartActive(false);
    setDesktopIcon(prev => prev.map(icon => ({ ...icon, focus: false })));

    if (tap.includes(item.name)) return;
    setTap(prevTap => [...prevTap, item.name]);
  }

  function handleShowMobile(name) {
    const now = Date.now();
    if (now - lastTapTime < 300) {
      handleShow(name);
    }
    setLastTapTime(now);
  }

  function openDocument(docId) {
    const doc = documents[docId];
    if (!doc) return;

    setRightClickDefault(false);
    const newZ = maxZindexRef.current + 1;
    maxZindexRef.current = newZ;

    setDocWindows(prev => {
      const existing = prev.find(item => item.docId === docId);
      if (existing) {
        return prev.map(item => item.id === existing.id
          ? { ...item, show: true, hide: false, focusItem: true, zIndex: newZ }
          : { ...item, focusItem: false });
      }
      return [
        ...prev.map(item => ({ ...item, focusItem: false })),
        {
          id: `doc-${docId}`,
          docId,
          title: doc.title,
          show: true, hide: false, expand: false, focusItem: true,
          x: 0, y: 0, zIndex: newZ,
        },
      ];
    });

    setStartActive(false);
    if (!tap.includes(doc.title)) {
      setTap(prev => [...prev, doc.title]);
    }
  }

  function handleSetFocusItemTrue(name) {
    const lowerCaseName = name.toLowerCase().split(' ').join('');
    const setState = ObjectState();

    const newZIndex = (maxZindexRef.current || 0) + 1;
    let found = false;

    setState.forEach((item) => {
      const itemName = item.name.toLowerCase().split(' ').join('');
      if (itemName === lowerCaseName) {
        found = true;
        item.setter(prev => ({ ...prev, focusItem: true, zIndex: newZIndex }));
      } else {
        item.setter(prev => ({ ...prev, focusItem: false }));
      }
    });

    if (found) maxZindexRef.current = newZIndex;

    setDesktopIcon(prevIcons => prevIcons.map(icon => ({ ...icon, focus: false })));
  }

  function inlineStyleExpand(name) {
    const passedName = name.split(' ').join('').toLowerCase();
    const item = ObjectState().find(i => i.name.split(' ').join('').toLowerCase() === passedName);

    if (item) {
      return {
        display: item.usestate.show ? 'block' : 'none',
        maxWidth: 'none',
        width: '100%',
        height: 'calc(100% - 37px)',
        left: `${item.usestate.x <= 0 ? Math.abs(item.usestate.x) * 2 + item.usestate.x : -item.usestate.x}px`,
        top: `${item.usestate.y <= 0 ? Math.abs(item.usestate.y) * 2 + item.usestate.y : -item.usestate.y}px`,
        opacity: item.usestate.hide ? '0' : '1',
        zIndex: item.usestate.hide ? '-1' : (item.usestate.focusItem ? '999' : item.usestate.zIndex),
        pointerEvents: item.usestate.hide ? 'none' : 'auto',
        resize: 'none',
      };
    }
    return {};
  }

  function inlineStyle(name) {
    const passedName = name.split(' ').join('').toLowerCase();
    const item = ObjectState().find(i => i.name.split(' ').join('').toLowerCase() === passedName);

    if (item) {
      return {
        display: item.usestate.show ? 'block' : 'none',
        opacity: item.usestate.hide ? '0' : '1',
        zIndex: item.usestate.hide ? '-1' : (item.usestate.focusItem ? '999' : item.usestate.zIndex),
        pointerEvents: item.usestate.hide ? 'none' : 'auto',
      };
    }

    return {};
  }

  function deleteTap(name) {
    const passedName = name.toLowerCase().split(' ').join('');

    ObjectState().forEach(item => {
      const itemName = item.name.toLowerCase().split(' ').join('');
      if (itemName === passedName) {
        item.setter(prev => ({
          ...prev,
          show: false,
          expand: false,
          hide: false,
        }));
      }
    });

    setTap(prevTap => prevTap.filter(tapItem => {
      const tapItemName = tapItem.toLowerCase().split(' ').join('');
      return tapItemName !== passedName;
    }));
  }

  // ---------------- icon drag & drop ----------------
  function handleOnDrag(name, ref) {
    return () => {
      setDragging(true);
      const iconEl = ref;
      if (!iconEl) return;

      const iconRect = iconEl.getBoundingClientRect();
      const binRect = BinRef.current?.getBoundingClientRect();
      const desktopRect = DesktopRef.current?.getBoundingClientRect();
      const offset = 55;

      if (binRect &&
        iconRect.left < binRect.right - offset &&
        iconRect.right > binRect.left + offset &&
        iconRect.top < binRect.bottom - offset &&
        iconRect.bottom > binRect.top + offset
      ) {
        if (name === 'recycle bin') return;
        setDropTargetFolder('RecycleBin');
      } else if (desktopRect) {
        setDropTargetFolder('Desktop');
      }
    };
  }

  function handleDragStop(data, iconName, ref) {
    const iconElement = ref;
    if (!iconElement) return;

    const { x, y } = iconElement.getBoundingClientRect();
    setDesktopIcon(prevIcons => prevIcons.map(icon =>
      icon.name === iconName ? { ...icon, x, y } : icon
    ));
  }

  function handleDrop(e, name, target, oldFolderID) {
    setDragging(false);
    e?.preventDefault?.();
    e?.stopPropagation?.();

    if (!target || name === target) return;

    const droppedIcon = desktopIcon.find(icon => icon.name === name);
    if (!droppedIcon) return;

    if (droppedIcon.folderId === target) {
      setKey(prev => prev + 1);
      return;
    }

    if (target === 'RecycleBin') {
      setBinRestoreArr(prev => [...prev, { name, OldFolder: oldFolderID }]);
    } else {
      setBinRestoreArr(prev => prev.filter(item => item.name !== name));
    }

    setDesktopIcon(prev => {
      const updated = prev.filter(icon => icon.name !== droppedIcon.name);
      const newIcon = { ...droppedIcon, folderId: target };
      return [...updated, newIcon];
    });

    setDropTargetFolder('');
    setKey(prev => prev + 1);
  }

  // ---------------- misc ----------------
  function resetDesktop() {
    ObjectState().forEach(item => {
      item.setter(prev => ({ ...prev, show: false, hide: false, expand: false }));
    });
    setTap([]);
    setDesktopIcon(iconInfo);
    setBinRestoreArr([]);
    setDocWindows([]);
    setKey(prev => prev + 1);
    setRightClickDefault(false);
  }

  const contextValue = {
    // windows
    MyStoryExpand, setMyStoryExpand,
    ExperienceExpand, setExperienceExpand,
    ProjectsExpand, setProjectsExpand,
    GrowthExpand, setGrowthExpand,
    EducationExpand, setEducationExpand,
    ResumeExpand, setResumeExpand,
    GithubExpand, setGithubExpand,
    MailExpand, setMailExpand,
    NotepadExpand, setNotepadExpand,
    CommandPromptExpand, setCommandPromptExpand,
    IEExpand, setIEExpand,
    MyComputerExpand, setMyComputerExpand,
    BinExpand, setBinExpand,
    GamesExpand, setGamesExpand,
    MinesweeperExpand, setMinesweeperExpand,
    SolitaireExpand, setSolitaireExpand,
    PinballExpand, setPinballExpand,
    SnakeExpand, setSnakeExpand,
    DisplayPropertiesExpand, setDisplayPropertiesExpand,
    docWindows, setDocWindows,

    // desktop
    desktopIcon, setDesktopIcon,
    binRestoreArr, setBinRestoreArr,
    key, setKey,
    refresh, setRefresh,
    dragging, setDragging, isDragging: dragging,
    dropTargetFolder, setDropTargetFolder,
    DesktopRef,
    BinRef,
    handleOnDrag,
    handleDragStop,
    handleDrop,
    handleShow,
    handleShowMobile,
    handleSetFocusItemTrue,
    inlineStyle,
    inlineStyleExpand,
    iconFocusIcon,
    deleteTap,
    openDocument,
    resetDesktop,

    // right click
    rightClickDefault, setRightClickDefault,
    rightClickIcon, setRightClickIcon,
    rightClickPosition,
    iconBeingRightClicked, setIconBeingRightClicked,
    refBeingClicked,
    timerRef,
    currentRightClickFolder, setCurrentRightClickFolder,
    handleMobileLongPress,

    // taskbar / start menu
    startActive, setStartActive,
    tap, setTap,
    time, setTime,
    lastTapTime, setLastTapTime,

    // helpers
    isTouchDevice,
    iconScreenSize,
    iconContainerSize, iconImgSize, iconTextSize,
    imageMapping,
    StyleHide,
    ObjectState,
    themeDragBar,
    maxZindexRef,
  };

  return (
    <UserContext.Provider value={contextValue}>
      <div className="wallpaper_layer" aria-hidden="true" />
      <MyStory />
      <Experience />
      <Projects />
      <Growth />
      <Education />
      <Resume />
      <Github />
      <Mail />
      <Notepad />
      <CommandPrompt />
      <InternetExplorer />
      <MyComputer />
      <RecycleBin />
      <Games />
      <Minesweeper />
      <Solitaire />
      <Pinball />
      <Snake />
      <DisplayProperties />
      {docWindows.map(doc => (
        <DocWindow
          key={doc.id}
          doc={doc}
          setDocState={(updater) => setDocWindows(prev => prev.map(item => {
            if (item.id !== doc.id) return item;
            const next = typeof updater === 'function' ? updater(item) : updater;
            return { ...item, ...next };
          }))}
        />
      ))}
      <RightClickWindows />
      <Dragdrop />
      <Footer />
      <BootScreen />
    </UserContext.Provider>
  );
}

export default App
