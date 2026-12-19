import { useContext, useRef, useState } from 'react';
import UseContext from '../Context';
import Draggable from 'react-draggable';
import { motion } from 'framer-motion';
import ie from '../assets/ie.png';
import left from '../assets/ie_left.png';
import right from '../assets/ie_right.png';
import home from '../assets/ie_home.png';
import refresh from '../assets/ie_refresh.png';
import stop from '../assets/ie_stop.png';
import downArrow from '../assets/arrow-down.png';
import '../css/OpenProject.css';

// The Internet Explorer window is the original OpenProject.jsx IE
// implementation: same window markup, toolbar, saved-sites dropdown,
// iframe and fallback. The only addition is an editable address bar.
const HOME_URL = 'https://www.google.com/search?igu=1';

const savedSites = [
  { name: 'GrowthOS', url: 'https://growthos-woad.vercel.app' },
  { name: 'Indenture', url: 'https://indenture-snowy.vercel.app' },
  { name: 'GitHub', url: 'https://github.com/jaideeprajdutta' },
  { name: 'PeerMart', url: 'https://github.com/jaideeprajdutta/Peer-Mart' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/jaideep-raj-dutta-seelam-2907a7289' },
  { name: 'X', url: 'https://x.com/jaideeprajdutta' },
  { name: 'Google', url: HOME_URL },
];

function InternetExplorer() {

  const {
    IEExpand, setIEExpand,
    themeDragBar,
    lastTapTime, setLastTapTime,
    isTouchDevice,
    handleSetFocusItemTrue,
    inlineStyleExpand,
    inlineStyle,
    deleteTap,
  } = useContext(UseContext);

  const [iframeKey, setIframeKey] = useState(0);
  const [expandAddy, setExpandAddy] = useState(false);
  const [url, setUrl] = useState(HOME_URL);
  const [address, setAddress] = useState(HOME_URL);
  const [backTrack, setBackTrack] = useState([]);
  const [forwardTrack, setForwardTrack] = useState([]);

  const iframeRef = useRef(null);

  function handleDragStop(event, data) {
    setIEExpand(prev => ({
      ...prev,
      x: data.x,
      y: data.y,
    }));
  }

  function handleExpandStateToggle() {
    setIEExpand(prevState => ({
      ...prevState,
      expand: !prevState.expand,
    }));
  }

  function handleExpandStateToggleMobile() {
    const now = Date.now();
    if (now - lastTapTime < 300) {
      setIEExpand(prevState => ({
        ...prevState,
        expand: !prevState.expand,
      }));
    }
    setLastTapTime(now);
  }

  function siteName() {
    if (url.includes('google.com/search')) return 'Google';
    try {
      const host = new URL(url).hostname.replace('www.', '');
      return host.charAt(0).toUpperCase() + host.slice(1);
    } catch {
      return 'Internet Explorer';
    }
  }

  function normalizeUrl(raw) {
    let value = raw.trim();
    if (!value) return null;
    if (!/^https?:\/\//i.test(value)) value = 'https://' + value;
    return value;
  }

  function goTo(nextUrl, { track = true } = {}) {
    if (track && url && url !== nextUrl) {
      setBackTrack(prev => [...prev, url]);
      setForwardTrack([]);
    }
    setUrl(nextUrl);
    setAddress(nextUrl);
    setIframeKey(prevKey => prevKey + 1);
  }

  function navigate(raw) {
    const next = normalizeUrl(raw);
    if (!next) return;
    goTo(next);
    setExpandAddy(false);
  }

  function handleBackTrack() {
    if (backTrack.length > 0) {
      const lastUrl = backTrack[backTrack.length - 1];
      setBackTrack(prev => prev.slice(0, -1));
      setForwardTrack(prev => [...prev, url]);
      setUrl(lastUrl);
      setAddress(lastUrl);
      setIframeKey(prevKey => prevKey + 1);
    }
  }

  function handleForwardTrack() {
    if (forwardTrack.length > 0) {
      const lastUrl = forwardTrack[forwardTrack.length - 1];
      setForwardTrack(prev => prev.slice(0, -1));
      setBackTrack(prev => [...prev, url]);
      setUrl(lastUrl);
      setAddress(lastUrl);
      setIframeKey(prevKey => prevKey + 1);
    }
  }

  function handleRefresh() {
    setIframeKey(prevKey => prevKey + 1);
  }

  function handleStop() {
    if (iframeRef.current) iframeRef.current.src = 'about:blank';
  }

  function handleHome() {
    goTo(HOME_URL);
  }

  return (
    <Draggable
      axis="both"
      handle={'.folder_dragbar'}
      grid={[1, 1]}
      scale={1}
      disabled={IEExpand.expand}
      bounds={{ top: 0 }}
      defaultPosition={{
        x: window.innerWidth <= 500 ? 5 : 80,
        y: window.innerWidth <= 500 ? 100 : 90,
      }}
      onStop={(event, data) => handleDragStop(event, data)}
      onStart={() => handleSetFocusItemTrue('Internet Explorer')}
    >
      <motion.div
        className='folder_folder-open-project'
        onClick={(e) => {
          e.stopPropagation();
          handleSetFocusItemTrue('Internet Explorer');
        }}
        style={IEExpand.expand ? inlineStyleExpand('Internet Explorer') : inlineStyle('Internet Explorer')}
      >
        <div className="folder_dragbar"
          onDoubleClick={handleExpandStateToggle}
          onTouchStart={handleExpandStateToggleMobile}
          style={{ background: IEExpand.focusItem ? themeDragBar : '#757579' }}
        >
          <div className="folder_barname">
            <img src={ie} alt="ie" style={{ width: '20px' }} />
            <span>{siteName()}</span>
          </div>
          <div className="folder_barbtn">
            <div onClick={!isTouchDevice ? (e) => {
              e.stopPropagation();
              setIEExpand(prev => ({ ...prev, hide: true, focusItem: false }));
            } : undefined}
              onTouchEnd={(e) => {
                e.stopPropagation();
                setIEExpand(prev => ({ ...prev, hide: true, focusItem: false }));
              }}
              onTouchStart={(e) => e.stopPropagation()}
            >
              <p className='dash'></p>
            </div>
            <div
              onClick={!isTouchDevice ? handleExpandStateToggle : undefined}
              onTouchEnd={handleExpandStateToggleMobile}
            >
              <motion.div className={`expand ${IEExpand.expand ? 'full' : ''}`} />
              {IEExpand.expand ? <div className="expand_2"></div> : null}
            </div>
            <div>
              <p className='x'
                onClick={!isTouchDevice ? () => deleteTap('Internet Explorer') : undefined}
                onTouchEnd={() => deleteTap('Internet Explorer')}
              >×</p>
            </div>
          </div>
        </div>

        <div className="file_edit_container">
          <p>File<span style={{ left: '-23px' }}>_</span></p>
          <p>Edit<span style={{ left: '-24px' }}>_</span></p>
          <p>View<span style={{ left: '-32px' }}>_</span></p>
          <p>Help<span style={{ left: '-30px' }}>_</span></p>
        </div>

        <div className="address_container_btn">
          <div className="btn_addy" onClick={handleBackTrack}>
            <img src={left} alt="" />
            <p>Back</p>
          </div>
          <div className="btn_addy" onClick={handleForwardTrack}>
            <img src={right} alt="" style={{ marginRight: '1px' }} />
            <p style={{ right: '1px' }}>Forward</p>
          </div>
          <div className="btn_addy" onClick={handleStop}>
            <img src={stop} alt="" style={{ top: '-1px' }} />
            <p>Stop</p>
          </div>
          <div className="btn_addy" onClick={handleRefresh}>
            <img src={refresh} alt="" style={{ top: '-1px', width: '18px' }} />
            <p>Refresh</p>
          </div>
          <div className="btn_addy" onClick={handleHome}>
            <img src={home} alt="" style={{ top: '-1px' }} />
            <p>Home</p>
          </div>
        </div>

        <div className="address_container">
          <p className='address'>Address:</p>
          <form className="address_box"
            onSubmit={(e) => { e.preventDefault(); navigate(address); }}
          >
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              aria-label="Address"
              spellCheck={false}
            />
            <button type="submit">Go</button>
            <div onClick={() => setExpandAddy(prev => !prev)}>
              <img src={downArrow} alt="" />
            </div>
          </form>
          {expandAddy && (
            <div className="addy_expand_container">
              {savedSites.map(site => (
                <div key={site.url}
                  onClick={() => {
                    goTo(site.url);
                    setExpandAddy(false);
                  }}
                >
                  <p>{site.name}</p>
                  <span>{site.url}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="openproject_content">
          <iframe
            ref={iframeRef}
            key={iframeKey}
            src={url}
            width="100%"
            height="100%"
            frameBorder="0"
            title="Internet Explorer content"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            scrolling="yes"
          />
        </div>

        <div className='ifram_text_container'>
          <p>
            If page does not load, please click{' '}
            <a href={url} target="_blank" rel="noopener noreferrer">here</a> to view directly.
            {' '}or{' '}
            <a href={url} target="_blank" rel="noopener noreferrer">Open in New Tab</a>.
          </p>
        </div>
      </motion.div>
    </Draggable>
  );
}

export default InternetExplorer;
