import { interactiveTag } from 'src/shared/components/tags';

import './continue-button.scss';

export const ContinueButton = () => {
  const button = interactiveTag('button', 'button continue-btn', 'Continue', 'button');
  button.setAttribute('disabled', 'true');

  return button;
};
