export const createDOMElement = (tag, className, attribures) => {
  const elDOM = document.createElement(tag);
  if (className) {
    elDOM.className = className;
  }
  if (attribures) {
    Object.assign(elDOM, attribures);
  }
  return elDOM;
};
