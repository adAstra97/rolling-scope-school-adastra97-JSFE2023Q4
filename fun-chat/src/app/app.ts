import { Layout } from 'src/shared/ui/layout';
import { redirectUser } from 'src/shared/helpers/redirect-user';
import { ModalError } from 'src/shared/ui/modal-error';
import { closeModalError } from 'src/features/close-error-modal';
import { ConnectMessage } from 'src/shared/ui/connect-message';
import { hashChangeHandler } from './navigate/navigate';

import 'node_modules/modern-normalize/modern-normalize.css';
import './styles/main.scss';

const initApp = () => {
  const layout = Layout();
  const modalError = ModalError();
  const connectMessage = ConnectMessage();
  const { modal, okButton } = modalError;
  const modalErrorNode = modalError.modal.getNode();
  const connectMessageNode = connectMessage.getNode();
  const layoutNode = layout.getNode();
  document.body.append(layoutNode);
  document.body.append(modalErrorNode);
  document.body.append(connectMessageNode);
  hashChangeHandler(layout);

  window.addEventListener('hashchange', () => hashChangeHandler(layout));
  window.addEventListener('popstate', redirectUser);
  okButton.addListener('click', () => closeModalError(modal));
};

export default initApp;
