import type { Component } from 'src/shared/types/interfaces';
import { Card } from 'src/shared/ui/card';

let isFirstElement = true;
let prevElement: HTMLElement;

export const renderWords = (resultBlock: Component, sourceBlock: Component, words: string[]) => {
  words.forEach((card) => {
    const wordCard = Card(card);
    const hiddenCard = Card(card);
    hiddenCard.getNode().classList.add('hidden');

    resultBlock.append(hiddenCard);
    sourceBlock.append(wordCard);

    const moveCard = () => {
      wordCard.getNode().classList.add('hidden');
      const clickedCard = resultBlock.children.find(
        (child) => child.getNode().textContent === wordCard.getNode().textContent,
      );

      if (!clickedCard) throw new Error('Expected value');

      if (isFirstElement) {
        resultBlock.getNode().prepend(clickedCard.getNode());
        isFirstElement = false;
      } else {
        resultBlock.getNode().insertBefore(clickedCard!.getNode(), prevElement.nextSibling);
      }

      prevElement = clickedCard!.getNode();
      clickedCard.toggleClass('hidden');

      wordCard.removeListener('click', moveCard);
    };

    wordCard.addListener('click', moveCard);
  });
};
