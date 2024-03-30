import { isInstanceOf } from 'src/shared/helpers/check-types';
import type { Component } from 'src/shared/types/interfaces';
import createComponent from 'src/shared/components/base-component';

const createElement = <T extends HTMLElement>(tag: string, className: string, ...children: Component<T>[]) =>
  createComponent<T>({ tag, className }, ...children);

const createTextElement = <T extends HTMLElement>(tag: string, className: string, text: string) =>
  createComponent<T>({ tag, className, text });

const createInteractiveElement = <T extends HTMLElement>(
  tag: string,
  className: string,
  text: string,
  type: 'button' | 'submit' | 'reset',
  ...children: Component<T>[]
) => {
  const component = createComponent<T>({ tag, className, text }, ...children);
  component.setAttribute('type', type);
  return component;
};

export const wrapTag = createElement;
export const textTag = createTextElement;
export const titleTag = createTextElement;
export const interactiveTag = createInteractiveElement;

export const image = (className: string, src: string, alt = '') => {
  const component = createComponent<HTMLImageElement>({ tag: 'img', className });
  component.setAttribute('src', src);
  component.setAttribute('alt', alt);
  return component;
};

export const input = (className: string, type: string, name: string, value: string, placeholder?: string) => {
  const component = createComponent<HTMLInputElement>({ tag: 'input', className });
  component.setAttribute('type', type);
  component.setAttribute('name', name);
  component.setAttribute('value', value);
  component.setAttribute('required', 'true');

  if (placeholder) component.setAttribute('placeholder', placeholder);

  component.addListener('input', (event) => {
    if (isInstanceOf(event.target, HTMLInputElement)) {
      const { target } = event;
      component.setAttribute('value', target.value);
    }
  });

  return component;
};
