import type { Component } from 'src/shared/types/interfaces';

export const mixWords = (sourceBlock: Component) => {
  const blocks = Array.prototype.slice.call(sourceBlock.getNode().children);
  const shuffledBlocks = blocks.sort(() => 0.5 - Math.random());

  while (sourceBlock.getNode().firstChild) {
    sourceBlock.getNode().firstChild?.remove();
  }

  shuffledBlocks.forEach((block) => sourceBlock.getNode().append(block));
};
