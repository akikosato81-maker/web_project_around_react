import type React from 'react';

export type PopupConfig = {
  title?: string;
  children: React.ReactNode;
};

export interface UserData {
  _id: string;
  name: string;
  about: string;
  avatar: string;
}

export interface CardData {
  _id: string;
  name: string;
  link: string;
  owner: string;
  createdAt: string;
  isLiked: boolean;
}

export interface CurrentUserContextType {
  currentUser: UserData | null;
  handleUpdateUser: (data: UpdateUserPayload) => Promise<void> | void;
  handleUpdateAvatar: (data: UpdateAvatarPayload) => Promise<void> | void;
  handleAddPlaceSubmit: (data: CardFormData) => Promise<void> | void;
}

export interface UpdateUserPayload {
  name: string;
  about: string;
}

export interface UpdateAvatarPayload {
  avatar: string;
}

export interface CreateCardPayload {
  name: string;
  link: string;
}

export interface ApiConfig {
  baseUrl: string;
  headers: Record<string, string>;
}

export interface CardFormData {
  name: string;
  link: string;
}