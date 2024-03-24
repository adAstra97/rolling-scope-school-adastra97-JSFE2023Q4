import type { BaseComponent, Props } from '../types/interfaces';
import { createComponent } from './base-component';

export function createTag<T extends HTMLElement = HTMLElement>(tag: keyof HTMLElementTagNameMap) {
  return (props: Props<T>, ...children: BaseComponent[]) => createComponent<T>({ ...props, tag }, ...children);
}

export const span = createTag<HTMLSpanElement>('span');
export const div = createTag<HTMLDivElement>('div');
export const header = createTag('header');
export const main = createTag('main');
export const input = createTag<HTMLInputElement>('input');
export const button = createTag<HTMLButtonElement>('button');
export const h2 = createTag('h2');
export const form = createTag<HTMLFormElement>('form');
export const image = createTag<HTMLImageElement>('img');
export const table = createTag<HTMLTableElement>('table');
export const tr = createTag<HTMLTableRowElement>('tr');
export const th = createTag<HTMLTableCellElement>('th');
export const td = createTag<HTMLTableCellElement>('td');
