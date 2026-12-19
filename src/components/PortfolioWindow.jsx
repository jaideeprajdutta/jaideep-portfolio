import { useContext } from 'react';
import Draggable from 'react-draggable';
import { motion } from 'framer-motion';
import UseContext from '../Context';
import { imageMapping } from './function/AppFunctions';
import '../css/ResumeFolder.css';

// A Win95 window shell built on the same markup and react-draggable
// pattern as the reference windows (.folder_folder / .folder_dragbar /
// .folder_barbtn), so the original CSS and window behaviour still apply.
export default function PortfolioWindow({
  name,
  state,
  setState,
  icon,
  children,
  width = 660,
  height = 460,
  statusLeft = '',
  statusRight = '',
  menuItems = ['File', 'Edit', 'View', 'Help'],
  bare = false,
  windowRef = null,
  onWindowDragStart,
  onWindowDragStop,
}) {

  const {
    themeDragBar, inlineStyle, inlineStyleExpand,
    handleSetFocusItemTrue, deleteTap, isTouchDevice,
    lastTapTime, setLastTapTime,
  } = useContext(UseContext);

  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 600;
  // cascade windows a little so they don't all open on the exact same pixel
  const cascade = Math.max(0, (state.zIndex - 2) % 8);

  const handleDragStop = (event, data) => {
    setState(prev => ({ ...prev, x: data.x, y: data.y }));
  };

  const toggleExpand = () => {
    setState(prev => ({ ...prev, expand: !prev.expand }));
  };

  const toggleExpandMobile = () => {
    const now = Date.now();
    if (now - lastTapTime < 300) {
      toggleExpand();
    }
    setLastTapTime(now);
  };

  const minimize = (e) => {
    e?.stopPropagation?.();
    setState(prev => ({ ...prev, hide: true, focusItem: false }));
  };

  const close = () => deleteTap(name);

  return (
    <Draggable
      axis="both"
      handle={'.folder_dragbar'}
      grid={[1, 1]}
      scale={1}
      disabled={state.expand}
      bounds={{ top: 0 }}
      defaultPosition={{
        x: isMobile ? 4 : 40 + cascade * 20,
        y: isMobile ? 4 : 40 + cascade * 20,
      }}
      onStop={(event, data) => {
        handleDragStop(event, data);
        onWindowDragStop?.();
      }}
      onStart={() => {
        handleSetFocusItemTrue(name);
        onWindowDragStart?.();
      }}
    >
      <motion.div
        ref={windowRef}
        className='folder_folder portfolio_window'
        onClick={(e) => {
          e.stopPropagation();
          handleSetFocusItemTrue(name);
        }}
        style={{
          ...(state.expand ? inlineStyleExpand(name) : inlineStyle(name)),
          ...(state.expand ? {} : {
            width: isMobile ? 'calc(100vw - 8px)' : `${width}px`,
            height: isMobile ? `min(${height}px, calc(100svh - 74px))` : `${height}px`,
            maxWidth: 'calc(100vw - 8px)',
          }),
        }}
      >
        <div className="folder_dragbar"
          onDoubleClick={toggleExpand}
          onTouchStart={toggleExpandMobile}
          style={{ background: state.focusItem ? themeDragBar : '#757579' }}
        >
          <div className="folder_barname">
            <img src={imageMapping(icon || name)} alt="" />
            <span>{name}</span>
          </div>
          <div className="folder_barbtn">
            <div
              role="button"
              tabIndex={0}
              aria-label="Minimise window"
              onClick={!isTouchDevice ? minimize : undefined}
              onTouchEnd={isTouchDevice ? minimize : undefined}
              onTouchStart={(e) => e.stopPropagation()}
              onKeyDown={(e) => e.key === 'Enter' && minimize(e)}
            >
              <p className='dash'></p>
            </div>
            <div
              role="button"
              tabIndex={0}
              aria-label={state.expand ? 'Restore window' : 'Maximise window'}
              onClick={!isTouchDevice ? toggleExpand : undefined}
              onTouchEnd={isTouchDevice ? (e) => { e.stopPropagation(); toggleExpand(); } : undefined}
              onTouchStart={(e) => e.stopPropagation()}
              onKeyDown={(e) => e.key === 'Enter' && toggleExpand()}
            >
              <motion.div className={`expand ${state.expand ? 'full' : ''}`} />
              {state.expand ? <div className="expand_2"></div> : null}
            </div>
            <div
              role="button"
              tabIndex={0}
              aria-label="Close window"
              onTouchStart={(e) => e.stopPropagation()}
            >
              <p className='x'
                onClick={!isTouchDevice ? close : undefined}
                onTouchEnd={isTouchDevice ? (e) => { e.stopPropagation(); close(); } : undefined}
              >×</p>
            </div>
          </div>
        </div>

        <div className="file_edit_container">
          {menuItems.map(item => <p key={item}>{item}</p>)}
        </div>

        <div className={`portfolio_content${bare ? ' bare' : ''}`}>
          {children}
        </div>

        <div className="btm_bar_container">
          <div className="object_bar">
            <p>{statusLeft}</p>
          </div>
          <div className="size_bar">
            <p>{statusRight}</p>
          </div>
        </div>
      </motion.div>
    </Draggable>
  );
}
