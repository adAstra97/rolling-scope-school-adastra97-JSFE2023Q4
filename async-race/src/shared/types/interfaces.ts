export interface BaseComponent {
  append: (child: BaseComponent | HTMLElement) => void;
  appendChildren: (children: (BaseComponent | HTMLElement | null)[]) => void;
  setTextContent: (text: string) => void;
  getNode: () => HTMLElement;
  getChildren: () => BaseComponent[];
  addClass: (className: string) => void;
  toggleClass: (className: string) => void;
  removeClass: (className: string) => void;
  addListener: (
    event: string,
    listener: EventListenerOrEventListenerObject,
    options?: boolean | AddEventListenerOptions,
  ) => void;
  destroyChildren: () => void;
  destroy: () => void;
}

export type Props<T extends HTMLElement = HTMLElement> = Partial<
  Omit<T, 'style' | 'dataset' | 'classList' | 'children' | 'tagName'>
> & {
  text?: string;
  tag?: keyof HTMLElementTagNameMap;
};

export interface Car {
  name: string;
  color: string;
  id: number;
}

export interface State {
  currentGaragePage: number;
  currentWinnersPage: number;
  isWinner: boolean;
  sortBy: 'wins' | 'time';
  order: 'ASC' | 'DESC';
}

export interface Engine {
  distance: number;
  velocity: number;
}

export interface WinnerCar {
  carId: string;
  timeInSeconds: number;
}

export interface WinnerData {
  id: number;
  wins: number;
  time: number;
}
