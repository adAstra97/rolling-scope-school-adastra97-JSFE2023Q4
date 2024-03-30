import type { Component } from 'src/shared/types/interfaces';

const checkInput = (input: Component, errorMessage: Component): boolean => {
  const value = input.getAttribute('value');
  const regExp = /^[A-z-]+$/;
  const capitalLetterRegExp = /^[A-Z]/;
  const minLength = input.getAttribute('name') === 'name' ? 3 : 4;

  let isValid = false;
  let message = '';

  if (!value) {
    message = 'This field is required.';
  } else if (!capitalLetterRegExp.test(value)) {
    message = 'Must start with a capital letter.';
  } else if (!regExp.test(value)) {
    message = 'Must contain only English letters and the hyphen.';
  } else if (value.length < minLength) {
    message = `Must be no shorter than ${minLength} characters.`;
  } else {
    isValid = true;
  }

  errorMessage.getNode().textContent = message;

  if (isValid) {
    input.removeClass('invalid');
  } else {
    input.addClass('invalid');
  }

  return isValid;
};

export const validateForm = (form: Component) => {
  const [wrapperName, wrapperSurname, button] = form.getChildren();
  const [name, nameErrorMessage] = wrapperName.getChildren();
  const [surname, surnameErrorMessage] = wrapperSurname.getChildren();

  const isNameValid = checkInput(name, nameErrorMessage);
  const isSurnameValid = checkInput(surname, surnameErrorMessage);

  if (isNameValid && isSurnameValid) {
    button.removeAttribute('disabled');
  } else {
    button.setAttribute('disabled', 'true');
  }
};
