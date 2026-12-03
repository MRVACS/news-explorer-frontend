import Navigation from '../Navigation/Navigation';
import SearchForm from '../SearchForm/SearchForm';
import './Header.css';
import { useLocation } from 'react-router-dom';
export default function Header() {
  const location = useLocation();
  const savedNewsPage = location.pathname === '/saved-news';
  return (
    <header className="header">
      <div className="header__container">
        <div className="header__content">
          <p className="header__title">News Explorer</p>
          <Navigation />
        </div>
        {!savedNewsPage && (
          <div className="header__search">
            <SearchForm />
          </div>
        )}
      </div>
    </header>
  );
}
