import { isInstanceOf } from 'src/shared/helpers/check-types';
import { createLoginRequest, getAllAuthUsers, getAllUnauthUsers } from 'src/shared/helpers/create-request';
import { currentUser } from 'src/shared/state';
import { sendMessage, subscribeToUpdates } from 'src/shared/websocket';
import { handleError, handleSuccess } from 'src/shared/websocket/callbacks';

const serializeForm = (formNode: HTMLFormElement) => {
  const formData = new FormData(formNode);
  const entries = Object.fromEntries(formData.entries());

  if (typeof entries.name === 'string' && typeof entries.password === 'string') {
    currentUser.login = entries.name;
    currentUser.password = entries.password;
    currentUser.isLogined = true;

    sendMessage(createLoginRequest(currentUser));
    sendMessage(getAllAuthUsers());
    sendMessage(getAllUnauthUsers());
    subscribeToUpdates(handleSuccess, handleError);
  }
};

export const handleForm = (event: Event) => {
  event.preventDefault();

  if (isInstanceOf(event.target, HTMLFormElement)) {
    serializeForm(event.target);
  }
};
