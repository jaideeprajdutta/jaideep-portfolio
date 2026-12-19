import { useContext, useState } from 'react';
import UseContext from '../Context';
import PortfolioWindow from '../components/PortfolioWindow';
import {
  wallpapers, getWallpaper, applyWallpaper,
  loadWallpaperId, saveWallpaperId,
} from '../content/wallpapers';

export default function DisplayProperties() {
  const { DisplayPropertiesExpand, setDisplayPropertiesExpand, deleteTap } = useContext(UseContext);

  const [applied, setApplied] = useState(loadWallpaperId);
  const [selected, setSelected] = useState(loadWallpaperId);

  const selectedWallpaper = getWallpaper(selected);

  const previewStyle = {
    backgroundColor: selectedWallpaper.color,
    backgroundImage: selectedWallpaper.url ? `url(${selectedWallpaper.url})` : 'none',
    backgroundSize: selectedWallpaper.size === '180px' ? '54px' : selectedWallpaper.size,
    backgroundPosition: selectedWallpaper.position,
    backgroundRepeat: selectedWallpaper.repeat,
  };

  const apply = () => {
    applyWallpaper(selectedWallpaper);
    saveWallpaperId(selected);
    setApplied(selected);
  };

  const ok = () => {
    apply();
    deleteTap('display properties');
  };

  const cancel = () => {
    applyWallpaper(getWallpaper(applied));
    setSelected(applied);
    deleteTap('display properties');
  };

  return (
    <PortfolioWindow
      name="display properties"
      state={DisplayPropertiesExpand}
      setState={setDisplayPropertiesExpand}
      icon="display properties"
      width={620}
      height={480}
      statusLeft={`${wallpapers.length} wallpaper(s)`}
      statusRight={selectedWallpaper.name}
    >
      <div className="display_layout">
        <div className="display_preview_frame">
          <div className="display_preview" style={previewStyle}>
            <div className="preview_icon" />
            <div className="preview_icon" />
            <div className="preview_taskbar" />
          </div>
          <p className="display_preview_caption">preview - {selectedWallpaper.name}</p>
        </div>

        <div className="display_list" role="listbox" aria-label="wallpapers">
          {wallpapers.map(w => (
            <button
              key={w.id}
              role="option"
              aria-selected={selected === w.id}
              className={`display_option${selected === w.id ? ' active' : ''}`}
              onClick={() => setSelected(w.id)}
              onDoubleClick={() => { setSelected(w.id); applyWallpaper(w); saveWallpaperId(w.id); setApplied(w.id); }}
            >
              <span className="display_swatch" style={{
                backgroundColor: w.color,
                backgroundImage: w.url ? `url(${w.url})` : 'none',
                backgroundSize: w.size === '180px' ? '26px' : 'cover',
                backgroundPosition: w.position,
                backgroundRepeat: w.repeat,
              }} />
              <span>{w.name}</span>
            </button>
          ))}
        </div>

        <div className="display_actions">
          <button className="win_btn" onClick={apply}>apply</button>
          <button className="win_btn" onClick={ok}>ok</button>
          <button className="win_btn" onClick={cancel}>cancel</button>
        </div>
      </div>
    </PortfolioWindow>
  );
}
