import { startEngine, switchToDriveMode } from 'src/shared/api/api';
import { isInstanceOf } from 'src/shared/helpers/check-type';
import { startAnimation, animationStores } from 'src/shared/helpers/start-animation';
import type { Engine } from 'src/shared/types/interfaces';

const setDisabledState = (target: EventTarget) => {
  if (isInstanceOf(target, HTMLElement)) {
    const startButton = target.closest('.start-move');
    const stopButton = startButton?.nextElementSibling;
    startButton?.setAttribute('disabled', 'true');
    stopButton?.removeAttribute('disabled');
  }
};

export const handleStartEngine = (event: Event) => {
  const { target } = event;

  if (isInstanceOf(target, HTMLElement) && target.closest('.start-move')) {
    const startButton = target.closest('.start-move');
    startButton?.setAttribute('disabled', 'true');

    const selectingCar = target.closest('.garage__car');
    const finishFlagImage = selectingCar?.querySelector('.finish') as HTMLImageElement;
    const selectingCarImage = selectingCar?.querySelector('svg');

    if (isInstanceOf(selectingCar, HTMLElement) && selectingCarImage) {
      const carId = selectingCar.dataset.id;

      if (carId) {
        startEngine(carId).then(({ distance, velocity }: Engine) => {
          const timeInSeconds = distance / velocity;
          startAnimation(timeInSeconds, selectingCarImage, finishFlagImage, carId);
          setDisabledState(target);
          switchToDriveMode(carId).catch((error) => {
            if (error.message === 'Ошибка 500 при выполнении запроса switchToDriveMode') {
              if (animationStores.has(carId)) {
                cancelAnimationFrame(animationStores.get(carId).animationId);
                animationStores.delete(carId);
              }
            }
          });
        });
      }
    }
  }
};
