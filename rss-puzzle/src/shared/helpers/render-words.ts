import { roundSentences } from 'src/pages/game/game-page';
import { calculateSizes } from 'src/shared/helpers/calculate-sizes';
import type { Component } from 'src/shared/types/interfaces';
import { Card } from 'src/shared/ui/card';
import { textTag } from 'src/shared/components/tags';
import { getLocalStorageData } from 'src/shared/helpers/get-ls-data';

let totalWidth = 0;

export const resetTotalWidth = () => {
  totalWidth = 0;
};

const setBackground = (contantCard: Component, block: Component, sentenceNum: number) => {
  const roundData = getLocalStorageData('levelInfo');
  const roundImg = roundData.imageSrc;
  const height = 37;
  const margin = 9;

  const updateBackground = () => {
    contantCard.getNode().style.backgroundImage = `url(images/${roundImg})`;
    contantCard.getNode().style.backgroundClip = `content-box`;
    contantCard.getNode().style.backgroundSize = `${block.getNode().getBoundingClientRect().width}px 370px`;
    contantCard.getNode().style.backgroundPosition = `${-totalWidth}px -${sentenceNum * height}px`;
    totalWidth += contantCard.getNode().offsetWidth - margin;
  };

  updateBackground();
  window.addEventListener('resize', updateBackground);
};

const createCard = (guesedSentenceArray: string[], word: string) => {
  const contantCard = textTag('span', 'card__text', word);
  const sourceCard = Card(contantCard);

  if (guesedSentenceArray[0] === word) {
    contantCard.addClass('no-recess');
  } else if (guesedSentenceArray.at(-1) === word) {
    contantCard.addClass('no-concave');
  } else {
    contantCard.addClass('is-center');
  }

  return { sourceCard, contantCard };
};

export const renderWords = (block: Component, words: string[]) => {
  const sentenceNum = roundSentences.length;
  const totalLength = words.map((word) => (word ? word.length : 0)).reduce((a, b) => a + b, 0);
  const childrenQuantity = words.length;
  block.clear();

  words.forEach((text, index) => {
    if (!text) throw new Error('Expected string');

    const { sourceCard, contantCard } = createCard(words, text);
    sourceCard.getNode().dataset.order = index.toString();

    block.append(sourceCard);

    setTimeout(() => {
      calculateSizes(block, text, sourceCard, totalLength, childrenQuantity);
      setBackground(contantCard, block, sentenceNum);
    }, 0);

    window.addEventListener('resize', () => {
      calculateSizes(block, text, sourceCard, totalLength, childrenQuantity);
      resetTotalWidth();
    });
  });
};
