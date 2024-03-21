import { carSVG } from 'src/shared/components/car';

export const createSVG = () => {
  const parser = new DOMParser();
  const svgElement = parser.parseFromString(carSVG, 'image/svg+xml').documentElement;
  return svgElement;
};
