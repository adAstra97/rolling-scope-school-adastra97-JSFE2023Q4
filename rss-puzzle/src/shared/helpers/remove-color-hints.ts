import type { Component } from 'src/shared/types/interfaces';

export const removeColorHints = (resultBlock: Component) => {
  const checkedSentence = [...resultBlock.getNode().children];
  const lastSentence = [...checkedSentence.at(-1)!.children];
  lastSentence.forEach((word) => {
    word.classList.remove('incorrect');
    word.classList.remove('correct');
  });
};
