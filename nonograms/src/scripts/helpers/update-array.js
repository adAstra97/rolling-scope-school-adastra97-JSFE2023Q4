export const updateArray = (arr, cell, row, col, event) => {
  if (event.button === 2) {
    if (arr[row][col] === 0) {
      arr[row][col] = -1;
      cell.textContent = 'X';
    } else if (arr[row][col] === -1) {
      arr[row][col] = 0;
      cell.textContent = '';
    }
  } else if (event.button === 0) {
    if (arr[row][col] === 0) {
      arr[row][col] = 1;
      cell.classList.add('clicked');
    } else if (arr[row][col] === 1) {
      arr[row][col] = 0;
      cell.classList.remove('clicked');
    }
  }
};
