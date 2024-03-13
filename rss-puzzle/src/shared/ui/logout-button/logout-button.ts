import { interactiveTag, image } from 'src/shared/components/tags';
import exitIcon from 'src/shared/assets/icons/exit.svg';
import './logout-button.scss';

export const LogoutButton = () => {
  const exitImage = image('logout-btn__img', exitIcon, 'Exit');

  return interactiveTag('button', 'logout-btn', 'Exit', 'button', exitImage);
};
