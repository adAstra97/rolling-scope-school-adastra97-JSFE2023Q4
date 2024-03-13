import { interactiveTag, image } from 'src/shared/components/tags';
import playIcon from 'src/shared/assets/icons/play.svg';

import './start-button.scss';

export const StartButton = () => {
  const playImage = image('', playIcon, 'Play');
  return interactiveTag('button', 'button start-page__btn', 'Start', 'button', playImage);
};
