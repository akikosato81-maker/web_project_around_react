import { createContext } from 'react';
import type { CurrentUserContextType } from '../types/types';

const CurrentUserContext = createContext<CurrentUserContextType>({
  currentUser: null,
});

export default CurrentUserContext;