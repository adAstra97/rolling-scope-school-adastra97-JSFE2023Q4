import { navigate } from 'src/app/navigate';
import { isInstanceOf } from 'src/shared/helpers/check-types';
import { Route } from 'src/shared/types/enums';

const setUserInLocalStorage = (data: FormData) => {
  const objectData = Object.fromEntries(data.entries());
  localStorage.setItem('user', JSON.stringify(objectData));
};

const serializeForm = (formNode: HTMLFormElement) => {
  const formData = new FormData(formNode);

  setUserInLocalStorage(formData);
  navigate(Route.Start);
};

export const handleForm = (event: Event | HTMLFormElement) => {
  event.preventDefault();

  if (isInstanceOf(event.target, HTMLFormElement)) {
    serializeForm(event.target);
  }
};
