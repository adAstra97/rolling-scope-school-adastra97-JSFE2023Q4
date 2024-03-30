import { isInstanceOf } from 'src/shared/helpers/check-types';
import type { Component } from 'src/shared/types/interfaces';
import { resultSentence } from 'src/pages/game/game-page';
import { removeColorHints } from 'src/shared/helpers/remove-color-hints';
import { moveToResultBlock } from 'src/features/move-to-result-block';
import { moveCardToSourceBlock } from 'src/features/move-to-source-block';

const updateSentence = (sentenceBlock: Component) => {
  const cards = [...sentenceBlock.getNode().children];
  resultSentence.length = 0;

  cards.forEach((card) => {
    const elemWithText = card.children[0];
    if (elemWithText && elemWithText.textContent !== null) {
      resultSentence.push(elemWithText.textContent);
    }
  });
};

const insertCardInSentence = (
  event: MouseEvent | TouchEvent,
  draggedElement: HTMLElement,
  targetElement: Element,
  sentenceBlock: Component,
) => {
  const targetRect = targetElement.getBoundingClientRect();
  let cursorX: number;

  if (event instanceof MouseEvent) {
    cursorX = event.clientX;
  } else if (event instanceof TouchEvent) {
    cursorX = event.changedTouches[0].clientX;
  } else {
    return;
  }

  const targetCenterX = targetRect.left + targetRect.width / 2;

  if (cursorX < targetCenterX) {
    sentenceBlock.getNode().insertBefore(draggedElement, targetElement);
  } else {
    sentenceBlock.getNode().insertBefore(draggedElement, targetElement.nextSibling);
  }
};

const handleSentenceDrop = (event: MouseEvent | TouchEvent, draggedElement: HTMLElement, sentenceBlock: Component) => {
  if (event && isInstanceOf(event.target, HTMLElement)) {
    const targetElement = event.target.closest('.card');

    if (targetElement) {
      insertCardInSentence(event, draggedElement, targetElement, sentenceBlock);
    } else {
      moveToResultBlock(draggedElement, sentenceBlock);
    }
  }
};

const handleDrop = (
  event: MouseEvent,
  draggedElement: HTMLElement,
  sentenceBlock: Component,
  sourceBlock: Component,
) => {
  if (event && isInstanceOf(event.target, HTMLElement)) {
    if (event.target.closest('.game-page__sentence')) {
      handleSentenceDrop(event, draggedElement, sentenceBlock);
    } else if (event.target.closest('.game-page__source')) {
      moveCardToSourceBlock(draggedElement, sourceBlock);
    }
  }
};

export const handleDragDrop = (resultBlock: Component, sentenceBlock: Component, sourceBlock: Component) => {
  let draggedElement: HTMLElement | null = null;
  let parentDraggedElement: HTMLElement | null = null;

  const onDragStart = (event: DragEvent | TouchEvent) => {
    if (event && isInstanceOf(event.target, HTMLElement) && event.target.closest('.card')) {
      draggedElement = event.target.closest('.card');
      removeColorHints(resultBlock);

      if (draggedElement && isInstanceOf(draggedElement, HTMLElement)) {
        parentDraggedElement = draggedElement.parentElement;
        draggedElement.style.zIndex = '10';
      }

      document.body.style.overflow = 'hidden';
    }
  };

  const onDrop = (event: MouseEvent) => {
    if (!draggedElement || !isInstanceOf(draggedElement, HTMLElement)) return;

    event.preventDefault();

    if (event && isInstanceOf(event.target, HTMLElement)) {
      handleDrop(event, draggedElement, sentenceBlock, sourceBlock);
    }

    updateSentence(sentenceBlock);
    draggedElement = null;
    document.body.style.overflow = 'auto';
  };

  const onDragOver = (event: DragEvent) => {
    if (draggedElement) {
      event.preventDefault();
    }
  };

  const onTouchMove = (event: TouchEvent) => {
    if (draggedElement && isInstanceOf(draggedElement, HTMLElement)) {
      event.preventDefault();

      const touch = event.touches[0];

      draggedElement.style.position = 'absolute';
      draggedElement.style.left = `${touch.clientX - draggedElement.offsetWidth / 2}px`;
      draggedElement.style.top = `${touch.clientY - draggedElement.offsetHeight / 2}px`;
    }
  };

  const onTouchEnd = (event: TouchEvent) => {
    if (!draggedElement || !isInstanceOf(draggedElement, HTMLElement)) return;
    draggedElement.style.position = 'static';
    draggedElement.style.left = '';
    draggedElement.style.top = '';

    const dropTarget = document.elementFromPoint(event.changedTouches[0].clientX, event.changedTouches[0].clientY);
    const parentCard = dropTarget?.closest('.card');

    if (dropTarget?.className === 'game-page__sentence') {
      moveToResultBlock(draggedElement, sentenceBlock);
    } else if (dropTarget?.closest('.game-page__source') && parentDraggedElement?.className !== 'game-page__source') {
      moveCardToSourceBlock(draggedElement, sourceBlock);
    } else if (parentCard && parentCard.parentElement?.className === 'game-page__sentence') {
      insertCardInSentence(event, draggedElement, parentCard, sentenceBlock);
    }

    updateSentence(sentenceBlock);
    draggedElement = null;
    document.body.style.overflow = 'auto';
  };

  document.ondragstart = onDragStart;
  sourceBlock.getNode().ondragover = onDragOver;
  sentenceBlock.getNode().ondragover = onDragOver;
  sourceBlock.getNode().ondrop = onDrop;
  sentenceBlock.getNode().ondrop = onDrop;

  document.ontouchstart = onDragStart;
  document.addEventListener('touchmove', onTouchMove, { passive: false });
  document.ontouchend = onTouchEnd;
};
