import { roundSentences } from 'src/pages/game/game-page';
import { calculateSizes } from 'src/shared/helpers/calculate-sizes';
import type { Component } from 'src/shared/types/interfaces';
import { Card } from 'src/shared/ui/card';
import { textTag } from '../components/tags';
import { getLocalStorageData } from './get-ls-data';

let totalWidth = 0;

export const resetTotalWidth = () => {
  totalWidth = 0;
};

const setBackground = (contantCard: Component, block: Component, sentenceNum: number, childrenQuantity: number) => {
  const roundData = getLocalStorageData('levelInfo');
  const roundImg = roundData.imageSrc;
  const height = 37;
  const gap = 3;
  const margin = 10;

  contantCard.getNode().style.backgroundImage = `url(images/${roundImg})`;
  contantCard.getNode().style.backgroundClip = `content-box`;

  contantCard.getNode().style.backgroundSize = `${block.getNode().offsetWidth - childrenQuantity * gap}px 370px`;

  contantCard.getNode().style.backgroundPosition = `${-totalWidth}px -${sentenceNum * height}px`;
  totalWidth += contantCard.getNode().clientWidth - margin;
};

const createCard = (guesedSentenceArray: string[], word: string) => {
  const contantCard = textTag('span', 'card__text', word);
  const sourceCard = Card(contantCard);

  if (guesedSentenceArray[0] === word) {
    contantCard.getNode().classList.add('no-recess');
  } else if (guesedSentenceArray.at(-1) === word) {
    contantCard.getNode().classList.add('no-concave');
  } else {
    contantCard.getNode().classList.add('is-center');
  }

  return { sourceCard, contantCard };
};

export const renderWords = (block: Component, words: string[]) => {
  const sentenceNum = roundSentences.length;
  const totalLength = words.map((word) => (word ? word.length : 0)).reduce((a, b) => a + b, 0);
  const childrenQuantity = words.length;
  block.clear();

  words.forEach((card) => {
    if (!card) throw new Error('Expected string');

    const { sourceCard, contantCard } = createCard(words, card);

    block.append(sourceCard);

    setTimeout(() => {
      calculateSizes(block, card, sourceCard, totalLength, childrenQuantity);
      setBackground(contantCard, block, sentenceNum, childrenQuantity);
    }, 0);

    window.addEventListener('resize', () => {
      calculateSizes(block, card, sourceCard, totalLength, childrenQuantity);
      resetTotalWidth();
    });
  });
};
