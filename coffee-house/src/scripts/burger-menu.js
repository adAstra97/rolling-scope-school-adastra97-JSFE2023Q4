export const toggleBurgerMenu = () => {
   const togglerButton = document.querySelector('.header__burger');
   const burgerMenu = document.querySelector('.header__burger-menu');

   const handlerBurgerMenu = () => {
      window.scrollTo(0, 0);
      burgerMenu.classList.toggle('visible-menu');
      togglerButton.classList.toggle('close');
      document.body.classList.toggle('no-scroll');
   };

   togglerButton.addEventListener('click', handlerBurgerMenu);

   burgerMenu.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
         handlerBurgerMenu();
      }
   });

   window.addEventListener('resize', () => {
      if (window.innerWidth > 769 && burgerMenu. classList.contains('visible-menu')) {
         burgerMenu.classList.remove('visible-menu');
         togglerButton.classList.remove('close');
         document.body.classList.remove('no-scroll');
      }
   });
}