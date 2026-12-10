import { useParams, useNavigate, Link } from 'react-router-dom';
import Window from '../Window.jsx';
import { projects } from '../data.js';

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return <p>Project not found. <Link to="/projects">Back to projects</Link></p>;
  }
  return (
    <Window title={`project_${project.id}.exe`}>
      <button className="btn ghost small" onClick={() => navigate(-1)}>← Back</button>
      <h1>{project.title}</h1>
      <p><small>{project.week}</small></p>
      <p>{project.details}</p>
      <ul className="tags">{project.tech.map((t) => <li key={t}>{t}</li>)}</ul>
      <a className="btn" href={project.link} target="_blank" rel="noreferrer">
        {project.link.includes('github.com') ? 'View code on GitHub ↗' : 'Open live project ↗'}
      </a>
    </Window>
  );
}