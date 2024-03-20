import type { BaseComponent, Props } from '../types/interfaces';
import { createComponent } from './base-component';

export function createTag<T extends HTMLElement = HTMLElement>(tag: keyof HTMLElementTagNameMap) {
  return (props: Props<T>, ...children: BaseComponent[]) => createComponent<T>({ ...props, tag }, ...children);
}

export const span = createTag<HTMLSpanElement>('span');
export const div = createTag<HTMLDivElement>('div');
export const header = createTag('header');
export const main = createTag('main');
export const label = createTag<HTMLLabelElement>('label');
export const input = createTag<HTMLInputElement>('input');
export const button = createTag<HTMLButtonElement>('button');
export const h2 = createTag('h2');
