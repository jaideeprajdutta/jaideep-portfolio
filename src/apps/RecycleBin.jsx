import { useContext } from 'react';
import UseContext from '../Context';
import PortfolioWindow from '../components/PortfolioWindow';
import { imageMapping } from '../components/function/AppFunctions';

export default function RecycleBin() {
  const {
    BinExpand, setBinExpand, BinRef,
    desktopIcon, setDesktopIcon,
    binRestoreArr, setBinRestoreArr,
    setKey,
  } = useContext(UseContext);

  const binIcons = desktopIcon.filter(icon => icon.folderId === 'RecycleBin');

  const restore = (name) => {
    const saved = binRestoreArr.find(item => item.name === name);
    setDesktopIcon(prev => prev.map(icon =>
      icon.name === name ? { ...icon, folderId: saved?.OldFolder || 'Desktop' } : icon
    ));
    setBinRestoreArr(prev => prev.filter(item => item.name !== name));
    setKey(prev => prev + 1);
  };

  const deleteForever = (name) => {
    setDesktopIcon(prev => prev.filter(icon => icon.name !== name));
    setBinRestoreArr(prev => prev.filter(item => item.name !== name));
    setKey(prev => prev + 1);
  };

  const emptyBin = () => {
    setDesktopIcon(prev => prev.filter(icon => icon.folderId !== 'RecycleBin'));
    setBinRestoreArr([]);
    setKey(prev => prev + 1);
  };

  return (
    <PortfolioWindow
      name="recycle bin"
      state={BinExpand}
      setState={setBinExpand}
      icon="recycle bin"
      windowRef={BinRef}
      width={560}
      height={440}
      statusLeft={`${binIcons.length} object(s)`}
      statusRight={binIcons.length ? 'restore or let it go' : 'empty'}
    >
      <div className="app_intro">
        <h2 className="app_title">recycle bin</h2>
        <p className="app_subtitle">where deleted icons go to think about what they did.</p>
      </div>

      {binIcons.length === 0 ? (
        <p className="bin_empty">the bin is empty. either i'm tidy or i haven't deleted anything yet.</p>
      ) : (
        <>
          <div className="bin_list">
            {binIcons.map(icon => (
              <div className="bin_item" key={icon.name}>
                <img src={imageMapping(icon.pic)} alt="" />
                <span className="bin_item_name">{icon.name}</span>
                <div className="bin_item_actions">
                  <button onClick={() => restore(icon.name)}>restore</button>
                  <button onClick={() => deleteForever(icon.name)}>delete</button>
                </div>
              </div>
            ))}
          </div>
          <button className="bin_empty_btn" onClick={emptyBin}>empty recycle bin</button>
        </>
      )}

      <h3 className="section_title">things i abandoned</h3>
      <p className="bin_note">
        nothing filed here yet. i only archive things once i'm sure they're done, and i
        haven't handed this computer any of them. when i do, they'll show up here with the
        lesson attached - no invented failures, no sad quotes.
      </p>
    </PortfolioWindow>
  );
}
