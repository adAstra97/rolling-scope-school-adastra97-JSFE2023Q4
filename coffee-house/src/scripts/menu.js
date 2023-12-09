import '../styles/main.scss';

import { toggleBurgerMenu } from './burger-menu';
import { showMenu } from './render-menu';

const runCode = async () => {
   await toggleBurgerMenu();
   await showMenu();
};

runCode();