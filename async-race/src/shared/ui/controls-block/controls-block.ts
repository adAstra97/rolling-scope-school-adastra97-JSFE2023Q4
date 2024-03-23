import { button, div } from 'src/shared/components/tags';
import './controls-block.scss';

export const ControlsBlock = () => {
  const raceButton = button({ className: 'race-button', type: 'button', text: 'Race' });
  const resetButton = button({ className: 'reset-button', type: 'button', text: 'Reset', disabled: true });
  const generateCarsButton = button({ className: 'generate-button', type: 'button', text: 'Generate cars' });
  const wrapper = div({ className: 'controls' }, raceButton, resetButton, generateCarsButton);
  return wrapper;
};
