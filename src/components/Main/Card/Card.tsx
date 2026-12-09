import type React from 'react';
import { useContext } from 'react';
import CurrentUserContext from '../../../contexts/CurrentUserContext';
import type { CardData, PopupConfig } from '../../../types/types';
import ImagePopup from '../Popup/ImagePopup/ImagePopup';
import RemoveCard from '../Popup/RemoveCard/RemoveCard';

type CardProps = {
  card: CardData;
  handleOpenPopup: (popupConfig: PopupConfig) => void;
  onCardLike: (card: CardData) => void | Promise<void>;
  onCardDelete: (card: CardData) => void | Promise<void>;
};

export default function Card({
  card,
  handleOpenPopup,
  onCardLike,
  onCardDelete,
}: CardProps): React.JSX.Element {
  const { currentUser } = useContext(CurrentUserContext);
  const { name, link, isLiked } = card;
  const isOwn = card.owner === currentUser?._id;

  const imageComponent: PopupConfig = {
    title: name,
    children: <ImagePopup card={card} />,
  };

  const cardLikeButtonClassName = `card__like-button ${
    isLiked ? 'card__like-button_is-active' : ''
  }`;

  function handleImageClick(): void {
    handleOpenPopup(imageComponent);
  }

  function handleLikeClick(): void {
    void onCardLike(card);
  }

  function handleDeleteClick(): void {
    handleOpenPopup({
      title: '¿Estás seguro/a?',
      children: (
        <RemoveCard card={card} onConfirmDelete={onCardDelete} />
      ),
    });
  }

  return (
    <li className="card">
      <img
        className="card__image"
        src={link}
        alt={name}
        onClick={handleImageClick}
      />
      {isOwn && (
        <button
          aria-label="Delete card"
          className="card__delete-button"
          type="button"
          onClick={handleDeleteClick}
        />
      )}
      <div className="card__description">
        <h2 className="card__title">{name}</h2>
        <button
          aria-label="Like card"
          type="button"
          className={cardLikeButtonClassName}
          onClick={handleLikeClick}
        />
      </div>
    </li>
  );
}