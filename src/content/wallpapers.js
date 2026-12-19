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
    color: '#04121a',
    size: 'cover',
    position: 'center',
    repeat: 'no-repeat',
  },
  {
    id: 'gotham',
    name: 'gotham dusk',
    url: gotham,
    color: '#05070f',
    size: 'cover',
    position: 'center',
    repeat: 'no-repeat',
  },
  {
    id: 'manor',
    name: 'wayne manor',
    url: manor,
    color: '#05060c',
    size: 'cover',
    position: 'center',
    repeat: 'no-repeat',
  },
  {
    id: 'cave',
    name: 'bat cave',
    url: cave,
    color: '#030406',
    size: 'cover',
    position: 'center',
    repeat: 'no-repeat',
  },
  {
    id: 'rain',
    name: 'night rain',
    url: rain,
    color: '#04060a',
    size: 'cover',
    position: 'center',
    repeat: 'no-repeat',
  },
  {
    id: 'win95',
    name: 'windows 95',
    url: win95,
    color: '#098684',
    size: 'cover',
    position: 'center',
    repeat: 'no-repeat',
  },
  {
    id: 'pixel',
    name: 'pixel jai',
    url: avatar,
    color: '#098684',
    size: '180px',
    position: 'top left',
    repeat: 'repeat',
  },
  {
    id: 'teal',
    name: 'classic teal',
    url: null,
    color: '#098684',
    size: 'auto',
    position: 'center',
    repeat: 'no-repeat',
  },
];

export function getWallpaper(id) {
  return wallpapers.find(w => w.id === id) || wallpapers.find(w => w.id === DEFAULT_WALLPAPER);
}

export function applyWallpaper(wp) {
  if (!wp) return;
  const body = document.body;
  body.style.backgroundColor = wp.color;
  body.style.backgroundImage = wp.url ? `url(${wp.url})` : 'none';
  body.style.backgroundSize = wp.size;
  body.style.backgroundPosition = wp.position;
  body.style.backgroundRepeat = wp.repeat;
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
