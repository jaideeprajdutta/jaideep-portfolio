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
    icon: 'projects',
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
  documents[id] = { id, title, icon: 'photo', kind: 'image', image, caption };
};

photo('photo-avatar', 'pixel avatar', avatar, 'me, rendered in pixels.');
photo('photo-scout', 'scout screenshot', scoutShot, 'scout running in a terminal.');
photo('photo-peermart', 'peermart screenshot', peerMartShot, 'the peermart marketplace.');
photo('photo-homeworth', 'homeworth ai screenshot', homeWorthShot, 'homeworth ai prediction output.');
photo('photo-networklab', 'network lab screenshot', networkLab, 'security lab work from the oasis infobyte internship.');

documents['readme'] = {
  id: 'readme',
  title: 'read me',
  icon: 'readme',
  kind: 'text',
  subtitle: 'a small guide to this computer',
  sections: [
    {
      heading: 'welcome',
      body: `this is my portfolio pretending to be a windows 95 machine. poke around - everything opens. double-click icons (double-tap on a phone), right-click things, and resize windows if you want.`,
    },
    {
      heading: 'getting around',
      bullets: [
        'my computer: the big icon on the desktop, or start → accessories → my computer.',
        'projects: my computer → projects. each one opens its own window with the details and links.',
        'experience and education: my computer → work experience / education, or straight from the start menu.',
        'growth & gtm: my computer → growth & gtm, or the start menu. it is not on the desktop.',
        'project links and github: open a project window and use its buttons, or open the github app.',
        'contact details: the mail app has my email, github, linkedin and x.',
        'games: start → games, or my computer → games. minesweeper, solitaire, pinball and snake all actually play.',
        'wallpaper: start → display properties, or the little monitor next to the clock. it remembers your pick.',
        'feeling brave: open the command prompt and type "help".',
      ],
    },
  ],
};
