export interface Component<T extends HTMLElement = HTMLElement> {
  children: Component<HTMLElement>[];
  node: T;
  append: (child: Component<HTMLElement>) => void;
  appendChildren: (children: Component<HTMLElement>[]) => void;
  getNode: () => T;
  getChildren: () => Component<T>[];
  setTextContent: (content: string) => void;
  setAttribute: (attribute: string, value: string) => void;
  getAttribute: (attribute: string) => string | null;
  removeAttribute: (attribute: string) => void;
  addClass: (className: string) => void;
  toggleClass: (className: string) => void;
  removeClass: (className: string) => void;
  addListener: (
    event: string,
    listener: EventListenerOrEventListenerObject,
    options?: boolean | AddEventListenerOptions,
  ) => void;
  removeListener: (
    event: string,
    listener: EventListenerOrEventListenerObject,
    options?: boolean | EventListenerOptions,
  ) => void;
  destroyChildren: () => void;
  destroy: () => void;
  clear: () => void;
}

export interface ComponentProps {
  tag?: string;
  className?: string;
  text?: string;
}

export interface User {
  [key: string]: string | undefined | number;
  name?: string;
  surname?: string;
}

export interface GamePageContent {
  sentenceBlock: Component<HTMLElement>;
  resultBlock: Component<HTMLElement>;
  sourceBlock: Component<HTMLElement>;
  checkBtn: Component<HTMLElement>;
  continueBtn: Component<HTMLElement>;
  autoCompleteButton: Component<HTMLElement>;
}

export interface CurrentRoundJSON {
  level: number;
  round: number;
  sentence: number;
}

export interface SentenceData {
  audioExample: string;
  id: number;
  textExample: string;
  textExampleTranslate: string;
  word: string;
  wordTranslate: string;
}

export interface RoundSentence {
  id?: string;
  audioExample?: string;
  textExample?: string;
}
