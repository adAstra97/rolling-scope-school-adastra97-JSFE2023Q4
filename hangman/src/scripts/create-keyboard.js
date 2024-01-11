export const createKeyboard = () => {
  const keyboard = document.querySelector('.game__keyboard');

  for (let i = 97; i < 123; i++) {
    const button = document.createElement('button');
    button.textContent = String.fromCharCode(i);
    keyboard.append(button);
  }
};
