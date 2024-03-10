import type { User } from 'src/shared/types/interfaces';
import { Description } from 'src/shared/ui/description-game';
import { main } from 'src/shared/components/tags';
import { getLocalStorageData } from 'src/shared/helpers/get-ls-data';

import './start-screen-page.scss';
import { Greeting } from 'src/shared/ui/greeting';

export const StartScreenPage = () => {
  const { name, surname }: User = getLocalStorageData('user');
  const greeting = Greeting(name, surname);
  const description = Description();

  return main('main', 'start-page', greeting, description);
};
