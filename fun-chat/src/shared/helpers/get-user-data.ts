export const getUserData = () => {
  const userItem = sessionStorage.getItem('fun-chat');
  if (userItem == null) {
    return false;
  }
  return JSON.parse(userItem);
};
