import{t as r}from"./burger-menu--4H9n-m1.js";const i=(e,t,s="coffee")=>{t.forEach(n=>{if(n.category===s){const c=`
            <div class="item">
               <div class="item__img">
                  <img src=${n.image} alt="${n.name}">
               </div>
               <div class="item__info">
                  <h3 class="item__title">${n.name}</h3>
                  <p class="item__description">${n.description}</p>
                  <span class="item__price">$${n.price}</span>
               </div>
            </div>
         `;e.insertAdjacentHTML("beforeend",c)}})},l=()=>{const e=document.querySelector(".menu__content");document.querySelector(".menu__tabs").querySelectorAll(".tab");const s=JSON.parse(localStorage.getItem("data"));i(e,s)},d=async()=>{try{const t=await(await fetch("./products.json")).json();if(localStorage.getItem("data")!==null)return;localStorage.setItem("data",JSON.stringify(t))}catch(e){console.log(e)}},m=async()=>{await d(),l()},o=()=>{const e=document.querySelectorAll(".item");for(let t=0;t<e.length;t++)t>3&&window.innerWidth<=768?e[t].classList.add("hidden"):e[t].classList.remove("hidden")},a=()=>{console.log("show")},u=()=>{o(),a(),window.addEventListener("resize",()=>{o(),a()})},g=async()=>{await r(),await m(),await u()};g();
//# sourceMappingURL=menu-ZJMhaWfP.js.map
