import type { Component } from 'src/shared/types/interfaces';

let isBackgroundVisible = false;

export const checkBackgroundAfterContinue = (sourceBlock: Component) => {
  if (isBackgroundVisible) {
    const cardInSourceBlock = sourceBlock.children;
    cardInSourceBlock.map((item) => item.getNode().classList.remove('invisible'));
  }
};

export const handleBackground = (sourceBlock: Component, backgroundBtn: Component) => {
  const cardInSourceBlock = sourceBlock.children;

  isBackgroundVisible = !isBackgroundVisible;

  if (isBackgroundVisible) {
    backgroundBtn.getNode().classList.add('active');
    cardInSourceBlock.map((item) => item.getNode().classList.remove('invisible'));
  } else {
    backgroundBtn.getNode().classList.remove('active');
    cardInSourceBlock.map((item) => item.getNode().classList.add('invisible'));
  }
};
