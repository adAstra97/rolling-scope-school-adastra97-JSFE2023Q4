import { div } from 'src/shared/components/tags';
import { HeaderMain } from 'src/shared/ui/header-main';
import { handleExit } from 'src/features/handle-exit';
import { FooterMain } from 'src/shared/ui/footer-main';

import './main.scss';

export const Main = () => {
  const headerMain = HeaderMain();
  const footerMain = FooterMain();
  const [, , buttons] = headerMain.getChildren();
  const [infoButton, exitButton] = buttons.getChildren();

  exitButton.addListener('click', handleExit);

  return div({ className: 'main' }, headerMain, footerMain);
};
