import React from 'react';
import { Link } from 'react-router-dom';
import { t } from '../utils/translations';
import '../styles/Navigation.css';

function Navigation() {
  return (
    <nav className="navigation">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          {t('nav.title')}
        </Link>
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/" className="nav-link">
              {t('nav.dashboard')}
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/bots" className="nav-link">
              {t('nav.bots')}
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/bot/new" className="nav-link">
              {t('nav.createBot')}
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/settings" className="nav-link">
              {t('nav.settings')}
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navigation;
