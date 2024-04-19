import { editableMessage } from 'src/shared/state';

export const handleChangeMessage = () => {
  editableMessage.isEditable = true;
  const inputMessage = document.querySelector('input[name="message"]') as HTMLInputElement;
  inputMessage.value = editableMessage.text;
  inputMessage.focus();
};
