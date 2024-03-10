import { isInstanceOf } from 'src/shared/helpers/check-types';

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
};

export const handleForm = (event: Event | HTMLFormElement) => {
  event.preventDefault();

  if (isInstanceOf(event.target, HTMLFormElement)) {
    serializeForm(event.target);
  }
};
