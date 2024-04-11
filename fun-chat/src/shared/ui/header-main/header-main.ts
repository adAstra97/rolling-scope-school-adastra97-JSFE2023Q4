import type { CurrentUser } from 'src/shared/types/interfaces';
import { getUserData } from 'src/shared/helpers/get-user-data';
import { button, div, h2, span } from 'src/shared/components/tags';
import './header-main.scss';

const getUserName = (): string | undefined => {
  const user: CurrentUser = getUserData();
  return user.login || undefined;
};

export const HeaderMain = () => {
  const userName = getUserName();
  const userNameEl = span({ className: 'main__user', text: `Welcome, ${userName}` });
  const title = h2({ className: 'main__title', text: 'Fun chat' });
  const infoButton = button({ className: 'button', type: 'button', text: 'Info' });
  const exitButton = button({ className: 'button', type: 'button', text: 'Exit' });
  const buttons = div({ className: 'main__buttons' }, infoButton, exitButton);
  return div({ className: 'main__header' }, userNameEl, title, buttons);
};
