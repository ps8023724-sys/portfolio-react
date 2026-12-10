import { useState } from 'react';
import Window from '../Window.jsx';
import { profile } from '../data.js';

// The Node.js contact-server (my contact-server repo). It is used while developing locally,
// or when VITE_CONTACT_API is set at build time. Otherwise the message is only logged.
const API = import.meta.env.VITE_CONTACT_API || (import.meta.env.DEV ? 'http://localhost:4100/api/contact' : '');
const EMPTY = { name: '', email: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState({ type: 'idle' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!API) {
      console.log('Contact form submitted:', form);
      setStatus({ type: 'logged' });
      setForm(EMPTY);
      return;
    }

    setStatus({ type: 'sending' });
    try {
      const res = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.errors ? Object.values(data.errors).join(' ') : data.error || `Server error (${res.status}).`);
      }
      setStatus({ type: 'saved' });
      setForm(EMPTY);
    } catch (err) {
      setStatus({
        type: 'error',
        message: err instanceof TypeError ? 'The Node.js server is offline, so nothing was sent.' : err.message,
      });
    }
  };

  return (
    <Window title="contact: puja • online">
      <div className="chat">
        <div className="bubble pink">say hi! i'll reply to {profile.email}</div>
      </div>
      <form onSubmit={handleSubmit} className="form">
        <label>Name<input name="name" value={form.name} onChange={handleChange} required /></label>
        <label>Email<input name="email" type="email" value={form.email} onChange={handleChange} required /></label>
        <label>Message<textarea name="message" rows="4" value={form.message} onChange={handleChange} required /></label>
        <button className="btn" type="submit" disabled={status.type === 'sending'}>
          {status.type === 'sending' ? 'Sending…' : 'Send'}
        </button>
        {status.type === 'saved' && <p role="status" className="ok">Message saved by my Node.js server! ♡</p>}
        {status.type === 'logged' && <p role="status" className="ok">Message sent! (logged to the console) ♡</p>}
        {status.type === 'error' && <p role="alert" className="ok err">⚠ {status.message}</p>}
      </form>
    </Window>
  );
}