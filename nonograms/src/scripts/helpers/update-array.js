import { audioBlack, audioCross, audioEmpty } from '../render-layout';

export const updateArray = (arr, cell, row, col, event) => {
  if (event.button === 0) {
    if (arr[row][col] === 0 || arr[row][col] === -1) {
      audioBlack.play();
      arr[row][col] = 1;
      cell.textContent = '';
      cell.classList.add('clicked');
    } else if (arr[row][col] === 1) {
      audioEmpty.play();
      arr[row][col] = 0;
      cell.classList.remove('clicked');
    }
  } else {
    if (arr[row][col] === 0) {
      audioCross.play();
      arr[row][col] = -1;
      cell.textContent = 'X';
    } else if (arr[row][col] === -1) {
      audioEmpty.play();
      arr[row][col] = 0;
      cell.textContent = '';
    } else if (arr[row][col] === 1) {
      audioCross.play();
      arr[row][col] = -1;
      cell.classList.remove('clicked');
      cell.textContent = 'X';
    }
  }
};
