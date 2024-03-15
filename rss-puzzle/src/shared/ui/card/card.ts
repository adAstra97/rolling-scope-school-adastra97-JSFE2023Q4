import { textTag } from 'src/shared/components/tags';
import './card.scss';

export const Card = (word: string) => {
  const card = textTag('span', 'card', word);
  card.setAttribute('draggable', 'true');
  return card;
};
