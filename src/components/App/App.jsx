import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Main from '../Main/Main';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import SavedNews from '../SavedNews/SavedNews';
import './App.css';
import { Routes, Route } from 'react-router-dom';
import { AppContext } from '../../contexts/AppContext.js';
import newsApi from '../../utils/NewsApi.js';
import ProtectedRoute from '../ProtectedRoute/ProtectedRoute.jsx';
import { setToken, getToken, removeToken } from '../../utils/Token.js';
import * as auth from '../../utils/Auth.js';
import mainApi from '../../utils/MainApi.js';
import InfoTooltip from '../InfoTooltip/InfoTooltip.jsx';

function App() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [cards, setCards] = useState([]);
  const [savedCards, setSavedCards] = useState([]);
  const [popup, setPopup] = useState(null);
  const [search, setSearch] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [count, setCount] = useState(3);
  const [error, setError] = useState('');
  const [currentUser, setCurrentUser] = useState({});
  const [userData, setUserData] = useState({ name: '' });

  useEffect(() => {
    if (!isLoggedIn) return;

    mainApi
      .getUserInfo()
      .then((data) => {
        setCurrentUser(data);
      })
      .catch((err) => {
        console.error('❌ Error cargando usuario:', err);
      });
  }, [isLoggedIn]);

  useEffect(() => {
    if (!isLoggedIn) return;

    mainApi
      .getArticles()
      .then((data) => {
        setSavedCards(data);
      })
      .catch((err) => {
        console.error('❌ Error cargando tarjetas:', err);
      });
  }, [isLoggedIn]);

  function handleOpenPopup(popup) {
    setPopup(popup);
  }
  function handleClosePopup() {
    setPopup(null);
  }

  async function handleNewsSearch(keyword) {
    setSearch(true);
    setError('');
    setCount(3);
    setIsLoading(true);
    try {
      const articles = await newsApi.getNews(keyword);

      setCards(articles.map((article) => ({ ...article, keyword })));
    } catch (error) {
      console.error('Error fetching news:', error);
      setCards([]);
      setError(
        'Lo sentimos, algo ha salido mal durante la solicitud. Puede que haya un problema de conexión o que el servidor no esté funcionando. Por favor, inténtalo más tarde.'
      );
    } finally {
      setIsLoading(false);
    }
  }

  const handleSaveCard = (card) => {
    mainApi
      .saveArticle({
        title: card.title,
        url: card.url,
        keyword: card.keyword,
        date: card.publishedAt,
        text: card.description,
        source: card.source.name,
        image: card.urlToImage,
      })
      .then((savedCard) => {
        setSavedCards((prevCards) => [...prevCards, savedCard]);
      })
      .catch((err) => {
        console.error('❌ Error guardando noticia:', err);
      });
  };

  const handleDeleteCard = (card) => {
    const cardLink = card.link ?? card.url;
    const savedCard = savedCards.find(
      (saved) => (saved.link ?? saved.url) === cardLink
    );

    if (!savedCard) {
      console.error('❌ No se encontró la tarjeta guardada para eliminarla.');
      return;
    }

    mainApi
      .deleteArticle(savedCard._id)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Error eliminando noticia: ${response.status}`);
        }

        setSavedCards((prevCards) =>
          prevCards.filter((saved) => saved._id !== savedCard._id)
        );
      })
      .catch((err) => {
        console.error('❌ Error eliminando noticia:', err);
      });
  };

  const handleSignup = ({ email, password, username }) => {
    auth
      .register(email, password, username)
      .then(() => {
        setPopup({ children: <InfoTooltip /> });
      })
      .catch((err) => {
        if (err.status === 400) {
          console.log('uno de los campos se rellenó de forma incorrecta');
        }
      });
  };

  const handleLogout = () => {
    removeToken();
    mainApi.clearToken();
    setIsLoggedIn(false);
    setCurrentUser({});
    setUserData({ name: '' });
    setSavedCards([]);
    handleClosePopup();
    navigate('/');
  };

  const handleLogin = ({ email, password }) => {
    if (!email || !password) {
      return;
    }
    auth
      .authorize(email, password)
      .then((data) => {
        if (data.token) {
          setToken(data.token);
          mainApi.setToken(data.token);
          setUserData({ email }); // guardar los datos de usuario en el estado
          setIsLoggedIn(true); // inicia la sesión del usuario
          handleClosePopup(); // cierra el popup de inicio de sesión
        }
      })
      .catch((err) => {
        if (err.status === 400) {
          console.log('no se ha proporcionado uno o más campos');
        } else if (err.status === 401) {
          console.log(
            'no se ha encontrado al usuario con el correo electrónico especificado'
          );
        }
      });
  };

  useEffect(() => {
    const jwt = getToken();
    if (!jwt) {
      return;
    }
    auth
      .getUserInfo(jwt)
      .then(({ email }) => {
        setIsLoggedIn(true);
        mainApi.setToken(jwt);
        setUserData({ email });
      })
      .catch(() => {
        removeToken();
      });
  }, []);

  const cardsWithSavedState = cards.map((card) => ({
    ...card,
    isSaved: savedCards.some(
      (savedCard) => (savedCard.link ?? savedCard.url) === card.url
    ),
  }));

  return (
    <AppContext.Provider
      value={{
        isLoggedIn,
        setIsLoggedIn,
        popup,
        handleClosePopup,
        cards: cardsWithSavedState,
        savedCards,
        setSavedCards,
        handleOpenPopup,
        handleNewsSearch,
        search,
        isLoading,
        count,
        setCount,
        error,
        userData,
        handleLogin,
        handleSignup,
        currentUser,
        handleSaveCard,
        handleLogout,
        handleDeleteCard,
      }}
    >
      <div className="page">
        <Header />
        <Routes>
          <Route path="/" element={<Main />}></Route>
          <Route
            path="/saved-news"
            element={
              <ProtectedRoute>
                <SavedNews />
              </ProtectedRoute>
            }
          />
        </Routes>
        <Footer />
      </div>
    </AppContext.Provider>
  );
}

export default App;
