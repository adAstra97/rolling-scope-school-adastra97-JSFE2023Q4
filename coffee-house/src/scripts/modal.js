const changePrice = (priceObj) => {
   if (event.target.closest('.modal__sizes')
      && event.target.closest('.modal__btn')) {

      const modalSizes = event.target.closest('.modal__sizes');
      const btns = modalSizes.querySelectorAll('.modal__btn');
      const btnSize = event.target.closest('.modal__btn');

      const dataSize = +btnSize.dataset.addPrice;
      priceObj.addSize = dataSize;

      btns.forEach(btn => btn.classList.remove('active'));
      btnSize.classList.add('active');
   }

   if (event.target.closest('.modal__additives')
      && event.target.closest('.modal__btn')) {

      const btnAdd = event.target.closest('.modal__btn');
      const dataNum = +btnAdd.dataset.addNum;
      const dataAdd = +btnAdd.dataset.addPrice;

      switch (dataNum) {
         case 1:
            if (!priceObj.add1) {
               priceObj.add1 = dataAdd;
               btnAdd.classList.add('active');
               btnAdd.classList.add('pointer');
            } else {
               priceObj.add1 = null;
               btnAdd.classList.remove('active');
            }
            break;
         case 2:
            if (!priceObj.add2) {
               priceObj.add2 = dataAdd;
               btnAdd.classList.add('active');
               btnAdd.classList.add('pointer');
            } else {
               priceObj.add2 = null;
               btnAdd.classList.remove('active');
            }
            break;
         case 3:
            if (!priceObj.add3) {
               priceObj.add3 = dataAdd;
               btnAdd.classList.add('active');
               btnAdd.classList.add('pointer');
            } else {
               priceObj.add3 = null;
               btnAdd.classList.remove('active');
            }
            break;
         default:
            break;
      }
   }

   const sum = Object.values(priceObj).reduce((acc, item) => acc + item, 0);
   const totalPrice = document.querySelector('#total');
   totalPrice.textContent = `$${sum.toFixed(2)}`;

};

const hideModal = (event) => {
   if (!event.target.closest('.modal__close')
      && event.target.closest('.modal__inner')) return;

   const btns = event.currentTarget.querySelectorAll('.modal__btn');

   document.querySelector('.modal').classList.add('invisible');

   setTimeout(() => {
      btns.forEach(btn => btn.classList.remove('active'));
      btns[0].classList.add('active');
      document.body.classList.remove('no-scroll');
   }, 300);
};

const showModal = (event) => {
   if (!event.target.closest('.item')) return;

   const modal = document.querySelector('.modal');
   const modalImage = modal.querySelector('.modal__image img');
   const modalTitle = modal.querySelector('.modal__title');
   const modalText = modal.querySelector('.modal__text');
   const modalSizes = modal.querySelector('.modal__sizes');
   const modalSizeS = modalSizes.querySelector('#S');
   const modalSizeM = modalSizes.querySelector('#M');
   const modalSizeL = modalSizes.querySelector('#L');
   const modalAdditives = modal.querySelector('.modal__additives');
   const modalAdd1 = modalAdditives.querySelector('#add1');
   const modalAdd2 = modalAdditives.querySelector('#add2');
   const modalAdd3 = modalAdditives.querySelector('#add3');
   const totalPrice = modal.querySelector('#total');

   const dataId = event.target.closest('.item').dataset.id;
   const menu = JSON.parse(localStorage.getItem('data'));

   const dataItem = menu.find(item => item.id === dataId);

   const priceElements = {
      price: +dataItem.price,
      addSize: null,
      add1: null,
      add2: null,
      add3: null,
   };

   modalImage.src = dataItem.image;
   modalImage.alt = dataItem.name;
   modalTitle.textContent = dataItem.name;
   modalText.textContent = dataItem.description;
   modalSizeS.textContent = dataItem.sizes.s.size;
   modalSizeS.parentElement.dataset.addPrice = dataItem.sizes.s["add-price"];
   modalSizeM.textContent = dataItem.sizes.m.size;
   modalSizeM.parentElement.dataset.addPrice = dataItem.sizes.m["add-price"];
   modalSizeL.textContent = dataItem.sizes.l.size;
   modalSizeL.parentElement.dataset.addPrice = dataItem.sizes.l["add-price"];

   modalAdd1.textContent = dataItem.additives[0].name;
   modalAdd1.parentElement.dataset.addPrice = dataItem.additives[0]["add-price"];
   modalAdd1.parentElement.dataset.addNum = "1";

   modalAdd2.textContent = dataItem.additives[1].name;
   modalAdd2.parentElement.dataset.addPrice = dataItem.additives[1]["add-price"];
   modalAdd2.parentElement.dataset.addNum = "2";

   modalAdd3.textContent = dataItem.additives[2].name;
   modalAdd3.parentElement.dataset.addPrice = dataItem.additives[2]["add-price"];
   modalAdd3.parentElement.dataset.addNum = "3";

   totalPrice.textContent = `$${priceElements.price}`;

   document.body.classList.add('no-scroll');
   modal.classList.remove('invisible');

   changePrice(priceElements, modalSizes, modalAdditives);
   modal.addEventListener('click', (event) => changePrice(priceElements));
   modal.addEventListener('click', hideModal);
};

export const toggleModal = () => {
   const menuContent = document.querySelector('.menu__content');

   menuContent.addEventListener('click', showModal);
};
