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
  toggleClass: (className: string) => void;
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
}

export interface ComponentProps {
  tag?: string;
  className?: string;
  text?: string;
}

export interface User {
  [key: string]: string | undefined;
  name?: string;
  surname?: string;
}
