import { nonogramTbody } from "./render-layout";

export const colorizeImage = (state) => {
  for (let i = 0; i < state.length; i++) {
    for (let j = 0; j < state.length; j++) {
      if (state[i][j] === 1) {
        const selector = `.cell[data-row="${i}"][data-col="${j}"]`;
        const cell = nonogramTbody.querySelector(selector);
        cell.classList.add('clicked');
      } else if (state[i][j] === -1) {
        const selector = `.cell[data-row="${i}"][data-col="${j}"]`;
        const cell = nonogramTbody.querySelector(selector);
        cell.textContent = 'X';
      }
    }
  }
};