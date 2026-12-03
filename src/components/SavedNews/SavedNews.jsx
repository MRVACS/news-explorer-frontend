import { useContext } from 'react';
import { AppContext } from '../../contexts/AppContext.js';
import SavedNewsHeader from '../SavedNewsHeader/SavedNewsHeader';
import NewsCard from '../NewsCard/NewsCard.jsx';
import { CARDS_PER_PAGE } from '../../utils/Constants.js';

export default function SavedNews() {
  const { savedCards, count, setCount } = useContext(AppContext);

  return (
    <div className="saved-news">
      <SavedNewsHeader />
      <section className="saved-news__cards">
        <div className="saved-news__content">
          {savedCards.slice(0, count).map((card) => (
            <NewsCard key={card.link} card={{ ...card, isSaved: true }} />
          ))}
        </div>
        {count < savedCards.length && (
          <button
            type="button"
            className="cardList__content-button"
            onClick={() => setCount(count + CARDS_PER_PAGE)}
          >
            Ver más
          </button>
        )}
      </section>
    </div>
  );
}
