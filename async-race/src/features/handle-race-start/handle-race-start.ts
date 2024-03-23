import { startEngine, switchToDriveMode } from 'src/shared/api/api';
import { animationStores, startAnimation } from 'src/shared/helpers/start-animation';
import type { BaseComponent, Engine } from 'src/shared/types/interfaces';

const setEngineState = (controlEngineButtons: BaseComponent) => {
  const [startEngineBtn, stopEngineBtn] = controlEngineButtons.getChildren();
  startEngineBtn.getNode().setAttribute('disabled', 'true');
  stopEngineBtn.getNode().removeAttribute('disabled');
};

const setDisabledButtons = (controlsBlock: BaseComponent) => {
  const [raceButton, resetButton, generateCarsButton] = controlsBlock.getChildren();
  raceButton.getNode().setAttribute('disabled', 'true');
  generateCarsButton.getNode().setAttribute('disabled', 'true');
  resetButton.getNode().removeAttribute('disabled');
};

export const handleRaceStart = (garageBlock: BaseComponent, controlsBlock: BaseComponent) => {
  const carsInRace = garageBlock.getChildren();
  setDisabledButtons(controlsBlock);

  carsInRace.forEach((carBlock: BaseComponent) => {
    const [, controlEngineButtons] = carBlock.getChildren();
    const carId = carBlock.getNode().dataset.id;
    const selectingCarImage = carBlock.getNode().querySelector('svg');

    if (carId && selectingCarImage) {
      startEngine(carId).then((data: Engine) => {
        startAnimation(data, selectingCarImage, carId);
        setEngineState(controlEngineButtons);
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
  });
};
