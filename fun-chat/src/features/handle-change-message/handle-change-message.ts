import { chosenMessage } from 'src/shared/state';

export const handleChangeMessage = () => {
  chosenMessage.isEditable = true;
  const inputMessage = document.querySelector('input[name="message"]') as HTMLInputElement;
  inputMessage.value = chosenMessage.text;
  inputMessage.focus();
};
