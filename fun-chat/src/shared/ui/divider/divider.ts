import { div, span } from 'src/shared/components/tags';
import './divider.scss';

export const Divider = () => {
  const text = span({ className: 'divider__text', text: 'New messages' });
  return div({ className: 'divider' }, text);
};
