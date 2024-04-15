import { createLogoutRequest } from 'src/shared/helpers/create-request';
import { setNoUserState } from 'src/shared/helpers/set-no-user-state';
import { currentUser, recipientData } from 'src/shared/state';
import { sendMessage } from 'src/shared/websocket';

export const handleExit = () => {
  sendMessage(createLogoutRequest(currentUser));
  setNoUserState();
  recipientData.name = '';
};
