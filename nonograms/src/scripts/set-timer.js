import { modalTitle, timerTime } from './render-layout';

let count;
export let timerInterval;

export const startTimer = (seconds = 0) => {
  count = 0;
  count += seconds;
  timerInterval = setInterval(updateTimer, 1000);
};

const updateTimer = () => {
  count++;

  const minutes = Math.floor(count / 60)
    .toString()
    .padStart(2, '0');
  const seconds = Math.floor(count % 60)
    .toString()
    .padStart(2, '0');
  const timeString = `${minutes}:${seconds}`;
  timerTime.textContent = timeString;
};

export const stopTimer = () => {
  clearInterval(timerInterval);

  showTotalTime();
};

const showTotalTime = () => {
  // const differenceTime = (stopTime - startTime) / 1000;
  // const minutes = Math.floor(differenceTime / 60)
  //   .toString()
  //   .padStart(2, '0');
  // const seconds = Math.floor(differenceTime % 60)
  //   .toString()
  //   .padStart(2, '0');

  const congratulations = `Great! You have solved the nonogram in ${count} seconds!`;
  modalTitle.textContent = congratulations;
};
