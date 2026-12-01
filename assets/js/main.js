/* main.js: mobile-safe nav helpers + Pahinga Corner (breathing guide & mood check-in; runs only on index.html) */
(function(){var y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();})();
(function(){
if(!document.getElementById('orb'))return;
var tabs=document.querySelectorAll('[role=tab]');
tabs.forEach(function(t){t.addEventListener('click',function(){tabs.forEach(function(x){x.setAttribute('aria-selected',x===t);document.getElementById(x.getAttribute('aria-controls')).hidden=x!==t;});});});
var orb=document.getElementById('orb'),go=document.getElementById('go'),timers=[],running=false;
function clear(){timers.forEach(clearTimeout);timers=[];}
function round(n){
 if(n>5){orb.className='orb';orb.innerHTML='<span>Well done '+'<svg class="i" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>'+'</span>';go.textContent='Again';running=false;return;}
 orb.className='orb in';orb.textContent='In…';
 timers.push(setTimeout(function(){orb.className='orb hold';orb.textContent='Hold';},4000));
 timers.push(setTimeout(function(){orb.className='orb out';orb.textContent='Out…';},6000));
 timers.push(setTimeout(function(){round(n+1);},12000));
}
var Q=[
"You don't have to be okay all the time to deserve care.",
"Rest is not a reward for finishing. It is part of living well.",
"Small steps still move you forward.",
"Asking for help is a sign of strength, not weakness.",
"You have survived every hard day so far. That counts for something.",
"Healing is not a straight line, and that is okay.",
"Be as gentle with yourself as you would be with someone you love.",
"You are allowed to take up space, take a pause, and take your time.",
"One breath, one moment, one day at a time.",
"Your story is not over. Keep going.",
"You matter, even on the days it is hard to believe.",
"Not every day has to be productive. Some days, getting through is enough.",
"Progress can be quiet. It still counts.",
"You are not a burden. You are a person worth showing up for.",
"It takes courage to say \u201cI am not okay\u201d out loud.",
"Talking about it can make it a little lighter.",
"Notice one good thing today, however small.",
"Your pace is your own. Comparison only steals your peace.",
"Be patient with yourself. Growth happens in seasons.",
"Reaching out to someone you trust today can make tomorrow feel lighter.",
"Hindi ka nag-iisa. Maraming handang makinig sa iyo.",
"Okay lang magpahinga. Hindi ito pagkatamad.",
"Hindi ka tamad, pagod ka lang. Karapat-dapat kang magpahinga.",
"Isang hakbang lang muna. Malayo na ang mararating mo.",
"Mahalaga ka, kahit sa mga araw na mahirap itong paniwalaan.",
"Ang paghingi ng tulong ay tanda ng tapang.",
"Huminga ka muna. Kaya mo ito, paunti-unti.",
"Bawat araw ay panibagong pagkakataon para alagaan ang sarili.",
"Hindi mo kailangang magmadali. Ang paghilom ay may sariling oras.",
"Kausapin mo ang taong pinagkakatiwalaan mo ngayon. Gagaan ang dibdib mo.",
"Ang nararamdaman mo ay totoo at may halaga."];
var qt=document.getElementById('qtext');
if(qt){
 var qd=document.getElementById('qdate'),qn=document.getElementById('qnext'),qb=document.getElementById('qtoday'),shift=0;
 var now=new Date(),day=Math.floor((now-new Date(now.getFullYear(),0,0))/864e5);
 var fmt=now.toLocaleDateString('en-PH',{weekday:'long',month:'long',day:'numeric'});
 function showQ(){qt.textContent=Q[(day+shift)%Q.length];qd.textContent=shift?'More encouragement':'Today, '+fmt;qb.hidden=!shift;}
 qn.addEventListener('click',function(){shift++;showQ();});
 qb.addEventListener('click',function(){shift=0;showQ();});
 showQ();
}
go.addEventListener('click',function(){if(running){clear();running=false;orb.className='orb';orb.textContent='Ready?';go.textContent='Start breathing';return;}running=true;go.textContent='Stop';round(1);});
var M={
ok:['Good to hear. Keep the good going.','Hydrate, stretch, and send a kind message to someone today.'],
tired:['You are not lazy. You are simply tired, and you deserve rest.','Try 5 rounds of breathing, then take a real break: water, a short walk, no screens for 10 minutes.'],
anx:['Feeling kabado is human. Your body is trying to protect you.','Name 5 things you can see and 4 you can touch, then breathe out slowly, longer than you breathe in.'],
sad:['Your feelings are valid, and you do not have to hide them.','Talk to someone you trust today, even with a short message. Being heard helps.'],
over:['That is a lot to carry. Thank you for pausing.','Pick just one small thing to do next. If this feeling stays or grows heavy, please reach out to someone who can help.']};
document.getElementById('moods').addEventListener('click',function(e){
 var b=e.target.closest('button');if(!b)return;var m=M[b.dataset.m],r=document.getElementById('res');
 r.hidden=false;r.innerHTML='';var a=document.createElement('p'),c=document.createElement('p');
 a.innerHTML='<strong></strong>';a.firstChild.textContent=m[0];c.textContent=m[1];r.appendChild(a);r.appendChild(c);
 if(b.dataset.m==='over'||b.dataset.m==='sad'){var l=document.createElement('p');l.innerHTML='Need to talk to someone? See <a href="#help">24/7 support</a>.';r.appendChild(l);}
});
})();

/* mobile menu toggle */
(function(){
 var b=document.getElementById('menu-btn'),l=document.getElementById('nav-links');if(!b||!l)return;
 function set(o){l.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Close menu':'Open menu');}
 b.addEventListener('click',function(){set(!l.classList.contains('open'));});
 l.addEventListener('click',function(e){if(e.target.closest('a'))set(false);});
 document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false);});
 window.addEventListener('resize',function(){if(window.innerWidth>860)set(false);});
})();

/* photo lightbox: click any gallery photo to enlarge */
(function(){
 var imgs=document.querySelectorAll('img[data-zoom]');if(!imgs.length||!window.HTMLDialogElement)return;
 var d=document.createElement('dialog');d.id='lightbox';d.innerHTML='<button type="button" aria-label="Close"><svg class="i" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M18 6 6 18M6 6l12 12"/></svg></button><img alt=""><p></p>';document.body.appendChild(d);
 var im=d.querySelector('img'),cap=d.querySelector('p');
 imgs.forEach(function(i){i.tabIndex=0;function open(){im.src=i.currentSrc||i.src;im.alt=i.alt;cap.textContent=i.alt;d.showModal();}
  i.addEventListener('click',open);i.addEventListener('keydown',function(e){if(e.key==='Enter')open();});});
 d.addEventListener('click',function(e){if(e.target!==im)d.close();});
})();
