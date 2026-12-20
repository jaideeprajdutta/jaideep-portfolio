import { useEffect, useRef, useState } from 'react';
import flagSvg from '../assets/boot/windows-flag.svg?raw';
import '../css/BootScreen.css';

const SESSION_KEY = 'jai_boot_seen_v1';
const SEGMENTS = 20;

const flagMarkup = flagSvg.replace(/<\?xml[^>]*\?>/g, '');

function getDevParams() {
  // dev-only test switches: ?boot=1 forces the boot, ?boot=reduce forces reduced motion
  if (!import.meta.env.DEV) return null;
  return new URLSearchParams(window.location.search);
}

function shouldShowBoot() {
  const params = getDevParams();
  if (params?.has('boot')) return true;
  try {
    return sessionStorage.getItem(SESSION_KEY) !== '1';
  } catch {
    return true;
  }
}

function markSeen() {
  try {
    sessionStorage.setItem(SESSION_KEY, '1');
  } catch {
    // session storage can be unavailable - the boot still dismisses for this page load
  }
}

export default function BootScreen() {
  const [visible, setVisible] = useState(shouldShowBoot);
  const [fading, setFading] = useState(false);
  const flagRef = useRef(null);

  const params = getDevParams();
  const forceReduce = params?.get('boot') === 'reduce';
  const reduce = forceReduce || (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false);

  useEffect(() => {
    if (!visible) return;

    // 3.4s -> fade out, 3.9s -> desktop fully interactive (short version for reduced motion)
    const fadeTimer = setTimeout(() => setFading(true), reduce ? 900 : 3400);
    const endTimer = setTimeout(() => {
      markSeen();
      setVisible(false);
    }, reduce ? 1200 : 3900);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(endTimer);
    };
  }, [visible, reduce]);

  // find the small pixel squares inside the flag and let them resolve in
  useEffect(() => {
    if (!visible) return;
    const host = flagRef.current;
    if (!host) return;
    const svg = host.querySelector('svg');
    if (!svg) return;

    const paths = [...svg.querySelectorAll('path')];
    const rects = paths.map(path => path.getBoundingClientRect());
    const maxArea = Math.max(...rects.map(r => r.width * r.height), 1);

    const trail = paths
      .map((path, i) => ({ path, rect: rects[i] }))
      .filter(({ rect }) => rect.width * rect.height < maxArea * 0.05);

    if (!trail.length) return;

    const minX = Math.min(...trail.map(t => t.rect.x));
    const maxX = Math.max(...trail.map(t => t.rect.x));

    trail.forEach(({ path, rect }) => {
      const delay = maxX === minX ? 0 : ((maxX - rect.x) / (maxX - minX)) * 450;
      path.style.setProperty('--trail-delay', `${Math.round(delay)}ms`);
      path.classList.add('trail_px');
    });
  }, [visible]);

  const skip = () => {
    markSeen();
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      className={`boot_overlay${fading ? ' boot_fading' : ''}${reduce ? ' boot_reduce' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="starting windows 95"
    >
      <div className="boot_clouds" aria-hidden="true" />

      <div className="boot_wordmark" aria-hidden="true">
        microsoft<span className="boot_reg">®</span>
      </div>

      <div className="boot_stage">
        <div className="boot_logo_wrap" aria-hidden="true">
          <div className="boot_flag" ref={flagRef} dangerouslySetInnerHTML={{ __html: flagMarkup }} />
        </div>

        <div className="boot_type">
          <div className="type_microsoft">microsoft<span className="boot_reg">®</span></div>
          <div className="type_row">
            <span className="type_windows">windows<span className="boot_reg">®</span></span>
            <span className="type_95">95</span>
          </div>
          <div className="type_ie">microsoft internet explorer</div>
        </div>
      </div>

      <div className="boot_bar boot_bar_corner" aria-hidden="true">
        <div className="boot_progress">
          {Array.from({ length: SEGMENTS }, (_, i) => (
            <span className="boot_segment" key={i} style={{ '--i': i }} />
          ))}
        </div>
      </div>

      <button type="button" className="boot_skip" onClick={skip} aria-label="skip startup animation">
        skip
      </button>
    </div>
  );
}
