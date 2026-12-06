import { useState } from 'react';
import Window from '../Window.jsx';
import { profile } from '../data.js';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Contact form submitted:', form);
    setSent(true);
    setForm({ name: '', email: '', message: '' });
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
        <button className="btn" type="submit">Send</button>
        {sent && <p role="status" className="ok">Message sent! (logged to the console) ♡</p>}
      </form>
    </Window>
  );
}