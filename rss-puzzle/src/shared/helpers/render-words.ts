import { calculateSizes } from 'src/shared/helpers/calculate-sizes';
import type { Component } from 'src/shared/types/interfaces';
import { Card } from 'src/shared/ui/card';
import { Cell } from 'src/shared/ui/cell';
import { wrapTag } from '../components/tags';
import { getLocalStorageData } from './get-ls-data';

export const renderWords = (block: Component, words: string[]) => {
  const guesedSentence = getLocalStorageData('sentence');
  if (typeof guesedSentence.textExample !== 'string') throw new Error('Incorrect value');
  const guesedSentenceArray = guesedSentence.textExample.split(' ');
  const totalLength = words.map((word) => (word ? word.length : 0)).reduce((a, b) => a + b, 0);
  const childrenQuantity = words.length;
  block.clear();

  words.forEach((card) => {
    if (!card) throw new Error('Expected string');

    const concavePart = wrapTag('div', 'card__concave');
    const recessPart = wrapTag('div', 'card__recess');
    const sourceCard = Card(card, concavePart, recessPart);

    if (guesedSentenceArray[0] === card) {
      recessPart.getNode().classList.add('no-recess');
    }

    if (guesedSentenceArray.at(-1) === card) {
      concavePart.getNode().classList.add('no-concave');
    }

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
