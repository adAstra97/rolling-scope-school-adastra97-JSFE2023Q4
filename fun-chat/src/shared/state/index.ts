import type { CurrentUser, EditableMessage } from '../types/interfaces';

export const currentUser: CurrentUser = { login: null, password: null, isLogined: false };
export const recipientData: { name: string } = {
  name: '',
};
export const editableMessage: EditableMessage = {
  isEditable: false,
  text: '',
  id: '',
};
