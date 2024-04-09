import { button, div, form, input, span } from 'src/shared/components/tags';
import './login-form.scss';

export const LoginForm = () => {
  const nameInput = input({
    type: 'text',
    name: 'name',
    value: '',
    className: 'login__input',
    placeholder: 'Enter your name',
    required: true,
  });
  const passwordInput = input({
    type: 'password',
    name: 'password',
    value: '',
    className: 'login__input',
    placeholder: 'Enter your password',
    required: true,
  });

  const nameErrorMessage = span({ className: 'login__error' });
  const passwordErrorMessage = span({ className: 'login__error' });

  const wrapperName = div({ className: 'login__field' }, nameInput, nameErrorMessage);
  const wrapperPassword = div({ className: 'login__field' }, passwordInput, passwordErrorMessage);

  const submitButton = button({ className: 'button', type: 'submit', text: 'Enter to App', disabled: true });
  const loginForm = form({ className: 'login__form' }, wrapperName, wrapperPassword, submitButton);
  const infoButton = button({ className: 'button', type: 'button', text: 'Info' });

  return { nameInput, passwordInput, loginForm, infoButton };
};
