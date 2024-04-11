import { div } from 'src/shared/components/tags';
import { HeaderMain } from 'src/shared/ui/header-main';
import { handleExit } from 'src/features/handle-exit';

import './main.scss';

export const Main = () => {
  const headerMain = HeaderMain();
  const [, , buttons] = headerMain.getChildren();
  const [infoButton, exitButton] = buttons.getChildren();

  exitButton.addListener('click', handleExit);

  return div({ className: 'main' }, headerMain);
};
