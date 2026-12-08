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
  
    addLike(cardId: string): Promise<CardData> {
        return fetch(`${this._baseUrl}/cards/${cardId}/likes`, {
          method: 'PUT',
          headers: this._headers,
        }).then((res) => this._checkResponse<CardData>(res));
      }
    
      removeLike(cardId: string): Promise<CardData> {
        return fetch(`${this._baseUrl}/cards/${cardId}/likes`, {
          method: 'DELETE',
          headers: this._headers,
        }).then((res) => this._checkResponse<CardData>(res));
      }
  }
  
  export const api = new Api({
    baseUrl: 'https://around-api.es.tripleten-services.com/v1',
    headers: {
      authorization: '509f067d-44ad-438d-a0db-cbaab9cc98f9',
      'Content-Type': 'application/json',
    },
  });