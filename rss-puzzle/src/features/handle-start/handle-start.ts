import { navigate } from 'src/app/navigate';
import { Route } from 'src/shared/types/enums';

export const handleStartGame = () => {
  navigate(Route.Game);
};
