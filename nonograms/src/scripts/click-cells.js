import { nonogramTbody, modalWindow, audioWin } from './render-layout';
import { updateArray } from './helpers/update-array';
import { startTimer, stopTimer } from './set-timer';

export const clickCells = (currentStateArr, resultStateArr, isFirstClick) => {
  const chooseCell = (event) => {
    if (event.target.closest('.cell')) {
      if (isFirstClick) {
        startTimer();
        isFirstClick = false;
      }

      const cell = event.target;
      const row = +cell.dataset.row;
      const col = +cell.dataset.col;

      updateArray(currentStateArr, cell, row, col, event);

      const checkingArrWithoutMinus = currentStateArr.map((item) =>
        item.map((el) => (el === -1 ? (el = 0) : el)),
      );

      if (checkingArrWithoutMinus.toString() === resultStateArr.toString()) {
        stopTimer();
        modalWindow.classList.add('visible');
        audioWin.play();
      }
    }
  };

  nonogramTbody.oncontextmenu = (event) => {
    event.preventDefault();
    chooseCell(event);
  };

  nonogramTbody.onclick = chooseCell;
};
