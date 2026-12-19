import { useEffect, useRef, useContext, useState } from 'react';
import UseContext from '../Context'
import startIcon from '../assets/95icon.png';
import sidebar from '../assets/sidebar95.png';
import display from '../assets/display.png';
import { imageMapping } from './function/AppFunctions';
import { BsFillCaretRightFill } from 'react-icons/bs';

const mainApps = [
  'my story',
  'experience',
  'projects',
  'growth & gtm',
  'education',
  'resume',
  'github',
  'mail',
];

const accessories = [
  'my computer',
  'internet explorer',
  'notepad',
  'command prompt',
];

export default function Footer() {

    const wheelTapContainer = useRef(null)
    const startRef = useRef(null);
    const startPopUpRef = useRef(null)

    const [accessoriesOpen, setAccessoriesOpen] = useState(false);

    const {
        startActive, setStartActive,
        time, setTime,
        tap,
        handleShow,
        StyleHide,
        ObjectState,
        isTouchDevice,
    } = useContext(UseContext);

    function handleWheelScroll(e) { // wheel from x to Y on tap
        const container = wheelTapContainer.current;
        if (!container) return;
        container.scrollLeft += e.deltaY;
    }

    useEffect(() => { // set local time
        const getCurrentLocalTime12Hour = () => {
            const now = new Date();
            let hours = now.getHours();
            let minutes = now.getMinutes();
            const meridiem = hours < 12 ? 'am' : 'pm';
            hours = hours % 12;
            hours = hours ? hours : 12;
            hours = (hours < 10 ? '0' : '') + hours;
            minutes = (minutes < 10 ? '0' : '') + minutes;
            setTime(hours + ':' + minutes + ' ' + meridiem);
        };

        getCurrentLocalTime12Hour();
        const intervalId = setInterval(getCurrentLocalTime12Hour, 1000);
        return () => clearInterval(intervalId);
    }, []);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (startRef.current && !startRef.current.contains(event.target)) {
                setStartActive(false);
            }
        };
        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, []);

    useEffect(() => {
        if (!startActive) setAccessoriesOpen(false);
    }, [startActive]);

    function handleHideFolder(index) { // unhide icon from tap
        const lowerCaseName = tap[index].toLowerCase().split(' ').join('');

        ObjectState().forEach((item) => {
            const itemName = item.name.toLowerCase().split(' ').join('');

            if (itemName === lowerCaseName) {
                item.setter(prev => ({ ...prev, focusItem: true, hide: false }));
            } else {
                item.setter(prev => ({ ...prev, focusItem: false }));
            }
        });
    }

    const toggleStart = (e) => {
        e?.stopPropagation?.();
        setStartActive(prev => !prev);
    };

    return (
        <div className="footer">
            <div
                ref={startRef}
                className={`btn_start ${startActive ? 'active' : ''}`}
                role="button"
                tabIndex={0}
                aria-label="Start menu"
                aria-expanded={startActive}
                onClick={toggleStart}
                onKeyDown={(e) => e.key === 'Enter' && toggleStart(e)}
            >
                <img src={startIcon} alt="" />
                <h4>start</h4>
            </div>

            {/* -------- RUNNING TASKS ON THE TASKBAR -------- */}
            <div className="tap_container" ref={wheelTapContainer}
                style={{ maxWidth: 'calc(100% - 120px)' }}
                onWheel={handleWheelScroll}
            >
                {tap.map((item, index) => (
                    <div className="start_tap" key={item}
                        role="button"
                        tabIndex={0}
                        aria-label={`Show ${item}`}
                        onClick={(e) => {
                            setStartActive(false)
                            handleHideFolder(index);
                            e.stopPropagation()
                        }}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') handleHideFolder(index);
                        }}
                        style={StyleHide(index, tap, ObjectState)}
                    >
                        <img src={imageMapping(item)} alt="" />
                        <p>{item}</p>
                    </div>
                ))}
            </div>

            <div className="time">
                <div className="icon_time_container">
                    <img src={display} alt="display properties"
                        onClick={(e) => {
                            e.stopPropagation();
                            handleShow('display properties');
                        }}
                    />
                </div>
                <div className='p_time_div'>
                    <p>{time}</p>
                </div>
            </div>

            {startActive && (
                <div className="start_popup" ref={startPopUpRef}>
                    <div className="sidebar_popup">
                        <img src={sidebar} alt="" />
                    </div>

                    <nav className="start_menu_list" aria-label="Programs">
                        {mainApps.map(app => (
                            <div className="start_app" key={app}
                                role="menuitem"
                                tabIndex={0}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleShow(app);
                                }}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') handleShow(app);
                                }}
                            >
                                <img src={imageMapping(app)} alt="" />
                                <span>{app}</span>
                            </div>
                        ))}

                        <div className="groove" aria-hidden="true"></div>

                        <div className="start_app" role="menuitem" tabIndex={0}
                            onClick={(e) => { e.stopPropagation(); handleShow('games'); }}
                            onKeyDown={(e) => { if (e.key === 'Enter') handleShow('games'); }}
                        >
                            <img src={imageMapping('games')} alt="" />
                            <span>games</span>
                        </div>

                        <div className="start_app" role="menuitem" tabIndex={0}
                            onClick={(e) => { e.stopPropagation(); handleShow('display properties'); }}
                            onKeyDown={(e) => { if (e.key === 'Enter') handleShow('display properties'); }}
                        >
                            <img src={imageMapping('display properties')} alt="" />
                            <span>display properties</span>
                        </div>

                        <div className="groove" aria-hidden="true"></div>

                        <section className="start_sub_wrap">
                            <div className="start_app start_has_sub"
                                role="menuitem"
                                tabIndex={0}
                                aria-haspopup="true"
                                aria-expanded={accessoriesOpen}
                                onMouseEnter={() => !isTouchDevice && setAccessoriesOpen(true)}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setAccessoriesOpen(prev => !prev);
                                }}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') setAccessoriesOpen(prev => !prev);
                                }}
                            >
                                <img src={imageMapping('folder', 'folder')} alt="" />
                                <span>accessories</span>
                                <BsFillCaretRightFill className="start_arrow" />
                            </div>

                            {accessoriesOpen && (
                                <div className="sub_start_container">
                                    {accessories.map(app => (
                                        <div className="icon_sub_start" key={app}
                                            role="menuitem"
                                            tabIndex={0}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleShow(app);
                                            }}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') handleShow(app);
                                            }}
                                        >
                                            <img src={imageMapping(app)} alt="" />
                                            <p>{app}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </section>
                    </nav>
                </div>
            )}
        </div>
    );
}
