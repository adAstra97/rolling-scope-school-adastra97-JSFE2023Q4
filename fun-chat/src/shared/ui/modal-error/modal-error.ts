import { button, div, span } from 'src/shared/components/tags';
import './modal-error.scss';

export const ModalError = () => {
  const okButton = button({ type: 'button', className: 'button', text: 'OK' });
  const text = span({ className: 'modal-error__text', text: 'TEXT TEXT TEXT' });
  const modalContainer = div({ className: 'modal-error__container' }, text, okButton);
  const modal = div({ className: 'modal-error hidden' }, modalContainer);
  return { modal, okButton };
};
