import type { User } from '../types/interfaces';
import { isKeyInLocalStorage } from './check-login';

export const getLocalStorageData = (key: string) => {
  let data: User = {};

  if (isKeyInLocalStorage(key)) {
    const value = localStorage.getItem(key);

    if (value !== null) {
      data = JSON.parse(value);
    }
  }

  return data;
};
