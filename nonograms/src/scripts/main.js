import '../styles/main.scss';

import { addElements } from './render-layout';
import { runGame } from './game-process';
import { finishGame } from './finish-game';
// import { app } from './render-layout';

window.addEventListener('load', () => {
  addElements();
  runGame();
  finishGame();
});


// if (localStorage.getItem('theme') && localStorage.getItem('theme') === 'dark') {
//   document.body.classList.add('dark-theme');
// }

// document.getElementById('theme-toggle').addEventListener('click', function () {
//   document.body.classList.toggle('dark-theme');

//   if (document.body.classList.contains('dark-theme')) {
//     localStorage.setItem('theme', 'dark');
//   } else {
//     localStorage.setItem('theme', 'light');
//   }
// });