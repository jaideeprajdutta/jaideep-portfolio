import { useContext, useState } from 'react';
import UseContext from '../Context';
import PortfolioWindow from '../components/PortfolioWindow';
import { profile } from '../content/profile';

const EMPTY_FORM = { name: '', email: '', subject: 'Hello from the portfolio', message: '' };

export default function Mail() {
  const { MailExpand, setMailExpand } = useContext(UseContext);
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState('');

  const update = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }));

  const send = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(form.subject || 'Hello from the portfolio');
    const body = encodeURIComponent(
      `Hi Jai,\n\n${form.message}\n\n- ${form.name || 'A visitor'}${form.email ? ` (${form.email})` : ''}`
    );

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus('Your mail app should open with this message ready to send. Nothing is sent or stored by this site.');
  };

  return (
    <PortfolioWindow
      name="Mail"
      state={MailExpand}
      setState={setMailExpand}
      icon="Mail"
      width={560}
      height={470}
      statusLeft={status ? 'Ready to send' : 'New message'}
      statusRight="4 link(s)"
    >
      <div className="app_intro">
        <h2 className="app_title">Mail</h2>
        <p className="app_subtitle">Compose a message, or just find me elsewhere.</p>
      </div>

      <form className="mail_form" onSubmit={send}>
        <label>
          <span>Name:</span>
          <input value={form.name} onChange={update('name')} placeholder="Your name" autoComplete="name" />
        </label>
        <label>
          <span>Email:</span>
          <input type="email" value={form.email} onChange={update('email')} placeholder="you@example.com" autoComplete="email" />
        </label>
        <label>
          <span>Subject:</span>
          <input value={form.subject} onChange={update('subject')} />
        </label>
        <label className="mail_message">
          <span>Message:</span>
          <textarea value={form.message} onChange={update('message')} rows={5} placeholder="Say something..." required />
        </label>

        <div className="mail_actions">
          <button type="submit">Send</button>
          <button type="button" onClick={() => { setForm(EMPTY_FORM); setStatus(''); }}>Clear</button>
        </div>

        {status && <p className="mail_status" role="status">{status}</p>}
      </form>

      <p className="mail_note">
        This opens your own email app with the fields filled in - there is no backend here
        pretending the message went somewhere.
      </p>

      <div className="contact_links mail_links">
        <a href={profile.links.email}>
          <span className="contact_label">Email</span>
          <span className="contact_value">{profile.email}</span>
        </a>
        <a href={profile.links.github} target="_blank" rel="noopener noreferrer">
          <span className="contact_label">GitHub</span>
          <span className="contact_value">github.com/jaideeprajdutta</span>
        </a>
        <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
          <span className="contact_label">LinkedIn</span>
          <span className="contact_value">jaideep-raj-dutta-seelam</span>
        </a>
        <a href={profile.links.x} target="_blank" rel="noopener noreferrer">
          <span className="contact_label">X</span>
          <span className="contact_value">x.com/jaideeprajdutta</span>
        </a>
      </div>
    </PortfolioWindow>
  );
}
