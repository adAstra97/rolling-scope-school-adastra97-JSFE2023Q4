export const checkAuth = () => {
  const userItem = sessionStorage.getItem('fun-chat');
  if (userItem == null) {
    return false;
  }
  const user = JSON.parse(userItem);
  return user && user.isLogined;
};

export const redirectUser = () => {
  if (window.location.hash === '#info') {
    return;
  }

  if (checkAuth()) {
    if (window.location.hash !== '#main') {
      window.location.replace('#main');
    }
  } else if (window.location.hash !== '#login') {
    window.location.replace('#login');
  }
};
