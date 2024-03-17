import { image, interactiveTag } from 'src/shared/components/tags';
import BackgroundIcon from 'src/shared/assets/icons/bg.svg';
import './background-button.scss';

export const BackgroundButton = () => {
  const BackgroundImage = image('', BackgroundIcon, 'audio');
  return interactiveTag('button', 'background-btn active', '', 'button', BackgroundImage);
};
