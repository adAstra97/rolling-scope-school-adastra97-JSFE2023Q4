import { image, interactiveTag } from 'src/shared/components/tags';
import translateIcon from 'src/shared/assets/icons/translate.svg';
import './translate-button.scss';

export const TranslateButton = () => {
  const translateImage = image('img', translateIcon, 'translate');
  return interactiveTag('button', 'translate-btn active', '', 'button', translateImage);
};
