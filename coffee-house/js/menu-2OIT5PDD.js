import"./main-9boZaxDb.js";const o=(e,a,n="coffee")=>{a.forEach(t=>{if(t.category===n){const s=`
            <div class="item">
               <div class="item__img">
                  <img src=${t.image} alt="${t.name}">
               </div>
               <div class="item__info">
                  <h3 class="item__title">${t.name}</h3>
                  <p class="item__description">${t.description}</p>
                  <span class="item__price">$${t.price}</span>
               </div>
            </div>
         `;e.insertAdjacentHTML("beforeend",s)}})},c=()=>{const e=document.querySelector(".menu__content");document.querySelector(".menu__tabs").querySelectorAll(".tab");const n=JSON.parse(localStorage.getItem("data"));o(e,n)},r=async()=>{try{const a=await(await fetch("./products.json")).json();if(localStorage.getItem("data")!==null)return;localStorage.setItem("data",JSON.stringify(a))}catch(e){console.log(e)}},i=async()=>{await r(),c()};i();
//# sourceMappingURL=menu-2OIT5PDD.js.map
