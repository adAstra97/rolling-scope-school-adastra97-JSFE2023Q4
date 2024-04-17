export const searchDOMDialog = () => {
  const dialogContent = document.querySelector('.dialog');
  const dialogUserName = dialogContent?.querySelector('.dialog__header_name');
  const dialogMessages = dialogContent?.querySelector('.dialog__content');
  const infoMessage = dialogMessages?.querySelector('.dialog__info');
  const messagesContainer = dialogMessages?.querySelector('.dialog__messages');
  const messageInput = dialogContent?.querySelector('input');

  // if (!isInstanceOf(dialogUserName, HTMLDivElement)) throw new Error('Invalid type');
  // if (!isInstanceOf(infoMessage, HTMLDivElement)) throw new Error('Invalid type');
  // if (!isInstanceOf(messagesContainer, HTMLDivElement)) throw new Error('Invalid type');

  return { dialogUserName, infoMessage, messagesContainer, messageInput };
};
