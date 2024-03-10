import { main, title } from 'src/shared/components/tags';
import { LoginForm } from 'src/shared/ui/login-form';
import { validateForm } from 'src/shared/helpers/validate-form';

import './login-page.scss';
import { handleForm } from 'src/features/handle-form/handle-form';

const LoginPage = () => {
  const { nameInput, surnameInput, loginForm } = LoginForm();
  const h2 = title('h2', 'login-page__title', 'Welcome');

  nameInput.addListener('input', () => validateForm(loginForm));
  surnameInput.addListener('input', () => validateForm(loginForm));

  loginForm.addListener('submit', handleForm);

  return main('main', 'login-page', h2, loginForm);
};

export default LoginPage;
