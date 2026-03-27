import { NavLink } from 'react-router-dom';
import { useEffect, useState } from 'react';
import './Navbar.css';

export default function Navbar() {
  const [theme, setTheme] = useState(localStorage.getItem('appTheme') || 'light');

  useEffect(() => {
    document.body.classList.toggle('theme-dark', theme === 'dark');
    localStorage.setItem('appTheme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((value) => (value === 'dark' ? 'light' : 'dark'));

  return (
    <header className='nav-wrap'>
      <div className='container nav-inner'>
        <div className='brand'>AI Report Guard</div>
        <nav>
          <NavLink to='/' end>Home</NavLink>
          <NavLink to='/upload'>Upload</NavLink>
          <NavLink to='/results'>Results</NavLink>
          <NavLink to='/signin'>Sign In</NavLink>
          <NavLink to='/contact'>Contact</NavLink>
        </nav>
        <button className='btn btn-outline theme-toggle' onClick={toggleTheme}>
          {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
        </button>
      </div>
    </header>
  );
}
