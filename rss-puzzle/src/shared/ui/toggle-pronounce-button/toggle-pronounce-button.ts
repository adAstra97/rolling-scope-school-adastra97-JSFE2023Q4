import { image, interactiveTag } from 'src/shared/components/tags';
import HeadphonesIcon from 'src/shared/assets/icons/toggle-pronounce.svg';

import './toggle-pronounce-button.scss';

export const TogglePronounceBtn = () => {
  const HeadphonesImage = image('', HeadphonesIcon, 'toggle pronounce');
  return interactiveTag('button', 'toggle-pronounce-btn active', '', 'button', HeadphonesImage);
};
