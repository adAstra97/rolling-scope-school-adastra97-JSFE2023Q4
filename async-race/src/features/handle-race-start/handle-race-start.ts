import { createWinner, getCar, getWinner, startEngine, switchToDriveMode, updateWinner } from 'src/shared/api/api';
import { animationStores, startAnimation } from 'src/shared/helpers/start-animation';
import type { BaseComponent, Engine, WinnerCar, WinnerData } from 'src/shared/types/interfaces';

const setEngineState = (controlEngineButtons: BaseComponent) => {
  const [startEngineBtn, stopEngineBtn] = controlEngineButtons.getChildren();
  startEngineBtn.getNode().setAttribute('disabled', 'true');
  stopEngineBtn.getNode().removeAttribute('disabled');
};

const handleCarRace = (carBlock: BaseComponent) =>
  new Promise((resolve) => {
    const [topCarBlock, controlEngineButtons] = carBlock.getChildren();
    const carId = carBlock.getNode().dataset.id;
    const finishFlagImage = carBlock.getNode().querySelector('.finish') as HTMLImageElement;
    const selectingCarImage = carBlock.getNode().querySelector('svg');
    topCarBlock.addClass('disabled');

    if (!carId || !selectingCarImage) return;

    startEngine(carId).then(({ distance, velocity }: Engine) => {
      const timeInSeconds = distance / velocity;
      const animationPromise = startAnimation(timeInSeconds, selectingCarImage, finishFlagImage, carId);
      setEngineState(controlEngineButtons);
      switchToDriveMode(carId).catch((error) => {
        if (error.message === 'Ошибка 500 при выполнении запроса switchToDriveMode') {
          if (animationStores.has(carId)) {
            cancelAnimationFrame(animationStores.get(carId).animationId);
            animationStores.delete(carId);
          }
        }
      });

      Promise.all([animationPromise]).then(() => {
        const winCar: WinnerCar = { carId, timeInSeconds };
        resolve(winCar);
      });
    });
  });

const checkWinner = (winnerData: WinnerData[], carId: string, timeInSeconds: string) => {
  if (winnerData.length === 0) {
    createWinner({ id: +carId, wins: 1, time: +timeInSeconds });
  } else {
    let { wins, time } = winnerData[0];
    wins += 1;
    time = time < +timeInSeconds ? time : +timeInSeconds;
    updateWinner({ id: +carId, wins, time });
  }
};

export const handleRaceStart = (
  garageBlock: BaseComponent,
  wrapperManagement: BaseComponent,
  paginationBlock: BaseComponent,
) => {
  const carsInRace = garageBlock.getChildren();
  if (carsInRace.length === 0) return;

  const [createCarBlock, , controlsBlock] = wrapperManagement.getChildren();
  const [raceButton, resetButton, generateCarsButton, winnerText] = controlsBlock.getChildren();
  paginationBlock.addClass('disabled');
  createCarBlock.addClass('disabled');
  raceButton.getNode().setAttribute('disabled', 'true');
  generateCarsButton.getNode().setAttribute('disabled', 'true');

  const racePromises = carsInRace.map(handleCarRace);

  Promise.race(racePromises).then((winCar) => {
    if (!winCar || typeof winCar !== 'object' || !('carId' in winCar) || !('timeInSeconds' in winCar)) {
      throw new Error('Invalid type');
    }

    const carId = String(winCar.carId);
    const timeInSeconds = (Number(winCar.timeInSeconds) / 1000).toFixed(2);

    getCar(carId).then((data) => {
      resetButton.getNode().removeAttribute('disabled');
      const text = `${data[0].name} went 1st (time: ${timeInSeconds}s)`;
      winnerText.setTextContent(text);
      winnerText.addClass('visible');

      getWinner(carId).then((winnerData: WinnerData[]) => checkWinner(winnerData, carId, timeInSeconds));
    });
  });
};
