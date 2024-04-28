import { isInstanceOf } from 'src/shared/helpers/check-types';
import { editUserMessage, sendMessageToUser } from 'src/shared/helpers/create-request';
import { chosenMessage, recipientData } from 'src/shared/state';
import { sendMessage } from 'src/shared/websocket';
import { removeDivider } from 'src/features/remove-dividing-line';

const isNonEmptyString = (str: string) => typeof str === 'string' && str.trim() !== '';

const serializeForm = (formNode: HTMLFormElement) => {
  const formData = new FormData(formNode);
  const entries = Object.fromEntries(formData.entries());
  const userMessage = entries.message.toString();

  if (isNonEmptyString(userMessage) && chosenMessage.isEditable) {
    sendMessage(editUserMessage(chosenMessage.id, userMessage));
    chosenMessage.isEditable = false;
  } else if (isNonEmptyString(userMessage)) {
    sendMessage(sendMessageToUser(recipientData.name, userMessage));
  }
  removeDivider();
};

export const handleSendMessage = (event: Event) => {
  event.preventDefault();

  if (isInstanceOf(event.target, HTMLFormElement)) {
    serializeForm(event.target);
  }
};
