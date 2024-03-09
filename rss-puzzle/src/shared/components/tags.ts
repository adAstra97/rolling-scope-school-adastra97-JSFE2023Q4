import type { Component } from '../types/interfaces';
import createComponent from './base-component';

const createElement = <T extends HTMLElement>(tag: string, className: string, ...children: Component<T>[]) =>
  createComponent<T>({ tag, className }, ...children);

const createTextElement = <T extends HTMLElement>(tag: string, className: string, text: string) =>
  createComponent<T>({ tag, className, text });

const createInteractiveElement = <T extends HTMLElement>(
  tag: string,
  className: string,
  text: string,
  type: 'button' | 'submit' | 'reset',
  events: Record<string, () => void> = {},
) => {
  const component = createComponent<T>({ tag, className, text });
  component.setAttribute('type', type);
  Object.entries(events).forEach(([event, handler]) => {
    component.addListener(event, handler);
  });
  return component;
};

export const div = createElement;
export const main = createElement;
export const form = createElement;
export const text = createTextElement;
export const title = createTextElement;
export const button = createInteractiveElement;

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
    const target = event.target as HTMLInputElement;
    component.setAttribute('value', target.value);
  });

  return component;
};
