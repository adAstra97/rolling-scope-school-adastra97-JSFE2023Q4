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
   const loadingBtn = document.querySelector('.menu__loading');
   const menuItems = document.querySelectorAll('.item');

   loadingBtn.addEventListener('click', () => {
      menuItems.forEach(item => {
         if (item.classList.contains('hidden')) {
            item.classList.remove('hidden');
         }
      });

      loadingBtn.classList.add('hidden');
   });
};

export const loadingMenu = () => {
   hideItems();
   showItems();

   window.addEventListener('resize', () => {
      hideItems();
      showItems();
   });
};