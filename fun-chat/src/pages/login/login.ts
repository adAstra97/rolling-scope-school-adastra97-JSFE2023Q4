import { validateForm } from 'src/features/validate-form';
import { div, h2 } from 'src/shared/components/tags';
import { LoginForm } from 'src/shared/ui/login-form';

export const Login = () => {
  const { nameInput, passwordInput, loginForm, infoButton } = LoginForm();
  const title = h2({ text: 'Login' });

  nameInput.addListener('input', () => validateForm(loginForm));
  passwordInput.addListener('input', () => validateForm(loginForm));

  // loginForm.addListener('submit', handleForm);
  // infoButton.addListener('click', navigateToInfoPage);

  return div({ className: 'login' }, title, loginForm, infoButton);
};
