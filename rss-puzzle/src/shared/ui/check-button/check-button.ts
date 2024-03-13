import { interactiveTag } from 'src/shared/components/tags';
import './check-button.scss';

export const CheckButton = () => {
  const button = interactiveTag('button', 'button check-btn', 'Check', 'button');
  button.setAttribute('disabled', 'true');

  return button;
};
