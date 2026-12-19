import { projects } from './projects';
import avatar from '../../Pixel Avatar Jai.png';
import scoutShot from '../../images/Scout Tool SS.png';
import peerMartShot from '../../images/Peer Mart SS.png';
import homeWorthShot from '../../images/HomeWorth AI SS.jpg';
import networkLab from '../../images/Network Lab SS.jpg';

// Documents that can be opened in the DocViewer window (projects, photos, readme).
export const documents = {};

projects.forEach(project => {
  documents[`project-${project.id}`] = {
    id: `project-${project.id}`,
    title: project.name,
    icon: 'Projects',
    kind: 'project',
    subtitle: project.tagline,
    tags: project.tech,
    links: project.links,
    image: project.image,
    imageCaption: project.imageCaption,
    sections: project.sections,
  };
});

const photo = (id, title, image, caption) => {
  documents[id] = { id, title, icon: 'Photo', kind: 'image', image, caption };
};

photo('photo-avatar', 'Pixel Avatar', avatar, 'Me, rendered in pixels.');
photo('photo-scout', 'SCOUT screenshot', scoutShot, 'SCOUT running in a terminal.');
photo('photo-peermart', 'PeerMart screenshot', peerMartShot, 'The PeerMart marketplace.');
photo('photo-homeworth', 'HomeWorth AI screenshot', homeWorthShot, 'HomeWorth AI prediction output.');
photo('photo-networklab', 'Network Lab screenshot', networkLab, 'Security lab work from the Oasis Infobyte internship.');

documents['readme'] = {
  id: 'readme',
  title: 'Read Me',
  icon: 'file',
  kind: 'text',
  subtitle: 'A quick tour of this computer',
  sections: [
    {
      heading: 'Welcome',
      body: `This is my portfolio pretending to be a Windows 95 machine - because the desktop is more fun than a scroll bar. Everything on it is a real window you can move, resize, minimize and stack.`,
    },
    {
      heading: 'How to get around',
      bullets: [
        'Double-click icons to open them (double-tap on a phone).',
        'Right-click the desktop or an icon for a menu (long-press on a phone).',
        'The Start button has every app, grouped the way Win95 would.',
        'Windows can be dragged by their title bars, resized from the corner, minimized to the taskbar, maximized with the middle button, and closed with the X.',
      ],
    },
    {
      heading: 'Things to try',
      bullets: [
        'My Computer → explore the folders like a file explorer.',
        'Internet Explorer → the address bar actually browses (where sites allow embedding).',
        'Command Prompt → type "help" and then "about".',
        'Notepad → short notes I actually wrote.',
        'Recycle Bin → where deleted icons and honest empty states go.',
      ],
    },
  ],
};
