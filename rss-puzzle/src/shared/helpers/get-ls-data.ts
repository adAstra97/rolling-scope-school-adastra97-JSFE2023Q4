import { isKeyInLocalStorage } from 'src/shared/helpers/check-login';

export const getLocalStorageData = (key: string) => {
  let data: Record<string, string | number> = {};

  if (isKeyInLocalStorage(key)) {
    const value = localStorage.getItem(key);

    if (value !== null) {
      data = JSON.parse(value);
    }
  }

  return data;
};
