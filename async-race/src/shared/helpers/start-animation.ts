import type { Engine } from '../types/interfaces';

export const animationStores = new Map();

export const startAnimation = ({ distance, velocity }: Engine, selectingCarImage: SVGSVGElement, carId: string) => {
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
      animationStores.get(carId).animationId = requestAnimationFrame(animateCar);
    }
  }

  animationStores.set(carId, { animationId: requestAnimationFrame(animateCar) });
  return animationStores.get(carId).animationId;
};
