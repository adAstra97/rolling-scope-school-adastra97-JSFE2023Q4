import type { Component } from '../types/interfaces';
import { isInstanceOf } from './check-types';

export const setZIndex = (block: Component) => {
  if (!block) {
    return;
  }
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.type === 'childList') {
        const children = [...block.getNode().children];
        const lastChildIndex = children.length - 1;
        children.forEach((child, index) => {
          if (isInstanceOf(child, HTMLElement)) {
            child.style.zIndex = `${lastChildIndex - index}`;
          }
        });
      }
    });
  });

  observer.observe(block.getNode(), { childList: true });
};
