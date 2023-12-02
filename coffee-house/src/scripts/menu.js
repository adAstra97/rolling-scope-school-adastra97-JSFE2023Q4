import '../styles/main.scss';

import { toggleBurgerMenu } from './burger-menu';
import { showMenu } from './render-menu';
import { loadingMenu } from './loading-menu';

const runCode = async () => {
   await toggleBurgerMenu();
   await showMenu();
   await loadingMenu();
};

runCode();