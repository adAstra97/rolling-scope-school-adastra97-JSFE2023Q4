import {
  leaderboard,
  leaderboardButton,
  leaderboardContainer,
  leaderboardEmpty,
  leadersTable,
  tbody,
} from './render-layout';

const createLeadersTable = (winners) => {
  winners.forEach((winner, index) => {
    const row = document.createElement('tr');
    const cellNumber = document.createElement('td');
    cellNumber.textContent = index + 1;
    row.append(cellNumber);

    const valuesArr = Object.values(winner);

    valuesArr.forEach((text) => {
      if (text !== valuesArr.at(-1)) {
        const cell = document.createElement('td');
        cell.textContent = text;
        row.append(cell);
      }
    });

    tbody.append(row);
  });
};

export const showLeaderboard = () => {
  leaderboard.addEventListener('click', () => {
    if (!localStorage.getItem('leaderboard-adAstra97')) {
      leaderboardEmpty.classList.add('visible');

      if (leadersTable.classList.contains('visible')) {
        leaderboard.classList.remove('visible');
      }
    } else {
      leaderboardEmpty.classList.remove('visible');

      tbody.innerHTML = '';
      let winnersArr = JSON.parse(localStorage.getItem('leaderboard-adAstra97'));
      winnersArr = winnersArr.sort((a, b) => a.seconds - b.seconds);
      createLeadersTable(winnersArr);
      leadersTable.classList.add('visible');
    }

    leaderboardContainer.classList.add('visible');
  });

  leaderboardButton.addEventListener('click', () => {
    leaderboardContainer.classList.remove('visible');
  });

  leaderboardContainer.addEventListener('click', () => {
    if (!event.target.closest('.leaderboard__inner')) {
      leaderboardContainer.classList.remove('visible');
    }
  });
};
