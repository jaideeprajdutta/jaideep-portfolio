import { useContext } from 'react';
import UseContext from '../Context';
import PortfolioWindow from '../components/PortfolioWindow';
import { storyChapters, storyLinks, timeline } from '../content/myStory';
import avatar from '../../Pixel Avatar Jai.png';

export default function MyStory() {
  const { MyStoryExpand, setMyStoryExpand } = useContext(UseContext);

  const jumpTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <PortfolioWindow
      name="My Story"
      state={MyStoryExpand}
      setState={setMyStoryExpand}
      icon="My Story"
      width={660}
      height={490}
      statusLeft={`${storyChapters.length} chapter(s)`}
      statusRight="42 KB"
    >
      <div className="app_intro">
        <div className="story_head">
          <img className="story_avatar" src={avatar} alt="Pixel avatar of Jaideep" />
          <div>
            <h2 className="app_title">My Story</h2>
            <p className="app_subtitle">
              Six chapters, no corporate voice. Skip around if you want.
            </p>
          </div>
        </div>
        <div className="chapter_index">
          {storyChapters.map((chapter, index) => (
            <button key={chapter.title} onClick={() => jumpTo(`story-chapter-${index}`)}>
              {index + 1}. {chapter.title}
            </button>
          ))}
          <button onClick={() => jumpTo('story-timeline')}>Timeline</button>
        </div>
      </div>

      {storyChapters.map((chapter, index) => (
        <section className="story_chapter" id={`story-chapter-${index}`} key={chapter.title}>
          <h3>
            <span className="chapter_number">{index + 1}</span>
            {chapter.title}
          </h3>
          <p>{chapter.body}</p>
        </section>
      ))}

      <section className="story_timeline" id="story-timeline">
        <h3 className="section_title">Timeline</h3>
        <ol className="timeline_list">
          {timeline.map(item => (
            <li key={item.title}>
              <span className="timeline_when">{item.when}</span>
              <div>
                <h4>{item.title}</h4>
                <p>{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <div className="link_row">
        {storyLinks.map(link => (
          <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>
        ))}
      </div>

      <p className="app_signoff">- Jai</p>
    </PortfolioWindow>
  );
}
