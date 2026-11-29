/* main.js: mobile-safe nav helpers + Pahinga Corner (breathing guide & mood check-in; runs only on index.html) */
(function(){var y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();})();
(function(){
if(!document.getElementById('orb'))return;
var tabs=document.querySelectorAll('[role=tab]');
tabs.forEach(function(t){t.addEventListener('click',function(){tabs.forEach(function(x){x.setAttribute('aria-selected',x===t);document.getElementById(x.getAttribute('aria-controls')).hidden=x!==t;});});});
var orb=document.getElementById('orb'),go=document.getElementById('go'),timers=[],running=false;
function clear(){timers.forEach(clearTimeout);timers=[];}
function round(n){
 if(n>5){orb.className='orb';orb.textContent='Well done 💚';go.textContent='Again';running=false;return;}
 orb.className='orb in';orb.textContent='In…';
 timers.push(setTimeout(function(){orb.className='orb hold';orb.textContent='Hold';},4000));
 timers.push(setTimeout(function(){orb.className='orb out';orb.textContent='Out…';},6000));
 timers.push(setTimeout(function(){round(n+1);},12000));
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
 function set(o){l.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Close menu':'Open menu');b.firstChild.textContent=o?'✕':'☰';}
 b.addEventListener('click',function(){set(!l.classList.contains('open'));});
 l.addEventListener('click',function(e){if(e.target.closest('a'))set(false);});
 document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false);});
 window.addEventListener('resize',function(){if(window.innerWidth>860)set(false);});
})();
