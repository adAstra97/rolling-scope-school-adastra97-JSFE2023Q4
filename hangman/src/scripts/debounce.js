export const debounce = (func, ms = 150) => {
  let timer;

  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => func.apply(this, args), ms);
  };
};
