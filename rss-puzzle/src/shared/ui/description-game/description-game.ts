import { wrapTag, textTag, titleTag } from 'src/shared/components/tags';
import './description-game.scss';

export const Description = () => {
  const h1 = titleTag('h1', 'start-page__title', 'English Puzzle');
  const p = textTag(
    'p',
    'start-page__text',
    'Click on words, collect sentences. Words can be dragged and dropped. Use the hints in the menu if difficulties arise. Learn English and have fun',
  );

  return wrapTag('div', 'start-page__description', h1, p);
};
