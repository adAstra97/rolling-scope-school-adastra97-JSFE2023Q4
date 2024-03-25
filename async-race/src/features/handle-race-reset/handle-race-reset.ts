import { stopEngine } from 'src/shared/api/api';
import { animationStores } from 'src/shared/helpers/start-animation';
import type { BaseComponent } from 'src/shared/types/interfaces';

interface ComponentsBlock {
  topCarBlock: BaseComponent;
  controlEngineButtons: BaseComponent;
  wrapperManagement: BaseComponent;
  paginationBlock: BaseComponent;
}

const setEngineState = (controlEngineButtons: BaseComponent) => {
  const [startEngineBtn, stopEngineBtn] = controlEngineButtons.getChildren();
  startEngineBtn.getNode().removeAttribute('disabled');
  stopEngineBtn.getNode().setAttribute('disabled', 'true');
};

const setDisabledButtons = (
  wrapperManagement: BaseComponent,
  paginationBlock: BaseComponent,
  topCarBlock: BaseComponent,
) => {
  const [createCarBlock, , controlsBlock] = wrapperManagement.getChildren();
  const [raceButton, resetButton, generateCarsButton, winnerText] = controlsBlock.getChildren();
  topCarBlock.removeClass('disabled');
  paginationBlock.removeClass('disabled');
  createCarBlock.removeClass('disabled');
  winnerText.removeClass('visible');
  raceButton.getNode().removeAttribute('disabled');
  generateCarsButton.getNode().removeAttribute('disabled');
  resetButton.getNode().setAttribute('disabled', 'true');
};

const initialPosition = 55;

export const handleRaceReset = (
  garageBlock: BaseComponent,
  wrapperManagement: BaseComponent,
  paginationBlock: BaseComponent,
) => {
  const carsInRace = garageBlock.getChildren();
  const promises = carsInRace.map(
    (carBlock: BaseComponent) =>
      new Promise<ComponentsBlock>((resolve) => {
        const [topCarBlock, controlEngineButtons] = carBlock.getChildren();
        const carId = carBlock.getNode().dataset.id;
        const selectingCarImage = carBlock.getNode().querySelector('svg');

        if (!carId || !selectingCarImage) return;

        stopEngine(carId)
          .then(() => {
            if (animationStores.has(carId)) {
              cancelAnimationFrame(animationStores.get(carId).animationId);
              animationStores.delete(carId);
            }
          })
          .then(() => {
            selectingCarImage.style.left = `${initialPosition}px`;
            resolve({ topCarBlock, controlEngineButtons, wrapperManagement, paginationBlock });
          });
      }),
  );

  Promise.all(promises).then((results: ComponentsBlock[]) => {
    results.forEach((result) => {
      setDisabledButtons(result.wrapperManagement, result.paginationBlock, result.topCarBlock);
      setEngineState(result.controlEngineButtons);
    });
  });
};
