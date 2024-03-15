import type { Component } from 'src/shared/types/interfaces';
import { textTag, wrapTag } from 'src/shared/components/tags';

import './card.scss';

export const Card = (word: string, concavePart: Component, recessPart: Component) => {
  const textPart = textTag('span', 'card__text', word);
  const card = wrapTag('div', 'card', recessPart, textPart, concavePart);
  card.setAttribute('draggable', 'true');
  return card;
};
