import { isInstanceOf } from 'src/shared/helpers/check-types';
import type { Component } from 'src/shared/types/interfaces';
import { resultSentence } from 'src/pages/game/game-page';
import { checkSentence } from 'src/shared/helpers/check-sentence';
import { removeColorHints } from 'src/shared/helpers/remove-color-hints';
import { moveToResultBlock } from '../move-to-result-block';
import { moveCardToSourceBlock } from '../move-to-source-block';

const updateSentence = (sentenceBlock: Component, continueBtn: Component, checkBtn: Component) => {
  const cards = [...sentenceBlock.getNode().children];
  resultSentence.length = 0;
  cards.forEach((card) => {
    const elemWithText = [...card.children].find((item) => item.className === 'card__text');
    if (elemWithText && elemWithText.textContent !== null) {
      resultSentence.push(elemWithText.textContent);
    }
  });

  checkSentence(resultSentence, continueBtn, checkBtn);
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

const handleSentenceDrop = (
  event: MouseEvent | TouchEvent,
  draggedElement: HTMLElement,
  sentenceBlock: Component,
  continueBtn: Component,
  checkBtn: Component,
) => {
  if (event && isInstanceOf(event.target, HTMLElement)) {
    const targetElement = event.target.closest('.card');

    if (targetElement) {
      insertCardInSentence(event, draggedElement, targetElement, sentenceBlock);
    } else {
      moveToResultBlock(draggedElement, sentenceBlock, continueBtn, checkBtn);
    }
  }
};

const handleDrop = (
  event: MouseEvent,
  draggedElement: HTMLElement,
  parentDraggedElement: HTMLElement | null,
  sentenceBlock: Component,
  sourceBlock: Component,
  continueBtn: Component,
  checkBtn: Component,
) => {
  if (event && isInstanceOf(event.target, HTMLElement)) {
    if (event.target.closest('.game-page__source') && parentDraggedElement?.className === 'cell') {
      return;
    }

    if (event.target.closest('.game-page__sentence')) {
      handleSentenceDrop(event, draggedElement, sentenceBlock, continueBtn, checkBtn);
    } else if (event.target.closest('.game-page__source')) {
      moveCardToSourceBlock(draggedElement, sourceBlock, continueBtn, checkBtn);
    }
  }
};

export const handleDragDrop = (
  resultBlock: Component,
  sentenceBlock: Component,
  sourceBlock: Component,
  continueBtn: Component,
  checkBtn: Component,
) => {
  let draggedElement: EventTarget | null = null;
  let parentDraggedElement: HTMLElement | null = null;

  const onDragStart = (event: DragEvent | TouchEvent) => {
    if (event && isInstanceOf(event.target, HTMLElement) && event.target.closest('.card')) {
      draggedElement = event.target.closest('.card');
      removeColorHints(resultBlock);

      if (draggedElement && isInstanceOf(draggedElement, HTMLElement)) {
        parentDraggedElement = draggedElement.parentElement;
      }
      document.body.style.overflow = 'hidden';
    }
  };

  const onDrop = (event: MouseEvent) => {
    if (!draggedElement || !isInstanceOf(draggedElement, HTMLElement)) return;

    event.preventDefault();

    if (event && isInstanceOf(event.target, HTMLElement)) {
      handleDrop(event, draggedElement, parentDraggedElement, sentenceBlock, sourceBlock, continueBtn, checkBtn);
    }

    updateSentence(sentenceBlock, continueBtn, checkBtn);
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

    if (dropTarget?.className === 'cell' && parentDraggedElement?.className === 'cell') {
      return;
    }

    if (dropTarget?.className === 'game-page__sentence') {
      moveToResultBlock(draggedElement, sentenceBlock, continueBtn, checkBtn);
    } else if (dropTarget?.className === 'game-page__source' || dropTarget?.className === 'cell') {
      moveCardToSourceBlock(draggedElement, sourceBlock, continueBtn, checkBtn);
    } else if (dropTarget?.className === 'card' && dropTarget?.parentElement?.className === 'game-page__sentence') {
      insertCardInSentence(event, draggedElement, dropTarget, sentenceBlock);
    }

    updateSentence(sentenceBlock, continueBtn, checkBtn);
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
