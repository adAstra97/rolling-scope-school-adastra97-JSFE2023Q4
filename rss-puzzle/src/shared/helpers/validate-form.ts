import type { Component } from '../types/interfaces';

const checkInput = (rule: boolean | null | '', input: Component) => {
  if (rule || input.getAttribute('value') === '') {
    input.getNode().classList.remove('invalid');
  } else {
    input.getNode().classList.add('invalid');
  }
};

export const validateForm = (form: Component) => {
  const [wrapperName, wrapperSurname, button] = form.getChildren();
  const [name] = wrapperName.getChildren();
  const [surname] = wrapperSurname.getChildren();
  const nameValue = name.getAttribute('value');
  const surnameValue = surname.getAttribute('value');
  const regExp = /^[A-Z][A-z-]+$/;

  const isNameValid = nameValue && regExp.test(nameValue) && nameValue.length >= 3;
  const isSurnameValid = surnameValue && regExp.test(surnameValue) && surnameValue.length >= 4;

  if (isNameValid && isSurnameValid) {
    button.removeAttribute('disabled');
  } else {
    button.setAttribute('disabled', 'true');
  }

  checkInput(isNameValid, name);
  checkInput(isSurnameValid, surname);
};
