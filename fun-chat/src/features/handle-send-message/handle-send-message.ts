import { isInstanceOf } from 'src/shared/helpers/check-types';
import { sendMessageToUser } from 'src/shared/helpers/create-request';
import { recipientData } from 'src/shared/state';
import { sendMessage } from 'src/shared/websocket';

const serializeForm = (formNode: HTMLFormElement) => {
  const formData = new FormData(formNode);
  const entries = Object.fromEntries(formData.entries());
  const userMessage = entries.message;

  if (typeof userMessage === 'string') {
    sendMessage(sendMessageToUser(recipientData.name, userMessage));
  }
};

export const handleSendMessage = (event: Event) => {
  event.preventDefault();

  if (isInstanceOf(event.target, HTMLFormElement)) {
    serializeForm(event.target);
  }
};
