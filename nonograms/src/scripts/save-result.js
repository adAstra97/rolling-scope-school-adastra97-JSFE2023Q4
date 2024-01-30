import { pictureSelect, timerTime } from './render-layout';
import { templates } from './templates';

const timeToSeconds = (timeString) => {
  const timeParts = timeString.split(':');
  const minutes = parseInt(timeParts[0], 10);
  const seconds = parseInt(timeParts[1], 10);

  return minutes * 60 + seconds;
};

export const saveResult = () => {
  let winnersArr = [];
  let level;
  const currentTemplate = templates.find(
    (item) => item.name === pictureSelect.value,
  );
  const time = timerTime.textContent;

  switch (currentTemplate.size) {
    case 5:
      level = 'easy (5x5)';
      break;
    case 10:
      level = 'medium (10x10)';
      break;
    case 15:
      level = 'hard (15x15)';
      break;
  }

  const winner = {
    puzzle: currentTemplate.name,
    difficulty: level,
    time: time,
    seconds: timeToSeconds(time),
  };

  if (localStorage.getItem('leaderboard')) {
    winnersArr = JSON.parse(localStorage.getItem('leaderboard'));
  }

  winnersArr.push(winner);

  if (winnersArr.length > 1) {
    winnersArr.sort((a, b) => a.seconds - b.seconds);
  }

  if (winnersArr.length > 5) {
    winnersArr.length = 5;
  }

  localStorage.setItem('leaderboard', JSON.stringify(winnersArr));
};
