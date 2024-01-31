import { audioBlack, audioCross, audioEmpty } from '../render-layout';

export const updateArray = (arr, cell, row, col, event) => {
  if (event.button === 0) {
    if (arr[row][col] === 0) {
      arr[row][col] = 1;
      cell.classList.add('clicked');
      audioBlack.play();
    } else if (arr[row][col] === 1) {
      arr[row][col] = 0;
      cell.classList.remove('clicked');
      audioEmpty.play();
    }
  } else {
    if (arr[row][col] === 0) {
      arr[row][col] = -1;
      cell.textContent = 'X';
      audioCross.play();
    } else if (arr[row][col] === -1) {
      arr[row][col] = 0;
      cell.textContent = '';
      audioEmpty.play();
    } else if (arr[row][col] === 1) {
      arr[row][col] = -1;
      cell.classList.remove('clicked');
      cell.textContent = 'X';
      audioCross.play();
    }
  }
};
