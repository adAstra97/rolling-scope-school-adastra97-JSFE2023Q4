import { wrapTag, titleTag } from 'src/shared/components/tags';
import { LoginForm } from 'src/shared/ui/login-form';
import { validateForm } from 'src/shared/helpers/validate-form';
import { handleForm } from 'src/features/handle-form';

import './login-page.scss';

export const LoginPage = () => {
  const { nameInput, surnameInput, loginForm } = LoginForm();
  const h2 = titleTag('h2', 'login-page__title', 'Welcome');

  nameInput.addListener('input', () => validateForm(loginForm));
  surnameInput.addListener('input', () => validateForm(loginForm));

  loginForm.addListener('submit', handleForm);

  return wrapTag('main', 'login-page', h2, loginForm);
};
