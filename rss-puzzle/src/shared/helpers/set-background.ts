import type { Component } from '../types/interfaces';
import { getLocalStorageData } from './get-ls-data';

export const setBackground = (resultBlock: Component) => {
  const roundData = getLocalStorageData('levelInfo');
  const roundImg = roundData.imageSrc;
  resultBlock.getNode().style.backgroundImage = `url(images/${roundImg})`;
  resultBlock.getNode().style.backgroundSize = `100% 100%`;
  resultBlock.getNode().style.backgroundRepeat = `no-repeat`;
};
