import { Layout } from 'src/shared/ui/layout';
import { checkAuth, redirectUser } from 'src/shared/helpers/redirect-user';
import { sendMessage, subscribeToUpdates } from 'src/shared/websocket';
import { createLoginRequest } from 'src/shared/helpers/create-request';
import { currentUser } from 'src/shared/state';
import type { CurrentUser } from 'src/shared/types/interfaces';
import { ModalError } from 'src/shared/ui/modal-error';
import { closeModalError } from 'src/features/close-error-modal';
import { handleError, handleSuccess } from 'src/features/handle-form/handle-form';
import { getUserData } from 'src/shared/helpers/get-user-data';
import { hashChangeHandler } from './navigate/navigate';

import 'node_modules/modern-normalize/modern-normalize.css';
import './styles/main.scss';

const setStateAfterReload = () => {
  const user: CurrentUser = getUserData();
  currentUser.login = user.login;
  currentUser.password = user.password;
  currentUser.isLogined = true;

  return currentUser;
};

const initApp = () => {
  const layout = Layout();
  const modalError = ModalError();
  const { modal, okButton } = modalError;
  const modalErrorNode = modalError.modal.getNode();
  const layoutNode = layout.getNode();
  document.body.append(layoutNode);
  document.body.append(modalErrorNode);
  hashChangeHandler(layout);

  if (checkAuth()) {
    sendMessage(createLoginRequest(setStateAfterReload()));
    subscribeToUpdates(handleSuccess, handleError);
  }

  window.addEventListener('hashchange', () => hashChangeHandler(layout));
  window.addEventListener('popstate', redirectUser);
  okButton.addListener('click', () => closeModalError(modal));
};

export default initApp;
