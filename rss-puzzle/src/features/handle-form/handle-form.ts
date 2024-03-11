import { navigate } from 'src/app/navigate';
import { isInstanceOf } from 'src/shared/helpers/check-types';
import { Route } from 'src/shared/types/enums';
import type { User } from 'src/shared/types/interfaces';

const setUserInLocalStorage = (data: User) => {
  localStorage.setItem('user', JSON.stringify(data));
};

const serializeForm = (formNode: HTMLFormElement) => {
  const { elements } = formNode;
  const formData: User = {};

  [...elements].forEach((element: Element) => {
    if (isInstanceOf(element, HTMLInputElement)) {
      const { name, value } = element;

      formData[name] = value;
    }
  });

  setUserInLocalStorage(formData);
  navigate(Route.Start);
};

export const handleForm = (event: Event | HTMLFormElement) => {
  event.preventDefault();

  if (isInstanceOf(event.target, HTMLFormElement)) {
    serializeForm(event.target);
  }
};
