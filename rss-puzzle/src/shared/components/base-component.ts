import type { Component, ComponentProps } from 'src/shared/types/interfaces';

const createComponent = <T extends HTMLElement>(
  { tag = 'div', className = '', text = '' }: ComponentProps,
  ...childrenComponents: Component<HTMLElement>[]
): Component<HTMLElement> => {
  const node = document.createElement(tag) as T;
  node.className = className;
  node.textContent = text;

  const component: Component<HTMLElement> = {
    children: [] as Component<HTMLElement>[],
    node,
    append(child) {
      this.children.push(child);
      this.node.append(child.getNode());
    },
    appendChildren(children) {
      children.forEach((el) => {
        this.append(el);
      });
    },
    getNode() {
      return this.node;
    },
    getChildren() {
      return this.children;
    },
    setTextContent(content) {
      this.node.textContent = content;
    },
    setAttribute(attribute, value) {
      this.node.setAttribute(attribute, value);
    },
    getAttribute(attribute) {
      return this.node.getAttribute(attribute);
    },
    removeAttribute(attribute) {
      this.node.removeAttribute(attribute);
    },
    addClass(classname) {
      this.node.classList.add(classname);
    },
    toggleClass(classname) {
      this.node.classList.toggle(classname);
    },
    removeClass(classname) {
      this.node.classList.remove(classname);
    },
    addListener(event, listener, options = false) {
      this.node.addEventListener(event, listener, options);
    },
    removeListener(event, listener, options = false) {
      this.node.removeEventListener(event, listener, options);
    },
    destroyChildren() {
      this.children.forEach((child) => {
        child.destroy();
      });
      this.children.length = 0;
    },
    destroy() {
      this.destroyChildren();
      this.node.remove();
    },
    clear() {
      this.children.length = 0;
      this.node.innerHTML = '';
    },
  };

  if (childrenComponents) {
    component.appendChildren(childrenComponents);
  }

  return component;
};

export default createComponent;
