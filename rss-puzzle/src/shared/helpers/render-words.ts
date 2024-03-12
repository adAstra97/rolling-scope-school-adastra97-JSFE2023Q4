import type { Component } from 'src/shared/types/interfaces';
import { Card } from 'src/shared/ui/card';
import { Cell } from '../ui/cell';
import { moveToResultBlock } from './move-to-result-block';
import { moveCardToSourceBlock } from './move-to-source-block';

export const renderWords = (resultBlock: Component, sourceBlock: Component, words: string[]) => {
  words.forEach((card) => {
    const sourceCard = Card(card);
    const resultCard = Card(card);
    const cell = Cell();
    resultCard.getNode().classList.add('hidden');

    resultBlock.append(resultCard);
    sourceBlock.append(sourceCard);
    sourceBlock.append(cell);

    sourceCard.addListener('click', () => moveToResultBlock(cell, sourceCard, resultBlock));
    resultCard.addListener('click', () => moveCardToSourceBlock(resultCard, sourceBlock));
  });
};
