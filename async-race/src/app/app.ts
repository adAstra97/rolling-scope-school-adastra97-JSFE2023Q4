import { Layout } from 'src/shared/ui/layout';
import { Header } from 'src/shared/ui/header';
import { Main } from 'src/shared/ui/main';
import { WinnersPage } from 'src/pages/winners-page';
import { GaragePage } from 'src/pages/garage-page';
import { handleHiddenWinners } from 'src/features/handle-hidden-winners/handle-hidden-winners';
import { handleShowWinners } from 'src/features/handle-show-winners';

import 'node_modules/modern-normalize/modern-normalize.css';
import './styles/main.scss';

const initApp = async () => {
  const layout = Layout();
  const header = Header();
  const winnersPage = await WinnersPage();
  const garagePage = await GaragePage();
  const main = Main();
  const [garageBtn, winnersBtn] = header.getChildren();
  main.appendChildren([winnersPage, garagePage]);
  layout.appendChildren([header, main]);
  document.body.append(layout.getNode());

  garageBtn.addListener('click', () => handleHiddenWinners(winnersPage, garagePage, header));
  winnersBtn.addListener('click', () => handleShowWinners(winnersPage, garagePage, header));
};

export default initApp;
