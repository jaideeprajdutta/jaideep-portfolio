import { useEffect, useState, useContext } from 'react';
import UseContext from '../Context';
import '../css/RightClickWindows.css';
import { BsFillCaretRightFill } from "react-icons/bs";

function RightClickWindows() {
  const [sortExpand, setSortExpand] = useState(false);
  const screenWidth = window.innerWidth;
  const screenHeight = window.innerHeight;

  const {
    setKey,
    binRestoreArr, setBinRestoreArr,
    iconBeingRightClicked,
    rightClickIcon, setRightClickIcon,
    setDesktopIcon, desktopIcon,
    iconFocusIcon,
    setRefresh,
    handleShow,
    rightClickDefault, setRightClickDefault,
    rightClickPosition,
    resetDesktop,
    currentRightClickFolder,
  } = useContext(UseContext);

  useEffect(() => {
    setSortExpand(false);
  }, [rightClickDefault]);

  function refreshed() {
    setRightClickDefault(false);
    setRefresh(prev => prev + 1);
  }

  function openIcon() {
    handleShow(iconBeingRightClicked.name);
    iconFocusIcon('');
    setRightClickIcon(false);
    setRightClickDefault(false);
  }

  function handleDeleteIcon() { // move an icon into the recycle bin
    const name = iconBeingRightClicked.name;
    if (!name || name === 'recycle bin') return;

    const droppedIcon = desktopIcon.find(icon => icon.name === name);
    if (!droppedIcon) return;

    if (droppedIcon.folderId !== 'RecycleBin') {
      setBinRestoreArr(prev => [...prev, { name, OldFolder: droppedIcon.folderId }]);
    }

    setDesktopIcon(prev => prev.map(icon =>
      icon.name === name ? { ...icon, folderId: 'RecycleBin' } : icon
    ));
    setKey(prev => prev + 1);
  }

  function arrangeIcons(sortBy) {
    if (currentRightClickFolder !== 'Desktop') return;

    const iconsOnDesktop = desktopIcon.filter(icon => icon.folderId === 'Desktop');
    const others = desktopIcon.filter(icon => icon.folderId !== 'Desktop');

    const sorted = [...iconsOnDesktop].sort((a, b) =>
      sortBy === 'type' ? String(a.type).localeCompare(String(b.type)) : a.name.localeCompare(b.name)
    );

    setDesktopIcon([...sorted, ...others]);
    setRightClickDefault(false);
    refreshed();
  }

  const menuStyle = {
    top: screenHeight - rightClickPosition.y < 240 ? screenHeight - 240 : rightClickPosition.y,
    left: screenWidth - rightClickPosition.x < 150 ? screenWidth - 150 : rightClickPosition.x,
  };

  return (
    <>
      {(rightClickDefault && !rightClickIcon) && (
        <div className='window_rightclick_container' style={menuStyle}>
          {sortExpand && (
            <div className="sort_expand"
              style={{ right: screenWidth - rightClickPosition.x < 280 ? '136px' : '-136px' }}
            >
              <p onClick={() => arrangeIcons('name')}>name</p>
              <p onClick={() => arrangeIcons('type')}>type</p>
            </div>
          )}

          <p onClick={() => setSortExpand(prev => !prev)}>
            arrange by
            <span><BsFillCaretRightFill /></span>
          </p>
          <p className="menu_disabled">paste</p>
          <p className="menu_disabled">paste shortcut</p>
          <h5></h5>
          <p onClick={refreshed}>refresh</p>
          <h5></h5>
          <p onClick={() => {
            handleShow('my story');
            setRightClickDefault(false);
          }}>
            about jai
          </p>
          <h5></h5>
          <p onClick={() => {
            if (window.confirm('reset the desktop to its original icons?')) resetDesktop();
            setRightClickDefault(false);
          }}>
            reset desktop
          </p>
        </div>
      )}

      {(rightClickDefault && rightClickIcon) && (
        <div className='window_rightclick_container' style={{ ...menuStyle, height: '212px', width: '128px' }}>
          <p onClick={openIcon}>open</p>
          <p className="menu_disabled">edit</p>
          <h5></h5>
          <p className="menu_disabled">
            send to
            <span><BsFillCaretRightFill /></span>
          </p>
          <h5></h5>
          <p className="menu_disabled">cut</p>
          <p className="menu_disabled">copy</p>
          <h5></h5>
          <p onClick={() => {
            handleDeleteIcon();
            iconFocusIcon('');
            setRightClickIcon(false);
            setRightClickDefault(false);
          }}>
            delete
          </p>
          <p className="menu_disabled">rename</p>
          <h5></h5>
          <p className="menu_disabled">properties</p>
        </div>
      )}
    </>
  );
}

export default RightClickWindows;
