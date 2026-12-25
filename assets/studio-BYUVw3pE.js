import{$ as e,A as t,B as n,C as r,D as i,E as a,F as o,G as s,H as c,I as l,J as u,K as d,L as f,M as p,N as m,O as h,P as g,Q as _,R as v,S as y,T as b,U as ee,V as x,W as S,X as te,Y as ne,Z as re,_ as C,b as ie,c as ae,et as oe,f as se,g as w,h as ce,i as le,j as ue,k as de,nt as T,o as fe,q as pe,rt as me,s as he,t as ge,tt as E,v as _e,w as ve,x as ye,y as be,z as D}from"./dithering-DHrkWCyV.js";var xe=()=>({src:null,fileName:null,naturalWidth:0,naturalHeight:0});function Se(e){return new Promise((t,n)=>{let r=new FileReader;r.onload=()=>t(r.result),r.onerror=()=>n(Error(`The reference image could not be saved.`)),r.readAsDataURL(e)})}function Ce(e){return e?new Promise((t,n)=>{let r=new Image;r.onload=()=>{r.naturalWidth!==e.naturalWidth||r.naturalHeight!==e.naturalHeight?n(Error(`Reference image dimensions do not match the project.`)):t()},r.onerror=()=>n(Error(`The embedded reference image is damaged.`)),r.src=e.src}):Promise.resolve()}function we({refreshReference:t,fitWorkspace:r,isAnalyzing:i}){let a=document.querySelector(`#new-project`),o=document.querySelector(`#open-project`),s=document.querySelector(`#save-project`),c=document.querySelector(`#project-file-input`),l=document.querySelector(`#project-title`),u=document.querySelector(`#project-status`),p=`Untitled Project`,m=!1,h=()=>JSON.stringify(he(f,p)),g=h();d();let _=()=>h()!==g,v=()=>{l.textContent=`${p}${_()?` *`:``}`};e(v);function y(e){m=e,a.disabled=o.disabled=s.disabled=e}function b(){return!i()||(window.alert(`Wait for image analysis or reference loading to finish.`),!1)}function ee(){return!_()||window.confirm(`Replace the current project? Unsaved changes will be lost.`)}function x(e){let i=f.reference.src;Object.assign(f,{display:e.display,elements:e.elements,grid:e.grid,reference:e.reference??xe(),selectedId:null,view:{scale:1}}),p=e.name||`Untitled Project`,g=h(),i?.startsWith(`blob:`)&&URL.revokeObjectURL(i),t(),d(),n(),requestAnimationFrame(r)}a.addEventListener(`click`,()=>{!m&&b()&&ee()&&(x({name:`Untitled Project`,display:{width:128,height:64,background:`#18211b`},elements:[],reference:null,grid:{enabled:!0,snap:!0,size:4}}),u.textContent=`New project`)}),o.addEventListener(`click`,()=>{!m&&b()&&c.click()}),c.addEventListener(`change`,async()=>{let e=c.files?.[0];if(c.value=``,e&&!m&&b()){y(!0),u.textContent=`Opening project…`;try{if(e.size>33554432)throw Error(`Project exceeds the 32 MB limit.`);let t=fe(await e.text());if(await Ce(t.reference),!b()||!ee()){u.textContent=`Open cancelled`;return}x(t),u.textContent=`Project opened`}catch(e){u.textContent=`Could not open project`,window.alert(e.message)}finally{y(!1)}}});async function S(){if(m||!b())return;let e=window.prompt(`Project name`,p);if(e===null)return;let t=e.trim()||`Untitled Project`;if(t.length>200){window.alert(`Use a project name of at most 200 characters.`);return}let n=he(f,t),r=JSON.stringify(n);y(!0),u.textContent=`Preparing download…`;try{if(n.reference?.src.startsWith(`blob:`)){let e=await fetch(n.reference.src);if(!e.ok)throw Error(`The reference image could not be read.`);n.reference.src=await Se(await e.blob())}let e=new Blob([JSON.stringify(ae(n),null,2)],{type:`application/json`});if(e.size>33554432)throw Error(`Project exceeds the 32 MB limit.`);let i=URL.createObjectURL(e),a=document.createElement(`a`);a.href=i,a.download=`${t.replace(/[^\p{L}\p{N}._-]+/gu,`-`).replace(/^\.+/,``)||`project`}.lcd.json`,document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(i),1e3),p=t,g=r,v(),u.textContent=`Project download started`}catch(e){u.textContent=`Could not save project`,window.alert(e.message)}finally{y(!1)}}s.addEventListener(`click`,S),window.addEventListener(`keydown`,e=>{(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`s`&&(e.preventDefault(),S())}),window.addEventListener(`beforeunload`,e=>{_()&&(e.preventDefault(),e.returnValue=``)}),v()}function O(e){return String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&apos;`)}function Te(e,t){if(!Number.isInteger(e)||!Number.isInteger(t)||e<1||t<1||e>16384||t>16384||e*t>16777216)throw Error(`Use whole-pixel dimensions up to 16,384 per side and 16 megapixels total for SVG export.`)}function Ee(e){let{width:t,height:n,background:r}=e.display;Te(t,n);let i=[],a=[];for(let t of e.elements)if(t.type===`text`){let e=`clip-${t.id}`;a.push(`    <clipPath id="${O(e)}"><rect x="${t.x}" y="${t.y}" width="${t.width}" height="${t.height}" /></clipPath>`);let n=String(t.text??``).replace(/[\t\n\r\f ]+/g,` `).replace(/^ | $/g,``),r=O(t.fontFamily||`monospace`),o=O(t.color||`#a8d9a8`),s=O(t.fontWeight||`400`),c=Number(t.fontSize)||12,l=t.y+t.height/2;i.push(`  <g clip-path="url(#${O(e)})">\n    <text x="${t.x}" y="${l}" dominant-baseline="central" fill="${o}" font-family="${r}" font-size="${c}px" font-weight="${s}" xml:space="preserve">${O(n)}</text>\n  </g>`)}else if(t.type===`rectangle`){let e=Number(t.strokeWidth)||0,n=O(t.stroke||`transparent`),r=O(t.fill||`transparent`);if(e>0&&t.stroke&&t.stroke!==`transparent`){let a=e/2,o=t.x+a,s=t.y+a,c=Math.max(0,t.width-e),l=Math.max(0,t.height-e);i.push(`  <rect x="${o}" y="${s}" width="${c}" height="${l}" fill="${r}" stroke="${n}" stroke-width="${e}" />`)}else i.push(`  <rect x="${t.x}" y="${t.y}" width="${t.width}" height="${t.height}" fill="${r}" />`)}else if(t.type===`circle`){let e=Number(t.strokeWidth)||0,n=O(t.stroke||`transparent`),r=O(t.fill||`transparent`),a=t.x+t.width/2,o=t.y+t.height/2,s=Math.max(0,t.width/2-e/2),c=Math.max(0,t.height/2-e/2);e>0&&t.stroke&&t.stroke!==`transparent`?i.push(`  <ellipse cx="${a}" cy="${o}" rx="${s}" ry="${c}" fill="${r}" stroke="${n}" stroke-width="${e}" />`):i.push(`  <ellipse cx="${a}" cy="${o}" rx="${t.width/2}" ry="${t.height/2}" fill="${r}" />`)}else if(t.type===`line`){let e=Number(t.strokeWidth)||1,n=O(t.color||`#a8d9a8`),r=t.y+(t.height-e)/2;i.push(`  <rect x="${t.x}" y="${r}" width="${t.width}" height="${e}" fill="${n}" />`)}else if(t.type===`bitmap`){let e=O(t.dataUrl||``);i.push(`  <image href="${e}" x="${t.x}" y="${t.y}" width="${t.width}" height="${t.height}" image-rendering="pixelated" />`)}else throw Error(`Cannot export element type to SVG: ${t.type}`);let o=a.length>0?`  <defs>\n${a.join(`
`)}\n  </defs>\n`:``;return`<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t} ${n}" width="${t}" height="${n}">\n`+o+`  <rect width="${t}" height="${n}" fill="${O(r)}" />\n`+i.join(`
`)+`
</svg>
`}function De(e){let t=structuredClone({display:e.display,elements:e.elements}),n=Ee(t);return{blob:new Blob([n],{type:`image/svg+xml;charset=utf-8`}),width:t.display.width,height:t.display.height,svgString:n}}function Oe(e){let t=document.querySelector(`#export-svg`),n=document.querySelector(`#project-status`);if(!t)return;let r=!1;t.addEventListener(`click`,()=>{if(!r){r=!0,t.disabled=!0,t.textContent=`Exporting…`,n&&(n.textContent=`Preparing SVG…`);try{let{blob:t,width:r,height:i}=De(e),a=URL.createObjectURL(t),o=document.createElement(`a`);o.href=a,o.download=`lcd-mockup-${r}x${i}.svg`,document.body.appendChild(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(a),1e3),n&&(n.textContent=`SVG download started (${r} × ${i} px)`)}catch(e){n&&(n.textContent=`SVG export failed: ${e.message}`)}finally{r=!1,t.disabled=!1,t.textContent=`Export SVG`}}})}function ke(e,t,n,r={}){let{snap:i=!1,snapSize:a=10,displayWidth:o=16384,displayHeight:s=16384,minWidth:c=4,minHeight:l=4}=r,u=n.x,d=n.y;i&&a>0?(u=Math.round(u/a)*a,d=Math.round(d/a)*a):(u=Math.round(u),d=Math.round(d));let{x:f,y:p,width:m,height:h}=t,g=t.x+t.width,_=t.y+t.height;if(e.includes(`e`)){let e=t.width+u;m=Math.max(c,Math.min(o-f,e))}else if(e.includes(`w`)){let e=t.x+u;e=Math.max(0,Math.min(g-c,e)),m=g-e,f=e}if(e.includes(`s`)){let e=t.height+d;h=Math.max(l,Math.min(s-p,e))}else if(e.includes(`n`)){let e=t.y+d;e=Math.max(0,Math.min(_-l,e)),h=_-e,p=e}return{x:Math.round(f),y:Math.round(p),width:Math.round(m),height:Math.round(h)}}var k=null,A=null,j=null;function Ae(e){k=e,k.addEventListener(`pointerdown`,je),k.addEventListener(`dblclick`,Pe),window.addEventListener(`pointermove`,Me),window.addEventListener(`pointerup`,Ne),window.addEventListener(`pointercancel`,Ne),window.addEventListener(`blur`,Ne),k.addEventListener(`pointerleave`,()=>{let e=document.querySelector(`#status-coords`);e&&!A&&!j&&(e.textContent=``)})}function je(e){let t=e.target.closest(`.resize-handle`);if(t){let n=t.dataset.handle,r=t.dataset.elementId,i=f.elements.find(e=>e.id===r);if(!i)return;j={id:r,handle:n,startMouseX:e.clientX,startMouseY:e.clientY,startBox:{x:i.x,y:i.y,width:i.width,height:i.height}},e.preventDefault(),e.stopPropagation();return}let n=e.target.closest(`[data-element-id]`);if(!n){pe(null);return}let r=n.dataset.elementId,i=f.elements.find(e=>e.id===r);i&&(pe(r),A={id:r,startMouseX:e.clientX,startMouseY:e.clientY,startX:i.x,startY:i.y},e.preventDefault())}function Me(e){let t=document.querySelector(`#status-coords`);if(t&&k){let n=k.getBoundingClientRect(),r=f.view.scale||1,i=Math.floor((e.clientX-n.left)/r),a=Math.floor((e.clientY-n.top)/r);i>=0&&i<f.display.width&&a>=0&&a<f.display.height?t.textContent=`X: ${i}  Y: ${a}`:!A&&!j&&(t.textContent=``)}if(j){let t=f.elements.find(e=>e.id===j.id);if(!t)return;let n=f.view.scale||1,r=(e.clientX-j.startMouseX)/n,i=(e.clientY-j.startMouseY)/n,a=ke(j.handle,j.startBox,{x:r,y:i},{snap:f.grid.snap,snapSize:f.grid.size,displayWidth:f.display.width,displayHeight:f.display.height,minWidth:t.type===`circle`?10:4,minHeight:t.type===`circle`?10:t.type===`line`?1:4});T(t.id,a,!1),M();return}if(!A)return;let n=f.elements.find(e=>e.id===A.id);if(!n)return;let r=f.view.scale||1,i=(e.clientX-A.startMouseX)/r,a=(e.clientY-A.startMouseY)/r,o=A.startX+i,s=A.startY+a;if(f.grid.snap){let e=f.grid.size;o=Math.round(o/e)*e,s=Math.round(s/e)*e}o=Math.max(0,Math.min(f.display.width-n.width,o)),s=Math.max(0,Math.min(f.display.height-n.height,s)),T(n.id,{x:Math.round(o),y:Math.round(s)},!1),M()}function Ne(){if(j){j=null,n();return}A&&(A=null,n())}function Pe(e){let t=e.target.closest(`[data-element-id]`);if(!t)return;let n=t.dataset.elementId,r=f.elements.find(e=>e.id===n);if(!r||r.type!==`text`||t.querySelector(`.inline-text-editor`))return;let i=document.createElement(`input`);i.type=`text`,i.className=`inline-text-editor`,i.value=r.text||``,i.style.position=`absolute`,i.style.left=`0`,i.style.top=`0`,i.style.width=`100%`,i.style.height=`100%`,i.style.fontSize=`${r.fontSize}px`,i.style.fontFamily=r.fontFamily||`monospace`,i.style.fontWeight=String(r.fontWeight||`400`),i.style.color=r.color,i.style.background=`rgba(0, 0, 0, 0.85)`,i.style.border=`1px solid #8be28b`,i.style.outline=`none`,i.style.padding=`0 4px`,i.style.zIndex=`500`;function a(){if(i.parentNode){let e=i.value;i.remove(),T(r.id,{text:e})}}i.addEventListener(`blur`,a),i.addEventListener(`keydown`,e=>{e.key===`Enter`?a():e.key===`Escape`&&i.remove(),e.stopPropagation()}),t.appendChild(i),i.focus(),i.select()}function M(){if(!k)return;let{width:e,height:t,background:n}=f.display,r=f.view.scale||1;k.style.width=`${e}px`,k.style.height=`${t}px`,k.style.backgroundColor=n,k.style.transform=`scale(${r})`,k.style.transformOrigin=`center center`,k.classList.toggle(`grid-enabled`,f.grid.enabled),k.style.setProperty(`--grid-size`,`${f.grid.size}px`),k.style.setProperty(`--view-scale`,String(r)),k.innerHTML=``;for(let e of f.elements)k.appendChild(Fe(e));if(f.overlay?.enabled&&f.reference?.src){let e=document.createElement(`img`);e.className=`canvas-reference-overlay`,e.src=f.reference.src,e.alt=`Reference Overlay`,e.style.position=`absolute`,e.style.left=`0`,e.style.top=`0`,e.style.width=`100%`,e.style.height=`100%`,e.style.objectFit=`fill`,e.style.opacity=String(f.overlay.opacity??.4),e.style.pointerEvents=`none`,e.style.zIndex=`100`,k.appendChild(e)}}function Fe(e){let t=document.createElement(`div`);return t.className=`canvas-element`,t.dataset.elementId=e.id,t.style.left=`${e.x}px`,t.style.top=`${e.y}px`,t.style.width=`${e.width}px`,t.style.height=`${e.height}px`,e.id===f.selectedId&&(t.classList.add(`selected`),Ve(t,e)),e.type===`text`&&Le(t,e),e.type===`rectangle`&&Re(t,e),e.type===`circle`&&ze(t,e),e.type===`line`&&Be(t,e),e.type===`bitmap`&&Ie(t,e),t}function Ie(e,t){e.classList.add(`element-bitmap`);let n=e.querySelector(`img`);n||(n=document.createElement(`img`),n.className=`canvas-bitmap-img`,n.style.width=`100%`,n.style.height=`100%`,n.style.objectFit=`fill`,n.style.imageRendering=`pixelated`,n.style.pointerEvents=`none`,n.style.userSelect=`none`,n.draggable=!1,e.appendChild(n)),n.src=t.dataUrl||``,n.style.opacity=t.opacity===void 0?`1`:String(t.opacity)}function Le(e,t){e.classList.add(`text-element`),e.textContent=t.text,e.style.color=t.color,e.style.fontSize=`${t.fontSize}px`,e.style.fontFamily=t.fontFamily,e.style.fontWeight=t.fontWeight,e.style.lineHeight=`1`}function Re(e,t){e.classList.add(`rectangle-element`),e.style.background=t.fill,e.style.border=`${t.strokeWidth}px solid ${t.stroke}`,e.style.boxSizing=`border-box`}function ze(e,t){e.classList.add(`circle-element`),e.style.background=t.fill,e.style.border=`${t.strokeWidth}px solid ${t.stroke}`,e.style.borderRadius=`50%`,e.style.boxSizing=`border-box`}function Be(e,t){e.classList.add(`line-element`);let n=document.createElement(`div`);n.style.width=`100%`,n.style.height=`${t.strokeWidth}px`,n.style.background=t.color,n.style.pointerEvents=`none`,e.appendChild(n)}function Ve(e,t){let n=t.type===`line`?[`w`,`e`]:[`nw`,`n`,`ne`,`e`,`se`,`s`,`sw`,`w`];for(let r of n){let n=document.createElement(`div`);n.className=`resize-handle handle-${r}`,n.dataset.handle=r,n.dataset.elementId=t.id,e.appendChild(n)}}var He=[`.ttf`,`.otf`,`.woff`,`.woff2`];function Ue(e){return!e||typeof e!=`string`?`CustomFont`:e.replace(/\.[^/.]+$/,``).replace(/[^a-zA-Z0-9_\-\s]/g,``).trim().replace(/\s+/g,` `)||`CustomFont`}function We(e){if(!e||!e.name)return!1;let t=e.name.toLowerCase();return He.some(e=>t.endsWith(e))}async function Ge(e){if(!We(e))throw Error(`Unsupported font format. Please upload .ttf, .otf, .woff, or .woff2 files.`);let t=Ue(e.name),n=await e.arrayBuffer();if(typeof FontFace>`u`)throw Error(`FontFace API is not supported in this environment.`);let r=new FontFace(t,n);return await r.load(),document?.fonts&&document.fonts.add(r),t}function Ke(e,t){let n=f.display.width||320,r=f.display.height||240;return{x:Math.max(0,Math.round((n-e)/2)),y:Math.max(0,Math.round((r-t)/2))}}function qe(e={}){let t=Math.max(40,e.width||60),n=Math.max(20,e.height||28),r=Ke(t,n),i=e.x===void 0?r.x:e.x,a=e.y===void 0?r.y:e.y,o=e.stroke||`#a8d9a8`,s=e.fill||`#a8d9a8`,c=e.level===void 0?3:e.level,l=t-6,u=[];u.push({id:g(),type:`rectangle`,name:`Battery Frame`,x:i,y:a,width:l,height:n,fill:`transparent`,stroke:o,strokeWidth:2});let d=Math.round(n*.45);u.push({id:g(),type:`rectangle`,name:`Battery Anode`,x:i+l,y:a+Math.round((n-d)/2),width:6,height:d,fill:s,stroke:o,strokeWidth:1});let f=l-8-4,p=Math.max(2,Math.floor(f/3)),m=n-8;for(let e=0;e<Math.min(3,Math.max(0,c));e++)u.push({id:g(),type:`rectangle`,name:`Battery Bar ${e+1}`,x:i+4+e*(p+2),y:a+4,width:p,height:m,fill:s,stroke:s,strokeWidth:1});return u}function Je(e={}){let t=Math.max(80,e.width||180),n=Math.max(16,e.height||26),r=Math.min(100,Math.max(0,e.percent===void 0?65:e.percent)),i=Ke(t,n),a=e.x===void 0?i.x:e.x,o=e.y===void 0?i.y:e.y,s=e.stroke||`#a8d9a8`,c=e.fill||`#a8d9a8`,l=[];l.push({id:g(),type:`rectangle`,name:`Progress Frame`,x:a,y:o,width:t,height:n,fill:`transparent`,stroke:s,strokeWidth:2});let u=t-6,d=Math.max(1,Math.round(r/100*u));return l.push({id:g(),type:`rectangle`,name:`Progress Fill`,x:a+3,y:o+3,width:d,height:n-6,fill:c,stroke:c,strokeWidth:1}),l.push({id:g(),type:`text`,name:`Progress Label`,x:a+t+8,y:o+Math.round((n-18)/2),width:48,height:18,text:`${r}%`,fontSize:14,fontFamily:`Courier New`,fontWeight:700,color:s}),l}function Ye(e={}){let t=Math.max(60,e.width||100),n=Math.max(20,e.height||32),r=e.label||`READY`,i=Ke(t,n),a=e.x===void 0?i.x:e.x,o=e.y===void 0?i.y:e.y,s=e.stroke||`#a8d9a8`,c=e.fill||`#25382b`,l=[];return l.push({id:g(),type:`rectangle`,name:`Badge Box`,x:a,y:o,width:t,height:n,fill:c,stroke:s,strokeWidth:2}),l.push({id:g(),type:`text`,name:`Badge Text`,x:a+4,y:o+Math.round((n-18)/2),width:t-8,height:18,text:r,fontSize:14,fontFamily:`Courier New`,fontWeight:700,color:s}),l}function Xe(e={}){let t=Math.max(100,e.width||140),n=Math.max(50,e.height||64),r=e.label||`TEMP`,i=e.value||`24.5`,a=e.unit||`°C`,o=Ke(t,n),s=e.x===void 0?o.x:e.x,c=e.y===void 0?o.y:e.y,l=e.stroke||`#a8d9a8`,u=[];return u.push({id:g(),type:`rectangle`,name:`${r} Card`,x:s,y:c,width:t,height:n,fill:`transparent`,stroke:l,strokeWidth:1}),u.push({id:g(),type:`text`,name:`${r} Header`,x:s+6,y:c+4,width:t-12,height:16,text:r,fontSize:10,fontFamily:`Courier New`,fontWeight:600,color:l}),u.push({id:g(),type:`text`,name:`${r} Value`,x:s+6,y:c+24,width:t-42,height:32,text:i,fontSize:22,fontFamily:`Courier New`,fontWeight:700,color:l}),u.push({id:g(),type:`text`,name:`${r} Unit`,x:s+t-36,y:c+32,width:30,height:20,text:a,fontSize:12,fontFamily:`Courier New`,fontWeight:600,color:l}),u}function Ze(e,t={}){let n=[];return e===`battery`?n=qe(t):e===`progress`?n=Je(t):e===`badge`?n=Ye(t):e===`gauge`&&(n=Xe(t)),n.length>0&&i(n),n}var N=null;function Qe(e){return new Promise((t,n)=>{if(!e){n(Error(`No file selected.`));return}if(!e.type.startsWith(`image/`)){n(Error(`Please select an image file.`));return}N&&URL.revokeObjectURL(N),N=URL.createObjectURL(e);let r=new Image;r.onload=()=>{me({src:N,fileName:e.name,naturalWidth:r.naturalWidth,naturalHeight:r.naturalHeight}),t({width:r.naturalWidth,height:r.naturalHeight,src:N})},r.onerror=()=>{n(Error(`Image could not be loaded.`))},r.src=N})}function $e(){let e=f.reference;e.src&&E({width:e.naturalWidth,height:e.naturalHeight})}function et(e,t=`sample.png`){return new Promise((n,r)=>{N&&=(URL.revokeObjectURL(N),null);let i=new Image;i.crossOrigin=`anonymous`,i.onload=()=>{me({src:e,fileName:t,naturalWidth:i.naturalWidth,naturalHeight:i.naturalHeight}),n({width:i.naturalWidth,height:i.naturalHeight,src:e})},i.onerror=()=>{r(Error(`Sample image could not be loaded.`))},i.src=e})}function tt(){N&&=(URL.revokeObjectURL(N),null),me({src:null,fileName:null,naturalWidth:0,naturalHeight:0})}var nt=[{id:`controller`,title:`🎛️ Industrial HMI`,subtitle:`128 × 64 Graphic LCD`,url:`../samples/controller.png`},{id:`marlin-3d`,title:`🖨️ 3D Printer (Marlin)`,subtitle:`128 × 64 Blue LCD`,url:`../samples/marlin-printer.png`},{id:`iot-weather`,title:`📟 IoT Weather Station`,subtitle:`128 × 64 ESP32 OLED`,url:`../samples/iot-station.png`}];async function rt(e){if(!e||!e.display)return``;let t={d:{w:e.display.width,h:e.display.height,b:e.display.background},e:(e.elements||[]).map(e=>{let t={i:e.id,t:e.type,x:e.x,y:e.y,w:e.width,h:e.height};return e.text===void 0?e.content!==void 0&&(t.c=e.content):t.c=e.text,e.fontFamily&&(t.f=e.fontFamily),e.fontSize&&(t.s=e.fontSize),e.color&&(t.cl=e.color),e.stroke&&(t.st=e.stroke),e.strokeWidth&&(t.sw=e.strokeWidth),e.fill&&(t.fl=e.fill),e.radius!==void 0&&(t.r=e.radius),e.x1!==void 0&&(t.x1=e.x1),e.y1!==void 0&&(t.y1=e.y1),e.x2!==void 0&&(t.x2=e.x2),e.y2!==void 0&&(t.y2=e.y2),e.symbolSubtype&&(t.sub=e.symbolSubtype),e.value!==void 0&&(t.val=e.value),e.max!==void 0&&(t.max=e.max),t})},n=JSON.stringify(t),r=new Blob([n]).stream().pipeThrough(new CompressionStream(`deflate-raw`)),i=await new Response(r).arrayBuffer(),a=new Uint8Array(i),o=``;for(let e=0;e<a.length;e++)o+=String.fromCharCode(a[e]);return btoa(o).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``)}async function it(e){if(!e)return null;let t=e.replace(/^#p=/,``).replace(/^#/,``).trim();if(!t)return null;for(t=t.replace(/-/g,`+`).replace(/_/g,`/`);t.length%4!=0;)t+=`=`;let n=atob(t),r=new Uint8Array(n.length);for(let e=0;e<n.length;e++)r[e]=n.charCodeAt(e);let i=new Blob([r]).stream().pipeThrough(new DecompressionStream(`deflate-raw`)),a=await new Response(i).text(),o=JSON.parse(a);return{display:{width:o.d?.w||128,height:o.d?.h||64,background:o.d?.b||`#18211b`},elements:(o.e||[]).map((e,t)=>({id:e.i||`el_${t}_${Math.random().toString(36).slice(2,6)}`,type:e.t||`text`,x:e.x||0,y:e.y||0,width:e.w||10,height:e.h||10,...e.c===void 0?{}:{content:e.c,text:e.c},...e.f?{fontFamily:e.f}:{},...e.s?{fontSize:e.s}:{},...e.cl?{color:e.cl}:{},...e.st?{stroke:e.st}:{},...e.sw?{strokeWidth:e.sw}:{},...e.fl?{fill:e.fl}:{},...e.r===void 0?{}:{radius:e.r},...e.x1===void 0?{}:{x1:e.x1},...e.y1===void 0?{}:{y1:e.y1},...e.x2===void 0?{}:{x2:e.x2},...e.y2===void 0?{}:{y2:e.y2},...e.sub?{symbolSubtype:e.sub}:{},...e.val===void 0?{}:{value:e.val},...e.max===void 0?{}:{max:e.max}}))}}function at(e=document){let t=[...e.querySelectorAll(`details.menu`)];for(let e of t)e.addEventListener(`toggle`,()=>{if(e.open)for(let n of t)n!==e&&(n.open=!1)}),e.addEventListener(`click`,t=>{t.target.closest(`.menu-items button, .menu-items a`)&&(e.open=!1)});e.addEventListener(`pointerdown`,e=>{for(let n of t)n.open&&!n.contains(e.target)&&(n.open=!1)}),e.addEventListener(`keydown`,e=>{let n=t.find(e=>e.open);e.key===`Escape`&&n&&(n.open=!1,n.querySelector(`summary`).focus())})}function ot({subscribe:e,getSelectedId:t,onLayout:n}){let r=document.querySelector(`.studio`),i=[...document.querySelectorAll(`.panel-switch [data-panel]`)];function a(e){r.dataset.panel=e;for(let t of i)t.setAttribute(`aria-pressed`,String(t.dataset.panel===e))}for(let e of i)e.addEventListener(`click`,()=>a(e.dataset.panel));let o=t();e(()=>{let e=t();e&&e!==o&&a(`right`),o=e}),a(`left`),window.matchMedia(`(max-width: 900px)`).addEventListener(`change`,()=>requestAnimationFrame(n))}function st(e,t){return e===84&&t===48?`nokia`:e===160&&t===32?`charlcd`:e===128&&(t===64||t===32)?`oled`:`industrial`}function ct(e,{width:t,height:n,enabled:r}){if(!e)return;let i=e.querySelector(`.hardware-pcb-shell`);if(!r){i&&i.remove(),e.classList.remove(`has-hardware-shell`);return}e.classList.add(`has-hardware-shell`);let a=st(t,n);i||(i=document.createElement(`div`),i.className=`hardware-pcb-shell`,e.prepend(i)),i.dataset.deviceType=a;let o=[`GND`,`VCC`,`SCL`,`SDA`],s=`0.96" I2C OLED (SSD1306)`;a===`nokia`?(o=[`RST`,`CE`,`DC`,`DIN`,`CLK`,`VCC`,`BL`,`GND`],s=`84×48 Graphic LCD (PCD8544)`):a===`charlcd`?(o=[`VSS`,`VDD`,`V0`,`RS`,`RW`,`E`,`D4`,`D5`,`D6`,`D7`,`A`,`K`],s=`16×2 Character LCD (HD44780)`):a===`industrial`&&(o=[`VSS`,`VDD`,`V0`,`RS`,`R/W`,`E`,`DB0..7`,`PSB`,`RST`],s=`${t}×${n} Industrial HMI Controller`),i.innerHTML=`
    <div class="pcb-header-pins">
      ${o.map(e=>`
        <div class="pcb-pin" title="${e}">
          <span class="pin-ring"></span>
          <span class="pin-label">${e}</span>
        </div>
      `).join(``)}
    </div>
    <div class="pcb-screws">
      <span class="pcb-screw top-left"></span>
      <span class="pcb-screw top-right"></span>
      <span class="pcb-screw bottom-left"></span>
      <span class="pcb-screw bottom-right"></span>
    </div>
    <div class="pcb-silkscreen-label">${s}</div>
    <div class="glass-reflection-glare"></div>
  `}var lt=null,P=null,F=0;function ut(){return lt!==null}function dt(e){let t=e.match(/^([^0-9.-]*)(-?\d+(?:\.\d+)?)(.*)$/);if(!t)return null;let n=t[2],r=n.includes(`.`)?n.split(`.`)[1].length:0;return{prefix:t[1],num:parseFloat(n),decimals:r,suffix:t[3]}}function ft(e,t){return ut()||!e||!Array.isArray(e.elements)?!1:(P=JSON.parse(JSON.stringify(e.elements)),F=0,lt=setInterval(()=>{F++,pt(e),typeof t==`function`&&t()},500),!0)}function pt(e){if(!e||!Array.isArray(e.elements))return;let t=F%2==0;for(let n=0;n<e.elements.length;n++){let r=e.elements[n],i=P&&P[n];if(r.type===`text`){let e=i&&i.text||r.text||``,a=e.match(/^(\d{1,2})(:)(\d{2})(:?\d{0,2})(.*)$/);if(a){r.text=`${a[1]}${t?`:`:` `}${a[2],a[3]}${a[4]?t?a[4]:a[4].replace(`:`,` `):``}${a[5]||``}`;continue}if(/^\d{1,3}\s*%$/.test(e.trim())){let t=parseInt(e,10),n=Math.sin(F*.15)*5;r.text=`${Math.max(5,Math.min(100,Math.round(t+n)))}%`;continue}let o=dt(e);if(o&&(o.suffix.includes(`°`)||o.suffix.toLowerCase().includes(`c`)||o.suffix.toLowerCase().includes(`v`)||o.suffix.toLowerCase().includes(`hpa`)||o.suffix.toLowerCase().includes(`rpm`)||o.suffix.toLowerCase().includes(`bar`))){let e=Math.sin((F+n*3)*.25)*.4,t=(o.num+e).toFixed(o.decimals);r.text=`${o.prefix}${t}${o.suffix}`;continue}}if(r.type===`rect`&&r.fill&&i&&i.width>10&&i.width<(e.display?.width||128)){let e=i.width,t=Math.round(Math.sin((F+n)*.2)*6);r.width=Math.max(2,e+t)}}}function mt(e,t){return ut()?(clearInterval(lt),lt=null,e&&P&&(e.elements=JSON.parse(JSON.stringify(P)),P=null),typeof t==`function`&&t(),!0):!1}var ht=`lcd_hex_handoff`;document.querySelector(`#app`).innerHTML=`
  <div class="studio">

    <header class="topbar">

      <div class="brand">
        <a class="brand-icon" href="../" title="Back to the converter" aria-label="OLED2C home">2C</a>

        <div class="brand-copy">
          <strong>OLED2C</strong>
          <span id="project-title">Untitled Project</span>
        </div>
      </div>

      <div class="toolbar">

        <details class="menu">
          <summary>File</summary>
          <div class="menu-items">
            <button type="button" id="new-project">New</button>
            <button type="button" id="open-project">Open…</button>
            <button type="button" id="save-project">Save…</button>
            <hr>
            <button type="button" id="shortcuts-button">Keyboard shortcuts</button>
            <a href="../tools/" id="free-tools-link">All tools</a>
            <a href="https://buymeacoffee.com/mitra.zahiri" target="_blank" rel="noopener noreferrer" id="buy-me-coffee-btn">Buy me a coffee</a>
          </div>
        </details>

        <button type="button" class="icon-only" id="undo-button" disabled title="Undo (Ctrl+Z)" aria-label="Undo">↶</button>
        <button type="button" class="icon-only" id="redo-button" disabled title="Redo (Ctrl+Shift+Z)" aria-label="Redo">↷</button>

        <div class="toolbar-space"></div>

        <button type="button" id="share-project" title="Copy a link that contains this project">Share</button>

        <details class="menu menu-right">
          <summary class="export-button">Export</summary>
          <div class="menu-items">
            <button type="button" id="export-c">Code <small>C, Arduino, MicroPython, hex</small></button>
            <button type="button" id="export-png">PNG image</button>
            <button type="button" id="export-svg">SVG image</button>
          </div>
        </details>

      </div>

      <input id="project-file-input" type="file" accept=".json,.lcd.json,application/json" hidden>
    </header>


    <!-- ============================================= -->
    <!-- LEFT SIDEBAR                                  -->
    <!-- ============================================= -->

    <aside class="sidebar left-sidebar">



      <section class="panel">

        <div class="panel-title">
          ADD
        </div>

        <div class="element-grid">

          <button
            class="element-card"
            data-element-type="text"
            type="button"
          >
            <span class="element-icon">
              T
            </span>

            <span>
              Text
            </span>
          </button>


          <button
            class="element-card"
            data-element-type="rectangle"
            type="button"
          >
            <span class="element-icon">
              □
            </span>

            <span>
              Rectangle
            </span>
          </button>


          <button
            class="element-card"
            data-element-type="line"
            type="button"
          >
            <span class="element-icon">
              ─
            </span>

            <span>
              Line
            </span>
          </button>


          <button
            class="element-card"
            data-element-type="circle"
            type="button"
          >
            <span class="element-icon">
              ○
            </span>

            <span>
              Circle
            </span>
          </button>

          <button
            class="element-card"
            id="btn-upload-image-element"
            type="button"
            title="Upload custom PNG image, logo or icon as a canvas layer"
          >
            <span class="element-icon">
              ▨
            </span>

            <span>
              Image
            </span>
          </button>

          <button
            class="element-card"
            data-element-type="icon"
            type="button"
            title="Insert LCD Icon / Symbol (⚡, ★, ♥, ⚙️)"
          >
            <span class="element-icon">
              ★
            </span>

            <span>
              Icon
            </span>
          </button>

          <button class="element-card" data-stencil-type="battery" type="button" title="Insert Battery Indicator (Frame + Terminal + Bars)">
            <span class="element-icon">▥</span>
            <span>Battery</span>
          </button>
          <button class="element-card" data-stencil-type="progress" type="button" title="Insert Progress Bar with Frame & Fill">
            <span class="element-icon">▬</span>
            <span>Progress</span>
          </button>
          <button class="element-card" data-stencil-type="badge" type="button" title="Insert Status Badge / Button">
            <span class="element-icon">▣</span>
            <span>Badge</span>
          </button>
          <button class="element-card" data-stencil-type="gauge" type="button" title="Insert Numeric Gauge Box Readout">
            <span class="element-icon">12</span>
            <span>Gauge</span>
          </button>
        </div>

        <input
          id="image-element-file-input"
          type="file"
          accept="image/png,image/jpeg,image/svg+xml,image/webp,image/gif"
          hidden
        >

      </section>


      <section class="panel layers-panel">

        <div class="panel-header">

          <div class="panel-title">
            LAYERS
          </div>

          <div class="layer-actions">
            <button type="button" class="layer-action-btn" id="layer-to-front" disabled title="Bring to Front">⇈</button>
            <button type="button" class="layer-action-btn" id="layer-move-up" disabled title="Move Up (PageUp / ])">▲</button>
            <button type="button" class="layer-action-btn" id="layer-move-down" disabled title="Move Down (PageDown / [)">▼</button>
            <button type="button" class="layer-action-btn" id="layer-to-back" disabled title="Send to Back">⇊</button>
          </div>

          <span
            class="layer-count"
            id="layer-count"
          >
            0
          </span>

        </div>

        <div
          class="layers-list"
          id="layers-list"
        ></div>

      </section>

      <details class="panel reference-panel" id="reference-panel">
        <summary class="panel-title">START FROM A PHOTO</summary>


        <div
          class="reference-preview empty"
          id="reference-preview"
        >

          <img
            id="reference-preview-image"
            alt="Reference"
            hidden
          >

          <div
            class="reference-placeholder"
            id="reference-placeholder"
          >
            <strong>No photo yet</strong>

            <span>
              Upload or paste a photo of a screen, or any picture.
            </span>
          </div>

        </div>


        <input
          id="reference-file-input"
          type="file"
          accept="image/png,image/jpeg,image/webp"
          hidden
        >


        <div class="reference-upload-row">
          <button
            class="wide-button primary-button"
            id="upload-reference"
            type="button"
          >
            Upload
          </button>
          <div class="sample-dropdown-container">
            <button
              class="wide-button secondary-button"
              id="try-sample-btn"
              type="button"
              title="Try built-in LCD sample images"
            >
              Try Sample ▾
            </button>
            <div class="sample-dropdown-menu" id="sample-dropdown-menu" hidden></div>
          </div>
          <button
            class="wide-button secondary-button"
            id="reference-from-hex-btn"
            type="button"
            title="Import reference from C code or hex byte array"
          >
            From code
          </button>
        </div>


        <div
          class="reference-info"
          id="reference-info"
          hidden
        >
          <div class="reference-info-meta">
            <strong id="reference-name">Image</strong>
            <span id="reference-size"></span>
          </div>
          <button
            class="reference-remove-btn"
            id="remove-reference"
            type="button"
            title="Remove reference image"
          >
            ✕ Remove
          </button>
        </div>

        <div class="analysis-mode-tabs">
          <button type="button" class="analysis-mode-tab active" id="tab-mode-lcd" data-mode="lcd" title="Extract text & UI from physical LCD displays">
            Read a screen
          </button>
          <button type="button" class="analysis-mode-tab" id="tab-mode-dither" data-mode="dither" title="High-fidelity retro telegraph and 1-bit scanline engraving">
            Photo effect
          </button>
        </div>

        <div class="mode-container-lcd" id="mode-container-lcd">
          <details
            class="analysis-options"
            id="analysis-options-details"
            style="margin: 8px 0; font-size: 11px;"
          >
            <summary style="cursor: pointer; color: #a8d9a8; font-weight: bold; margin-bottom: 6px;">
              What to look for
            </summary>
            <div style="display: flex; flex-direction: column; gap: 5px; padding: 6px 8px; background: rgba(0,0,0,0.25); border-radius: 4px; border: 1px solid #334438;">
              <label style="display: flex; align-items: center; gap: 6px; cursor: pointer;">
                <input type="checkbox" id="opt-detect-text" checked> Text (OCR &amp; 7-Segment)
              </label>
              <label style="display: flex; align-items: center; gap: 6px; cursor: pointer;">
                <input type="checkbox" id="opt-detect-frames" checked> Frames &amp; Lines
              </label>
              <label style="display: flex; align-items: center; gap: 6px; cursor: pointer;">
                <input type="checkbox" id="opt-detect-badges" checked> Badges &amp; Bars
              </label>
              <label style="display: flex; align-items: center; gap: 6px; cursor: pointer;">
                <input type="checkbox" id="opt-detect-circles" checked> Circles &amp; Dots
              </label>
              <label style="display: flex; align-items: center; gap: 6px; cursor: pointer;">
                <input type="checkbox" id="opt-detect-symbols" checked> Symbols &amp; Icons
              </label>
              <label style="display: flex; align-items: center; gap: 6px; cursor: pointer;">
                <input type="checkbox" id="opt-auto-theme" checked> Auto-Adopt Display Palette
              </label>
          <button
            class="wide-button secondary-button"
            id="match-reference-size"
            type="button"
            title="Match canvas dimensions to reference image"
            style="margin-top: 6px; font-size: 11px; padding: 7px 10px;"
          >
            Match screen size to photo
          </button>
            </div>
          </details>

          <button
            class="wide-button analyze-button"
            id="analyze-reference"
            type="button"
            disabled
          >
            Turn into elements
          </button>
        </div>

        <div class="mode-container-dither" id="mode-container-dither" hidden>
          <div class="dither-settings-box">
            <div class="dither-field">
              <label for="dither-algo-select">Engraving &amp; Dither Style:</label>
              <select id="dither-algo-select" class="sidebar-select">
                <option value="telegraphic" selected>📡 Telegraph Engraving (Wirephoto) ★</option>
                <option value="atkinson">🕹️ 1-Bit Dither (Macintosh 1984)</option>
                <option value="floyd-steinberg">Floyd-Steinberg (Smooth Shading)</option>
                <option value="bayer4">📰 Halftone Matrix (Bayer 4×4)</option>
                <option value="bayer8">Bayer 8×8 (Fine Pixel Matrix)</option>
                <option value="threshold">🖋️ Comic Ink / Stencil</option>
              </select>
            </div>

            <!-- Contrast slider (key control) -->
            <div class="dither-slider-group">
              <div class="slider-row">
                <label for="dither-contrast">Contrast</label>
                <span id="dither-contrast-val">+25%</span>
              </div>
              <input type="range" id="dither-contrast" min="-100" max="100" value="25" step="5">
            </div>

            <!-- Clean Collapsible for Advanced / Secondary Settings -->
            <details class="dither-advanced-details" style="font-size: 11px; margin-top: 4px;">
              <summary style="cursor: pointer; color: #8b949e; font-size: 10px; font-weight: 600; padding: 4px 0;">
                More settings
              </summary>
              <div style="display: flex; flex-direction: column; gap: 8px; margin-top: 6px; padding-top: 6px; border-top: 1px solid rgba(255,255,255,0.08);">
            <!-- Primary Telegraph Settings (shown when telegraphic is active) -->
            <div id="telegraphic-options-box" class="telegraphic-options-box">
              <div class="dither-field">
                <label for="telegraphic-spacing">Scanline Spacing (Density):</label>
                <select id="telegraphic-spacing" class="sidebar-select">
                  <option value="2">2 px (Ultra High Detail)</option>
                  <option value="3">3 px (Fine &amp; Crisp Engraving)</option>
                  <option value="4" selected>4 px (Classic Telegraph Facsimile - Recommended)</option>
                  <option value="6">6 px (Retro Wide Scanlines)</option>
                </select>
              </div>

              <div class="dither-field">
                <label for="telegraphic-angle">Scanline Angle:</label>
                <select id="telegraphic-angle" class="sidebar-select">
                  <option value="horizontal" selected>Horizontal (0° Classic Wirephoto)</option>
                  <option value="diagonal">Diagonal (45° Currency Engraving)</option>
                  <option value="crosshatch">Crosshatch (Dual-Axis Shading)</option>
                  <option value="vertical">Vertical (90° Raster)</option>
                </select>
              </div>
            </div>

                <div class="dither-field">
                  <label for="dither-target-select">Target Display Size:</label>
                  <select id="dither-target-select" class="sidebar-select">
                    <option value="fit" selected>Fit to Current Screen</option>
                    <option value="proportional">Preserve Photo Aspect Ratio</option>
                    <option value="avatar">👤 Insert as Corner Avatar</option>
                    <option value="ssd1306">128 × 64 (OLED / SSD1306)</option>
                    <option value="badge">250 × 122 (e-Paper Badge)</option>
                    <option value="nokia">84 × 48 (Nokia 5110)</option>
                    <option value="smartwatch">128 × 128 (Smartwatch)</option>
                  </select>
                </div>

                <div class="dither-field" id="modulation-field">
                  <label for="telegraphic-modulation">Modulation:</label>
                  <select id="telegraphic-modulation" class="sidebar-select">
                    <option value="continuous" selected>Continuous Stroke Weight</option>
                    <option value="pulse">Morse / Telegraph Pulsed Raster</option>
                  </select>
                </div>

                <div class="dither-slider-group" id="max-thickness-group">
                  <div class="slider-row">
                    <label for="telegraphic-max-thickness">Max Stroke Thickness</label>
                    <span id="telegraphic-max-thickness-val">4.5 px</span>
                  </div>
                  <input type="range" id="telegraphic-max-thickness" min="2" max="10" value="4.5" step="0.5">
                </div>

                <div class="dither-slider-group">
                  <div class="slider-row">
                    <label for="dither-brightness">Brightness</label>
                    <span id="dither-brightness-val">0%</span>
                  </div>
                  <input type="range" id="dither-brightness" min="-100" max="100" value="0" step="5">
                </div>

                <div class="dither-slider-group" id="threshold-slider-group">
                  <div class="slider-row">
                    <label for="dither-threshold">Threshold</label>
                    <span id="dither-threshold-val">128</span>
                  </div>
                  <input type="range" id="dither-threshold" min="30" max="225" value="128" step="1">
                </div>

                <div class="dither-checkbox-row">
                  <label>
                    <input type="checkbox" id="dither-invert"> Invert Colors (Negative)
                  </label>
                </div>
              </div>
            </details>
          </div>

          <!-- Hero Action Button - Standalone & Spacious -->
          <button
            class="wide-button dither-action-btn"
            id="apply-dither-button"
            type="button"
            disabled
          >
            Apply effect
          </button>
        </div>

        <div
          class="analysis-message"
          id="analysis-message"
          hidden
        ></div>

        <div
          class="reference-actions"
          id="reference-actions"
          hidden
          style="display: none;"
        ></div>

      </details>

    </aside>


    <!-- ============================================= -->
    <!-- WORKSPACE                                     -->
    <!-- ============================================= -->

    <main class="workspace">

      <div class="workspace-header">

        <div>

          <span
            id="workspace-resolution"
          ></span>

        </div>


        <div class="workspace-actions">

          <div class="overlay-controls" id="overlay-controls" title="Reference Ghost Overlay (compare with original photo)" hidden>
            <label>
              <input type="checkbox" id="overlay-toggle">
              Overlay
            </label>
            <input type="range" id="overlay-opacity" min="0.05" max="1" step="0.05" value="0.4" title="Overlay Opacity">
          </div>

          <details class="menu menu-right">
            <summary>View</summary>
            <div class="menu-items">
              <label><input id="grid-toggle" type="checkbox" checked> Grid</label>
              <label><input id="snap-toggle" type="checkbox" checked> Snap to grid</label>
              <hr>
              <button type="button" id="toggle-simulation" class="workspace-toggle-btn simulation-btn" title="Animates clocks, batteries and numbers">▶ Live Preview</button>
              <button type="button" id="toggle-hardware-shell" class="workspace-toggle-btn" title="Shows the display on its circuit board">Circuit board</button>
            </div>
          </details>

          <button
            id="fit-workspace"
            type="button"
          >
            Fit
          </button>

          <button
            id="zoom-out"
            type="button"
            aria-label="Zoom out"
          >
            −
          </button>

          <span
            class="zoom-label"
            id="zoom-label"
          >
            100%
          </span>

          <button
            id="zoom-in"
            type="button"
            aria-label="Zoom in"
          >
            +
          </button>

        </div>

      </div>


      <div
        class="canvas-area"
        id="canvas-area"
      >

        <div class="display-frame">

          <div
            class="display-canvas"
          ></div>

        </div>

        <div class="canvas-quickstart" id="canvas-quickstart">
          <div class="quickstart-card">
            <div class="quickstart-title">
              <h2>Start with an example</h2>
              <p>Or add your own text and shapes from the panel.</p>
            </div>
            <div class="quickstart-grid">
              <button class="quickstart-card-btn" type="button" data-sample-id="controller">
                <span class="qs-icon">🎛️</span>
                <div class="qs-text">
                  <strong>Industrial HMI</strong>
                  <span>128 × 64 STN Graphic LCD</span>
                </div>
              </button>
              <button class="quickstart-card-btn" type="button" data-sample-id="marlin-3d">
                <span class="qs-icon">🖨️</span>
                <div class="qs-text">
                  <strong>3D Printer Marlin</strong>
                  <span>128 × 64 Blue Graphic LCD</span>
                </div>
              </button>
              <button class="quickstart-card-btn" type="button" data-sample-id="iot-weather">
                <span class="qs-icon">📟</span>
                <div class="qs-text">
                  <strong>IoT Weather Station</strong>
                  <span>128 × 64 ESP32 OLED</span>
                </div>
              </button>
            </div>
          </div>
        </div>

      </div>

    </main>


    <div class="panel-switch" role="group" aria-label="Panels">
      <button type="button" data-panel="left" aria-pressed="true">Add</button>
      <button type="button" data-panel="right" aria-pressed="false">Properties</button>
    </div>


    <!-- ============================================= -->
    <!-- RIGHT SIDEBAR                                 -->
    <!-- ============================================= -->

    <aside class="sidebar right-sidebar">

      <section class="panel">

        <div class="panel-title">
          DISPLAY
        </div>

        <label class="field preset-field">
          <span>
            Screen
          </span>
          <select id="hardware-preset-select">
            <option value="">Custom size</option>
            <option value="ssd1306-128x64">SSD1306 128 × 64 (0.96" OLED)</option>
            <option value="ssd1306-128x32">SSD1306 128 × 32 (0.91" OLED)</option>
            <option value="st7920-128x64">ST7920 128 × 64 (Graphic LCD)</option>
            <option value="nokia-84x48">PCD8544 84 × 48 (Nokia 5110)</option>
            <option value="hd44780-16x2">HD44780 16 × 2 (Character LCD)</option>
            <option value="st7789-240x240">ST7789 240 × 240 (Square IPS)</option>
          </select>
        </label>

        <label class="field preset-field">
          <span>
            Colors
          </span>
          <select id="lcd-preset-select">
            <option value="">Custom colors</option>
            <option value="emerald">Dark Emerald (Default)</option>
            <option value="nokia">Nokia 5110 Matrix</option>
            <option value="stn-blue">Blue STN LCD</option>
            <option value="amber">Industrial Amber</option>
            <option value="oled-cyan">OLED Cyan</option>
            <option value="gray-lcd">Classic Gray LCD</option>
          </select>
        </label>

        <details class="more-fields" id="display-custom">
          <summary>Custom size and background</summary>
        <div class="field-row">

          <label class="field">

            <span>
              Width
            </span>

            <input
              id="display-width"
              type="number"
              min="1"
            >

          </label>


          <label class="field">

            <span>
              Height
            </span>

            <input
              id="display-height"
              type="number"
              min="1"
            >

          </label>

        </div>


        <label class="field">

          <span>
            Background
          </span>

          <div class="color-field">

            <input
              id="display-background"
              type="color"
            >

            <input
              id="display-background-text"
              type="text"
              readonly
            >

          </div>

        </label>
        </details>

      </section>


      <section class="panel properties-panel">

        <div class="panel-title">
          PROPERTIES
        </div>


        <div
          class="properties-empty"
          id="properties-empty"
        >
          <strong>
            Nothing selected
          </strong>

          <span>
            Select an element on the mockup
            or in Layers.
          </span>
        </div>


        <div
          id="properties-content"
          hidden
        >

          <div class="selected-type">

            <span>
              Selected
            </span>

            <strong
              id="property-type"
            ></strong>

          </div>


          <label
            class="field"
            id="property-text-field"
          >

            <span>
              Text
            </span>

            <input
              id="property-text"
              type="text"
            >

          </label>


          <div class="field-row">

            <label class="field">

              <span>
                X
              </span>

              <input
                id="property-x"
                type="number"
              >

            </label>


            <label class="field">

              <span>
                Y
              </span>

              <input
                id="property-y"
                type="number"
              >

            </label>

          </div>


          <div class="field-row">

            <label class="field">

              <span>
                Width
              </span>

              <input
                id="property-width"
                type="number"
                min="1"
              >

            </label>


            <label class="field">

              <span>
                Height
              </span>

              <input
                id="property-height"
                type="number"
                min="1"
              >

            </label>

          </div>


          <div
            id="text-properties"
          >

            <label class="field">

              <span>
                Font
              </span>

              <select
                id="property-font-family"
              >
                <option value="VT323">
                  VT323 (Dot Matrix)
                </option>

                <option value="Share Tech Mono">
                  Share Tech Mono
                </option>

                <option value="Courier New">
                  Courier New
                </option>

                <option value="monospace">
                  Monospace
                </option>

                <option value="Lucida Console">
                  Lucida Console
                </option>

                <option value="Consolas">
                  Consolas
                </option>

                <option value="Trebuchet MS">
                  Trebuchet MS
                </option>

                <option value="Arial">
                  Arial
                </option>

                <option value="Verdana">
                  Verdana
                </option>
              </select>

              <div class="field-row" style="margin-top: 5px;">
                <input type="file" id="font-file-input" accept=".ttf,.otf,.woff,.woff2" hidden>
                <button type="button" class="wide-button" id="load-custom-font-btn" style="padding: 4px 8px; font-size: 11px;">
                  ⭳ Load Custom Font (.ttf / .woff)
                </button>
              </div>

            </label>


            <div class="field-row">

              <label class="field">

                <span>
                  Font Size
                </span>

                <input
                  id="property-font-size"
                  type="number"
                  min="1"
                >

              </label>


              <label class="field">

                <span>
                  Weight
                </span>

                <select
                  id="property-font-weight"
                >
                  <option value="400">
                    Regular
                  </option>

                  <option value="600">
                    Semi Bold
                  </option>

                  <option value="700">
                    Bold
                  </option>
                </select>

              </label>

            </div>


            <label class="field">

              <span>
                Text Color
              </span>

              <input
                id="property-text-color"
                type="color"
              >

            </label>

          </div>


          <div
            id="shape-properties"
          >

            <label
              class="field"
              id="property-fill-field"
            >

              <span>
                Fill
              </span>

              <input
                id="property-fill"
                type="color"
              >

            </label>


            <label class="field">

              <span>
                Stroke / Line Color
              </span>

              <input
                id="property-stroke"
                type="color"
              >

            </label>


            <label class="field">

              <span>
                Stroke Width
              </span>

              <input
                id="property-stroke-width"
                type="number"
                min="1"
                max="50"
              >

            </label>

          </div>

          <div id="bitmap-properties" hidden>
            <div class="field">
              <span>Bitmap Vectorization</span>
              <button type="button" class="wide-button primary-button" id="property-bitmap-vectorize" style="margin-top: 4px;" title="Extract text, boxes, and shapes from this bitmap into editable vector elements">
                ✨ Convert to Editable Elements
              </button>
            </div>

            <div class="field-row" style="margin-top: 8px;">
              <button type="button" class="wide-button" id="property-bitmap-invert" title="Invert bitmap pixels">
                🔄 Invert Pixels
              </button>
              <button type="button" class="wide-button" id="property-bitmap-open-decoder" title="Open this bitmap in Hex to Image decoder">
                📥 Open in Hex
              </button>
            </div>

            <label class="field" style="margin-top: 8px;">
              <span>Bitmap Tint / Recolor</span>
              <div class="field-row">
                <input id="property-bitmap-tint" type="color" value="#a8d9a8">
                <button type="button" class="icon-button" id="property-bitmap-apply-tint" title="Apply tint color to pixels" style="padding: 4px 8px; font-size: 11px;">Apply</button>
              </div>
            </label>

            <label class="field" style="margin-top: 8px;">
              <span>Bitmap Opacity: <strong id="property-bitmap-opacity-val">100%</strong></span>
              <input id="property-bitmap-opacity" type="range" min="10" max="100" value="100">
            </label>
          </div>


          <div class="field">
            <span>Alignment & Distribution</span>
            <div class="alignment-grid">
              <button type="button" class="icon-button" id="align-left" title="Align Left">⇤</button>
              <button type="button" class="icon-button" id="align-center-h" title="Center Horizontally">⇹</button>
              <button type="button" class="icon-button" id="align-right" title="Align Right">⇥</button>
              <button type="button" class="icon-button" id="align-top" title="Align Top">⤒</button>
              <button type="button" class="icon-button" id="align-center-v" title="Center Vertically">⇕</button>
              <button type="button" class="icon-button" id="align-bottom" title="Align Bottom">⤓</button>
            </div>
            <div class="field-row" style="margin-top: 6px;">
              <button type="button" class="icon-button" id="distribute-h" title="Distribute Horizontally (≥3 elements)" style="padding: 5px; font-size: 11px;">⇶ Distribute H</button>
              <button type="button" class="icon-button" id="distribute-v" title="Distribute Vertically (≥3 elements)" style="padding: 5px; font-size: 11px;">⇵ Distribute V</button>
            </div>
          </div>

          <div class="field-row" style="margin-top: 10px;">
            <button
              class="wide-button"
              id="duplicate-element"
              type="button"
            >
              Duplicate
            </button>
            <button
              class="wide-button danger-button"
              id="delete-element"
              type="button"
            >
              Delete
            </button>
          </div>

        </div>

      </section>

    </aside>


    <!-- ============================================= -->
    <!-- STATUS                                        -->
    <!-- ============================================= -->

    <footer class="statusbar">

      <div class="status-left">
        <span id="project-status" role="status" aria-live="polite"></span>

        <span
          id="status-coords"
          style="font-family: monospace; font-size: 11px; margin-left: 12px; color: #8fa394;"
        ></span>

      </div>

    </footer>

    <div id="c-export-modal" class="modal-backdrop" hidden style="display: none;">
      <div class="modal-dialog" style="max-width: 860px;">
        <div class="modal-header">
          <div class="modal-title">
            <span>💻 Code Export</span>
            <span id="c-export-resolution" class="badge">128 × 64 px</span>
            <span id="c-export-format-badge" class="badge" style="background: #1f2a3a; color: #58a6ff;">C / C++</span>
          </div>
          <button type="button" class="icon-button modal-close" id="c-export-close" title="Close (Esc)">✕</button>
        </div>

        <!-- CODE CATEGORY TABS -->
        <div class="code-export-tabs" id="code-export-tabs">
          <button type="button" class="code-tab-btn active" data-tab="c">💻 C / C++ Code</button>
          <button type="button" class="code-tab-btn" data-tab="json">📋 JSON Code</button>
          <button type="button" class="code-tab-btn" data-tab="hex">🔢 Hex Code</button>
          <button type="button" class="code-tab-btn" data-tab="micropython">🐍 MicroPython</button>
          <button type="button" class="code-tab-btn" data-tab="base64">⚡ Base64 / URI</button>
        </div>

        <div class="modal-body">
          <div class="c-export-preview-column">
            <span class="column-title" id="code-preview-title">1-Bit Monochrome Hardware Preview</span>
            <div class="preview-container" id="code-preview-container">
              <canvas id="c-export-preview" class="c-preview-canvas"></canvas>
            </div>

            <!-- MONOCHROME / IMAGE OPTIONS (C, Hex, MicroPython, Base64) -->
            <div class="c-export-options" id="code-mono-options">
              <label class="field">
                <span id="code-format-label">Target Format</span>
                <select id="c-export-format">
                  <option value="adafruit">Adafruit_GFX (Horizontal MSB-first .h)</option>
                  <option value="u8g2">U8g2 / SSD1306 (Vertical 8-px Pages .h)</option>
                  <option value="xbm">XBM (Standard X BitMap / LSB-first .h)</option>
                  <option value="arduino_sketch">Complete Arduino Sketch (.ino)</option>
                </select>
              </label>
              <div class="field-row">
                <label class="field" style="flex: 1;">
                  <span>Luminance Threshold: <strong id="c-export-threshold-val">128</strong></span>
                  <input type="range" id="c-export-threshold" min="1" max="254" value="128">
                </label>
                <label class="checkbox-label" style="margin-top: 18px; margin-left: 10px; white-space: nowrap;">
                  <input type="checkbox" id="c-export-invert">
                  Invert
                </label>
              </div>
            </div>

            <!-- JSON EXPORT OPTIONS -->
            <div class="c-export-options" id="code-json-options" hidden style="display: none;">
              <div class="field-row" style="margin-top: 4px;">
                <label class="checkbox-label">
                  <input type="checkbox" id="code-json-pretty" checked>
                  Pretty-Print (2-space indent)
                </label>
              </div>
              <div class="json-summary-card" style="margin-top: 12px; background: #111518; padding: 12px; border-radius: 6px; font-size: 11px; color: #8fa394; border: 1px solid #282f37; display: flex; flex-direction: column; gap: 6px;">
                <div>📐 Display: <strong id="json-info-res" style="color: #c9d1d9;">128 × 64 px</strong></div>
                <div>🧩 Elements: <strong id="json-info-count" style="color: #c9d1d9;">0 elements</strong></div>
                <div>🎨 Background: <strong id="json-info-bg" style="color: #c9d1d9;">#18211b</strong></div>
              </div>
            </div>
          </div>

          <div class="c-export-code-column">
            <span class="column-title" id="code-column-title">Generated Code</span>
            <textarea id="c-export-code" class="c-code-area" readonly spellcheck="false"></textarea>
            <div class="modal-actions">
              <button type="button" class="wide-button" id="c-export-copy">📋 Copy C Code</button>
              <button type="button" class="wide-button primary-button" id="c-export-download">⭳ Download .h File</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- HEX TO IMAGE DECODER MODAL -->
    <div id="hex-decoder-modal" class="modal-backdrop" hidden style="display: none;">
      <div class="modal-dialog hex-modal-dialog">
        <div class="modal-header">
          <div class="modal-title">
            <span>📥 Hex to Image — Embedded C Bitmap &amp; Byte Decoder</span>
            <span id="hex-decoder-byte-count" class="badge">0 Bytes (0 Bits)</span>
            <span id="hex-decoder-resolution-badge" class="badge">128 × 64 px</span>
            <span id="hex-decoder-status-badge" class="badge status-match">Ready</span>
          </div>
          <div style="display: flex; align-items: center; gap: 6px;">
            <button type="button" class="icon-button" id="hex-decoder-maximize" title="Toggle Fullscreen / Maximize">⛶</button>
            <button type="button" class="icon-button modal-close" id="hex-decoder-close" title="Close (Esc)">✕</button>
          </div>
        </div>
        <div class="modal-body hex-modal-body">
          <!-- LEFT COLUMN: CODE INPUT & CONTROLS -->
          <div class="hex-input-column">
            <div class="hex-column-header">
              <span class="column-title">Hex Code / C Array Input</span>
              <div class="hex-sample-controls">
                <select id="hex-decoder-samples" class="hex-select-compact" title="Load real-world LCD sample code">
                  <option value="">Load Sample Hex ▾</option>
                </select>
                <button type="button" id="hex-decoder-clear" class="hex-btn-compact" title="Clear input">✕ Clear</button>
              </div>
            </div>

            <textarea
              id="hex-decoder-input"
              class="c-code-area hex-code-area"
              spellcheck="false"
              placeholder="// Paste C array, XBM bits, MicroPython bytearray, or raw hex bytes here...&#10;// Example:&#10;// static const unsigned char PROGMEM logo_bmp[] = { 0x00, 0xFF, ... };&#10;// Or raw: 00 FF A1 B2 ... or 0x00, 0xFF..."
            ></textarea>

            <div id="hex-decoder-hint" class="hex-status-banner">
              Paste any C header, XBM, MicroPython array, or raw hex bytes to decode.
            </div>

            <div class="hex-config-card">
              <div class="hex-config-row">
                <label class="field" style="flex: 1.4;">
                  <span>Format / Scan Direction</span>
                  <select id="hex-decoder-format">
                    <option value="adafruit">Adafruit_GFX (Horizontal MSB-first .h)</option>
                    <option value="u8g2">U8g2 / SSD1306 (Vertical 8-px Pages .h)</option>
                    <option value="xbm">XBM (Standard X BitMap / LSB-first .h)</option>
                    <option value="vertical_msb">Vertical / Column-major MSB-first</option>
                    <option value="rgb565_be">RGB565 Color (16-bit Big-Endian / TFT)</option>
                    <option value="rgb565_le">RGB565 Color (16-bit Little-Endian)</option>
                    <option value="gray8">Grayscale (8-bit / 1 Byte per px)</option>
                  </select>
                </label>

                <label class="field" style="flex: 1;">
                  <span>Quick Preset</span>
                  <select id="hex-decoder-presets">
                    <option value="">Choose Preset ▾</option>
                    <option value="128x64">128 × 64 (SSD1306 / ST7920)</option>
                    <option value="128x32">128 × 32 (SSD1306 0.91")</option>
                    <option value="84x48">84 × 48 (Nokia 5110 PCD8544)</option>
                    <option value="128x128">128 × 128 (ST7735 / Color)</option>
                    <option value="240x240">240 × 240 (ST7789 IPS)</option>
                    <option value="240x320">240 × 320 (ILI9341 TFT)</option>
                    <option value="96x64">96 × 64 (OLED)</option>
                    <option value="64x64">64 × 64 (Square Icon)</option>
                    <option value="32x32">32 × 32 (Badge)</option>
                    <option value="16x16">16 × 16 (Small Icon)</option>
                  </select>
                </label>
              </div>

              <div class="hex-config-row" style="align-items: flex-end;">
                <label class="field" style="flex: 1;">
                  <span>Width (px)</span>
                  <input type="number" id="hex-decoder-width" min="1" max="1024" value="128">
                </label>

                <label class="field" style="flex: 1;">
                  <span>Height (px)</span>
                  <input type="number" id="hex-decoder-height" min="1" max="1024" value="64">
                </label>

                <button type="button" id="hex-decoder-auto-height" class="hex-btn-tool" title="Auto-calculate height from byte count and width">
                  ⚡ Auto Height
                </button>

                <button type="button" id="hex-decoder-swap-dim" class="hex-btn-tool" title="Swap Width and Height">
                  ⇄ Swap
                </button>
              </div>
            </div>
          </div>

          <!-- RIGHT COLUMN: LIVE SCREEN PREVIEW & ACTIONS -->
          <div class="hex-preview-column">
            <div class="hex-column-header">
              <span class="column-title">Live Screen &amp; Interactive Pixel Editor</span>
              <div class="hex-zoom-group">
                <span style="font-size: 11px; color: #8fa394; margin-right: 4px;">Zoom:</span>
                <button type="button" class="hex-zoom-btn" data-zoom="1">1×</button>
                <button type="button" class="hex-zoom-btn" data-zoom="2">2×</button>
                <button type="button" class="hex-zoom-btn" data-zoom="3">3×</button>
                <button type="button" class="hex-zoom-btn active" data-zoom="4">4×</button>
                <button type="button" class="hex-zoom-btn" data-zoom="6">6×</button>
                <button type="button" class="hex-zoom-btn" data-zoom="8">8×</button>
                <button type="button" class="hex-zoom-btn" data-zoom="12">12×</button>
                <button type="button" class="hex-zoom-btn" data-zoom="16">16×</button>
              </div>
            </div>

            <!-- BITMAP PIXEL EDITING TOOLBAR (KasperCalc Inspired) -->
            <div class="hex-canvas-toolbar">
              <div class="hex-tool-btn-group" id="hex-tools-group">
                <button type="button" class="hex-tool-btn active" data-tool="draw" id="hex-tool-draw" title="Draw Pixel [D] (click or drag to change pixels, right-click to erase)">✏️ Draw</button>
                <button type="button" class="hex-tool-btn" data-tool="erase" id="hex-tool-erase" title="Erase Pixel [E] (click or drag to clear pixels)">🧹 Erase</button>
                <button type="button" class="hex-tool-btn" data-tool="fill" id="hex-tool-fill" title="Flood Fill [F] (fill an area)">🪣 Fill</button>
                <button type="button" class="hex-tool-btn" data-tool="line" id="hex-tool-line" title="Line Tool [L] (draw a straight line)">📏 Line</button>
                <button type="button" class="hex-tool-btn" data-tool="rect" id="hex-tool-rect" title="Rectangle Tool [R] (draw a box outline)">⬜ Rect</button>
              </div>

              <div class="hex-toolbar-separator"></div>

              <div class="hex-tool-btn-group">
                <button type="button" class="hex-tool-btn" id="hex-tool-undo" title="Undo bit edit (Ctrl+Z)">↩ Undo</button>
                <button type="button" class="hex-tool-btn" id="hex-tool-redo" title="Redo bit edit (Ctrl+Y)">↪ Redo</button>
              </div>

              <div class="hex-toolbar-separator"></div>

              <div class="hex-tool-btn-group">
                <button type="button" class="hex-tool-btn" id="hex-tool-rot90" title="Rotate 90° Clockwise">⟳ 90°</button>
                <button type="button" class="hex-tool-btn" id="hex-tool-flipx" title="Flip Horizontally (Flip X)">↔ Flip X</button>
                <button type="button" class="hex-tool-btn" id="hex-tool-flipy" title="Flip Vertically (Flip Y)">↕ Flip Y</button>
                <button type="button" class="hex-tool-btn" id="hex-tool-invert-bits" title="Invert All Bits (0 ↔ 1)">⌽ Invert</button>
                <button type="button" class="hex-tool-btn" id="hex-tool-clear-canvas" title="Clear All Pixels to 0">🗑 Clear</button>
              </div>
            </div>

            <div class="hex-preview-container" id="hex-preview-wrap">
              <canvas id="hex-decoder-preview" class="hex-preview-canvas" style="touch-action: none;"></canvas>
            </div>

            <!-- KASPERCALC STYLE LIVE INSPECTION BAR -->
            <div id="hex-decoder-pixel-info" class="hex-pixel-info hex-info-grid">
              <span>Size: <b id="hex-info-size">128×64</b></span>
              <span>Cursor: <b id="hex-info-xy">—</b></span>
              <span>Byte: <b id="hex-info-byte">—</b></span>
              <span>Bit: <b id="hex-info-bit">—</b></span>
              <span>Index: <b id="hex-info-idx">—</b></span>
              <span>Pixels ON: <b id="hex-info-count">0</b></span>
            </div>

            <div class="hex-quick-tip">
              💡 <b>Tip:</b> Click or drag on the screen to change pixels; the C/hex code updates as you draw. One click toggles a pixel between 0 and 1. For more room, set Zoom to <b>4×</b>, <b>6×</b> or <b>8×</b>.
            </div>

            <div class="hex-appearance-bar">
              <label class="field" style="margin-bottom: 0;">
                <span style="font-size: 10px;">Color Theme</span>
                <select id="hex-decoder-theme" style="padding: 3px 6px; font-size: 11px;">
                  <option value="matrix">LCD Matrix Green</option>
                  <option value="oled_blue">OLED Cyan Blue</option>
                  <option value="oled_white">OLED Pure White</option>
                  <option value="oled_amber">OLED Amber Yellow</option>
                  <option value="nokia">Nokia 5110 Teal</option>
                  <option value="bw">Paper Black &amp; White</option>
                </select>
              </label>

              <label class="field" style="margin-bottom: 0; width: 45px;">
                <span style="font-size: 10px;">Pixel</span>
                <input type="color" id="hex-decoder-fg-color" value="#a8d9a8" style="padding: 1px; height: 24px; cursor: pointer;">
              </label>

              <label class="field" style="margin-bottom: 0; width: 45px;">
                <span style="font-size: 10px;">Back</span>
                <input type="color" id="hex-decoder-bg-color" value="#18211b" style="padding: 1px; height: 24px; cursor: pointer;">
              </label>

              <label class="checkbox-label" style="margin-top: 14px; white-space: nowrap; font-size: 11px;">
                <input type="checkbox" id="hex-decoder-invert">
                Invert
              </label>

              <label class="checkbox-label" style="margin-top: 14px; white-space: nowrap; font-size: 11px;">
                <input type="checkbox" id="hex-decoder-grid">
                Pixel Grid
              </label>
            </div>

            <div class="hex-actions-grid">
              <button type="button" class="wide-button" id="hex-decoder-copy-img" title="Copy PNG image directly to clipboard">
                📋 Copy Image
              </button>
              <button type="button" class="wide-button" id="hex-decoder-download-png" title="Download decoded image as PNG file">
                ⭳ Download PNG
              </button>
              <button type="button" class="wide-button primary-button" id="hex-decoder-insert-layer" title="Insert decoded bitmap as a new layer into canvas">
                🖼️ Insert as Layer
              </button>
              <button type="button" class="wide-button secondary-button" id="hex-decoder-set-reference" title="Set decoded image as background reference in left sidebar">
                📐 Set as Reference
              </button>
              <button type="button" class="wide-button" id="hex-decoder-set-project" title="Resize project screen and load decoded bitmap as display">
                🖥️ Create Mockup From This
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- KEYBOARD SHORTCUTS MODAL -->
    <div id="shortcuts-modal" class="modal-backdrop" hidden style="display: none;">
      <div class="modal-dialog" style="max-width: 580px;">
        <div class="modal-header">
          <div class="modal-title">
            <span>⌨️ Keyboard Shortcuts</span>
          </div>
          <button type="button" class="icon-button modal-close" id="shortcuts-close" title="Close (Esc)">✕</button>
        </div>
        <div class="modal-body" style="flex-direction: column;">
          <div class="shortcuts-grid">
            <div class="shortcut-group">
              <div class="shortcut-group-title">Clipboard & History</div>
              <div class="shortcut-row">
                <span>Paste Image / Element</span>
                <div class="shortcut-keys"><kbd>Ctrl</kbd> + <kbd>V</kbd></div>
              </div>
              <div class="shortcut-row">
                <span>Copy Selected Element</span>
                <div class="shortcut-keys"><kbd>Ctrl</kbd> + <kbd>C</kbd></div>
              </div>
              <div class="shortcut-row">
                <span>Duplicate Element</span>
                <div class="shortcut-keys"><kbd>Ctrl</kbd> + <kbd>D</kbd></div>
              </div>
              <div class="shortcut-row">
                <span>Undo Action</span>
                <div class="shortcut-keys"><kbd>Ctrl</kbd> + <kbd>Z</kbd></div>
              </div>
              <div class="shortcut-row">
                <span>Redo Action</span>
                <div class="shortcut-keys"><kbd>Ctrl</kbd> + <kbd>Y</kbd></div>
              </div>
              <div class="shortcut-row">
                <span>Hex to Image Decoder</span>
                <div class="shortcut-keys"><kbd>Ctrl</kbd> + <kbd>H</kbd></div>
              </div>
            </div>
            <div class="shortcut-group">
              <div class="shortcut-group-title">Canvas & Selection</div>
              <div class="shortcut-row">
                <span>Nudge Element (1px)</span>
                <div class="shortcut-keys"><kbd>Arrow Keys</kbd></div>
              </div>
              <div class="shortcut-row">
                <span>Fast Nudge (5px)</span>
                <div class="shortcut-keys"><kbd>Shift</kbd> + <kbd>Arrow</kbd></div>
              </div>
              <div class="shortcut-row">
                <span>Layer Up / Down</span>
                <div class="shortcut-keys"><kbd>]</kbd> / <kbd>[</kbd></div>
              </div>
              <div class="shortcut-row">
                <span>Delete Element</span>
                <div class="shortcut-keys"><kbd>Del</kbd> / <kbd>Backspace</kbd></div>
              </div>
              <div class="shortcut-row">
                <span>Open Shortcuts</span>
                <div class="shortcut-keys"><kbd>?</kbd></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- FLOATING TOAST CONTAINER -->
    <div id="toast-container" class="toast-container"></div>

  </div>
`;var gt=document.querySelector(`.display-canvas`),_t=document.querySelector(`#canvas-area`),vt=document.querySelector(`#reference-file-input`),yt=document.querySelector(`#upload-reference`),bt=document.querySelector(`#reference-preview`),I=document.querySelector(`#reference-preview-image`),xt=document.querySelector(`#reference-placeholder`),L=document.querySelector(`#reference-info`);document.querySelector(`#reference-name`),document.querySelector(`#reference-size`);var R=document.querySelector(`#analyze-reference`),z=document.querySelector(`#analysis-message`),B=document.querySelector(`#reference-actions`),St=document.querySelector(`#match-reference-size`),Ct=document.querySelector(`#remove-reference`),wt=document.querySelector(`#fit-workspace`),Tt=document.querySelector(`#zoom-out`),Et=document.querySelector(`#zoom-in`),Dt=document.querySelector(`#zoom-label`),Ot=document.querySelector(`#workspace-resolution`),kt=document.querySelector(`#display-width`),At=document.querySelector(`#display-height`),jt=document.querySelector(`#display-background`),Mt=document.querySelector(`#display-background-text`),Nt=document.querySelector(`#layers-list`),Pt=document.querySelector(`#layer-count`),Ft=document.querySelector(`#properties-empty`),It=document.querySelector(`#properties-content`),Lt=document.querySelector(`#property-type`),Rt=document.querySelector(`#property-text-field`),zt=document.querySelector(`#property-text`),Bt=document.querySelector(`#property-x`),Vt=document.querySelector(`#property-y`),Ht=document.querySelector(`#property-width`),Ut=document.querySelector(`#property-height`),Wt=document.querySelector(`#text-properties`),V=document.querySelector(`#property-font-family`),H=document.querySelector(`#font-file-input`),Gt=document.querySelector(`#load-custom-font-btn`),Kt=document.querySelector(`#property-font-size`),qt=document.querySelector(`#property-font-weight`),Jt=document.querySelector(`#property-text-color`),Yt=document.querySelector(`#shape-properties`),Xt=document.querySelector(`#property-fill-field`),Zt=document.querySelector(`#property-fill`),Qt=document.querySelector(`#property-stroke`),$t=document.querySelector(`#property-stroke-width`),en=document.querySelector(`#bitmap-properties`),U=document.querySelector(`#property-bitmap-vectorize`),tn=document.querySelector(`#property-bitmap-invert`),nn=document.querySelector(`#property-bitmap-tint`),rn=document.querySelector(`#property-bitmap-apply-tint`),an=document.querySelector(`#property-bitmap-opacity`),on=document.querySelector(`#property-bitmap-opacity-val`),sn=document.querySelector(`#property-bitmap-open-decoder`),cn=document.querySelector(`#delete-element`),ln=document.querySelector(`#grid-toggle`),un=document.querySelector(`#snap-toggle`),dn=document.querySelector(`#undo-button`),fn=document.querySelector(`#redo-button`),pn=document.querySelector(`#duplicate-element`),mn=document.querySelector(`#overlay-controls`),W=document.querySelector(`#overlay-toggle`),G=document.querySelector(`#overlay-opacity`),K=document.querySelector(`#lcd-preset-select`),hn=document.querySelector(`#layer-to-front`),gn=document.querySelector(`#layer-move-up`),_n=document.querySelector(`#layer-move-down`),vn=document.querySelector(`#layer-to-back`),yn=document.querySelector(`#align-left`),bn=document.querySelector(`#align-center-h`),xn=document.querySelector(`#align-right`),Sn=document.querySelector(`#align-top`),Cn=document.querySelector(`#align-center-v`),wn=document.querySelector(`#align-bottom`),Tn=document.querySelector(`#distribute-h`),En=document.querySelector(`#distribute-v`);function Dn(){let e=!!f.selectedId,t=f.elements.length>=3;pn&&(pn.disabled=!e),hn&&(hn.disabled=!e),gn&&(gn.disabled=!e),_n&&(_n.disabled=!e),vn&&(vn.disabled=!e),yn&&(yn.disabled=!e),bn&&(bn.disabled=!e),xn&&(xn.disabled=!e),Sn&&(Sn.disabled=!e),Cn&&(Cn.disabled=!e),wn&&(wn.disabled=!e),Tn&&(Tn.disabled=!t),En&&(En.disabled=!t),mn&&(mn.hidden=!f.reference.src)}function On(){dn.disabled=!p(),fn.disabled=!ue()}dn.addEventListener(`click`,()=>{oe()}),fn.addEventListener(`click`,()=>{c()});function kn(){let e=D();e&&l(e.id)}pn&&pn.addEventListener(`click`,kn),W&&W.addEventListener(`change`,()=>{ne(W.checked)}),G&&G.addEventListener(`input`,()=>{te(G.value)}),K&&K.addEventListener(`change`,()=>{K.value&&t(K.value)}),hn&&hn.addEventListener(`click`,()=>s(void 0,`front`)),gn&&gn.addEventListener(`click`,()=>s(void 0,`up`)),_n&&_n.addEventListener(`click`,()=>s(void 0,`down`)),vn&&vn.addEventListener(`click`,()=>s(void 0,`back`)),yn&&yn.addEventListener(`click`,()=>h(void 0,`left`)),bn&&bn.addEventListener(`click`,()=>h(void 0,`center`)),xn&&xn.addEventListener(`click`,()=>h(void 0,`right`)),Sn&&Sn.addEventListener(`click`,()=>h(void 0,`top`)),Cn&&Cn.addEventListener(`click`,()=>h(void 0,`middle`)),wn&&wn.addEventListener(`click`,()=>h(void 0,`bottom`)),Tn&&Tn.addEventListener(`click`,()=>o(`horizontal`)),En&&En.addEventListener(`click`,()=>o(`vertical`)),e(On),e(Dn),On(),Dn(),Ae(gt),document.querySelectorAll(`[data-element-type]`).forEach(e=>{e.addEventListener(`click`,()=>{be(e.dataset.elementType)})}),document.querySelectorAll(`[data-stencil-type]`).forEach(e=>{e.addEventListener(`click`,()=>{Ze(e.dataset.stencilType)})});function An(e){if(!e)return;let t=new FileReader;t.onload=t=>{let n=t.target.result,r=new Image;r.onload=()=>{let t=r.naturalWidth||64,i=r.naturalHeight||64,a=e.name?e.name.replace(/\.[^/.]+$/,``):`Logo`,o=a.charAt(0).toUpperCase()+a.slice(1),s=_e({dataUrl:n,name:o,naturalWidth:t,naturalHeight:i});w(`image_upload`,{width:t,height:i}),Q(`✨ Added "${o}" (${s.width}×${s.height}px) to canvas!`,`info`)},r.src=n},t.readAsDataURL(e)}var jn=document.querySelector(`#btn-upload-image-element`),Mn=document.querySelector(`#image-element-file-input`);jn&&Mn&&(jn.addEventListener(`click`,()=>{Mn.click()}),Mn.addEventListener(`change`,()=>{let e=Mn.files?.[0];e&&(An(e),Mn.value=``)}));var q=document.querySelector(`.workspace`);q&&(q.addEventListener(`dragover`,e=>{e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`copy`),q.classList.add(`drag-over`)}),q.addEventListener(`dragleave`,e=>{e.preventDefault(),q.classList.remove(`drag-over`)}),q.addEventListener(`drop`,e=>{e.preventDefault(),q.classList.remove(`drag-over`);let t=e.dataTransfer?.files;if(t&&t.length>0){let e=t[0];e.type.startsWith(`image/`)&&An(e)}}));var Nn=!1,Pn=!1;function Fn(){let e=f.reference,t=!!e.src;if(t?I.src=e.src:I.removeAttribute(`src`),I.hidden=!t,t&&xt.hidden===!1&&(document.querySelector(`#reference-panel`).open=!0),xt.hidden=t,bt.classList.toggle(`empty`,!t),L&&(L.hidden=!t,t)){let e=document.querySelector(`#reference-name`),t=document.querySelector(`#reference-size`);e&&f.reference.name&&(e.textContent=f.reference.name),t&&f.reference.width&&(t.textContent=`${f.reference.width} × ${f.reference.height} px`)}B&&(B.hidden=!0),R&&(R.disabled=!t);let n=document.querySelector(`#apply-dither-button`);n&&(n.disabled=!t),z&&(z.hidden=!0)}async function In(e){Nn=!0;try{z&&(z.hidden=!0);let t=await e;if(document.querySelector(`#reference-panel`).open=!0,I.src=t.src,I.hidden=!1,xt.hidden=!0,bt.classList.remove(`empty`),L){L.hidden=!1;let e=document.querySelector(`#reference-name`),n=document.querySelector(`#reference-size`);e&&(e.textContent=t.name||`Image`),n&&(n.textContent=`${t.width} × ${t.height} px`)}B&&(B.hidden=!0),R&&(R.disabled=!1);let n=document.querySelector(`#apply-dither-button`);return n&&(n.disabled=!1),$e(),requestAnimationFrame(()=>X()),t}catch(e){return console.error(e),window.alert(e?.message||`Reference image could not be loaded.`),null}finally{Nn=!1}}yt.addEventListener(`click`,()=>{vt.click()}),vt.addEventListener(`change`,async()=>{let e=vt.files?.[0];e&&(await In(Qe(e)),vt.value=``)}),window.addEventListener(`paste`,async e=>{let t=e.target;if(t?.tagName===`INPUT`||t?.tagName===`TEXTAREA`||t?.isContentEditable)return;let n=e.clipboardData?.items;if(n){for(let t of n)if(t.type.startsWith(`image/`)){let n=t.getAsFile();if(n){e.preventDefault(),await In(Qe(n));break}}}});var Ln=document.querySelector(`#try-sample-btn`),J=document.querySelector(`#sample-dropdown-menu`);Ln&&J&&(J.innerHTML=nt.map(e=>`
      <button class="sample-dropdown-item" type="button" data-sample-id="${e.id}">
        <strong>${e.title}</strong>
        <span>${e.subtitle}</span>
      </button>
    `).join(``),Ln.addEventListener(`click`,e=>{e.stopPropagation(),J.hidden=!J.hidden}),document.addEventListener(`click`,()=>{J.hidden=!0}),J.addEventListener(`click`,async e=>{let t=e.target.closest(`.sample-dropdown-item`);if(!t)return;let n=t.dataset.sampleId,r=nt.find(e=>e.id===n);r&&(J.hidden=!0,await In(et(r.url,r.title))&&R.click())})),St.addEventListener(`click`,()=>{$e(),requestAnimationFrame(()=>X())}),Ct.addEventListener(`click`,()=>{tt(),I.removeAttribute(`src`),I.hidden=!0,xt.hidden=!1,bt.classList.add(`empty`),L&&(L.hidden=!0),B.hidden=!0,R.disabled=!0,z&&(z.hidden=!0)}),R.addEventListener(`click`,async()=>{if(!f.reference.src)return;Pn=!0;let e=R.textContent;R.disabled=!0,R.textContent=`Analyzing...`,z.hidden=!1,z.className=`analysis-message`,z.textContent=`Analyzing image...`;try{let e=document.querySelector(`#opt-detect-text`)?.checked??!0,t=document.querySelector(`#opt-detect-frames`)?.checked??!0,r=document.querySelector(`#opt-detect-badges`)?.checked??!0,i=document.querySelector(`#opt-detect-circles`)?.checked??!0,a=document.querySelector(`#opt-detect-symbols`)?.checked??!0,o=document.querySelector(`#opt-auto-theme`)?.checked??!0,s=await ye({detectText:e,detectFrames:t,detectBadges:r,detectCircles:i,detectSymbols:a});ee(!1),o&&s.palette?.background&&E({background:s.palette.background});for(let e of s.elements)ie(e,!1);n(),requestAnimationFrame(()=>X()),z.hidden=!1,z.textContent=`✓ ${s.elements.length} elements detected`,Q(`✓ ${s.elements.length} LCD elements vectorized!`,`info`),setTimeout(()=>{Pn||(z.hidden=!0)},2500)}catch(e){console.error(e),z.className=`analysis-message error`,z.textContent=e?.message||`Analysis failed.`,Q(e?.message||`Analysis failed`,`warn`)}finally{R.disabled=!f.reference.src,R.textContent=e,Pn=!1}});var Y=document.querySelector(`#analyze-telegraphic`);Y?.addEventListener(`click`,async()=>{if(!f.reference.src)return;let e=Y.textContent;Y.disabled=!0,Y.textContent=`Scanning...`,Q(`📡 Scanning telegraph / wirephoto scanlines...`,`info`);try{let e=await y(f.reference.src),t=f.display.width,r=f.display.height;if(f.display.width<=128&&e.naturalWidth>128){let n=e.naturalWidth/(e.naturalHeight||1);n>=1?(t=Math.min(e.naturalWidth,256),r=Math.max(32,Math.round(t/n))):(r=Math.min(e.naturalHeight,256),t=Math.max(32,Math.round(r*n))),E({width:t,height:r})}let i=document.createElement(`canvas`);i.width=t,i.height=r;let a=i.getContext(`2d`);a.imageSmoothingEnabled=!0,a.imageSmoothingQuality=`high`,a.drawImage(e,0,0,t,r);let o=a.getImageData(0,0,t,r),s=f.display.background||`#18211b`,c=s===`#000000`||s===`#18211b`||s.startsWith(`#0`)||s.startsWith(`#1`)?`#a8d9a8`:`#18211b`,l=ge(o,{algorithm:`telegraphic`,lineSpacing:4,minThickness:.4,maxThickness:4.5,contrast:25,brightness:0,invert:!1,fgColor:c,bgColor:s}).createImageData(c,s);a.putImageData(l,0,0);let u=i.toDataURL(`image/png`);ve(u,i);let d={id:`bmp_tele_${Date.now()}`,type:`bitmap`,name:`Telegraph / Wirephoto Engraving`,x:0,y:0,width:t,height:r,dataUrl:u,ditherMethod:`telegraphic`,contrast:25,brightness:0,threshold:128,invert:!1};f.elements=[d],f.selectedId=d.id,n(),requestAnimationFrame(()=>X()),Q(`📡 Telegraph / wirephoto engraving generated! C code and SVG updated.`,`info`)}catch(e){console.error(`Telegraphic scan error:`,e),Q(`Scan error: `+e.message,`error`)}finally{Y.disabled=!f.reference.src,Y.textContent=e}}),kt.addEventListener(`change`,()=>{let e=Math.max(1,Number(kt.value)||1);E({width:e}),X()}),At.addEventListener(`change`,()=>{let e=Math.max(1,Number(At.value)||1);E({height:e}),X()}),jt.addEventListener(`input`,()=>{E({background:jt.value})});function X(){let e=_t.clientWidth<600?48:100,t=Math.max(100,_t.clientWidth-e),n=Math.max(100,_t.clientHeight-e),r=f.display.width,i=f.display.height;if(r<=0||i<=0)return;let a=t/r,o=n/i,s=Math.min(a,o);s=Math.min(4,Math.max(.1,s)),_(s)}wt.addEventListener(`click`,X),Tt.addEventListener(`click`,()=>{let e=f.view.scale;_(e-.25)}),Et.addEventListener(`click`,()=>{let e=f.view.scale;_(e+.25)}),ln.addEventListener(`change`,()=>{u(ln.checked)}),un.addEventListener(`change`,()=>{re(un.checked)});function Rn(){if(Nt.innerHTML=``,Pt.textContent=String(f.elements.length),f.elements.length===0){let e=document.createElement(`div`);e.className=`layers-empty`,e.textContent=`No editable elements yet.`,Nt.appendChild(e);return}[...f.elements].reverse().forEach(e=>{let t=document.createElement(`button`);t.type=`button`,t.className=`layer-item`,e.id===f.selectedId&&t.classList.add(`active`);let n=document.createElement(`span`);n.className=`layer-icon`,n.textContent=zn(e.type);let r=document.createElement(`span`);r.className=`layer-name`,r.textContent=e.type===`text`?e.text:e.name,t.append(n,r),t.addEventListener(`click`,()=>{pe(e.id)}),Nt.appendChild(t)})}function zn(e){return e===`text`?`T`:e===`rectangle`?`□`:e===`circle`?`○`:e===`line`?`─`:`•`}function Bn(){let e=D();if(!e){Ft.hidden=!1,It.hidden=!0;return}Ft.hidden=!0,It.hidden=!1,Lt.textContent=e.type,Bt.value=e.x,Vt.value=e.y,Ht.value=e.width,Ut.value=e.height;let t=e.type===`text`,n=[`rectangle`,`circle`,`line`].includes(e.type);if(Rt.hidden=!t,Wt.hidden=!t,Yt.hidden=!n,t){if(zt.value=e.text,e.fontFamily&&!Array.from(V.options).some(t=>t.value===e.fontFamily)){let t=document.createElement(`option`);t.value=e.fontFamily,t.textContent=`${e.fontFamily} (Custom)`,V.appendChild(t)}V.value=e.fontFamily,Kt.value=e.fontSize,qt.value=String(e.fontWeight),Jt.value=e.color}if(n){let t=e.type===`line`;Xt.hidden=t,t||(Zt.value=Vn(e.fill,`#324638`)),Qt.value=Vn(t?e.color:e.stroke,`#a8d9a8`),$t.value=e.strokeWidth||1}let r=e.type===`bitmap`;if(en&&(en.hidden=!r,r)){let t=Math.round((e.opacity===void 0?1:e.opacity)*100);an&&(an.value=t),on&&(on.textContent=`${t}%`),nn&&e.tint&&(nn.value=e.tint)}}function Vn(e,t){return typeof e==`string`&&/^#[0-9a-f]{6}$/i.test(e)?e:t}function Z(e){let t=D();t&&T(t.id,e)}zt.addEventListener(`input`,()=>{Z({text:zt.value})}),Bt.addEventListener(`change`,()=>{Z({x:Number(Bt.value)||0})}),Vt.addEventListener(`change`,()=>{Z({y:Number(Vt.value)||0})}),Ht.addEventListener(`change`,()=>{Z({width:Math.max(1,Number(Ht.value)||1)})}),Ut.addEventListener(`change`,()=>{Z({height:Math.max(1,Number(Ut.value)||1)})}),V.addEventListener(`change`,()=>{Z({fontFamily:V.value})}),Gt&&H&&(Gt.addEventListener(`click`,()=>{H.click()}),H.addEventListener(`change`,async()=>{let e=H.files?.[0];if(!e)return;let t=document.querySelector(`#project-status`);try{t&&(t.textContent=`Loading font ${e.name}…`);let n=await Ge(e);if(!Array.from(V.options).some(e=>e.value===n)){let e=document.createElement(`option`);e.value=n,e.textContent=`${n} (Custom)`,V.appendChild(e)}V.value=n,Z({fontFamily:n}),t&&(t.textContent=`Loaded font: ${n}`)}catch(e){t&&(t.textContent=`Font error: ${e.message}`)}finally{H.value=``}})),Kt.addEventListener(`change`,()=>{Z({fontSize:Math.max(1,Number(Kt.value)||1)})}),qt.addEventListener(`change`,()=>{Z({fontWeight:Number(qt.value)})}),Jt.addEventListener(`input`,()=>{Z({color:Jt.value})}),Zt.addEventListener(`input`,()=>{Z({fill:Zt.value})}),Qt.addEventListener(`input`,()=>{let e=D();if(e){if(e.type===`line`){Z({color:Qt.value});return}Z({stroke:Qt.value})}}),$t.addEventListener(`change`,()=>{Z({strokeWidth:Math.max(1,Number($t.value)||1)})}),cn.addEventListener(`click`,()=>{let e=D();e&&S(e.id)});function Hn(e){return new Promise(t=>{let n=new Image;n.onload=()=>{let e=document.createElement(`canvas`);e.width=n.width,e.height=n.height;let r=e.getContext(`2d`);r.drawImage(n,0,0);let i=r.getImageData(0,0,e.width,e.height),a=i.data;for(let e=0;e<a.length;e+=4)a[e+3]>0&&(a[e]=255-a[e],a[e+1]=255-a[e+1],a[e+2]=255-a[e+2]);r.putImageData(i,0,0);let o=e.toDataURL(`image/png`);ve(o,e),t(o)},n.src=e})}function Un(e,t){return new Promise(n=>{let r=new Image;r.onload=()=>{let e=document.createElement(`canvas`);e.width=r.width,e.height=r.height;let i=e.getContext(`2d`);i.drawImage(r,0,0);let a=i.getImageData(0,0,e.width,e.height),o=a.data,s=t.replace(`#`,``),c=parseInt(s.slice(0,2),16)||0,l=parseInt(s.slice(2,4),16)||0,u=parseInt(s.slice(4,6),16)||0;for(let e=0;e<o.length;e+=4){let t=.299*o[e]+.587*o[e+1]+.114*o[e+2];o[e+3]>20&&t>20&&(o[e]=c,o[e+1]=l,o[e+2]=u)}i.putImageData(a,0,0);let d=e.toDataURL(`image/png`);ve(d,e),n(d)},r.src=e})}U?.addEventListener(`click`,async()=>{let e=D();if(!e||e.type!==`bitmap`||!e.dataUrl)return;let t=U.textContent;U.disabled=!0,U.textContent=`⏳ Vectorizing...`;try{let t=await ye({detectText:!0,detectFrames:!0,detectBadges:!0,detectCircles:!0,detectSymbols:!0},e.dataUrl);if(t&&t.elements&&t.elements.length>0){let r=e.x||0,i=e.y||0;S(e.id);for(let e of t.elements)ie({...e,x:(e.x||0)+r,y:(e.y||0)+i},!1);n(),Q(`✨ Converted bitmap to ${t.elements.length} editable elements!`,`info`)}else Q(`No distinct text or shape elements detected in this bitmap.`,`warn`)}catch(e){console.error(e),Q(`Vectorization error: `+e.message,`error`)}finally{U.disabled=!1,U.textContent=t}}),tn?.addEventListener(`click`,async()=>{let e=D();e&&e.type===`bitmap`&&e.dataUrl&&(Z({dataUrl:await Hn(e.dataUrl)}),n(),Q(`🔄 Bitmap pixels inverted`,`info`))}),rn?.addEventListener(`click`,async()=>{let e=D();if(!e||e.type!==`bitmap`||!e.dataUrl)return;let t=nn?.value||`#a8d9a8`;Z({dataUrl:await Un(e.dataUrl,t),tint:t}),n(),Q(`🎨 Applied tint color to bitmap`,`info`)}),an?.addEventListener(`input`,()=>{let e=Number(an.value)||100;on&&(on.textContent=`${e}%`),Z({opacity:e/100})}),sn?.addEventListener(`click`,()=>{let e=D();if(!e||e.type!==`bitmap`)return;let t=document.querySelector(`#reference-from-hex-btn`)||document.querySelector(`#open-hex-decoder`);t&&t.click()}),window.addEventListener(`keydown`,e=>{let t=e.target,n=t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement;if(n)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`z`){e.preventDefault(),e.shiftKey?c():oe();return}if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`y`){e.preventDefault(),c();return}if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`v`&&v()){e.preventDefault(),x(),Q(`Pasted element from clipboard`,`info`);return}if(e.key===`?`&&!n){e.preventDefault(),Yn();return}e.key===`Escape`&&Xn();let r=D();if(!r)return;if(e.key===`Delete`||e.key===`Backspace`){S(r.id),e.preventDefault();return}if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`d`){e.preventDefault(),l(r.id);return}if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`c`){e.preventDefault(),m(r.id),Dn();return}if(e.key===`PageUp`||e.key===`]`){e.preventDefault(),s(r.id,e.shiftKey?`front`:`up`);return}if(e.key===`PageDown`||e.key===`[`){e.preventDefault(),s(r.id,e.shiftKey?`back`:`down`);return}let i=e.shiftKey?5:1,a=r.x,o=r.y;if(e.key===`ArrowLeft`)a-=i;else if(e.key===`ArrowRight`)a+=i;else if(e.key===`ArrowUp`)o-=i;else if(e.key===`ArrowDown`)o+=i;else return;a=Math.max(0,Math.min(f.display.width-r.width,a)),o=Math.max(0,Math.min(f.display.height-r.height,o)),T(r.id,{x:a,y:o}),e.preventDefault()});function Wn(){let e=f.display.width,t=f.display.height;kt.value=e,At.value=t,jt.value=f.display.background,Mt.value=f.display.background.toUpperCase(),Ot.textContent=`${e} × ${t} px`,Dt.textContent=`${Math.round(f.view.scale*100)}%`,ln.checked=f.grid.enabled,un.checked=f.grid.snap,W&&(W.checked=!!f.overlay?.enabled),G&&(G.value=String(f.overlay?.opacity??.4)),Dn();let n=document.querySelector(`#canvas-quickstart`);n&&(n.hidden=f.elements.length>0||!!f.reference.src),K&&(K.value=Object.keys(a).find(e=>a[e].background===f.display.background.toLowerCase())||``);let r=document.querySelector(`#hardware-preset-select`);r&&(r.value=Object.keys(b).find(n=>b[n].width===e&&b[n].height===t)||``);let i=document.querySelector(`.display-frame`);i&&f.hardwareShellEnabled&&ct(i,{width:e,height:t,enabled:!0}),Rn(),Bn()}e(()=>{M(),Wn()});var Gn=null;window.addEventListener(`resize`,()=>{clearTimeout(Gn),Gn=setTimeout(X,100)}),M(),Wn(),requestAnimationFrame(()=>{X()}),we({refreshReference:Fn,fitWorkspace:X,isAnalyzing:()=>Pn||Nn}),r(f),Oe(f),le(f);var Kn=se(f,{showToast:Q});qn();function qn(){let e=new URLSearchParams(window.location.search).get(`tool`);if(e===`hex`&&Kn){let e=null;try{e=JSON.parse(sessionStorage.getItem(ht)||`null`),sessionStorage.removeItem(ht)}catch{e=null}if(e?.code){let t=document.querySelector(`#hex-decoder-modal`);t.querySelector(`#hex-decoder-format`).value=e.format||`adafruit`,t.querySelector(`#hex-decoder-width`).value=e.width||128,t.querySelector(`#hex-decoder-height`).value=e.height||64,Kn.openModal(e.code)}else Kn.openModal()}else e===`export`&&document.querySelector(`#export-c`)?.click()}ce(),C(),document.querySelector(`#buy-me-coffee-btn`)?.addEventListener(`click`,()=>{w(`coffee_click`,{location:`header`})});function Q(e,t=`info`){let n=document.querySelector(`#toast-container`);if(!n)return;let r=document.createElement(`div`);r.className=`toast-item toast-${t}`,r.innerHTML=`<span>${t===`warn`?`⚠️`:t===`error`?`❌`:`✅`}</span> <span>${e}</span>`,n.appendChild(r),setTimeout(()=>{r.classList.add(`toast-out`),setTimeout(()=>r.remove(),250)},2500)}function Jn(){let e=document.querySelector(`#hardware-preset-select`);e&&e.addEventListener(`change`,()=>{let t=e.value;if(t&&b[t]){de(t),X();let e=b[t];w(`preset_apply`,{name:t,title:e.name}),Q(`Target display set to ${e.name}`,`info`)}})}var $=document.querySelector(`#shortcuts-modal`);function Yn(){$&&($.removeAttribute(`hidden`),$.hidden=!1,$.classList.add(`open`),$.style.display=`flex`)}function Xn(){$&&($.setAttribute(`hidden`,``),$.hidden=!0,$.classList.remove(`open`),$.style.display=`none`)}function Zn(){let e=document.querySelector(`#shortcuts-button`),t=document.querySelector(`#shortcuts-close`);e?.addEventListener(`click`,Yn),t?.addEventListener(`click`,Xn),$?.addEventListener(`click`,e=>{e.target===$&&Xn()})}function Qn(){let e=document.querySelector(`#canvas-quickstart`);e&&e.querySelectorAll(`.quickstart-card-btn`).forEach(e=>{e.addEventListener(`click`,async()=>{let t=e.dataset.sampleId,n=nt.find(e=>e.id===t);n&&(Q(`Loading ${n.title}...`,`info`),await In(et(n.url,n.title))&&R.click())})})}at(),ot({subscribe:e,getSelectedId:()=>f.selectedId,onLayout:X}),Jn(),Zn(),Qn();function $n(){document.querySelector(`#share-project`)?.addEventListener(`click`,async()=>{try{let e=await rt(f);if(!e){Q(`Empty project cannot be shared`,`warn`);return}window.location.hash=`p=${e}`,w(`share_link_create`),navigator.clipboard&&navigator.clipboard.writeText?(await navigator.clipboard.writeText(window.location.href),Q(`🔗 Share URL copied to clipboard! (Lossless permalink)`,`info`)):Q(`URL updated in address bar!`,`info`)}catch(e){console.error(e),Q(`Failed to create share link`,`error`)}}),window.location.hash&&window.location.hash.startsWith(`#p=`)&&it(window.location.hash).then(e=>{e&&e.display&&Array.isArray(e.elements)&&(Object.assign(f,{display:e.display,elements:e.elements,selectedId:null}),n(),X(),Q(`✨ Loaded shared mockup from URL!`,`info`))}).catch(e=>{console.warn(`Could not load project from URL:`,e)})}function er(){let e=document.querySelector(`#toggle-simulation`);e&&e.addEventListener(`click`,()=>{if(ut())mt(f,()=>{M(),e.innerHTML=`▶ Live Preview`,e.classList.remove(`active`),document.querySelector(`.workspace`)?.classList.remove(`simulating`),Q(`Simulation stopped — original state restored`,`info`)});else{if(!f.elements||f.elements.length===0){Q(`Add or load some elements first to simulate`,`warn`);return}ft(f,()=>{M()})&&(e.innerHTML=`⏸ Stop preview`,e.classList.add(`active`),document.querySelector(`.workspace`)?.classList.add(`simulating`),Q(`▶ Live simulation running (clock & telemetry active)`,`info`))}})}function tr(){let e=document.querySelector(`#toggle-hardware-shell`),t=document.querySelector(`.display-frame`);e&&t&&e.addEventListener(`click`,()=>{f.hardwareShellEnabled=!f.hardwareShellEnabled,ct(t,{width:f.display.width,height:f.display.height,enabled:f.hardwareShellEnabled}),e.classList.toggle(`active`,!!f.hardwareShellEnabled),Q(f.hardwareShellEnabled?`🔘 Breakout PCB & bezel frame enabled`:`Display shell hidden`,`info`)})}$n(),er(),tr();function nr(){let e=document.querySelector(`#tab-mode-lcd`),t=document.querySelector(`#tab-mode-dither`),r=document.querySelector(`#mode-container-lcd`),i=document.querySelector(`#mode-container-dither`);e?.addEventListener(`click`,()=>{e.classList.add(`active`),t?.classList.remove(`active`),r&&(r.hidden=!1),i&&(i.hidden=!0)}),t?.addEventListener(`click`,()=>{t.classList.add(`active`),e?.classList.remove(`active`),i&&(i.hidden=!1),r&&(r.hidden=!0)});let a=document.querySelector(`#dither-contrast`),o=document.querySelector(`#dither-contrast-val`);a?.addEventListener(`input`,()=>{let e=parseInt(a.value,10);o&&(o.textContent=(e>0?`+`:``)+e+`%`)});let s=document.querySelector(`#dither-brightness`),c=document.querySelector(`#dither-brightness-val`);s?.addEventListener(`input`,()=>{let e=parseInt(s.value,10);c&&(c.textContent=(e>0?`+`:``)+e+`%`)});let l=document.querySelector(`#dither-threshold`),u=document.querySelector(`#dither-threshold-val`);l?.addEventListener(`input`,()=>{u&&(u.textContent=l.value)});let d=document.querySelector(`#telegraphic-max-thickness`),p=document.querySelector(`#telegraphic-max-thickness-val`);d?.addEventListener(`input`,()=>{p&&(p.textContent=d.value+` px`)});let m=document.querySelector(`#dither-algo-select`),h=document.querySelector(`#telegraphic-options-box`);document.querySelector(`#apply-dither-button`);function g(){let e=m?.value===`telegraphic`;h&&(h.hidden=!e);let t=document.querySelector(`#modulation-field`),n=document.querySelector(`#max-thickness-group`),r=document.querySelector(`#threshold-slider-group`);t&&(t.hidden=!e),n&&(n.hidden=!e),r&&(r.hidden=e)}m?.addEventListener(`change`,g),g();async function _(){if(!f.reference.src){Q(`Please upload an image or portrait first`,`warn`);return}let e=document.querySelector(`#apply-dither-button`);e&&(e.disabled=!0);try{let e=m?.value===`telegraphic`;Q(e?`📡 Generating authentic retro telegraph / wirephoto scanline engraving...`:`Converting to high-detail 1-bit dither art...`,`info`);let t=await y(f.reference.src),r=document.querySelector(`#dither-target-select`)?.value||`fit`,i=r===`avatar`,a=document.querySelector(`#dither-algo-select`)?.value||`telegraphic`,o=parseInt(document.querySelector(`#dither-contrast`)?.value||`25`,10),s=parseInt(document.querySelector(`#dither-brightness`)?.value||`0`,10),c=parseInt(document.querySelector(`#dither-threshold`)?.value||`128`,10),l=!!document.querySelector(`#dither-invert`)?.checked,u=parseInt(document.querySelector(`#telegraphic-spacing`)?.value||`4`,10),d=document.querySelector(`#telegraphic-angle`)?.value||`horizontal`,p=document.querySelector(`#telegraphic-modulation`)?.value||`continuous`,h=parseFloat(document.querySelector(`#telegraphic-max-thickness`)?.value||`4.5`),g=f.display.width,_=f.display.height;if(i){let e=Math.min(80,Math.max(32,Math.round(f.display.height*.75)));g=e,_=e}else if(r===`ssd1306`)g=128,_=64;else if(r===`badge`)g=250,_=122;else if(r===`nokia`)g=84,_=48;else if(r===`smartwatch`)g=128,_=128;else if(r===`proportional`){let e=t.naturalWidth/(t.naturalHeight||1);e>=1?(g=Math.min(t.naturalWidth,256),_=Math.max(16,Math.round(g/e))):(_=Math.min(t.naturalHeight,256),g=Math.max(16,Math.round(_*e)))}let v=document.createElement(`canvas`);v.width=g,v.height=_;let b=v.getContext(`2d`);b.imageSmoothingEnabled=!0,b.imageSmoothingQuality=`high`,b.drawImage(t,0,0,g,_);let ee=b.getImageData(0,0,g,_),x=f.display.background||`#18211b`,S=x===`#000000`||x===`#18211b`||x.startsWith(`#0`)||x.startsWith(`#1`)?`#a8d9a8`:`#18211b`,te=ge(ee,{algorithm:a,lineSpacing:u,angle:d,modulation:p,maxThickness:h,contrast:o,brightness:s,threshold:c,invert:l,fgColor:S,bgColor:x}).createImageData(S,x);b.putImageData(te,0,0);let ne=v.toDataURL(`image/png`);ve(ne,v);let re=i?`Dithered Avatar`:e?`Telegraph / Wirephoto Engraving`:`1-Bit Dither Portrait`,C={id:`bmp_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,type:`bitmap`,name:re,x:i?10:0,y:i?10:0,width:g,height:_,dataUrl:ne,ditherMethod:a,contrast:o,brightness:s,threshold:c,invert:l};w(`dither_apply`,{algorithm:a,width:g,height:_,avatar:i}),i?(f.elements.push(C),f.selectedId=C.id,n(),Q(`✨ Dithered Avatar inserted into canvas!`,`info`)):(E({width:g,height:_}),f.elements=[C],f.selectedId=C.id,n(),requestAnimationFrame(()=>X()),Q(e?`📡 Telegraph / wirephoto engraving generated! Microcontroller C code ready.`:`✨ 1-Bit Dither Portrait generated! Click "Export C Code" for microcontroller code.`,`info`))}catch(e){console.error(`Dithering error:`,e),Q(`Dithering failed: `+e.message,`error`)}finally{e&&(e.disabled=!f.reference.src)}}document.querySelector(`#apply-dither-button`)?.addEventListener(`click`,_)}nr();