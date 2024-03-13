import { calculateSizes } from 'src/shared/helpers/calculate-sizes';
import type { Component } from 'src/shared/types/interfaces';
import { Card } from 'src/shared/ui/card';
import { Cell } from 'src/shared/ui/cell';

export const renderWords = (sourceBlock: Component, words: string[]) => {
  const totalLength = words.reduce((total, word) => total + word.length, 0);
  const childrenQuantity = words.length;

  sourceBlock.clear();

  words.forEach((card) => {
    const sourceCard = Card(card);
    const cell = Cell();

    cell.append(sourceCard);
    sourceBlock.append(cell);

    setTimeout(() => {
      calculateSizes(sourceBlock, card, sourceCard, totalLength, childrenQuantity);
    }, 0);

    window.addEventListener('resize', () => {
      calculateSizes(sourceBlock, card, sourceCard, totalLength, childrenQuantity);
    });
  });
};
