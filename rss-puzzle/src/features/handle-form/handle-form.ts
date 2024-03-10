import { router } from 'src/app/router';
import { isInstanceOf } from 'src/shared/helpers/check-types';
import { Route } from 'src/shared/types/enums';

const dataInLocalStorage = (data: Record<string, string>) => {
  localStorage.setItem('user', JSON.stringify(data));
};

const serializeForm = (formNode: HTMLFormElement) => {
  const { elements } = formNode;
  const formData: Record<string, string> = {};

  [...elements].forEach((element: Element) => {
    if (isInstanceOf(element, HTMLInputElement)) {
      const { name, value } = element;

      formData[name] = value;
    }
  });

  dataInLocalStorage(formData);
  router(Route.Start);
};

export const handleForm = (event: Event | HTMLFormElement) => {
  event.preventDefault();

  if (isInstanceOf(event.target, HTMLFormElement)) {
    serializeForm(event.target);
  }
};
