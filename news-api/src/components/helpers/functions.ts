export const isHTMLEl = (element: unknown): element is HTMLElement => {
    return element instanceof HTMLElement;
};

export const isHTMLTemplateEl = (element: unknown): element is HTMLTemplateElement => {
    return element instanceof HTMLTemplateElement;
};
