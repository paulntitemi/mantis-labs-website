'use strict';
const nav=document.getElementById('nav');
const menu=document.getElementById('menu-button');
const links=document.getElementById('nav-links');
function handleNav(){nav.classList.toggle('scrolled', window.scrollY > 32);}
handleNav();window.addEventListener('scroll',handleNav,{passive:true});
function closeMenu(){nav.classList.remove('menu-open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('menu-open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');});
links.addEventListener('click',(event)=>{if(event.target.closest('a'))closeMenu();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
window.addEventListener('resize',()=>{if(window.innerWidth>760)closeMenu();});
const principles=[
 ['Research-led engineering','Start with a question, test a hypothesis, and learn from failures. Design decisions should be accountable to observable evidence rather than promising more than the technology can deliver.'],
 ['Privacy by architecture','Investigate sensing and processing that can operate locally, without a camera or an always-connected cloud service. Treat privacy as a design requirement instead of a feature added later.'],
 ['Relevance, not noise','More information is not automatically better. Explore when an observation is relevant, how uncertainty should be communicated and when the wearable ought to remain silent.'],
 ['People at the centre','Assistive technology should fit into everyday life, with accessibility and control informing design decisions. Co-design and appropriate supervised evaluation are goals for subsequent development.']
];
const tabs=Array.from(document.querySelectorAll('[role=tab]'));
function selectPrinciple(index, focus=false){const [title,body]=principles[index];tabs.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===index));tab.tabIndex=i===index?0:-1;});document.getElementById('principle-panel').setAttribute('aria-labelledby','tab-'+index);document.getElementById('principle-title').textContent=title;document.getElementById('principle-text').textContent=body;if(focus)tabs[index].focus();}
tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>selectPrinciple(i));tab.addEventListener('keydown',e=>{let ix;if(e.key==='ArrowDown'||e.key==='ArrowRight')ix=(i+1)%tabs.length;else if(e.key==='ArrowUp'||e.key==='ArrowLeft')ix=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')ix=0;else if(e.key==='End')ix=tabs.length-1;else return;e.preventDefault();selectPrinciple(ix,true);});});
const noteContent=[
 ['Perception','When is more sensing less useful?','A radar module may return signals from more than the immediate space someone needs to navigate. The research question is whether those observations actually help distinguish an obstacle in a path from an irrelevant return. A controlled comparison should include in-path and off-axis targets, matched distances and observations that are missing or uncertain. An unknown observation must never be interpreted as proof of safety.'],
 ['Edge AI','Intelligence without a connection.','Processing signals close to the sensor may reduce dependency on connectivity and allow greater control over data. But a wearable must also operate within strict latency, compute and energy budgets. A useful first experiment compares a fixed sensing frequency with approaches that vary sensing according to movement and the reliability or age of an observation. Comparisons should account for energy actually consumed.'],
 ['Interaction','The right moment to speak.','An assistive wearable must avoid competing with the person wearing it for attention. A warning about every sensed object could be distracting, while a warning that arrives too late may be unhelpful. We want to investigate which cues convey relevant information with minimal complexity, retaining user control and evaluating usefulness with appropriate co-design and supervised testing.']
];
const dialog=document.getElementById('note-dialog');
document.querySelectorAll('[data-note]').forEach(btn=>btn.addEventListener('click',()=>{let n=noteContent[Number(btn.dataset.note)];document.getElementById('note-category').textContent=n[0]+' · Lab note';document.getElementById('note-title').textContent=n[1];document.getElementById('note-body').textContent=n[2];dialog.showModal();}));
dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
const contactToggle=document.getElementById('contact-toggle'), contactForm=document.getElementById('contact-form');
contactToggle.addEventListener('click',()=>{const open=contactForm.hidden;contactForm.hidden=!open;contactToggle.setAttribute('aria-expanded',String(open));contactToggle.textContent=open?'Close enquiry':'Prepare an enquiry';if(open)contactForm.querySelector('input').focus();});
document.getElementById('enquiry-form').addEventListener('submit',async e=>{e.preventDefault();const data=new FormData(e.currentTarget);const draft='Subject: '+data.get('topic')+' — Màntis Labs\n\nHello Màntis Labs,\n\n'+data.get('message')+'\n\n'+data.get('name');const status=document.getElementById('form-status');try{await navigator.clipboard.writeText(draft);status.textContent='Enquiry draft copied. No message was transmitted.';}catch(error){const tmp=document.createElement('textarea');tmp.value=draft;tmp.readOnly=true;tmp.setAttribute('aria-label','Enquiry draft to copy');status.before(tmp);tmp.focus();tmp.select();status.textContent='Select and copy the draft above. No message was transmitted.';}});
