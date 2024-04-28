import { Layout } from 'src/shared/ui/layout';
import { redirectUser } from 'src/shared/helpers/redirect-user';
import { ModalError } from 'src/shared/ui/modal-error';
import { closeModalError } from 'src/features/close-error-modal';
import { ConnectMessage } from 'src/shared/ui/connect-message';
import { hashChangeHandler } from 'src/app/navigate';

import 'node_modules/modern-normalize/modern-normalize.css';
import './styles/main.scss';

const initApp = () => {
  const layout = Layout();
  const modalError = ModalError();
  const connectMessage = ConnectMessage();
  const { modal, okButton } = modalError;
  const modalErrorEl = modal.getNode();
  const connectMessageEl = connectMessage.getNode();
  const layoutEl = layout.getNode();
  document.body.append(modalErrorEl, connectMessageEl, layoutEl);
  hashChangeHandler(layout);

  window.addEventListener('hashchange', () => hashChangeHandler(layout));
  window.addEventListener('popstate', redirectUser);
  okButton.addListener('click', () => closeModalError(modal));
};

export default initApp;
