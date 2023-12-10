import '../styles/main.scss';

import { toggleBurgerMenu } from './burger-menu';
import { showMenu } from './render-menu';
import { toggleModal } from './modal';

const runCode = async () => {
   await toggleBurgerMenu();
   await showMenu();
   await toggleModal();
};

window.addEventListener('load', () => runCode());