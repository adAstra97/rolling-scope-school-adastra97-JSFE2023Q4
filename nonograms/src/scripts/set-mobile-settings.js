import { container, crossBtn, settingsMenu } from './render-layout';

export const setMobileSettings = () => {
  const showMobileSettings = () => {
    container.classList.add('visible');
  };

  settingsMenu.addEventListener('click', showMobileSettings);
  container.addEventListener('click', () => {
    if (!event.target.closest('.settings__inner')) {
      container.classList.remove('visible');
    }
  });

  crossBtn.addEventListener('click', () => {
    container.classList.remove('visible');
  });
};
