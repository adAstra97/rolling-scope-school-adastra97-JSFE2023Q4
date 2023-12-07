const changeCategory = (parent, menu, category = 'coffee') => {
   menu.forEach(item => {
      if (item.category === category) {
         const menuItem = `
            <div class="item">
               <div class="item__img">
                  <img src=${item.image} alt="${item.name}">
               </div>
               <div class="item__info">
                  <h3 class="item__title">${item.name}</h3>
                  <p class="item__description">${item.description}</p>
                  <span class="item__price">${item.price}</span>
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

   changeCategory(menuContent, menu);

   tabsParent.addEventListener('click', (event) => {
      const tabEl = event.target.closest('.tab');

      if (!tabEl) return;

      for (let i = 0; i < tabs.length; i++) {
         tabs[i].classList.remove('active');
      }

      tabEl.classList.add('active');
      menuContent.innerHTML = '';

      const dataValue = tabEl.dataset.category;

      changeCategory(menuContent, menu, dataValue);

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