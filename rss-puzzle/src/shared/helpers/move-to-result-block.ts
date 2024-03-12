import type { Component } from 'src/shared/types/interfaces';

let isFirstElement = true;
let prevElement: HTMLElement;

export const moveToResultBlock = (cell: Component, sourceCard: Component, resultBlock: Component) => {
  cell.getNode().classList.remove('hidden');
  sourceCard.getNode().classList.add('none');

  const clickedCard = resultBlock.children.find(
    (child) => child.getNode().textContent === sourceCard.getNode().textContent,
  );

  if (!clickedCard) throw new Error('Expected value');

  const clickedCardEl = clickedCard.getNode();
  const resultBlockEl = resultBlock.getNode();

  if (isFirstElement) {
    resultBlockEl.prepend(clickedCardEl);
    isFirstElement = false;
  } else {
    resultBlockEl.insertBefore(clickedCardEl, prevElement.nextSibling);
  }

  prevElement = clickedCard.getNode();
  clickedCard.toggleClass('hidden');
};
