import { image, interactiveTag } from 'src/shared/components/tags';
import playIcon from 'src/shared/assets/icons/play.svg';

import './continue-button.scss';

export const ContinueButton = () => {
  const playImage = image('', playIcon, 'Next level');
  return interactiveTag('button', 'button continue-btn hidden', 'Continue', 'button', playImage);
};
