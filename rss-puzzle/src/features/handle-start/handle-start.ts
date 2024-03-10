import { router } from 'src/app/router';
import { Route } from 'src/shared/types/enums';

export const handleStartGame = () => {
  router(Route.Game);
};
