import MyStory from '../../assets/ipng.png'
import Experience from '../../assets/taskmanager.png'
import Projects from '../../assets/regFolder.png'
import Growth from '../../assets/tech.png'
import Education from '../../assets/notepad.png'
import Resume from '../../assets/resume.png'
import Contact from '../../assets/mail.png'
import Github from '../../assets/github.png'
import binEmp from '../../assets/bin2.png'
import folder from '../../assets/folder.png'
import pc from '../../assets/pc.png'
import ie from '../../assets/ie.png'
import notepad from '../../assets/notepad.png'
import cmd from '../../assets/cmd.svg'
import jpeg from '../../assets/jpeg.png'
import file4 from '../../assets/file4download.png'
import games from '../../assets/hobby.png'
import minesweeper from '../../assets/minesweeper.svg'
import solitaire from '../../assets/solitaire.svg'
import pinball from '../../assets/pinball.svg'
import snake from '../../assets/snake.svg'
import display from '../../assets/display.png'


// style function for taskbar buttons (pressed / unpressed)
export function StyleHide(index, tap, ObjectState) {
  const boxshadowstyleTrue = 'inset 1px 1px #000, 1px 1px #ffffffdd';
  const bgStyleTrue = '#dddcdc';

  const boxshadowstyleFalse = 'inset 1px 1px #ffffffdd, 1.5px 1.5px #000';
  const bgStyleFalse = '#b3b2b2';

  const setState = ObjectState();

  const namePassed = tap[index].split(' ').join('').toLowerCase();

  const foundItem = setState.find(item => {
    const itemName = item.name.split(' ').join('').toLowerCase();

    return itemName === namePassed
  })

  if (foundItem) {
    return foundItem.usestate.focusItem
      ? { boxShadow: boxshadowstyleTrue, background: bgStyleTrue }
      : { boxShadow: boxshadowstyleFalse, background: bgStyleFalse };
  }

  return {};
}


// Mapping image function
export function imageMapping (name, type) {
  switch(String(name).toLowerCase()) {

    case 'my story':
    case 'about':
      return MyStory;

    case 'experience':
      return Experience;

    case 'projects':
    case 'project':
      return Projects;

    case 'growth & gtm':
      return Growth;

    case 'education':
      return Education;

    case 'resume':
      return Resume;

    case 'contact':
    case 'mail':
      return Contact;

    case 'github':
      return Github;

    case 'my computer':
      return pc;

    case 'internet explorer':
    case 'internet':
    case 'ie':
      return ie;

    case 'notepad':
      return notepad;

    case 'command prompt':
      return cmd;

    case 'photo':
      return jpeg;

    case 'file':
    case 'readme':
      return file4;

    case 'bin':
    case 'recycle bin':
    case 'recyclebin':
      return binEmp;

    case 'games':
      return games;

    case 'minesweeper':
      return minesweeper;

    case 'solitaire':
      return solitaire;

    case '3d pinball':
    case 'pinball':
      return pinball;

    case 'snake':
      return snake;

    case 'display properties':
      return display;

    default:
      if(type === 'folder') {
        return folder;
      }
      return folder;
  }
}


export function iconContainerSize(size) {
  switch(size) {
    case 1:
      return {width: '85px', height: '90px'};
    case 2:
      return {width: '80px', height: '85px'};
    case 3:
      return {width: '75px', height: '80px'};
    case 4:
      return {width: '70px', height: '75px'};
    case 5:
      return {width: '65px', height: '70px'};
    default:
      return {width: '75px', height: '80px'};
  }
}

export function iconImgSize(size) {
  switch(size) {
    case 1:
      return {width: '55px'};
    case 2:
      return {width: '50px'};
    case 3:
      return {width: '45px'};
    case 4:
      return {width: '40px'};
    case 5:
      return {width: '35px'};
    default:
      return {width: '45px'};
  }
}

export function iconTextSize(size) {
  switch(size) {
    case 1:
      return {fontSize: '16px', lineHeight: '13px', number: 1};
    case 2:
      return {fontSize: '15px', lineHeight: '12px', number: 2};
    case 3:
      return {fontSize: '14px', lineHeight: '12px', number: 3};
    case 4:
      return {fontSize: '13px', number: 4};
    case 5:
      return {fontSize: '12px', number: 5};
    default:
      return {fontSize: '14px', lineHeight: '12px', number: 3};
  }
}
