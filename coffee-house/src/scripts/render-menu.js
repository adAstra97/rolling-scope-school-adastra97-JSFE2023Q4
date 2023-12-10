const showItems = (parent) => {
   const loadingBtn = document.querySelector('.menu__loading');
   const menuItems = [...parent.children];

   loadingBtn.addEventListener('click', () => {
      loadingBtn.classList.add('rotate');

      setTimeout(() => {
         menuItems.forEach(item => {
            if (item.classList.contains('hidden')) {
               item.classList.remove('hidden');
            }
         });
         loadingBtn.classList.add('hidden');
         loadingBtn.classList.remove('rotate');
      }, 2000);
   });

};

const hideItems = (parent) => {
   const menuItems = parent.children;

   for (let i = 0; i < menuItems.length; i++) {
      if (i > 3 && window.innerWidth <= 768) {
         menuItems[i].classList.add('hidden');
      } else {
         menuItems[i].classList.remove('hidden');
      }
   }
};

const toggleLoadingBtn = (parent) => {
   const loadingBtn = document.querySelector('.menu__loading');

   if (parent.children.length < 5) {
      loadingBtn.classList.add('hidden');
   } else {
      loadingBtn.classList.remove('hidden');
   }
};

const changeCategory = (parent, menu, category = 'coffee') => {
   menu.forEach(item => {
      if (item.category === category) {
         const menuItem = `
            <div class="item" data-id=${item.id}>
               <div class="item__img">
                  <img src=${item.image} alt="${item.name}">
               </div>
               <div class="item__info">
                  <h3 class="item__title">${item.name}</h3>
                  <p class="item__description">${item.description}</p>
                  <span class="item__price">$${item.price}</span>
               </div>
            </div>
         `;

         parent.insertAdjacentHTML('beforeend', menuItem);
      }
   });
};

const renderMenu = () => {
   const menuContent = document.querySelector('.menu__content');
   const tabsParent = document.querySelector('.menu__tabs');
   const tabs = tabsParent.querySelectorAll('.tab');

   const menu = JSON.parse(localStorage.getItem('data'));

   let screenWidth = window.innerWidth;

   changeCategory(menuContent, menu);
   hideItems(menuContent);
   showItems(menuContent);
   toggleLoadingBtn(menuContent);


   window.addEventListener('resize', () => {
      if (screenWidth !== window.innerWidth) {
         screenWidth = window.innerWidth;

         showItems(menuContent);
         hideItems(menuContent);
         toggleLoadingBtn(menuContent);
      }
   });

   tabsParent.addEventListener('click', (event) => {
      if (!event.target.closest('.tab')) return;

      const tabEl = event.target.closest('.tab');
      const dataValue = tabEl.dataset.category;

      for (let i = 0; i < tabs.length; i++) {
         tabs[i].classList.remove('active');
      }

      tabEl.classList.add('active');
      menuContent.innerHTML = '';

      changeCategory(menuContent, menu, dataValue);
      hideItems(menuContent);
      showItems(menuContent);
      toggleLoadingBtn(menuContent);

   });
};

const getDataForMenu = async () => {
   try {
      const response = await fetch('./products.json');
      const data = await response.json();

      if (localStorage.getItem('data') !== null) return;

      localStorage.setItem('data', JSON.stringify(data));

   } catch (error) {
      console.log(error);
   }
};

export const showMenu = async () => {
   await getDataForMenu();

   renderMenu();
};