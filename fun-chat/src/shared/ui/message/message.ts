import { div, span } from 'src/shared/components/tags';
import type { MessageAnswer, ServerRequest } from 'src/shared/types/interfaces';
import { currentUser } from 'src/shared/state';
import { transformToDate } from 'src/shared/helpers/transform-to-date';

import './message.scss';

export const Message = (data: ServerRequest | MessageAnswer) => {
  let id;
  let from;
  let text;
  let datetime;
  let status;

  if ('payload' in data && data.payload && data.payload.message) {
    id = data.payload.message.id;
    from = data.payload.message.from;
    text = data.payload.message.text;
    datetime = data.payload.message.datetime;
    status = data.payload.message.status;
  } else if ('from' in data) {
    id = data.id;
    from = data.from;
    text = data.text;
    datetime = data.datetime;
    status = data.status;
  }

  const isCurrentUser = from === currentUser.login;
  let senderText = from;
  if (isCurrentUser) {
    senderText = 'You';
  }
  const sender = span({ text: senderText });
  const date = span({ text: transformToDate(datetime!) });

  let changedText = '';
  if (currentUser && status?.isEdited) {
    changedText = 'Changed';
  }
  const isChangedMessage = span({ text: changedText });

  let deliveredText = '';
  if (isCurrentUser) {
    deliveredText = status?.isDelivered ? 'Delivered' : 'Sended';
  }
  const isDeliveredMessage = span({
    className: 'message__delivered',
    text: deliveredText,
  });
  const messageHeader = div({ className: 'message__header' }, sender, date);
  const messageText = span({ className: 'message__text', text });
  const messageFooter = div({ className: 'message__footer' }, isChangedMessage, isDeliveredMessage);
  const messageBody = div({ className: 'message' }, messageHeader, messageText, messageFooter);
  messageBody.getNode().dataset.id = id;
  return div({ className: `message-container ${isCurrentUser ? 'current' : 'another'}` }, messageBody);
};
