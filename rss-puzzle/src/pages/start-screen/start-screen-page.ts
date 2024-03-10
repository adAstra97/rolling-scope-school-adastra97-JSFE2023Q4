import { Description } from 'src/shared/ui/description-game';
import { main } from 'src/shared/components/tags';
import './start-screen-page.scss';

export const StartScreenPage = () => {
  const description = Description();
  return main('main', 'start-page', description);
};
