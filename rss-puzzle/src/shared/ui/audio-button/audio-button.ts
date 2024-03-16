import { image, interactiveTag } from 'src/shared/components/tags';
import AudioOffIcon from 'src/shared/assets/icons/audio-off.svg';
import './audio-button.scss';

export const AudioButton = () => {
  const AudioImage = image('', AudioOffIcon, 'audio');
  const audioBtn = interactiveTag('button', 'audio-btn', '', 'button', AudioImage);
  audioBtn.getNode().dataset.playing = 'false';

  return audioBtn;
};
