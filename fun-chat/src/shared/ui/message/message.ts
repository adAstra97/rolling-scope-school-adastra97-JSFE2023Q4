import { div, span } from 'src/shared/components/tags';
import type { MessageAnswer } from 'src/shared/types/interfaces';
import { currentUser } from 'src/shared/state';
import { transformToDate } from 'src/shared/helpers/transform-to-date';

import './message.scss';

export const Message = ({ id, from, to, text, datetime, status }: MessageAnswer) => {
  const isCurrentUser = from === currentUser.login;
  const sender = span({ text: `${isCurrentUser ? 'You' : `${from}`}` });
  const date = span({ text: `${transformToDate(datetime!)}` });
  const isChangedMessage = span({ text: `${status?.isEdited ? 'Changed' : ''}` });
  const isDeliveredMessage = span({ text: `${status?.isDelivered ? 'Delivered' : 'Sended'}` });
  const messageHeader = div({ className: 'message__header' }, sender, date);
  const messageText = span({ className: 'message__text', text: `${text}` });
  const messageFooter = div({ className: 'message__footer' }, isChangedMessage, isDeliveredMessage);
  const messageBody = div({ className: 'message' }, messageHeader, messageText, messageFooter);
  return div({ className: `message-container ${isCurrentUser ? 'current' : 'another'}` }, messageBody);
};
