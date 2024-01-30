import {
  nonogramTbody,
  modalWindow,
  audioWin,
  savingButton,
  timerTime,
} from './render-layout';
import { updateArray } from './helpers/update-array';
import { startTimer, stopTimer } from './set-timer';
import { saveResult, timeToSeconds } from './save-result';

export const clickCells = (currentStateArr, resultObj) => {
  let isFirstClick = true;

  const chooseCell = (event) => {
    if (event.target.closest('.cell')) {
      if (isFirstClick && timerTime.textContent === '00:00') {
        console.log('start');
        startTimer();
        isFirstClick = false;
      } else if (isFirstClick && timerTime.textContent !== '00:00') {
        console.log('loading');
        startTimer(timeToSeconds(timerTime.textContent));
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
        audioWin.play();
        modalWindow.classList.add('visible');
        saveResult();
      }
    }
  };

  nonogramTbody.oncontextmenu = (event) => {
    event.preventDefault();
    chooseCell(event);
  };

  nonogramTbody.onclick = chooseCell;
};
