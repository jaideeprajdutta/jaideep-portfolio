import batman from '../assets/wallpapers/pixel-batman-over-gotham.webp';
import gotham from '../assets/wallpapers/gotham-dusk.svg';
import manor from '../assets/wallpapers/wayne-manor.svg';
import cave from '../assets/wallpapers/bat-cave.svg';
import rain from '../assets/wallpapers/night-rain.svg';
import win95 from '../assets/95wallpaper.jpg';
import avatar from '../../Pixel Avatar Jai.png';

// v2 on purpose: the new default should win over any older saved preference,
// while choices made from now on still persist.
export const STORAGE_WALLPAPER = 'jai_wallpaper_v2';
export const DEFAULT_WALLPAPER = 'batman';

export const wallpapers = [
  {
    id: 'batman',
    name: 'batman over gotham',
    url: batman,
    ratio: 1600 / 900,
    color: '#04121a',
    size: 'cover',
    position: 'center',
    repeat: 'no-repeat',
  },
  {
    id: 'gotham',
    name: 'gotham dusk',
    url: gotham,
    ratio: 1920 / 1080,
    color: '#05070f',
    size: 'cover',
    position: 'center',
    repeat: 'no-repeat',
  },
  {
    id: 'manor',
    name: 'wayne manor',
    url: manor,
    ratio: 1920 / 1080,
    color: '#05060c',
    size: 'cover',
    position: 'center',
    repeat: 'no-repeat',
  },
  {
    id: 'cave',
    name: 'bat cave',
    url: cave,
    ratio: 1920 / 1080,
    color: '#030406',
    size: 'cover',
    position: 'center',
    repeat: 'no-repeat',
  },
  {
    id: 'rain',
    name: 'night rain',
    url: rain,
    ratio: 1920 / 1080,
    color: '#04060a',
    size: 'cover',
    position: 'center',
    repeat: 'no-repeat',
  },
  {
    id: 'win95',
    name: 'windows 95',
    url: win95,
    ratio: 6000 / 4000,
    color: '#098684',
    size: 'cover',
    position: 'center',
    repeat: 'no-repeat',
  },
  {
    id: 'pixel',
    name: 'pixel jai',
    url: avatar,
    ratio: 864 / 1184,
    color: '#098684',
    size: '180px',
    position: 'top left',
    repeat: 'repeat',
  },
  {
    id: 'teal',
    name: 'classic teal',
    url: null,
    ratio: 16 / 9,
    color: '#098684',
    size: 'auto',
    position: 'center',
    repeat: 'no-repeat',
  },
];

export function getWallpaper(id) {
  return wallpapers.find(w => w.id === id) || wallpapers.find(w => w.id === DEFAULT_WALLPAPER);
}

let currentWallpaper = null;

function wallpaperLayer() {
  return document.querySelector('.wallpaper_layer') || document.body;
}

function withAlpha(hex, alpha) {
  const clean = String(hex).replace('#', '');
  const full = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean;
  return `#${full}${alpha}`;
}

export function applyWallpaper(wp) {
  if (!wp) return;
  currentWallpaper = wp;

  const layer = wallpaperLayer();
  layer.style.backgroundColor = wp.color;

  if (!wp.url) {
    layer.style.backgroundImage = 'none';
    return;
  }

  if (wp.repeat === 'repeat') { // tiled wallpaper (pixel avatar)
    layer.style.backgroundImage = `url(${wp.url})`;
    layer.style.backgroundSize = wp.size;
    layer.style.backgroundPosition = wp.position;
    layer.style.backgroundRepeat = wp.repeat;
    return;
  }

  // the desktop area excludes the 35px taskbar
  const desktopHeight = Math.max(1, window.innerHeight - 35);
  const viewportRatio = window.innerWidth / desktopHeight;
  const artRatio = wp.ratio || (16 / 9);

  if (viewportRatio > artRatio + 0.02) {
    // wider than the artwork: a plain cover would cut the top and bottom.
    // show the whole artwork (contain) over a darkened copy of itself (cover)
    // so the desktop stays filled with no gaps and no distortion.
    layer.style.backgroundImage =
      `url(${wp.url}), linear-gradient(${withAlpha(wp.color, '99')}, ${withAlpha(wp.color, '99')}), url(${wp.url})`;
    layer.style.backgroundSize = 'contain, cover, cover';
    layer.style.backgroundPosition = 'center, center, center';
    layer.style.backgroundRepeat = 'no-repeat, no-repeat, no-repeat';
  } else {
    // narrower than the artwork: cover scales by height, so nothing is cut
    // vertically - only the sides crop.
    layer.style.backgroundImage = `url(${wp.url})`;
    layer.style.backgroundSize = 'cover';
    layer.style.backgroundPosition = 'center';
    layer.style.backgroundRepeat = 'no-repeat';
  }
}

export function reapplyWallpaper() {
  if (currentWallpaper) applyWallpaper(currentWallpaper);
}

export function loadWallpaperId() {
  try {
    return localStorage.getItem(STORAGE_WALLPAPER) || DEFAULT_WALLPAPER;
  } catch {
    return DEFAULT_WALLPAPER;
  }
}

export function saveWallpaperId(id) {
  try {
    localStorage.setItem(STORAGE_WALLPAPER, id);
  } catch {
    // storage can fail in private mode - the wallpaper still applies for this session
  }
}
