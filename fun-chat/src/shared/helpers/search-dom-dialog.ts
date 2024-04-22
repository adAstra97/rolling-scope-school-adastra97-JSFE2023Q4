export const searchDOMDialog = () => {
  const dialogContent = document.querySelector('.dialog');
  const dialogUserName = dialogContent?.querySelector('.dialog__header_name');
  const dialogMessages = dialogContent?.querySelector('.dialog__content');
  const statusMessage = document.querySelector('.dialog__header_status');
  const infoMessage = dialogMessages?.querySelector('.dialog__info');
  const messagesContainer = dialogMessages?.querySelector('.dialog__messages');
  const messageInput = dialogContent?.querySelector('input');
  const messageButton = dialogContent?.querySelector('button');

  return { dialogUserName, dialogMessages, statusMessage, infoMessage, messagesContainer, messageInput, messageButton };
};
