import type { User } from 'src/shared/types/interfaces';
import { Description } from 'src/shared/ui/description-game';
import { wrapTag } from 'src/shared/components/tags';
import { Greeting } from 'src/shared/ui/greeting';
import { getLocalStorageData } from 'src/shared/helpers/get-ls-data';
import { StartButton } from 'src/shared/ui/start-button';
import { handleStartGame } from 'src/features/handle-start';

import './start-page.scss';

export const StartScreenPage = () => {
  const { name, surname }: User = getLocalStorageData('user');
  const greeting = Greeting(name, surname);
  const description = Description();
  const startBtn = StartButton();
  startBtn.addListener('click', handleStartGame);

  return wrapTag('main', 'start-page', greeting, description, startBtn);
};
