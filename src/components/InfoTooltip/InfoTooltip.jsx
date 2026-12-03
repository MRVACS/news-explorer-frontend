import { useContext } from 'react';
import { AppContext } from '../../../contexts/AppContext.js';
import LoginForm from '../LoginForm/LoginForm';

export default function InfoTooltip() {
  const { handleOpenPopup } = useContext(AppContext);
  const loginPopup = { title: 'Iniciar Sesión', children: <LoginForm /> };
  return (
    <div className="infotooltip">
      <div className="infotooltip_message">
        <p className="infotooltip__message-text">
          ¡Te has registrado correctamente!
        </p>
      </div>
      <div className="infotooltip__switch">
        <button
          type="button"
          className="infotooltip__switch-button"
          onClick={() => handleOpenPopup(loginPopup)}
        >
          Iniciar sesión
        </button>
      </div>
    </div>
  );
}
