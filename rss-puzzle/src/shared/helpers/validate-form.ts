import type { Component } from '../types/interfaces';

export const validateForm = (form: Component) => {
  const [name, surname, button] = form.getChildren();
  const nameValue = name.getAttribute('value');
  const surnameValue = surname.getAttribute('value');

  if (nameValue && surnameValue) {
    button.removeAttribute('disabled');
  } else {
    button.setAttribute('disabled', 'true');
  }

  console.log(nameValue);
  console.log(surnameValue);
};
