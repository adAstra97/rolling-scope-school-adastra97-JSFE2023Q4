import { calculateSizes } from 'src/shared/helpers/calculate-sizes';
import type { Component } from 'src/shared/types/interfaces';
import { Card } from 'src/shared/ui/card';
import { Cell } from 'src/shared/ui/cell';
import type { Sentence } from '../types/types';

export const renderWords = (block: Component, words: Sentence) => {
  const totalLength = words.map((word) => (word ? word.length : 0)).reduce((a, b) => a + b, 0);
  const childrenQuantity = words.length;
  block.clear();

  words.forEach((card) => {
    if (!card) throw new Error('Expected string');

    const sourceCard = Card(card);

    if (block.getNode().className === 'game-page__source') {
      const cell = Cell();
      cell.append(sourceCard);
      block.append(cell);
    } else {
      block.append(sourceCard);
    }

    setTimeout(() => {
      calculateSizes(block, card, sourceCard, totalLength, childrenQuantity);
    }, 0);

    window.addEventListener('resize', () => {
      calculateSizes(block, card, sourceCard, totalLength, childrenQuantity);
    });
  });
};
