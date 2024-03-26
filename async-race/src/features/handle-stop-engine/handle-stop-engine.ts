import { stopEngine } from 'src/shared/api/api';
import { isInstanceOf } from 'src/shared/helpers/check-type';
import { animationStores } from 'src/shared/helpers/start-animation';
import type { BaseComponent } from 'src/shared/types/interfaces';

const setDisabledState = (target: EventTarget) => {
  if (isInstanceOf(target, HTMLElement)) {
    const stopButton = target.closest('.stop-move');
    const startButton = stopButton?.previousElementSibling;
    stopButton?.setAttribute('disabled', 'true');
    startButton?.removeAttribute('disabled');
  }
};

const activeButtons = (
  currentTarget: EventTarget | null,
  carManagement: BaseComponent,
  paginationBlock: BaseComponent,
) => {
  if (!isInstanceOf(currentTarget, HTMLElement)) throw new Error('Invalid current target');

  if (
    currentTarget.querySelectorAll('.stop-move[disabled]').length === currentTarget.children.length &&
    currentTarget.querySelectorAll('.start-move[disabled=false]').length === 0
  ) {
    const topBlocks = [...currentTarget.querySelectorAll('.garage__car_top')];
    const [createCarBlock, , controlsBlock] = carManagement.getChildren();
    const [raceButton, , generateCarsButton] = controlsBlock.getChildren();
    topBlocks.forEach((topBlock) => topBlock.classList.remove('disabled'));
    carManagement.removeClass('disabled');
    createCarBlock.removeClass('disabled');
    raceButton.getNode().removeAttribute('disabled');
    generateCarsButton.getNode().removeAttribute('disabled');
    paginationBlock.removeClass('disabled');
  }
};

export const handleStopEngine = (event: Event, carManagement: BaseComponent, paginationBlock: BaseComponent) => {
  const { target, currentTarget } = event;

  if (isInstanceOf(target, HTMLElement) && target.closest('.stop-move')) {
    const selectingCar = target.closest('.garage__car');
    const selectingCarImage = selectingCar?.querySelector('svg');

    if (!isInstanceOf(selectingCar, HTMLElement) || !selectingCarImage) throw new Error('Invalid value');
    const carId = selectingCar.dataset.id;

    if (!carId) throw new Error('Invalid id value');
    stopEngine(carId).then(() => {
      const initialPosition = 55;

      if (animationStores.has(carId)) {
        cancelAnimationFrame(animationStores.get(carId).animationId);
        animationStores.delete(carId);
      }

      selectingCarImage.style.left = `${initialPosition}px`;
      setDisabledState(target);
      activeButtons(currentTarget, carManagement, paginationBlock);
    });
  }
};
