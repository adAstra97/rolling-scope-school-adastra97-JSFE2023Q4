export const searchDOMDialog = () => {
  const dialogContent = document.querySelector('.dialog');
  const dialogUserName = dialogContent?.querySelector('.dialog__header_name');
  const dialogMessages = dialogContent?.querySelector('.dialog__content');
  const infoMessage = dialogMessages?.querySelector('.dialog__info');
  const messagesContainer = dialogMessages?.querySelector('.dialog__messages');
  const messageInput = dialogContent?.querySelector('input');

  return { dialogUserName, dialogMessages, infoMessage, messagesContainer, messageInput };
};
