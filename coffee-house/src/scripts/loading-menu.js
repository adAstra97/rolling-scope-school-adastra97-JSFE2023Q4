const hideItems = () => {
   const menuItems = document.querySelectorAll('.item');

   for (let i = 0; i < menuItems.length; i++) {
      if (i > 3 && window.innerWidth <= 768) {
         menuItems[i].classList.add('hidden');
      } else {
         menuItems[i].classList.remove('hidden');
      }
   }
};

const showItems = () => {
   console.log('show');
};

export const loadingMenu = () => {
   hideItems();
   showItems();

   window.addEventListener('resize', () => {
      hideItems();
      showItems();
   });
};