import type React from 'react';
import { useContext, useRef, useState } from 'react';
import CurrentUserContext from '../../../../contexts/CurrentUserContext';

export default function EditAvatar(): React.JSX.Element {
  const { handleUpdateAvatar } = useContext(CurrentUserContext);
  const avatarRef = useRef<HTMLInputElement>(null);

  const [error, setError] = useState<string>('');
  const [touched, setTouched] = useState<boolean>(false);
  const [isFormValid, setIsFormValid] = useState<boolean>(false);

  function validateAvatarUrl(value: string): string {
    const trimmed = value.trim();

    if (!trimmed) {
      return 'Ingresa una URL.';
    }

    try {
      const parsedUrl = new URL(trimmed);
      if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
        return 'Ingresa una URL.';
      }
      return '';
    } catch {
      return 'Ingresa una URL.';
    }
  }

  function syncValidation(): string {
    const currentValue = avatarRef.current?.value ?? '';
    const validationMessage = validateAvatarUrl(currentValue);
    setError(validationMessage);
    setIsFormValid(validationMessage === '');
    return validationMessage;
  }

  function handleChange(): void {
    setTouched(true);
    syncValidation();
  }

  function handleBlur(): void {
    setTouched(true);
    syncValidation();
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>): void {
    e.preventDefault();

    setTouched(true);
    const validationMessage = syncValidation();
    const trimmedUrl = avatarRef.current?.value.trim() ?? '';

    if (!validationMessage && trimmedUrl) {
      void handleUpdateAvatar({ avatar: trimmedUrl });
    }
  }

  return (
    <form
      className="popup__form"
      id="edit-avatar-form"
      name="edit-avatar-form"
      onSubmit={handleSubmit}
      noValidate
    >
      <label className="popup__field">
        <input
          ref={avatarRef}
          id="avatar-link"
          className={`popup__input popup__input_type_url ${
            touched && error ? 'popup__input_type_error' : ''
          }`.trim()}
          name="avatar"
          placeholder="Enlace a la imagen"
          required
          type="url"
          onChange={handleChange}
          onBlur={handleBlur}
        />
        <span
          className={`popup__error ${
            touched && error ? 'popup__error_visible' : ''
          }`.trim()}
          id="avatar-link-error"
          style={{ color: '#ff0000' }}
        >
          {touched ? error : ''}
        </span>
      </label>

      <button
        className={`button popup__button ${
          !isFormValid ? 'popup__button_disabled' : ''
        }`.trim()}
        type="submit"
        disabled={!isFormValid}
      >
        Guardar
      </button>
    </form>
  );
}