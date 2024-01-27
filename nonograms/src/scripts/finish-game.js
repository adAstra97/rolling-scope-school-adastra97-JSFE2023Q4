import { nonogram, modalButton, modalWindow, timerTime } from './render-layout';

export const finishGame = () => {
  const handleFinishImage = () => {
    modalWindow.classList.remove('visible');
    nonogram.classList.add('disable');
  };

  modalButton.addEventListener('click', handleFinishImage);
};
