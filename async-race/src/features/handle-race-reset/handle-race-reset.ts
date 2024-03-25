import { stopEngine } from 'src/shared/api/api';
import { animationStores } from 'src/shared/helpers/start-animation';
import type { BaseComponent } from 'src/shared/types/interfaces';

const setEngineState = (controlEngineButtons: BaseComponent) => {
  const [startEngineBtn, stopEngineBtn] = controlEngineButtons.getChildren();
  startEngineBtn.getNode().removeAttribute('disabled');
  stopEngineBtn.getNode().setAttribute('disabled', 'true');
};

const setDisabledButtons = (controlsBlock: BaseComponent) => {
  const [raceButton, resetButton, generateCarsButton, winnerText] = controlsBlock.getChildren();
  winnerText.removeClass('visible');
  raceButton.getNode().removeAttribute('disabled');
  generateCarsButton.getNode().removeAttribute('disabled');
  resetButton.getNode().setAttribute('disabled', 'true');
};

const initialPosition = 55;

export const handleRaceReset = (garageBlock: BaseComponent, controlsBlock: BaseComponent) => {
  const carsInRace = garageBlock.getChildren();

  const promises = carsInRace.map(
    (carBlock: BaseComponent) =>
      new Promise<{ controlEngineButtons: BaseComponent; controlsBlock: BaseComponent }>((resolve) => {
        const [, controlEngineButtons] = carBlock.getChildren();
        const carId = carBlock.getNode().dataset.id;
        const selectingCarImage = carBlock.getNode().querySelector('svg');

        if (carId && selectingCarImage) {
          stopEngine(carId)
            .then(() => {
              if (animationStores.has(carId)) {
                cancelAnimationFrame(animationStores.get(carId).animationId);
                animationStores.delete(carId);
              }
            })
            .then(() => {
              selectingCarImage.style.left = `${initialPosition}px`;
              resolve({ controlEngineButtons, controlsBlock });
            });
        }
      }),
  );

  Promise.all(promises).then((results: { controlEngineButtons: BaseComponent; controlsBlock: BaseComponent }[]) => {
    results.forEach((result) => {
      setDisabledButtons(result.controlsBlock);
      setEngineState(result.controlEngineButtons);
    });
  });
};
