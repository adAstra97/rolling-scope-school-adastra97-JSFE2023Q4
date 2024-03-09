import { Layout } from 'src/shared/ui/layout';
import LoginPage from 'src/pages/login/login-page';
import 'node_modules/modern-normalize/modern-normalize.css';
import './styles/main.scss';

const initApp = () => {
  const layout = Layout().getNode();
  document.body.append(layout);

  layout.append(LoginPage().getNode());
};

export default initApp;
