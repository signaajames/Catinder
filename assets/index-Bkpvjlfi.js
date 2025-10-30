(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))i(t);new MutationObserver(t=>{for(const o of t)if(o.type==="childList")for(const p of o.addedNodes)p.tagName==="LINK"&&p.rel==="modulepreload"&&i(p)}).observe(document,{childList:!0,subtree:!0});function s(t){const o={};return t.integrity&&(o.integrity=t.integrity),t.referrerPolicy&&(o.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?o.credentials="include":t.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(t){if(t.ep)return;t.ep=!0;const o=s(t);fetch(t.href,o)}})();const L="/catinder/assets/cat-CY7VD03D.jpg",u=document.querySelector("#app"),n=document.createElement("div");n.classList.add("cat-card");n.innerHTML=`
  <section class='profile'>
    <img src='' alt='smt' class='image'>
  </section>

  <section class='info'>
    <p class='name'>Please wait for everything to load..</p>
    <p class='add'><span style='font-weight: 500;' class='mainAdd'>address 123...</span> <span class='others'>123</span></p>
  </section>

  <section class='buttons'>
    
    <button class="decline">
      <svg id='declineBtn' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-x"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
    </button>

    <button class="accept">
      <svg id='acceptBtn' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-check"><polyline points="20 6 9 17 4 12"></polyline></svg>
    </button>

  </section>
`;function y(){document.querySelector(".image").src="",document.querySelector(".name").innerHTML="asd",document.querySelector(".mainAdd").innerHTML="address 123",document.querySelector(".others").innerHTML="asd 123..."}function c(e){return new Promise(r=>setTimeout(r,e))}document.querySelector("#app").innerHTML=`
  <div id='sidebar'>
    <section id='userProfile'>
      <img id='userPfp' src="" alt="userPfp">
      <p class='nameUser'>Mug Cat</p>
      <svg id='i' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-info"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
    </section>
    
    <section id='cats'>
      <p class='tempMessage'>No cats</p>
    </section>
  </div>
`;const k=document.getElementById("i"),a=document.createElement("div");a.classList.add("popup");a.innerHTML=`
  <button id="close-popup" style="float:right;background:none;border:none;color:white;font-size:20px;cursor:pointer;">&times;</button>
  <p>Made by Pgnop/Signaa James</p>
  <p>Stuff used:</p>
  <ul>
    <li>
      <a href="https://feathericons.com/" target="_blank" rel="noopener noreferrer">
        Feather Icons
      </a>
    </li>
    <li>
      <a href="https://cataas.com/" target="_blank" rel="noopener noreferrer">
        Catass API
      </a>
    </li>
    <li>
      <a href="https://tools.estevecastells.com/cat-name-api" target="_blank" rel="noopener noreferrer">
        Cat name API
      </a>
    </li>
    <li>
      <a href="https://testingbot.com/free-online-tools/random-address-generator" target="_blank" rel="noopener noreferrer">
        Address API
      </a>
    </li>
  </ul>
  <p>You can close this by pressing 'esc' on your keyboard or pressing the info button again.</p>
`;document.body.appendChild(a);k.addEventListener("click",()=>{a.classList.toggle("active")});a.addEventListener("click",e=>{e.target.id==="close-popup"&&a.classList.remove("active")});window.addEventListener("keydown",e=>{e.key==="Escape"&&a.classList.remove("active")});const g=document.createElement("div");g.classList.add("help");g.innerHTML=`
  <p>Left arrow swipes left - Right arrow swipes right</p>
  <div class="arrow">
    <svg id='left' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-arrow-left"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
    <svg id='right' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-arrow-right"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
  </div>
`;u.appendChild(g);document.getElementById("userPfp").src=L;document.getElementById("sidebar");const b=document.getElementById("cats");function x(e,r){const s=document.createElement("div");return s.classList.add("matchCard"),s.innerHTML=`
    <img src="" alt="pfp" class="cardPfp">
    <p class="cardName"></p>
  `,s.querySelector(".cardPfp").src=e,s.querySelector(".cardName").textContent=r,s}u.appendChild(n);const C=document.querySelector(".tempMessage");let l;async function P(){try{console.log("trying to fetch image");const e=Date.now();l=await fetch(`https://cataas.com/cat?width=400&height=400&_=${e}`,{cache:"no-store"}),console.log("Image fetched!"),document.querySelector(".image").src=l.url}catch(e){console.log(e)}}let f;async function A(){try{console.log("trying to fetch name");const e=await fetch("https://tools.estevecastells.com/api/cats/v1");console.log("Name fetched!"),f=await e.json(),document.querySelector(".name").innerHTML=f}catch(e){console.log(e)}}async function S(){try{console.log("trying to fetch address");const e=await fetch("https://api.testingbot.com/v1/free-tools/random-address?country+us");console.log("Address fetched!");const i=(await e.json()).address.split(",").map(t=>t.trim());document.querySelector(".mainAdd").innerHTML=`${i[1]}, US`,document.querySelector(".others").innerHTML=` ${i[0]}`,console.log(i)}catch(e){console.log(e)}}async function h(){try{await Promise.all([P(),A(),S()]),console.log("All data fetched successfully!")}catch(e){console.error("Something failed while fetching:",e)}}h();async function w(){n.classList.add("fade-out"),await c(300),y(),n.remove(),await c(100),console.log("Creating card"),n.classList.remove("fade-out"),u.appendChild(n),await c(200),h()}let m=!0;async function v(){if(!l){console.log("WAIT BRO");return}n.classList.add("accept"),await c(300),y(),n.remove(),await c(100),console.log("Creating card"),n.classList.remove("accept"),u.appendChild(n),h(),C.remove(),b.appendChild(x(l.url,f)),await c(200)}function E(){return m?(m=!1,!0):!1}function M(e){setTimeout(()=>m=!0,e)}async function d(e){if(E())try{await e()}finally{M(1e3)}}document.getElementById("declineBtn").addEventListener("mousedown",()=>d(w));document.getElementById("acceptBtn").addEventListener("mousedown",()=>d(v));window.addEventListener("keydown",e=>{e.repeat||(e.key==="ArrowLeft"&&d(w),e.key==="ArrowRight"&&d(v))});
