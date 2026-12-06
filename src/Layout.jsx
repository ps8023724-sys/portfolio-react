import { NavLink, Outlet } from 'react-router-dom';
import { profile } from './data.js';

const links = [['/', 'Home'], ['/about', 'About'], ['/projects', 'Projects'], ['/contact', 'Contact']];

export default function Layout() {
  return (
    <>
      <header className="nav-wrap">
        <nav className="nav" aria-label="Main">
          <span className="logo">♡ puja.exe</span>
          <ul>
            {links.map(([to, label]) => (
              <li key={to}>
                <NavLink to={to} end={to === '/'} className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main className="page"><Outlet /></main>
      <footer className="footer">
        ✦ made by {profile.name} · Gachon University · 2026 ✦
      </footer>
    </>
  );
}