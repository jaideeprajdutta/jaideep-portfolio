import { useContext, useState } from 'react';
import UseContext from '../Context';
import PortfolioWindow from '../components/PortfolioWindow';
import { BsCaretDownFill } from 'react-icons/bs';
import undoIcon from '../assets/arrowback.png';
import { imageMapping } from '../components/function/AppFunctions';
import { rootFolder, findFolder } from '../content/fileSystem';
import '../css/MyComputer.css';

export default function MyComputer() {
  const {
    MyComputerExpand, setMyComputerExpand,
    handleShow, openDocument,
    isTouchDevice, lastTapTime, setLastTapTime,
    iconContainerSize, iconImgSize, iconTextSize, iconScreenSize,
  } = useContext(UseContext);

  const [path, setPath] = useState([]);
  const [popUpFolder, setPopUpFolder] = useState(false);
  const [selected, setSelected] = useState(null);

  const currentFolder = findFolder(path);
  const items = currentFolder.children || [];
  const location = ['My Computer', ...path].join('/');

  function openItem(item) {
    if (item.type === 'folder') {
      setPath(prev => [...prev, item.name]);
      setPopUpFolder(false);
      setSelected(null);
      return;
    }
    if (item.type === 'app') {
      handleShow(item.app);
      return;
    }
    if (item.type === 'doc') {
      openDocument(item.docId);
    }
  }

  function handleTouchOpen(item) {
    setSelected(item.name);
    const now = Date.now();
    if (now - lastTapTime < 300) openItem(item);
    setLastTapTime(now);
  }

  function itemIcon(item) {
    if (item.type === 'doc') {
      return imageMapping(item.icon === 'Photo' ? 'Photo' : 'file');
    }
    return imageMapping(item.icon);
  }

  return (
    <PortfolioWindow
      name="My Computer"
      state={MyComputerExpand}
      setState={setMyComputerExpand}
      icon="My Computer"
      width={680}
      height={480}
      bare
      statusLeft={`${items.length} object(s)`}
      statusRight={selected ? '1 object(s) selected' : `${items.length} object(s)`}
    >
      <div className="drive_control">
        {popUpFolder && (
          <div className="popup_select_folder">
            <div className="selected_icon">
              <ul>
                <li onClick={() => { setPath([]); setPopUpFolder(false); }}>
                  <img src={imageMapping('My Computer')} alt="" style={{ marginLeft: '0.2rem' }} />
                  <span>My Computer</span>
                </li>
                {rootFolder.children.filter(child => child.type === 'folder').map(folder => (
                  <li key={folder.name} onClick={() => { setPath([folder.name]); setPopUpFolder(false); }}>
                    <img src={imageMapping(folder.icon)} alt="" style={{ marginLeft: '1.1rem' }} />
                    <span>{folder.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        <div className="drive_link">
          <div className='folder_select_left_container'>
            <img src={path.length === 0 ? imageMapping('My Computer') : imageMapping(currentFolder.icon)} alt="" />
            <p>{location}</p>
          </div>
          <div className="folder_select_btn" onClick={() => setPopUpFolder(prev => !prev)}>
            <span><BsCaretDownFill /></span>
          </div>
        </div>

        <div className="undo_btn"
          role="button"
          tabIndex={0}
          aria-label="Go up one folder"
          onClick={() => { setPath(prev => prev.slice(0, -1)); setSelected(null); }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') { setPath(prev => prev.slice(0, -1)); setSelected(null); }
          }}
        >
          <img src={undoIcon} alt="" />
        </div>
      </div>

      <div className="folder_content-mypc" onClick={(e) => e.stopPropagation()}>
        <div className='parent_item_container'>
          <div className="item_container">
            {items.map(item => (
              <div className='icon'
                key={item.name}
                style={iconContainerSize(iconScreenSize)}
                onDoubleClick={() => openItem(item)}
                onClick={!isTouchDevice ? () => setSelected(item.name) : undefined}
                onTouchStart={() => handleTouchOpen(item)}
              >
                <img src={itemIcon(item)} alt=""
                  className={selected === item.name ? 'img_focus' : ''}
                  style={iconImgSize(iconScreenSize)}
                />
                <p className={selected === item.name ? 'p_focus' : 'p_normal'}
                  style={iconTextSize(iconScreenSize)}
                >
                  {item.name}
                </p>
              </div>
            ))}
            {items.length === 0 && (
              <p className="explorer_empty">This folder is empty.</p>
            )}
          </div>
        </div>
      </div>
    </PortfolioWindow>
  );
}
