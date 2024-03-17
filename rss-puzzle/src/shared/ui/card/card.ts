import { wrapTag } from 'src/shared/components/tags';
import './card.scss';
import type { Component } from 'src/shared/types/interfaces';

export const Card = (content: Component) => {
  const card = wrapTag('div', 'card invisible', content);
  card.setAttribute('draggable', 'true');
  return card;
};
