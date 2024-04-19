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

export const getAllAuthUsers = () => ({
  id: crypto.randomUUID(),
  type: 'USER_ACTIVE',
  payload: null,
});

export const getAllUnauthUsers = () => ({
  id: crypto.randomUUID(),
  type: 'USER_INACTIVE',
  payload: null,
});

export const sendMessageToUser = (to: string, text: string) => ({
  id: crypto.randomUUID(),
  type: 'MSG_SEND',
  payload: {
    message: {
      to,
      text,
    },
  },
});

export const fetchMessageHistory = (login: string) => ({
  id: crypto.randomUUID(),
  type: 'MSG_FROM_USER',
  payload: {
    user: {
      login,
    },
  },
});

export const readMessage = (id: string) => ({
  id: crypto.randomUUID(),
  type: 'MSG_READ',
  payload: {
    message: {
      id,
    },
  },
});

export const editUserMessage = (id: string, text: string) => ({
  id: crypto.randomUUID(),
  type: 'MSG_EDIT',
  payload: {
    message: {
      id,
      text,
    },
  },
});

export const removeUserMessage = (id: string) => ({
  id: crypto.randomUUID(),
  type: 'MSG_DELETE',
  payload: {
    message: {
      id,
    },
  },
});
