import { theme } from './render-layout';

export const changeTheme = () => {
  if (
    localStorage.getItem('theme-adAstra97') &&
    localStorage.getItem('theme-adAstra97') === 'dark'
  ) {
    document.body.classList.add('dark-theme');
  }

  theme.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');

    if (document.body.classList.contains('dark-theme')) {
      localStorage.setItem('theme-adAstra97', 'dark');
    } else {
      localStorage.setItem('theme-adAstra97', 'light');
    }
  });
};
