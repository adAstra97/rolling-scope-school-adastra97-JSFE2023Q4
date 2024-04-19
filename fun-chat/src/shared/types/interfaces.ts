export interface BaseComponent {
  append: (child: BaseComponent | HTMLElement) => void;
  appendChildren: (children: (BaseComponent | HTMLElement | null)[]) => void;
  setTextContent: (text: string) => void;
  getNode: () => HTMLElement;
  getChildren: () => BaseComponent[];
  addClass: (className: string) => void;
  toggleClass: (className: string) => void;
  removeClass: (className: string) => void;
  setAttribute: (name: string, value: string) => void;
  removeAttribute: (name: string) => void;
  getAttribute: (name: string) => string | null;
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

export interface CurrentUser {
  login: null | string;
  password: null | string;
  isLogined: boolean;
}

export interface User {
  login: string;
  isLogined: boolean;
}

export interface MessageStatus {
  isDelivered: boolean;
  isReaded: boolean;
  isEdited: boolean;
}

export interface MessageAnswer {
  id?: string;
  from?: string;
  to?: string;
  text?: string;
  datetime?: number;
  status?: MessageStatus;
}

export interface ServerRequest {
  id: `${string}-${string}-${string}-${string}-${string}` | null;
  type: string;
  payload: {
    error?: string;
    user?: {
      login: string | null;
      password?: string | null;
    };
    users?: User[];
    message?: MessageAnswer;
    messages?: MessageAnswer[];
  } | null;
}

export interface EditableMessage {
  isEditable: boolean;
  text: string;
  id: string;
}
