import { projects } from './projects';
import adpMeetup from '../images/ADP meetup.jpg';
import bestPaper from '../images/best paper.jpg';
import ewbMeet from '../images/EWB all india meet.jpg';
import mongoHackathon from '../images/mongoDB hackathon.jpg';
import osSecurity1 from '../images/open source security meet 1.jpeg';
import osSecurity2 from '../images/open source security meet 2.jpg';
import osSecurity3 from '../images/open source security meet 3.jpg';
import paperPitch from '../images/paper pitch.jpg';
import securityFestival from '../images/security & blockchain festival.jpg';
import techMeet from '../images/tech meet.jpg';
import blockbusterDirector from '../images/with blockbuster director.jpg';
import yaapEvent from '../images/yaap after event.jpg';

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

photo('photo-adp-meetup', 'adp meetup', adpMeetup);
photo('photo-best-paper', 'best paper', bestPaper);
photo('photo-ewb-meet', 'ewb all india meet', ewbMeet);
photo('photo-mongodb-hackathon', 'mongodb hackathon', mongoHackathon);
photo('photo-os-security-1', 'open source security meet 1', osSecurity1);
photo('photo-os-security-2', 'open source security meet 2', osSecurity2);
photo('photo-os-security-3', 'open source security meet 3', osSecurity3);
photo('photo-paper-pitch', 'paper pitch', paperPitch);
photo('photo-security-festival', 'security & blockchain festival', securityFestival);
photo('photo-tech-meet', 'tech meet', techMeet);
photo('photo-blockbuster-director', 'with blockbuster director', blockbusterDirector);
photo('photo-yaap-event', 'yaap after event', yaapEvent);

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
