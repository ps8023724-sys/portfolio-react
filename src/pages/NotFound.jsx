import { Link } from 'react-router-dom';
import Window from '../Window.jsx';

export default function NotFound() {
  return (
    <main className="page">
      <Window title="error404.exe">
        <h1>404: page not found</h1>
        <p>This page wandered off. Let's get you home.</p>
        <Link to="/" className="btn">Back to home</Link>
      </Window>
    </main>
  );
}