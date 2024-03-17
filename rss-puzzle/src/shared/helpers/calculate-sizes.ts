import type { Component } from '../types/interfaces';

const GAP = 2;
const BORDER = 1;
const MARGIN = -10;

export const calculateSizes = (
  source: Component,
  text: string,
  cell: Component,
  totalLength: number,
  childrenNum: number,
) => {
  const blockWidth = source.getNode().offsetWidth;
  const emptySize = blockWidth - BORDER * childrenNum - GAP * (childrenNum - 1) - (MARGIN * childrenNum - 1);

  const oneLetterSize = emptySize / totalLength;
  const wordWidth = oneLetterSize * text.length;

  cell.getNode().style.width = `${wordWidth}px`;
  cell.getNode().style.maxWidth = `${wordWidth}px`;
};
