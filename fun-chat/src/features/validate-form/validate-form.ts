import type { BaseComponent } from 'src/shared/types/interfaces';

const checkInput = (input: BaseComponent, errorMessage: BaseComponent) => {
  const { value } = input.getNode() as HTMLInputElement;
  const isNameInput = input.getAttribute('name') === 'name';
  const regExp = isNameInput ? /^[A-z-]+$/ : /^[a-zA-Z0-9]+$/;
  const minLength = 4;
  const maxLength = 15;
  let isValid = false;
  let message = '';

  if (!value) {
    message = 'This field is required.';
  } else if (isNameInput && !regExp.test(value)) {
    message = 'Must contain only English letters and the hyphen.';
  } else if (!isNameInput && !regExp.test(value)) {
    message = 'Must contain only English letters and numbers';
  } else if (value.length < minLength) {
    message = `Must be no shorter than ${minLength} characters.`;
  } else if (value.length > maxLength) {
    message = `Must be no longer than ${maxLength} characters.`;
  } else {
    isValid = true;
  }

  errorMessage.setTextContent(message);

  if (isValid) {
    input.removeClass('invalid');
  } else {
    input.addClass('invalid');
  }

  return isValid;
};

export const validateForm = (loginForm: BaseComponent) => {
  const [wrapperName, wrapperPassword, submitButton] = loginForm.getChildren();
  const [nameInput, nameErrorMessage] = wrapperName.getChildren();
  const [passwordInput, passwordErrorMessage] = wrapperPassword.getChildren();

  const isNameValid = checkInput(nameInput, nameErrorMessage);
  const isPasswordValid = checkInput(passwordInput, passwordErrorMessage);

  if (isNameValid && isPasswordValid) {
    submitButton.removeAttribute('disabled');
  } else {
    submitButton.setAttribute('disabled', 'true');
  }
};
