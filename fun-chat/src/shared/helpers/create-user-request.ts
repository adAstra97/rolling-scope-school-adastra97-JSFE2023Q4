import type { CurrentUser } from '../types/interfaces';

export const createRequest = (user: CurrentUser) => ({
  id: crypto.randomUUID(),
  type: 'USER_LOGIN',
  payload: {
    user: {
      login: user.login,
      password: user.password,
    },
  },
});
