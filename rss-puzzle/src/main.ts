import './styles/style.scss';
import setupCounter from './app/counter';

setupCounter(document.querySelector<HTMLButtonElement>('#counter')!);
