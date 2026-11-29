/* contact.js: validates the contact form and opens the visitor's email app (no backend needed).
   To use a real form service later (Formspree, Netlify Forms, etc.), replace the mailto block with a fetch() POST. */
(function(){
 var f=document.getElementById('contact-form');if(!f)return;
 var s=document.getElementById('form-status'),TO='allaboutmentalhealth2021@gmail.com';
 f.addEventListener('submit',function(e){
  e.preventDefault();
  var n=f.name.value.trim(),em=f.email.value.trim(),t=f.topic.value,m=f.message.value.trim();
  if(!n||!/^\S+@\S+\.\S+$/.test(em)||m.length<10){s.hidden=false;s.textContent='Please add your name, a valid email, and a message of at least 10 characters.';return;}
  var body='Name: '+n+'\nEmail: '+em+'\nTopic: '+t+'\n\n'+m;
  s.hidden=false;s.textContent='Opening your email app… If nothing opens, email us directly at '+TO+'.';
  window.location.href='mailto:'+TO+'?subject='+encodeURIComponent('[AAMH PH] '+t)+'&body='+encodeURIComponent(body);
 });
})();
