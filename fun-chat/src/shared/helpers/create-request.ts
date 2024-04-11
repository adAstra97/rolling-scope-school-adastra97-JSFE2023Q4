import type { CurrentUser } from '../types/interfaces';

export const createLoginRequest = (user: CurrentUser) => ({
  id: crypto.randomUUID(),
  type: 'USER_LOGIN',
  payload: {
    user: {
      login: user.login,
      password: user.password,
    },
  },
});

export const createLogoutRequest = (user: CurrentUser) => ({
  id: null,
  type: 'USER_LOGOUT',
  payload: {
    user: {
      login: user.login,
      password: user.password,
    },
  },
});
