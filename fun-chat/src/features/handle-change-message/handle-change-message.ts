import { isInstanceOf } from 'src/shared/helpers/check-types';
import { chosenMessage } from 'src/shared/state';

export const handleChangeMessage = () => {
  chosenMessage.isEditable = true;
  const inputMessage = document.querySelector('input[name="message"]');
  if (isInstanceOf(inputMessage, HTMLInputElement)) {
    inputMessage.value = chosenMessage.text;
    inputMessage.focus();
  }
};
