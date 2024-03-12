import type { Component } from '../types/interfaces';

export const moveCardToSourceBlock = (resultCard: Component, sourceBlock: Component) => {
  if (!resultCard.getNode().classList.contains('hidden')) {
    resultCard.toggleClass('hidden');

    const clickedCard = sourceBlock.children.find(
      (child) => child.getNode().textContent === resultCard.getNode().textContent,
    );

    if (!clickedCard) throw new Error('Expected value');

    const cellAfterClickedCard = clickedCard.getNode().nextElementSibling;
    const firstHiddenCard = sourceBlock.children.find((child) => child.getNode().className === 'card none');

    if (!firstHiddenCard || !cellAfterClickedCard) throw new Error('Expected value');

    sourceBlock.getNode().insertBefore(cellAfterClickedCard, firstHiddenCard.getNode());
    sourceBlock.getNode().insertBefore(clickedCard.getNode(), cellAfterClickedCard);

    clickedCard.toggleClass('none');
    cellAfterClickedCard.classList.add('hidden');
  }
};
