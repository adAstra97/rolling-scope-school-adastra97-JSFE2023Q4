import {
  nonogram,
  modalButton,
  modalWindow,
  savingButton,
} from './render-layout';

export const finishGame = () => {
  const handleFinishImage = () => {
    modalWindow.classList.remove('visible');
    nonogram.classList.add('disable');
    savingButton.disabled = true;
  };

  modalButton.addEventListener('click', handleFinishImage);
};
