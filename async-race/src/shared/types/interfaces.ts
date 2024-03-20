export interface BaseComponent {
  append: (child: BaseComponent | HTMLElement) => void;
  appendChildren: (children: (BaseComponent | HTMLElement | null)[]) => void;
  setTextContent: (text: string) => void;
  getNode: () => HTMLElement;
  addClass: (className: string) => void;
  toggleClass: (classSurname: string) => void;
  removeClass: (className: string) => void;
  destroyChildren: () => void;
  destroy: () => void;
}

export type Props<T extends HTMLElement = HTMLElement> = Partial<
  Omit<T, 'style' | 'dataset' | 'classList' | 'children' | 'tagName'>
> & {
  text?: string;
  tag?: keyof HTMLElementTagNameMap;
};
