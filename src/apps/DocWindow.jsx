import PortfolioWindow from '../components/PortfolioWindow';
import { documents } from '../content/documents';

const statusFor = (kind) => {
  if (kind === 'image') return { left: '1 photo(s)', right: '640 kb' };
  if (kind === 'project') return { left: '1 project(s)', right: '256 kb' };
  return { left: '1 file(s)', right: '4 kb' };
};

export default function DocWindow({ doc, setDocState }) {
  const data = documents[doc.docId];
  if (!data) return null;

  const status = statusFor(data.kind);

  return (
    <PortfolioWindow
      name={doc.title}
      state={doc}
      setState={setDocState}
      icon={data.icon || 'file'}
      width={data.kind === 'image' ? 560 : 620}
      height={data.kind === 'image' ? 430 : 470}
      statusLeft={status.left}
      statusRight={status.right}
    >
      {data.kind === 'image' ? (
        <div className="doc_image_wrap">
          <img src={data.image} alt={data.title} />
          {data.caption && <p className="doc_caption">{data.caption}</p>}
        </div>
      ) : (
        <>
          {data.subtitle && <p className="doc_subtitle">{data.subtitle}</p>}

          {data.tags?.length > 0 && (
            <div className="tag_row">
              {data.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}
            </div>
          )}

          {data.image && (
            <figure className="doc_figure">
              <img src={data.image} alt={data.title} />
              {data.imageCaption && <figcaption>{data.imageCaption}</figcaption>}
            </figure>
          )}

          {data.sections?.map(section => (
            <section className="doc_section" key={section.heading}>
              <h3>{section.heading}</h3>
              {section.body && <p>{section.body}</p>}
              {section.bullets && (
                <ul className="app_list">
                  {section.bullets.map(b => <li key={b}>{b}</li>)}
                </ul>
              )}
            </section>
          ))}

          {data.links?.length > 0 && (
            <div className="link_row">
              {data.links.map(link => (
                <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>
              ))}
            </div>
          )}
        </>
      )}
    </PortfolioWindow>
  );
}
