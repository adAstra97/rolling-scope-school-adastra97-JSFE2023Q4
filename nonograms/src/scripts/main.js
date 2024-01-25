import '../styles/main.scss';

import { addElements } from './render-layout';
import { startGame } from './game-logics';
// import { app } from './render-layout';

window.addEventListener('load', () => {
  addElements();
  startGame();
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