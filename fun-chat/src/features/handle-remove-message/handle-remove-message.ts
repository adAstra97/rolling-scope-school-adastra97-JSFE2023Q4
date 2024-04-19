import { removeUserMessage } from 'src/shared/helpers/create-request';
import { chosenMessage } from 'src/shared/state';
import { sendMessage } from 'src/shared/websocket';

export const handleRemoveMessage = () => {
  sendMessage(removeUserMessage(chosenMessage.id));
  chosenMessage.isEditable = false;
};
