import React, {
  useState,
  useEffect
} from 'react';

import {
  Link,
  useLocation
} from 'react-router-dom';

import './Navbar.css';

const Navbar = ({
  darkMode,
  toggleDarkMode,
  country,
  setCountry
}) => {

  const [scrolled, setScrolled] =
    useState(false);

  const [menuOpen, setMenuOpen] =
    useState(false);

  const location = useLocation();

  useEffect(() => {
    document.documentElement.setAttribute(
      'data-theme',
      darkMode ? 'dark' : 'light'
    );
  }, [darkMode]);

  useEffect(() => {

    const onScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener(
      'scroll',
      onScroll,
      { passive: true }
    );

    return () =>
      window.removeEventListener(
        'scroll',
        onScroll
      );

  }, []);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Business', path: '/business' },
    { label: 'Entertainment', path: '/entertainment' },
    { label: 'General', path: '/general' },
    { label: 'Health', path: '/health' },
    { label: 'Science', path: '/science' },
    { label: 'Sports', path: '/sports' },
    { label: 'Technology', path: '/technology' }
  ];

  const countries = [
    { value: 'in', label: '🇮🇳 India' },
    { value: 'us', label: '🇺🇸 USA' },
    { value: 'gb', label: '🇬🇧 UK' },
    { value: 'ca', label: '🇨🇦 Canada' },
    { value: 'au', label: '🇦🇺 Australia' },
    { value: 'jp', label: '🇯🇵 Japan' },
    { value: 'cn', label: '🇨🇳 China' },
    { value: 'fr', label: '🇫🇷 France' },
    { value: 'de', label: '🇩🇪 Germany' },
  ];

  const Controls = () => (
    <>
      <div className="np-select-wrap">

        <select
          className="np-select"
          value={country}
          onChange={(e) =>
            setCountry(e.target.value)
          }
        >
          {countries.map(({ value, label }) => (
            <option
              key={value}
              value={value}
            >
              {label}
            </option>
          ))}
        </select>

      </div>

      <label
        className="np-theme-toggle"
        onClick={toggleDarkMode}
      >
        <div className="np-switch" />

        {darkMode ? 'Dark' : 'Light'}
      </label>
    </>
  );

  return (
    <>
      <nav
        className={`np-nav ${
          scrolled ? 'scrolled' : ''
        }`}
      >

        <div className="np-nav-inner">

          <Link
            className="np-logo"
            to="/"
          >
            <span className="np-logo-dot" />
            NEWS-PHOOBIA
          </Link>

          <div className="np-divider" />

          <ul className="np-links">

            {navLinks.map(({ label, path }) => (

              <li key={path}>

                <Link
                  className={`np-link ${
                    location.pathname === path
                      ? 'active'
                      : ''
                  }`}
                  to={path}
                >
                  {label}
                </Link>

              </li>

            ))}

          </ul>

          <div className="np-controls">
            <Controls />
          </div>

          <button
            className={`np-hamburger ${
              menuOpen ? 'open' : ''
            }`}
            onClick={() =>
              setMenuOpen(prev => !prev)
            }
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>

        </div>

      </nav>

      <div
        className={`np-drawer ${
          menuOpen ? 'open' : ''
        }`}
      >

        <ul className="np-drawer-links">

          {navLinks.map(({ label, path }) => (

            <li key={path}>

              <Link
                className={`np-drawer-link ${
                  location.pathname === path
                    ? 'active'
                    : ''
                }`}
                to={path}
                onClick={() =>
                  setMenuOpen(false)
                }
              >
                {label}
              </Link>

            </li>

          ))}

        </ul>

        <div className="np-drawer-footer">
          <Controls />
        </div>

      </div>
    </>
  );
};

export default Navbar;