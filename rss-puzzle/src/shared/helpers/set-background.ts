import type { Component } from '../types/interfaces';
import { getLocalStorageData } from './get-ls-data';

export const setImage = (resultBlock: Component) => {
  const roundData = getLocalStorageData('levelInfo');
  const roundImg = roundData.imageSrc;
  resultBlock.getNode().style.backgroundImage = `url(images/${roundImg})`;
};
