import type { Props, BaseComponent } from 'src/shared/types/interfaces';

export function createComponent<T extends HTMLElement = HTMLElement>(
  props: Props<T>,
  ...children: (BaseComponent | HTMLElement | null)[]
) {
  const tag = props.tag ?? 'div';
  const node = document.createElement(tag) as T;
  node.textContent = props.text || '';
  Object.assign(node, props);
  const childrenComponents: BaseComponent[] = [];

  if (children) {
    children.forEach((el) => {
      if (el) {
        if ('getNode' in el) {
          childrenComponents.push(el);
          node.append(el.getNode());
        } else {
          node.append(el);
        }
      }
    });
  }

  return {
    append(child: BaseComponent | HTMLElement) {
      if ('getNode' in child) {
        childrenComponents.push(child);
        node.append(child.getNode());
      } else {
        node.append(child);
      }
    },
    appendChildren(newChildren: (BaseComponent | HTMLElement | null)[]) {
      newChildren.forEach((el) => {
        if (el) {
          this.append(el);
        }
      });
    },
    setTextContent(text: string) {
      node.textContent = text;
    },
    getNode() {
      return node;
    },
    getChildren() {
      return childrenComponents;
    },
    addClass(classNameClassName: string) {
      node.classList.add(classNameClassName);
    },
    toggleClass(classSurname: string) {
      node.classList.toggle(classSurname);
    },
    removeClass(className: string) {
      node.classList.remove(className);
    },
    setAttribute(name: string, value: string) {
      node.setAttribute(name, value);
    },
    removeAttribute(name: string) {
      node.removeAttribute(name);
    },
    getAttribute(name: string): string | null {
      return node.getAttribute(name);
    },
    addListener(
      event: string,
      listener: EventListenerOrEventListenerObject,
      options: boolean | AddEventListenerOptions = false,
    ) {
      node.addEventListener(event, listener, options);
    },
    destroyChildren() {
      childrenComponents.forEach((child) => {
        child.destroy();
      });
      childrenComponents.length = 0;
    },
    destroy() {
      this.destroyChildren();
      node.remove();
    },
  };
}

export default createComponent;
