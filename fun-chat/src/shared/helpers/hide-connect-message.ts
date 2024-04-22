export const hideConnectMessage = (isVisible: boolean) => {
  const connectMessageEl = document.querySelector('.connect-message');

  if (!isVisible) {
    connectMessageEl?.classList.remove('hidden');
  } else {
    connectMessageEl?.classList.add('hidden');
  }
};
