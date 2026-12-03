import { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { AppContext } from '../../contexts/AppContext.js';
import './Navigation.css';
import logoutIcon from '../../images/logout.png';
import LoginForm from '../PopupWithForm/LoginForm/LoginForm';

export default function Navigation() {
  const {
    isLoggedIn,
    handleOpenPopup,
    handleLogout,
    currentUser,
  } = useContext(AppContext);

  const loginPopup = { title: 'Iniciar Sesión', children: <LoginForm /> };
  return (
    <div className="navigation">
      <ul className="navigation__nav">
        <li className="navigation__nav-item">
          <NavLink to="/" className="navigation__link">
            Inicio
          </NavLink>
        </li>
        {isLoggedIn && (
          <li className="navigation__nav-item">
            <NavLink to="/saved-news" className="navigation__link">
              Artículos guardados
            </NavLink>
          </li>
        )}
        <li className="navigation__nav-item">
          <button
            className="navigation__button"
            onClick={
              isLoggedIn
                ? handleLogout
                : () => handleOpenPopup(loginPopup)
            }
          >
            <span className="navigation__button-text">
              {isLoggedIn ? currentUser?.name : 'Iniciar Sesión'}
            </span>
            <img className="navigation__icon" src={logoutIcon} alt="logout" />
          </button>
        </li>
      </ul>
    </div>
  );
}
