export const createKeyboard = () => {
  const keyboard = document.querySelector('.game__keyboard');

  for (let i = 97; i < 123; i++) {
    const button = document.createElement('button');
    button.textContent = String.fromCharCode(i);
    button.setAttribute('data-key', button.textContent);
    keyboard.append(button);
  }
};
