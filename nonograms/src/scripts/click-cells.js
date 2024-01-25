import { nonogramTbody, modalWindow } from './render-layout';
import { updateArray } from './helpers/update-array';

export const clickCells = () => {
  const currentStateArr = JSON.parse(localStorage.getItem('currentState'));
  const resultStateArr = JSON.parse(localStorage.getItem('nonogram'));

  const chooseCell = (event) => {
    if (event.target.closest('.cell')) {
      const cell = event.target;
      const row = +cell.dataset.row;
      const col = +cell.dataset.col;

      for (let i = 0; i < currentStateArr.length; i++) {
        for (let j = 0; j < currentStateArr.length; j++) {
          updateArray(currentStateArr, cell, row, col, event);
        }
      }

      const checkingArrWithoutMinus = currentStateArr.map((item) =>
        item.map((el) => (el === -1 ? (el = 0) : el)),
      );

      if (checkingArrWithoutMinus.toString() === resultStateArr.toString()) {
        modalWindow.classList.add('visible');
      }
    }

    // console.log(currentStateArr);
    // console.log(resultStateArr);
  };

  nonogramTbody.addEventListener('contextmenu', (event) => {
    event.preventDefault();
    chooseCell(event);
  });
  nonogramTbody.addEventListener('click', chooseCell);
};
