import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import GlobalApp from './01-css-global/App';
import ModulesApp from './02-css-modules/App';
import TailwindApp from './03-tailwind/App';
import StyledApp from './04-styled-components/App';

const Navigation = () => (
  <nav style={{
    padding: '1rem',
    display: 'flex',
    gap: '1rem',
    background: '#eee',
    justifyContent: 'center',
    fontWeight: 'bold'
  }}>
    <Link to="/global">CSS Global</Link>
    <Link to="/modules">CSS Modules</Link>
    <Link to="/tailwind">Tailwind</Link>
    <Link to="/styled">Styled Components</Link>
  </nav>
);

const AppRouter = () => (
  <Router>
    <Navigation />
    <Routes>
      <Route path="/global" element={<GlobalApp />} />
      <Route path="/modules" element={<ModulesApp />} />
      <Route path="/tailwind" element={<TailwindApp />} />
      <Route path="/styled" element={<StyledApp />} />
    </Routes>
  </Router>
);

export default AppRouter;