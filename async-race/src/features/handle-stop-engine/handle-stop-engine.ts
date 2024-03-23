import { stopEngine } from 'src/shared/api/api';
import { isInstanceOf } from 'src/shared/helpers/check-type';
import { animationStores } from 'src/shared/helpers/start-animation';

const setDisabledState = (target: EventTarget) => {
  if (isInstanceOf(target, HTMLElement)) {
    const stopButton = target.closest('.stop-move');
    const startButton = stopButton?.previousElementSibling;
    stopButton?.setAttribute('disabled', 'true');
    startButton?.removeAttribute('disabled');
  }
};

export const handleStopEngine = (event: Event) => {
  const { target } = event;

  if (isInstanceOf(target, HTMLElement) && target.closest('.stop-move')) {
    const selectingCar = target.closest('.garage__car');
    const selectingCarImage = selectingCar?.querySelector('svg');

    if (isInstanceOf(selectingCar, HTMLElement) && selectingCarImage) {
      const carId = selectingCar.dataset.id;

      if (carId) {
        stopEngine(carId).then(() => {
          const initialPosition = 55;

          if (animationStores.has(carId)) {
            cancelAnimationFrame(animationStores.get(carId).animationId);
            animationStores.delete(carId);
          }

          selectingCarImage.style.left = `${initialPosition}px`;
          setDisabledState(target);
        });
      }
    }
  }
};
