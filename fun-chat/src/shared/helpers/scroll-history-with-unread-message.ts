export const scrollHistoryWithUnreadMessage = (messagesContainer: HTMLDivElement) => {
  const dividerEl = document.querySelector('.divider') as HTMLDivElement;

  if (messagesContainer && dividerEl) {
    const unreadHeight = messagesContainer.scrollHeight - dividerEl.offsetTop;

    if (unreadHeight < messagesContainer.offsetHeight) {
      dividerEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      messagesContainer.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  } else {
    messagesContainer.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }
};
