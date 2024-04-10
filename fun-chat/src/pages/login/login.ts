import { closeModalError } from 'src/features/close-error-modal';
import { handleForm } from 'src/features/handle-form/handle-form';
import { validateForm } from 'src/features/validate-form';
import { div, h2 } from 'src/shared/components/tags';
import { setSessionStorage } from 'src/shared/helpers/set-session-storage';
import { LoginForm } from 'src/shared/ui/login-form';
import { ModalError } from 'src/shared/ui/modal-error';

export const Login = () => {
  const { nameInput, passwordInput, loginForm, infoButton } = LoginForm();
  const title = h2({ text: 'Login' });
  const { modal, okButton } = ModalError();

  setSessionStorage();

  nameInput.addListener('input', () => validateForm(loginForm));
  passwordInput.addListener('input', () => validateForm(loginForm));
  loginForm.addListener('submit', handleForm);
  okButton.addListener('click', () => closeModalError(modal));

  // infoButton.addListener('click', navigateToInfoPage);

  return div({ className: 'login' }, title, loginForm, infoButton, modal);
};
