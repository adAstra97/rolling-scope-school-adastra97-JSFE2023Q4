import { modalTitle, timerTime } from './render-layout';

let startTime;
let stopTime;
export let timerInterval;

export const startTimer = () => {
  startTime = new Date().getTime();
  timerInterval = setInterval(updateTimer, 1000);
};

const updateTimer = () => {
  const currentTime = new Date().getTime();
  const differenceTime = new Date(currentTime - startTime);
  const minutes = differenceTime.getUTCMinutes().toString().padStart(2, '0');
  const seconds = differenceTime.getUTCSeconds().toString().padStart(2, '0');
  const timeString = `${minutes}:${seconds}`;
  timerTime.textContent = timeString;
};

export const stopTimer = () => {
  clearInterval(timerInterval);
  stopTime = new Date().getTime();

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
  const seconds = Math.floor((stopTime - startTime) / 1000);
  const congratulations = `Great! You have solved the nonogram in ${seconds} seconds!`;
  modalTitle.textContent = congratulations;
};

export const loadingTime = () => {
  let timeString = timerTime.textContent;
  let [minutes, seconds] = timeString.split(':').map(Number);

  timerInterval = setInterval(() => {
    seconds++;
    if (seconds === 60) {
      seconds = 0;
      minutes++;
      if (minutes === 60) {
        minutes = 0;
      }
    }

    timerTime.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }, 1000);
};
