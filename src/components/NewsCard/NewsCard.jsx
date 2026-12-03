import { useContext } from 'react';
import { AppContext } from '../../contexts/AppContext.js';

import bookmarkIcon from '../../images/bookmark.png';
import bookmarkIconActive from '../../images/bmrkFilled.png';
import './NewsCard.css';

export default function NewsCard(props) {
  const { urlToImage, title, description, publishedAt, source, isSaved } =
    props.card;
  const date = new Date(publishedAt).toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  const { handleSaveCard, handleDeleteCard } = useContext(AppContext);
  return (
    <article className="card">
      <button
        className="card__save-button"
        type="button"
        aria-label="Guardar Noticia"
        onClick={
          isSaved
            ? () => handleDeleteCard(props.card)
            : () => handleSaveCard(props.card)
        }
      >
        <img
          className="card__save-icon"
          src={isSaved ? bookmarkIconActive : bookmarkIcon}
          alt="Guardar noticia"
        />
      </button>
      {urlToImage && (
        <img className="card__image" src={urlToImage} alt={title} />
      )}
      <p className="card__date">{date}</p>
      <h2 className="card__title">{title}</h2>
      <p className="card__description">{description}</p>
      <h3 className="card__source">{source.name}</h3>
    </article>
  );
}
