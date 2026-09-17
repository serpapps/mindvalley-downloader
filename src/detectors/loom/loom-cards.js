const a="loom-download-card-button";let h=!1;function m(){try{return(getComputedStyle(document.documentElement).getPropertyValue("--brand-accent")||"").trim()||"#625df5"}catch{return"#625df5"}}function p(e){try{const o=getComputedStyle(e);(!o.position||o.position==="static")&&(e.style.position="relative")}catch{}}function f(){if(!h)try{const e=document.head||document.documentElement;if(!e)return;if(e.querySelector("style[data-loom-button='card']")){h=!0;return}const t=document.createElement("style");t.type="text/css",t.setAttribute("data-loom-button","card"),t.textContent=`
.${a} {
  position: absolute;
  bottom: 12px;
  right: 12px;
  width: 40px;
  height: 40px;
  border-radius: 9999px;
  background: ${m()};
  color: #fff;
  border: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.28);
  cursor: pointer;
  opacity: 0.94;
  transition: opacity 0.2s ease, transform 0.15s ease, box-shadow 0.15s ease;
  z-index: 2147483646;
  padding: 0;
}
.${a}:hover {
  opacity: 1;
  transform: translateY(-1px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.35);
}
.${a}:active {
  transform: scale(0.94);
}
.${a}:disabled {
  opacity: 0.6;
  cursor: progress;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
}
.${a} svg {
  width: 18px;
  height: 18px;
  pointer-events: none;
}
`,e.appendChild(t),h=!0}catch{}}function y(e,o){const t=e?.getAttribute("data-videoid");if(t&&t.length>=16)return`https://www.loom.com/share/${t}`;const i=e?.getAttribute("data-share-url")||e?.dataset?.shareUrl||o?.getAttribute("data-share-url")||o?.dataset?.shareUrl;if(i)return i;const r=e?.querySelector("video[data-loom-video-id]"),c=r?.getAttribute("data-loom-video-id");if(c)return`https://www.loom.com/share/${c}`;if(r?.src){const d=r.src.match(/([a-f0-9]{32})/i);if(d&&d[1])return`https://www.loom.com/share/${d[1]}`}return null}function g(e,o){if(!o||!(e instanceof HTMLElement)||e.querySelector(`.${a}`))return;const t=e.querySelector("video");if(!t)return;const i=t.closest("[class*='relative']")||t.closest("[class*='ThumbnailWrapper']")||t.parentElement||e;if(!(i instanceof HTMLElement))return;p(i),f();const r=document.createElement("button");r.type="button",r.className=a,r.title="Download this Loom video",r.setAttribute("aria-label","Download this Loom video"),r.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v10"/><path d="M7.5 10.5 12 15l4.5-4.5"/><path d="M6 18h12"/></svg>';const c=e.querySelector("h3, [data-testid='video-title'], [data-loom-title]")?.textContent?.trim()||null;r.addEventListener("click",async d=>{d.preventDefault(),d.stopPropagation();const n=y(e,i)||window.location.href;if(n){r.disabled=!0;try{try{globalThis.globalDownloadManager?globalThis.globalDownloadManager.show():chrome.runtime.sendMessage({action:"openDownloadManager"})}catch{}const l=n.match(/([a-f0-9]{32})/i)?.[1]||null,u=l?{id:l,title:c||void 0,url:n,isLoomVideo:!0,source:"library-card"}:void 0;try{const s=await chrome.runtime.sendMessage({action:"extractVideoInfo",url:n});if(s&&s.success)await chrome.runtime.sendMessage({action:"downloadVideo",url:n,videoInfo:u||s.videoInfo||void 0,selectedQualityIndex:null});else if(s&&/password|protected|unauthorized/i.test(String(s.error||"")))try{await chrome.runtime.sendMessage({action:"openPopupForPassword",url:n,source:"library-card"})}catch{}else await chrome.runtime.sendMessage({action:"downloadVideo",url:n,videoInfo:u,selectedQualityIndex:null})}catch{await chrome.runtime.sendMessage({action:"downloadVideo",url:n,videoInfo:u,selectedQualityIndex:null})}}catch{}finally{r.disabled=!1}}},{capture:!0}),i.appendChild(r)}export function scanForLibraryCards(e=document,o=!1){if(o)try{e.querySelectorAll("article[data-videoid], [data-loom-video-card]").forEach(t=>g(t,o))}catch{}}export function removeCardButtons(e=document){try{e.querySelectorAll(`.${a}`).forEach(o=>{try{o.remove()}catch{}})}catch{}}
