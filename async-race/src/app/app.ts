import { Layout } from 'src/shared/ui/layout';
import { Header } from 'src/shared/ui/header';
import { Main } from 'src/shared/ui/main';

import 'node_modules/modern-normalize/modern-normalize.css';
import './styles/main.scss';

const initApp = () => {
  const header = Header();
  const main = Main();
  const layout = Layout();
  layout.appendChildren([header, main]);
  document.body.append(layout.getNode());
};

export default initApp;
