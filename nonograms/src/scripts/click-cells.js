import {
  nonogramTbody,
  modalWindow,
  audioWin,
  savingButton,
  timerTime,
} from './render-layout';
import { updateArray } from './helpers/update-array';
import { loadingTime, startTimer, stopTimer } from './set-timer';
import { saveResult } from './save-result';

export const clickCells = (currentStateArr, resultObj) => {
  let isFirstClick = true;

  const chooseCell = (event) => {
    if (event.target.closest('.cell')) {
      if (isFirstClick && timerTime.textContent === '00:00') {
        startTimer();
        isFirstClick = false;
      } else if (isFirstClick && timerTime.textContent !== '00:00') {
        loadingTime();
        isFirstClick = false;
      }

      const cell = event.target;
      const row = +cell.dataset.row;
      const col = +cell.dataset.col;
      savingButton.disabled = false;

      updateArray(currentStateArr, cell, row, col, event);

      const checkingArrWithoutMinus = currentStateArr.map((item) =>
        item.map((el) => (el === -1 ? (el = 0) : el)),
      );

      if (checkingArrWithoutMinus.toString() === resultObj.image.toString()) {
        stopTimer();
        modalWindow.classList.add('visible');
        saveResult();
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
