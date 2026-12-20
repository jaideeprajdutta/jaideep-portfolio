// The My Computer file system. Folders navigate, apps open windows,
// documents open in the DocViewer.
export const rootFolder = {
  name: 'my computer',
  type: 'folder',
  icon: 'my computer',
  children: [
    {
      name: 'my story',
      type: 'folder',
      icon: 'my story',
      children: [
        { name: 'my story', type: 'app', icon: 'my story', app: 'my story' },
      ],
    },
    {
      name: 'work experience',
      type: 'folder',
      icon: 'experience',
      children: [
        { name: 'experience', type: 'app', icon: 'experience', app: 'experience' },
      ],
    },
    {
      name: 'projects',
      type: 'folder',
      icon: 'projects',
      children: [
        { name: 'growthos', type: 'doc', icon: 'projects', docId: 'project-growthos' },
        { name: 'indenture', type: 'doc', icon: 'projects', docId: 'project-indenture' },
        { name: 'scout', type: 'doc', icon: 'projects', docId: 'project-scout' },
        { name: 'cbit updates', type: 'doc', icon: 'projects', docId: 'project-cbitupdates' },
        { name: 'ai-based-junior-socanalyst', type: 'doc', icon: 'projects', docId: 'project-socanalyst' },
        { name: 'bharat pro', type: 'doc', icon: 'projects', docId: 'project-bharatpro' },
      ],
    },
    {
      name: 'growth & gtm',
      type: 'folder',
      icon: 'growth & gtm',
      children: [
        { name: 'growth & gtm', type: 'app', icon: 'growth & gtm', app: 'growth & gtm' },
      ],
    },
    {
      name: 'education',
      type: 'folder',
      icon: 'education',
      children: [
        { name: 'cbit', type: 'app', icon: 'education', app: 'education' },
      ],
    },
    {
      name: 'writing & notes',
      type: 'folder',
      icon: 'notepad',
      children: [
        { name: 'notepad', type: 'app', icon: 'notepad', app: 'notepad' },
      ],
    },
    {
      name: 'resume',
      type: 'folder',
      icon: 'resume',
      children: [
        { name: 'resume files', type: 'app', icon: 'resume', app: 'resume' },
      ],
    },
    {
      name: 'photos',
      type: 'folder',
      icon: 'photo',
      children: [
        { name: 'adp meetup', type: 'doc', icon: 'photo', docId: 'photo-adp-meetup' },
        { name: 'best paper', type: 'doc', icon: 'photo', docId: 'photo-best-paper' },
        { name: 'ewb all india meet', type: 'doc', icon: 'photo', docId: 'photo-ewb-meet' },
        { name: 'mongodb hackathon', type: 'doc', icon: 'photo', docId: 'photo-mongodb-hackathon' },
        { name: 'open source security meet 1', type: 'doc', icon: 'photo', docId: 'photo-os-security-1' },
        { name: 'open source security meet 2', type: 'doc', icon: 'photo', docId: 'photo-os-security-2' },
        { name: 'open source security meet 3', type: 'doc', icon: 'photo', docId: 'photo-os-security-3' },
        { name: 'paper pitch', type: 'doc', icon: 'photo', docId: 'photo-paper-pitch' },
        { name: 'security & blockchain festival', type: 'doc', icon: 'photo', docId: 'photo-security-festival' },
        { name: 'tech meet', type: 'doc', icon: 'photo', docId: 'photo-tech-meet' },
        { name: 'with blockbuster director', type: 'doc', icon: 'photo', docId: 'photo-blockbuster-director' },
        { name: 'yaap after event', type: 'doc', icon: 'photo', docId: 'photo-yaap-event' },
      ],
    },
    {
      name: 'games',
      type: 'folder',
      icon: 'games',
      children: [
        { name: 'minesweeper', type: 'app', icon: 'minesweeper', app: 'minesweeper' },
        { name: 'solitaire', type: 'app', icon: 'solitaire', app: 'solitaire' },
        { name: '3d pinball', type: 'app', icon: '3d pinball', app: '3d pinball' },
        { name: 'snake', type: 'app', icon: 'snake', app: 'snake' },
      ],
    },
    { name: 'read me', type: 'doc', icon: 'readme', docId: 'readme' },
    { name: 'display properties', type: 'app', icon: 'display properties', app: 'display properties' },
    { name: 'internet explorer', type: 'app', icon: 'internet explorer', app: 'internet explorer' },
    { name: 'command prompt', type: 'app', icon: 'command prompt', app: 'command prompt' },
    { name: 'mail', type: 'app', icon: 'mail', app: 'mail' },
  ],
};

export function findFolder(path) {
  let node = rootFolder;
  for (const part of path) {
    const next = node.children?.find(child => child.type === 'folder' && child.name === part);
    if (!next) break;
    node = next;
  }
  return node;
}
