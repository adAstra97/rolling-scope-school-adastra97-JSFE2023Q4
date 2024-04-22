import { div, span } from 'src/shared/components/tags';
import './connect-message.scss';

export const ConnectMessage = () => {
  const connectText = span({ className: 'connect-message__text', text: 'Connection to the server...' });
  return div({ className: 'connect-message' }, connectText);
};
