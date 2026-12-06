import Window from '../Window.jsx';
import { profile } from '../data.js';

export default function About() {
  return (
    <Window title="about_me.txt">
      <div className="about">
        <img className="photo" src={profile.photo} alt={`Pixel-art avatar of ${profile.name}`} />
        <div>
          <h1>About me</h1>
          <p>{profile.bio}</p>
          <h2>Education</h2>
          <p>{profile.education}</p>
          <h2>Skills</h2>
          <ul className="skills">
            {profile.skills.map((s) => (
              <li key={s.name}>
                <span>{s.name}</span>
                <div className="bar" role="img" aria-label={`${s.name}: ${s.level} out of 10`}>
                  {Array.from({ length: 10 }, (_, i) => <i key={i} className={i < s.level ? 'on' : ''} />)}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Window>
  );
}