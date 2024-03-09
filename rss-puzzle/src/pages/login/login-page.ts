import { main, title } from 'src/shared/components/tags';
import { LoginForm } from 'src/shared/ui/login-form';
import { validateForm } from 'src/shared/helpers/validate-form';

import styles from './login-page.module.scss';

const LoginPage = () => {
  const { nameInput, surnameInput, loginForm } = LoginForm();
  const h2 = title('h2', styles.title, 'Welcome');

  nameInput.addListener('input', () => validateForm(loginForm));
  surnameInput.addListener('input', () => validateForm(loginForm));

  return main('main', styles.main, h2, loginForm);
};

export default LoginPage;
