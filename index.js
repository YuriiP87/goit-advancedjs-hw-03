import{a as d,S as m,i as a}from"./assets/vendor-BzeJ7Hez.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))o(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const n of t.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&o(n)}).observe(document,{childList:!0,subtree:!0});function i(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function o(e){if(e.ep)return;e.ep=!0;const t=i(e);fetch(e.href,t)}})();const h="https://pixabay.com/api/",g="55279694-d74f3b25994f84b5d6770a0a1";function y(s){return d.get(h,{params:{key:g,q:s,image_type:"photo",orientation:"horizontal",safesearch:!0}}).then(r=>r.data)}const l=document.querySelector(".gallery"),c=document.querySelector(".loader"),L=new m(".gallery a",{captionsData:"alt",captionDelay:250});function b(s){const r=s.map(({webformatURL:i,largeImageURL:o,tags:e,likes:t,views:n,comments:f,downloads:u})=>`
          <li class="gallery-item">
            <a class="gallery-link" href="${o}">
              <img
                class="gallery-image"
                src="${i}"
                alt="${e}"
              />
            </a>

            <div class="info">
              <p class="info-item">
                <span class="info-title">Likes</span>
                <span>${t}</span>
              </p>
              <p class="info-item">
                <span class="info-title">Views</span>
                <span>${n}</span>
              </p>
              <p class="info-item">
                <span class="info-title">Comments</span>
                <span>${f}</span>
              </p>
              <p class="info-item">
                <span class="info-title">Downloads</span>
                <span>${u}</span>
              </p>
            </div>
          </li>
        `).join("");l.insertAdjacentHTML("beforeend",r),L.refresh()}function S(){l.innerHTML=""}function P(){c.classList.remove("is-hidden")}function q(){c.classList.add("is-hidden")}const p=document.querySelector(".form");p.addEventListener("submit",v);function v(s){s.preventDefault();const r=s.currentTarget.elements["search-text"].value.trim();if(!r){a.error({message:"Please fill in the search field!",position:"topRight"});return}S(),P(),y(r).then(i=>{if(!i.hits||i.hits.length===0){a.error({message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"});return}b(i.hits)}).catch(()=>{a.error({message:"Something went wrong. Please try again later!",position:"topRight"})}).finally(()=>{q(),p.reset()})}
//# sourceMappingURL=index.js.map
