import type { ChosenMessage, User } from 'src/shared/types/interfaces';

export const currentUser: User = { login: '', password: null, isLogined: false };
export const recipientData: { name: string } = {
  name: '',
};

export const chosenMessage: ChosenMessage = {
  isEditable: false,
  text: '',
  id: '',
};
