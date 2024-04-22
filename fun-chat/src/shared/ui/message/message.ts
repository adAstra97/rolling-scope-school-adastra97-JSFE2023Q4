import { div, span } from 'src/shared/components/tags';
import type { MessageAnswer, MessageStatus, ServerRequest } from 'src/shared/types/interfaces';
import { currentUser } from 'src/shared/state';
import { transformToDate } from 'src/shared/helpers/transform-to-date';

import './message.scss';

const extractData = (data: ServerRequest | MessageAnswer) => {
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

  return { id, from, text, datetime, status };
};

const getStatusText = (status: MessageStatus) => {
  let changedText = '';
  if (currentUser.login && status?.isEdited) {
    changedText = 'Changed';
  }

  return changedText;
};

const getDeliveryStatus = (isCurrentUser: boolean, status: MessageStatus) => {
  let deliveredText = '';
  if (isCurrentUser) {
    if (status?.isReaded) {
      deliveredText = 'Read';
    } else {
      deliveredText = status?.isDelivered ? 'Delivered' : 'Sended';
    }
  }

  return deliveredText;
};

export const Message = (data: ServerRequest | MessageAnswer) => {
  const { id, from, text, datetime, status } = extractData(data);

  const isCurrentUser = from === currentUser.login;
  let senderText = from;
  if (isCurrentUser) {
    senderText = currentUser.login;
  }
  const sender = span({ className: 'message__sender', text: senderText });
  const date = span({ text: transformToDate(datetime!) });
  const isChangedMessage = span({ className: 'message__changed', text: status ? getStatusText(status) : undefined });
  const isDeliveredMessage = span({
    className: 'message__delivered',
    text: status ? getDeliveryStatus(isCurrentUser, status) : undefined,
  });
  const messageHeader = div({ className: 'message__header' }, sender, date);
  const messageText = span({ className: 'message__text', text });
  const messageFooter = div({ className: 'message__footer' }, isChangedMessage, isDeliveredMessage);
  const messageBody = div({ className: 'message' }, messageHeader, messageText, messageFooter);
  messageBody.getNode().dataset.id = id;
  return div({ className: `message-container ${isCurrentUser ? 'current' : 'another'}` }, messageBody);
};
