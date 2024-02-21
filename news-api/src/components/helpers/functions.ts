export const isHTMLEl = (element: Element | null | EventTarget): element is HTMLElement => {
    return element instanceof HTMLElement;
};

export const isHTMLTemplateEl = (element: Element | null): element is HTMLTemplateElement => {
    return element instanceof HTMLTemplateElement;
};
