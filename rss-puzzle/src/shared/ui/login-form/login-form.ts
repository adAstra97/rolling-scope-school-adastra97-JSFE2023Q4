import { interactiveTag, wrapTag, input, textTag } from '../../components/tags';
import './login-form.scss';

export const LoginForm = () => {
  const nameInput = input('login-form__input', 'text', 'name', '', 'First Name');
  const surnameInput = input('login-form__input', 'text', 'surname', '', 'Surname');
  nameInput.setAttribute('pattern', '^[A-Z][A-z\\-]{2,}$');
  surnameInput.setAttribute('pattern', '^[A-Z][A-z\\-]{3,}$');

  const nameErrorMessage = textTag(
    'span',
    'info-message',
    'Must start with a capital letter, contain only English letters and the hyphen, and be no shorter than 3 characters',
  );
  const surnameErrorMessage = textTag(
    'span',
    'info-message',
    'Must start with a capital letter, contain only English letters and the hyphen, and be no shorter than 4 characters',
  );

  const wrapperName = wrapTag('div', 'login-form__wrapper', nameInput, nameErrorMessage);
  const wrapperSurname = wrapTag('div', 'login-form__wrapper', surnameInput, surnameErrorMessage);

  const submitButton = interactiveTag('button', 'button', 'Login', 'submit');
  submitButton.setAttribute('disabled', 'true');
  const loginForm = wrapTag('form', 'login-form', wrapperName, wrapperSurname, submitButton);

  return { nameInput, surnameInput, loginForm };
};
