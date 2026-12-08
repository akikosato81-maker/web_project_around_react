import type React from 'react';
import type { CardData } from '../../../../types/types';

type RemoveCardProps = {
  card: CardData;
  onConfirmDelete: (card: CardData) => void | Promise<void>;
};

export default function RemoveCard({
  card,
  onConfirmDelete,
}: RemoveCardProps): React.JSX.Element {
  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ): Promise<void> {
    event.preventDefault();
    await onConfirmDelete(card);
  }

  return (
    <form
      className="popup__form"
      name="remove-card-form"
      onSubmit={handleSubmit}
      noValidate
    >
      <button className="popup__button" type="submit">
        Sí
      </button>
    </form>
  );
}