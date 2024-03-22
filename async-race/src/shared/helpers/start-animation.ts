import type { Engine } from '../types/interfaces';

export const animationStore = {
  animationId: null as number | null,
};

export const startAnimation = ({ distance, velocity }: Engine, selectingCarImage: SVGSVGElement) => {
  const timeInSeconds = distance / velocity;
  let startTime: number | null = null;
  const carWidth = 128;
  const indent = 105;
  const initialPosition = selectingCarImage.getBoundingClientRect().left;

  function animateCar(timestamp: number) {
    if (!startTime) {
      startTime = timestamp;
    }

    if (!selectingCarImage) throw new Error('Incorrect image for animation');

    const elapsed = timestamp - startTime;
    const position = initialPosition + (elapsed / timeInSeconds) * (window.innerWidth - carWidth - indent);
    selectingCarImage.style.left = `${position}px`;

    if (elapsed < timeInSeconds) {
      animationStore.animationId = requestAnimationFrame(animateCar);
    }
  }

  animationStore.animationId = requestAnimationFrame(animateCar);
  return animationStore.animationId;
};
