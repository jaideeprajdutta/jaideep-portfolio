// The My Computer file system. Folders navigate, apps open windows,
// documents open in the DocViewer.
export const rootFolder = {
  name: 'My Computer',
  type: 'folder',
  icon: 'MyComputer',
  children: [
    {
      name: 'My Story',
      type: 'folder',
      icon: 'My Story',
      children: [
        { name: 'My Story', type: 'app', icon: 'My Story', app: 'My Story' },
      ],
    },
    {
      name: 'Work Experience',
      type: 'folder',
      icon: 'Experience',
      children: [
        { name: 'Celume Studios', type: 'app', icon: 'Experience', app: 'Experience' },
        { name: 'Oasis Infobyte', type: 'app', icon: 'Experience', app: 'Experience' },
      ],
    },
    {
      name: 'Projects',
      type: 'folder',
      icon: 'Projects',
      children: [
        { name: 'GrowthOS', type: 'doc', icon: 'Projects', docId: 'project-growthos' },
        { name: 'Indenture', type: 'doc', icon: 'Projects', docId: 'project-indenture' },
        { name: 'CBIT Updates', type: 'doc', icon: 'Projects', docId: 'project-cbitupdates' },
        { name: 'SCOUT', type: 'doc', icon: 'Projects', docId: 'project-scout' },
        { name: 'PeerMart', type: 'doc', icon: 'Projects', docId: 'project-peermart' },
        { name: 'HomeWorth AI', type: 'doc', icon: 'Projects', docId: 'project-homeworth' },
        { name: 'ImpactOps', type: 'doc', icon: 'Projects', docId: 'project-impactops' },
      ],
    },
    {
      name: 'Growth & GTM',
      type: 'folder',
      icon: 'Growth & GTM',
      children: [
        { name: 'Growth & GTM', type: 'app', icon: 'Growth & GTM', app: 'Growth & GTM' },
      ],
    },
    {
      name: 'Education',
      type: 'folder',
      icon: 'Education',
      children: [
        { name: 'CBIT', type: 'app', icon: 'Education', app: 'Education' },
      ],
    },
    {
      name: 'Writing & Notes',
      type: 'folder',
      icon: 'Notepad',
      children: [
        { name: 'Notepad', type: 'app', icon: 'Notepad', app: 'Notepad' },
      ],
    },
    {
      name: 'Resume',
      type: 'folder',
      icon: 'Resume',
      children: [
        { name: 'Resume files', type: 'app', icon: 'Resume', app: 'Resume' },
      ],
    },
    {
      name: 'Photos',
      type: 'folder',
      icon: 'Photo',
      children: [
        { name: 'Pixel Avatar', type: 'doc', icon: 'Photo', docId: 'photo-avatar' },
        { name: 'SCOUT', type: 'doc', icon: 'Photo', docId: 'photo-scout' },
        { name: 'PeerMart', type: 'doc', icon: 'Photo', docId: 'photo-peermart' },
        { name: 'HomeWorth AI', type: 'doc', icon: 'Photo', docId: 'photo-homeworth' },
        { name: 'Network Lab', type: 'doc', icon: 'Photo', docId: 'photo-networklab' },
      ],
    },
    { name: 'Read Me', type: 'doc', icon: 'file', docId: 'readme' },
    { name: 'Internet Explorer', type: 'app', icon: 'Internet Explorer', app: 'Internet Explorer' },
    { name: 'Command Prompt', type: 'app', icon: 'Command Prompt', app: 'Command Prompt' },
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
