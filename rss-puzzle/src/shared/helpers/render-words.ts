import type { Component } from 'src/shared/types/interfaces';
import { Card } from 'src/shared/ui/card';

export const renderWords = (resultBlock: Component, sourceBlock: Component, words: string[]) => {
  words.forEach((word) => {
    const wordCard = Card(word);
    sourceBlock.append(wordCard);

    const moveCard = () => {
      resultBlock.append(wordCard);
      wordCard.removeListener('click', moveCard);
    };

    wordCard.addListener('click', moveCard);
  });
};
