import { image, interactiveTag } from 'src/shared/components/tags';
import sadIcon from 'src/shared/assets/icons/sad.svg';

import './auto-button.scss';

export const AutoCompleteButton = () => {
  const sadImage = image('', sadIcon, 'sad face');
  return interactiveTag('button', 'auto-btn button', 'Auto-Complete', 'button', sadImage);
};
