'use strict';
const nav=document.getElementById('nav'), menu=document.getElementById('menu-button'), links=document.getElementById('nav-links');
function closeMenu(){nav.classList.remove('menu-open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('menu-open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');});
links.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('menu-open')){closeMenu();menu.focus();}});window.addEventListener('resize',()=>{if(window.innerWidth>760)closeMenu();});
const scenes=[
 ['obstacle','Candidate cue','A potentially relevant return.','The design would investigate whether this return corresponds to a head-height obstacle in the person’s path, then consider a concise cue if the observation is reliable enough.','Relevance and cue timing still need controlled testing.'],
 ['irrelevant','Possible suppression','An observation outside the path.','The concept would investigate whether an off-path return is irrelevant to the intended cue, reducing unnecessary information rather than announcing every object.','An absence of a cue must not be interpreted as a clear or safe path.'],
 ['unknown','Unknown observation','Not enough usable information.','When observations are absent, stale or uncertain, the proposed system should preserve that uncertainty rather than present a confident detection or reassurance.','No usable observation is not evidence that the environment is safe.']
];
const tabs=Array.from(document.querySelectorAll('[data-scene]'));
function chooseScene(i,focus=false){const s=scenes[i];const panel=document.getElementById('scenario-panel');panel.dataset.mode=s[0];panel.setAttribute('aria-labelledby',tabs[i].id);['scene-state','scene-title','scene-text','scene-limit'].forEach((id,j)=>document.getElementById(id).textContent=s[j+1]);tabs.forEach((t,j)=>{t.tabIndex=j===i?0:-1;t.setAttribute('aria-selected',String(j===i));});if(focus)tabs[i].focus();}
tabs.forEach((t,i)=>{t.addEventListener('click',()=>chooseScene(i));t.addEventListener('keydown',e=>{let j;if(e.key==='ArrowDown'||e.key==='ArrowRight')j=(i+1)%tabs.length;else if(e.key==='ArrowUp'||e.key==='ArrowLeft')j=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=tabs.length-1;else return;e.preventDefault();chooseScene(j,true);});});
