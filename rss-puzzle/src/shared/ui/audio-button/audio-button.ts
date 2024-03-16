import { image, interactiveTag } from 'src/shared/components/tags';
import AudioOffIcon from 'src/shared/assets/icons/audio-off.svg';
import './audio-button.scss';

export const AudioButton = () => {
  const AudionOffImage = image('', AudioOffIcon, 'audio');
  return interactiveTag('button', 'audio-btn', '', 'button', AudionOffImage);
};
