import { isInstanceOf } from 'src/shared/helpers/check-types';
import { fetchMessageHistory } from 'src/shared/helpers/create-request';
import { recipientData } from 'src/shared/state';
import type { BaseComponent } from 'src/shared/types/interfaces';
import { sendMessage } from 'src/shared/websocket';
import { addScrollListener } from '../remove-dividing-line/remove-dividing-line';

const isInputElement = (element: HTMLElement): element is HTMLInputElement => 'value' in element;

const handleDisabledForm = (sendForm: BaseComponent) => {
  const [messageInput, sendButton] = sendForm.getChildren();
  messageInput.removeAttribute('disabled');
  const node = messageInput.getNode();

  if (isInputElement(node)) {
    node.value = '';
  }

  node.focus();
  sendButton.removeAttribute('disabled');
};

const handleChangeInfoMessage = (infoFirstMessage: BaseComponent) => {
  infoFirstMessage.setTextContent('Write your first message...');
};

const handleChangeDialogHeader = (user: Element, status: BaseComponent, recipient: BaseComponent) => {
  const text = user.querySelector('span');

  if (user.classList.contains('active')) {
    status.setTextContent('online');
    status.removeClass('inactive');
    status.addClass('active');
  } else {
    status.setTextContent('offline');
    status.removeClass('active');
    status.addClass('inactive');
  }

  if (text?.textContent) {
    recipientData.name = text.textContent;
    recipient.setTextContent(text.textContent);
  }
};

export const handleChooseUser = (dialogMain: BaseComponent, event: Event) => {
  if (!isInstanceOf(event.target, HTMLElement)) return;

  const user = event.target.closest('.users__item');
  const [recipientBlock, messages, sendForm] = dialogMain.getChildren();
  const [recipient, status] = recipientBlock.getChildren();
  const [infoFirstMessage] = messages.getChildren();

  if (user) {
    handleChangeDialogHeader(user, status, recipient);
    handleChangeInfoMessage(infoFirstMessage);
    handleDisabledForm(sendForm);
    sendMessage(fetchMessageHistory(recipientData.name));
  }
};
