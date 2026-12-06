import { Link } from 'react-router-dom';
import Window from '../Window.jsx';
import TypeBubble from '../TypeBubble.jsx';
import { projects, allTech, profile } from '../data.js';

export default function Home() {
  const stats = [
    [projects.length, 'projects'],
    [allTech.length - 1, 'technologies'],
    [profile.yearsCoding, 'year coding'],
  ];
  const line1 = `hi, i'm ${profile.name} ♡`;
  const line2 = 'a computer engineering student who builds soft, useful things for the web';
  return (
    <>
      <Window title="chat.exe • softie online" className="hero">
        <span className="sticker s1" aria-hidden="true">🍓</span>
        <span className="sticker s2" aria-hidden="true">🍄</span>
        <div className="chat">
          <TypeBubble className="pink" text={line1} />
          <TypeBubble className="white" text={line2} delay={line1.length * 35 + 500} />
        </div>
        <div className="cta">
          <Link to="/projects" className="btn">See my projects</Link>
          <Link to="/about" className="btn ghost">About me</Link>
        </div>
      </Window>
      <div className="stats">
        {stats.map(([n, label]) => (
          <div className="stat" key={label}><b>{n}</b><span>{label}</span></div>
        ))}
      </div>
    </>
  );
}