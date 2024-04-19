import { div, span } from 'src/shared/components/tags';
import './context-menu.scss';

export const ContextMenu = () => {
  const changeBtn = span({ className: 'context-menu__item', text: 'Edit' });
  const removeBtn = span({ className: 'context-menu__item', text: 'Delete' });
  return div({ className: 'context-menu' }, changeBtn, removeBtn);
};
