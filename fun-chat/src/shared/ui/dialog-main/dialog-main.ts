import { button, div, form, input, span } from 'src/shared/components/tags';
import './dialog-main.scss';

export const DialogMain = () => {
  const recipient = span({ className: 'dialog__header_name' });
  const status = span({ className: 'dialog__header_status' });
  const recipientBlock = div({ className: 'dialog__header' }, recipient, status);
  const infoFirstMessage = span({ className: 'dialog__info', text: 'Select a user to send a message to...' });
  const messagesContainer = div({ className: 'dialog__messages' });
  const messages = div({ className: 'dialog__content' }, infoFirstMessage, messagesContainer);
  const messageInput = input({
    type: 'text',
    name: 'message',
    value: '',
    placeholder: 'Message...',
    disabled: true,
  });
  const sendButton = button({ className: 'button', disabled: true, type: 'submit', text: 'Send' });
  const sendForm = form({ className: 'dialog__sending' }, messageInput, sendButton);
  return div({ className: 'dialog' }, recipientBlock, messages, sendForm);
};
