import type React from 'react';
import { useContext } from 'react';
import fallbackAvatar from '../../images/avatar.jpg';
import CurrentUserContext from '../../contexts/CurrentUserContext';
import type { PopupConfig, CardData } from '../../types/types';
import Popup from './Popup/Popup';
import NewCard from './Popup/NewCard/NewCard';
import EditProfile from './Popup/EditProfile/EditProfile';
import EditAvatar from './Popup/EditAvatar/EditAvatar';
import Card from './Card/Card';

export interface MainProps {
  cards: CardData[];
  handleOpenPopup: (popupConfig: PopupConfig) => void;
  handleClosePopup: () => void;
  popup: PopupConfig | null;
  onCardLike: (card: CardData) => void | Promise<void>;
  onCardDelete: (card: CardData) => void | Promise<void>;
  isLoading?: boolean;
}

export default function Main({
  cards,
  handleOpenPopup,
  handleClosePopup,
  popup,
  onCardLike,
  onCardDelete,
}: MainProps): React.JSX.Element {
  const { currentUser } = useContext(CurrentUserContext);

  const newCardPopup: PopupConfig = {
    title: 'Nuevo lugar',
    children: <NewCard />,
  };

  const editProfilePopup: PopupConfig = {
    title: 'Editar perfil',
    children: <EditProfile />,
  };

  const editAvatarPopup: PopupConfig = {
    title: 'Cambiar foto de perfil',
    children: <EditAvatar />,
  };

  function handleAvatarClick(): void {
    handleOpenPopup(editAvatarPopup);
  }

  function handleEditProfileClick(): void {
    handleOpenPopup(editProfilePopup);
  }

  function handleAddCardClick(): void {
    handleOpenPopup(newCardPopup);
  }

  return (
    <main className="content">
      <section className="profile page__section">
        <div className="profile__image-container">
          <img
            className="profile__image"
            src={currentUser?.avatar || fallbackAvatar}
            alt={currentUser?.name || 'Avatar'}
          />
          <button
            className="profile__avatar-edit-button"
            type="button"
            aria-label="Editar avatar"
            onClick={handleAvatarClick}
          />
        </div>
        <div className="profile__info">
          <h1 className="profile__title">{currentUser?.name ?? ''}</h1>
          <button
            aria-label="Editar perfil"
            className="profile__edit-button"
            type="button"
            onClick={handleEditProfileClick}
          />
          <p className="profile__description">{currentUser?.about ?? ''}</p>
        </div>
        <button
          aria-label="Agregar tarjeta"
          className="profile__add-button"
          type="button"
          onClick={handleAddCardClick}
        />
      </section>

      <section className="cards page__section">
        <ul className="cards__list">
          {cards.map((card) => (
            <Card
              key={card._id}
              card={card}
              handleOpenPopup={handleOpenPopup}
              onCardLike={onCardLike}
              onCardDelete={onCardDelete}
            />
          ))}
        </ul>
      </section>

      {popup && (
        <Popup
          onClose={handleClosePopup}
          title={popup.title ?? ''}
          isOpen={popup !== null}
        >
          {popup.children}
        </Popup>
      )}
    </main>
  );
}