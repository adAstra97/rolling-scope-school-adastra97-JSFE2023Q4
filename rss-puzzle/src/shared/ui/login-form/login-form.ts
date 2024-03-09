import { button, form, input } from '../../components/tags';
import styles from './login-form.module.scss';

export const LoginForm = () => {
  const nameInput = input(styles.input, 'text', 'name', '', 'Your name');
  const surnameInput = input(styles.input, 'text', 'surname', '', 'Your surname');

  nameInput.setAttribute('required', 'true');
  surnameInput.setAttribute('required', 'true');

  const submitButton = button('button', styles.button, 'Login', 'submit');
  submitButton.setAttribute('disabled', 'true');
  const loginForm = form('form', styles.form, nameInput, surnameInput, submitButton);

  return { nameInput, surnameInput, loginForm };
};
