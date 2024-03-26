import { startEngine, switchToDriveMode } from 'src/shared/api/api';
import { isInstanceOf } from 'src/shared/helpers/check-type';
import { startAnimation, animationStores } from 'src/shared/helpers/start-animation';
import type { BaseComponent, Engine } from 'src/shared/types/interfaces';

const setDisabledState = (target: EventTarget) => {
  if (isInstanceOf(target, HTMLElement)) {
    const startButton = target.closest('.start-move');
    const stopButton = startButton?.nextElementSibling;
    startButton?.setAttribute('disabled', 'true');
    stopButton?.removeAttribute('disabled');
  }
};

const inactiveButton = (
  currentTarget: EventTarget | null,
  carManagement: BaseComponent,
  paginationBlock: BaseComponent,
) => {
  if (!isInstanceOf(currentTarget, HTMLElement)) throw new Error('Invalid current target');

  carManagement.addClass('disabled');
  paginationBlock.addClass('disabled');

  const topBlocks = [...currentTarget.querySelectorAll('.garage__car_top')];
  topBlocks.forEach((topBlock) => topBlock.classList.add('disabled'));
};

export const handleStartEngine = (event: Event, carManagement: BaseComponent, paginationBlock: BaseComponent) => {
  const { target, currentTarget } = event;

  if (isInstanceOf(target, HTMLElement) && target.closest('.start-move')) {
    const startButton = target.closest('.start-move');
    startButton?.setAttribute('disabled', 'true');

    inactiveButton(currentTarget, carManagement, paginationBlock);

    const selectingCar = target.closest('.garage__car');
    const finishFlagImage = selectingCar?.querySelector('.finish') as HTMLImageElement;
    const selectingCarImage = selectingCar?.querySelector('svg');

    if (!isInstanceOf(selectingCar, HTMLElement) || !selectingCarImage) throw new Error('Invalid value');

    const carId = selectingCar.dataset.id;

    if (!carId) throw new Error('Invalid id value');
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
};
