import { handleForm } from 'src/features/handle-form/handle-form';
import { handleToInfoPage } from 'src/features/handle-to-info-page';
import { validateForm } from 'src/features/validate-form';
import { div, h2 } from 'src/shared/components/tags';
import { setSessionStorage } from 'src/shared/helpers/set-session-storage';
import { LoginForm } from 'src/shared/ui/login-form';

export const Login = () => {
  const { nameInput, passwordInput, loginForm, infoButton } = LoginForm();
  const title = h2({ text: 'Login' });

  setSessionStorage();

  nameInput.addListener('input', () => validateForm(loginForm));
  passwordInput.addListener('input', () => validateForm(loginForm));
  loginForm.addListener('submit', handleForm);

  infoButton.addListener('click', handleToInfoPage);

  return div({ className: 'login' }, title, loginForm, infoButton);
};
