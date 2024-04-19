import type { ChosenMessage, CurrentUser } from '../types/interfaces';

export const currentUser: CurrentUser = { login: null, password: null, isLogined: false };
export const recipientData: { name: string } = {
  name: '',
};

export const chosenMessage: ChosenMessage = {
  isEditable: false,
  text: '',
  id: '',
};
