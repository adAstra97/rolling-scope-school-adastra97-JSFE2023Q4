export const createModal = () => {
  const modalWindow = document.createElement('div');
  const modalInner = document.createElement('div');
  const modalImage = document.createElement('img');
  const modalTitle = document.createElement('h2');
  const modalAnswer = document.createElement('span');
  const repeatButton = document.createElement('button');

  modalWindow.className = 'modal';
  modalInner.className = 'modal__inner';
  modalAnswer.className = 'modal__answer';

  modalImage.src = './assets/lose.png';
  modalImage.alt = 'Dead smile';

  modalTitle.textContent = 'You lose!';
  modalAnswer.innerHTML = 'The secret word was: &nbsp;<span>horse</span>';
  repeatButton.textContent = 'Play Again';

  document.body.append(modalWindow);
  modalWindow.append(modalInner);
  modalInner.append(modalImage);
  modalInner.append(modalTitle);
  modalInner.append(modalAnswer);
  modalInner.append(repeatButton);
};
