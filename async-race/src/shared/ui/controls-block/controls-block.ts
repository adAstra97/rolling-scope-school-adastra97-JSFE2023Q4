import { button, div, span } from 'src/shared/components/tags';
import './controls-block.scss';

export const ControlsBlock = () => {
  const raceButton = button({ className: 'race-button', type: 'button', text: 'Race' });
  const resetButton = button({ className: 'reset-button', type: 'button', text: 'Reset', disabled: true });
  const generateCarsButton = button({ className: 'generate-button', type: 'button', text: 'Generate cars' });
  const winnerText = span({ className: 'winner-text', text: '' });
  const wrapper = div({ className: 'controls' }, raceButton, resetButton, generateCarsButton, winnerText);
  return wrapper;
};
