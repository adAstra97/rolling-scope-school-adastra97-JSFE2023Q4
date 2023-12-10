import '../styles/main.scss';

import { toggleBurgerMenu } from './burger-menu';
import { showSlider } from './slider';

window.addEventListener('load', () => {
   toggleBurgerMenu();
   showSlider();
});