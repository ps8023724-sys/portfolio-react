import { useState } from 'react';
import { Link } from 'react-router-dom';
import { projects, allTech } from '../data.js';

function ProjectCard({ project }) {
  return (
    <article className="card">
      <small>{project.week}</small>
      <h2>{project.title}</h2>
      <p>{project.summary}</p>
      <ul className="tags">{project.tech.map((t) => <li key={t}>{t}</li>)}</ul>
      <Link to={`/projects/${project.id}`} className="btn small">Open details</Link>
    </article>
  );
}

export default function Projects() {
  const [tech, setTech] = useState('All');
  const shown = tech === 'All' ? projects : projects.filter((p) => p.tech.includes(tech));
  return (
    <>
      <h1 className="tape-title">some of my favorite works</h1>
      <div className="filters" role="group" aria-label="Filter by technology">
        {allTech.map((t) => (
          <button key={t} className={t === tech ? 'chip on' : 'chip'} onClick={() => setTech(t)}>{t}</button>
        ))}
      </div>
      <div className="grid">
        {shown.map((p) => <ProjectCard key={p.id} project={p} />)}
      </div>
    </>
  );
}