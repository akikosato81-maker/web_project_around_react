import type {
    ApiConfig,
    CardData,
    CreateCardPayload,
    UpdateAvatarPayload,
    UpdateUserPayload,
    UserData,
  } from '../types/types';
  
  export class Api {
    private readonly _baseUrl: string;
    private readonly _headers: Record<string, string>;
  
    constructor({ baseUrl, headers }: ApiConfig) {
      this._baseUrl = baseUrl;
      this._headers = headers;
    }
  
    private _checkResponse<T>(res: Response): Promise<T> {
      if (res.ok) {
        return res.json() as Promise<T>;
      }
      return Promise.reject(`Error: ${res.status}`);
    }
  
    getUserInfo(): Promise<UserData> {
      return fetch(`${this._baseUrl}/users/me`, {
        headers: this._headers,
      }).then((res) => this._checkResponse<UserData>(res));
    }
  
    getInitialCards(): Promise<CardData[]> {
      return fetch(`${this._baseUrl}/cards`, {
        headers: this._headers,
      }).then((res) => this._checkResponse<CardData[]>(res));
    }
  
    updateUserInfo({ name, about }: UpdateUserPayload): Promise<UserData> {
      return fetch(`${this._baseUrl}/users/me`, {
        method: 'PATCH',
        headers: this._headers,
        body: JSON.stringify({ name, about }),
      }).then((res) => this._checkResponse<UserData>(res));
    }
  
    updateUserAvatar({ avatar }: UpdateAvatarPayload): Promise<UserData> {
      return fetch(`${this._baseUrl}/users/me/avatar`, {
        method: 'PATCH',
        headers: this._headers,
        body: JSON.stringify({ avatar }),
      }).then((res) => this._checkResponse<UserData>(res));
    }
  
    addCard({ name, link }: CreateCardPayload): Promise<CardData> {
      return fetch(`${this._baseUrl}/cards`, {
        method: 'POST',
        headers: this._headers,
        body: JSON.stringify({ name, link }),
      }).then((res) => this._checkResponse<CardData>(res));
    }
  
    deleteCard(cardId: string): Promise<void> {
      return fetch(`${this._baseUrl}/cards/${cardId}`, {
        method: 'DELETE',
        headers: this._headers,
      }).then((res) => this._checkResponse<void>(res));
    }
  
    changeLikeCardStatus(cardId: string, isLiked: boolean): Promise<CardData> {
      return fetch(`${this._baseUrl}/cards/${cardId}/likes`, {
        method: isLiked ? 'PUT' : 'DELETE',
        headers: this._headers,
      }).then((res) => this._checkResponse<CardData>(res));
    }
  }
  
  export const api = new Api({
    baseUrl: 'TU_URL_BASE_AQUI',
    headers: {
      authorization: 'TU_TOKEN_AQUI',
      'Content-Type': 'application/json',
    },
  });