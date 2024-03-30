import type { Component } from 'src/shared/types/interfaces';

const GAP = 2;
const BORDER = 2;
const MARGIN = -10;

export const calculateSizes = (
  source: Component,
  text: string,
  card: Component,
  totalLength: number,
  childrenNum: number,
) => {
  const blockWidth = source.getNode().offsetWidth;
  const emptySize = blockWidth - BORDER - GAP * (childrenNum - 1) - (MARGIN * childrenNum - 1);

  const oneLetterSize = emptySize / totalLength;
  const wordWidth = oneLetterSize * text.length;

  card.getNode().style.width = `${wordWidth}px`;
  card.getNode().style.maxWidth = `${wordWidth}px`;
};
