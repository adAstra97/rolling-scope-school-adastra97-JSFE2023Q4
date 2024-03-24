export const animationStores = new Map();

export const startAnimation = (
  timeInSeconds: number,
  selectingCarImage: SVGSVGElement,
  finishFlagImage: HTMLImageElement,
  carId: string,
) =>
  new Promise((resolve) => {
    let startTime: number | null = null;
    const carWidth = 128;
    const indent = 105;
    const bottomPartImage = 40;
    const initialPosition = selectingCarImage.getBoundingClientRect().left;
    const finishPosition = finishFlagImage.getBoundingClientRect().left - bottomPartImage;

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

      if (position >= finishPosition) {
        resolve(undefined);
      }
    }

    animationStores.set(carId, { animationId: requestAnimationFrame(animateCar) });
  });
