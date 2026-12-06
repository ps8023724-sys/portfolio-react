const W = 'https://ps8023724-sys.github.io/Web-programing-/';

export const profile = {
  name: 'Shrestha Puja',
  email: '202537250@gachon.ac.kr',
  github: 'https://github.com/ps8023724-sys',
  photo: 'https://ps8023724-sys.github.io/portfolio/puja-avatar.jpg',
  yearsCoding: 1,
  skills: [
    { name: 'HTML', level: 8 },
    { name: 'CSS', level: 7 },
    { name: 'JavaScript', level: 6 },
    { name: 'React', level: 5 },
    { name: 'React Router', level: 5 },
    { name: 'APIs', level: 6 },
    { name: 'Git & GitHub', level: 6 },
  ],
  education: 'B.Eng. Computer Engineering, Gachon University',
  bio: 'I study Computer Engineering at Gachon University and like turning small ideas into useful, accessible and cute-but-clear web experiences. I learn by building, breaking things, and improving them step by step.',
};

export const projects = [
  { id: '1', title: 'React State & Effects', week: 'Week 12_1', tech: ['React', 'useState', 'useEffect'],
    summary: 'Interactive exercises on components, props, task lists and state updates.',
    details: 'A collection of exercises exploring useState, useEffect, props and lists. Each exercise isolates one idea so the state flow is easy to follow.',
    link: W + 'week12_1/React%20state%20%26%20effects.html' },
  { id: '2', title: 'Shopping Cart', week: 'Week 12_1', tech: ['React', 'useState'],
    summary: 'Product cards, quantity controls and a live cart total.',
    details: 'Add and remove items, change quantities, and watch the total recalculate. Built with array methods (map, filter, reduce) and props.',
    link: W + 'week12_1/Shopping%20Cart.html' },
  { id: '3', title: 'Weather Dashboard', week: 'Week 12_2', tech: ['React', 'API', 'useEffect'],
    summary: 'Live weather data with loading states and effect cleanup.',
    details: 'Fetches live data from the Open-Meteo API inside useEffect, with loading and error states and proper cleanup.',
    link: W + 'week12_2/Weather%20Dashboard.html' },
  { id: '4', title: 'Cat Explorer', week: 'Week 6', tech: ['JavaScript', 'API'],
    summary: 'Browse cat breeds and photos from TheCatAPI.',
    details: 'A vanilla JavaScript app that retrieves breed information and photos from TheCatAPI and renders them dynamically.',
    link: W + 'week6/CatExplorer.html' },
  { id: '5', title: 'Open Library Book Finder', week: 'Week 7', tech: ['JavaScript', 'API'],
    summary: 'Search books, authors and topics.',
    details: 'Uses the Fetch API and JSON from Open Library to let visitors search for books and authors.',
    link: W + 'week7/Open%20Library.html' },
  { id: '6', title: 'Performance Audit', week: 'Week 9_2', tech: ['Performance'],
    summary: 'Lighthouse scores improved from slow to 96 and 100.',
    details: 'Investigated a slow Largest Contentful Paint, then tested lazy loading, preconnect hints and resized WebP images. Final mobile runs scored 96 and 100.',
    link: W + 'week9_2/Performance.html' },
];

export const allTech = ['All', ...new Set(projects.flatMap((p) => p.tech))];