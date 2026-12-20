(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var root=document.documentElement;
/* thème */
function isDark(){var t=root.getAttribute('data-theme');return t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches}
var themeButton=$('#theme'),savedTheme=localStorage.getItem('bucossa-theme');
if(savedTheme==='light'||savedTheme==='dark')root.setAttribute('data-theme',savedTheme);
function updateThemeButton(){themeButton.setAttribute('aria-pressed',isDark());themeButton.setAttribute('aria-label',isDark()?'Activer le mode clair':'Activer le mode sombre')}
updateThemeButton();
themeButton.onclick=function(){var theme=isDark()?'light':'dark';root.setAttribute('data-theme',theme);localStorage.setItem('bucossa-theme',theme);updateThemeButton()};
/* menu */
var nav=$('#nav'),bg=$('#burger');
bg.onclick=function(){var o=nav.classList.toggle('on');bg.setAttribute('aria-expanded',o)};
$$('#nav a').forEach(function(a){a.onclick=function(){nav.classList.remove('on');bg.setAttribute('aria-expanded',false)}});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){nav.classList.remove('on');bg.setAttribute('aria-expanded',false);if(sb.classList.contains('on'))sbtn.onclick()}});
document.addEventListener('click',function(e){if(nav.classList.contains('on')&&!nav.contains(e.target)&&!bg.contains(e.target)){nav.classList.remove('on');bg.setAttribute('aria-expanded',false)}});
var navLinks=$$('#nav a'),navSections=navLinks.map(function(a){return $(a.getAttribute('href'))}).filter(Boolean);
if('IntersectionObserver' in window){var navObserver=new IntersectionObserver(function(entries){entries.forEach(function(entry){if(!entry.isIntersecting)return;navLinks.forEach(function(a){if(a.getAttribute('href')===('#'+entry.target.id))a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})})},{rootMargin:'-25% 0px -65% 0px'});navSections.forEach(function(section){navObserver.observe(section)})}
/* recherche */
var sb=$('#sbar'),sbtn=$('#sbtn'),q=$('#q');
sbtn.onclick=function(){var o=sb.classList.toggle('on');sbtn.setAttribute('aria-expanded',o);if(o)q.focus();else{q.value='';filter()}};
q.addEventListener('keydown',function(e){if(e.key==='Escape')sbtn.onclick()});
function filter(){
 var v=q.value.trim().toLowerCase(),n=0;
 $$('[data-s]').forEach(function(el){var m=!v||el.textContent.toLowerCase().indexOf(v)>-1;el.classList.toggle('hid',!m);if(m&&v)n++});
 $('#sinfo').textContent=v?(n?n+' résultat'+(n>1?'s':'')+' trouvé'+(n>1?'s':''):'Aucun résultat. Essayez un autre mot.'):'';
 updateProjectStatus();
}
q.oninput=filter;
/* filtres projets */
var projectStatus=$('#filter-status');
function updateProjectStatus(){
 var visible=$$('.proj .card').filter(function(c){return !c.classList.contains('hid')&&c.style.display!=='none'}).length;
 projectStatus.textContent=visible+' projet'+(visible>1?'s':'')+' affiché'+(visible>1?'s':'');
}
$$('.filters button').forEach(function(b){b.onclick=function(){
 $$('.filters button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
 var f=b.dataset.f;
 $$('.proj .card').forEach(function(c){c.style.display=(f==='all'||c.dataset.c===f)?'':'none'});
 updateProjectStatus();
}});
updateProjectStatus();
/* apparition + compteurs */
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
$$('main section:not(.hero) .w').forEach(function(el){el.classList.add('rv')});
function count(el){var t=+el.dataset.n,s=null;
 if(rm){el.textContent=t;return}
 (function f(ts){s=s||ts;var p=Math.min((ts-s)/1400,1);el.textContent=Math.round(t*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(performance.now());}
var io=new IntersectionObserver(function(es){es.forEach(function(e){
 if(!e.isIntersecting)return;e.target.classList.add('in');
 $$('[data-n]',e.target).forEach(count);io.unobserve(e.target)})},{threshold:.12});
$$('.rv').forEach(function(el){io.observe(el)});
/* retour en haut */
var up=$('#up');
addEventListener('scroll',function(){up.classList.toggle('on',scrollY>700)},{passive:true});
up.onclick=function(){scrollTo({top:0})};
/* formulaires */
function ok(e){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e)}
$('#fc').onsubmit=function(ev){ev.preventDefault();
 var n=$('#n').value.trim(),e=$('#e').value.trim(),m=$('#m').value.trim(),good=true;
 $('#en').textContent=n?'':(good=false,'Indiquez votre nom.');
 $('#ee').textContent=ok(e)?'':(good=false,'Entrez une adresse e-mail valide, par exemple nom@domaine.com.');
 $('#em').textContent=m.length>=10?'':(good=false,'Écrivez un message d’au moins 10 caractères.');
 $('#okc').textContent=good?'Message envoyé. Nous vous répondons bientôt.':'';
 if(good)this.reset()};
$('#fn').onsubmit=function(ev){ev.preventDefault();var e=$('#ne').value.trim(),g=ok(e);
 $('#ene').textContent=g?'':'Entrez une adresse e-mail valide, par exemple nom@domaine.com.';
 $('#okn').textContent=g?'Abonnement confirmé. À bientôt dans votre boîte mail.':'';
 if(g)this.reset()};
/* fond du hero : grille de points qui réagit au pointeur */
var cv=$('#cv'),cx=cv.getContext('2d'),W,H,mx=-999,my=-999,dpr=Math.min(devicePixelRatio||1,2);
function size(){var r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);draw()}
function draw(){
 cx.clearRect(0,0,W,H);var g=34,cs=getComputedStyle(root),fg=cs.getPropertyValue('--line').trim(),ac=cs.getPropertyValue('--acc').trim();
 for(var x=g/2;x<W;x+=g)for(var y=g/2;y<H;y+=g){
  var d=Math.hypot(x-mx,y-my),t=Math.max(0,1-d/180);
  cx.fillStyle=t>0?ac:fg;cx.beginPath();cx.arc(x,y,1.6+t*5,0,6.283);cx.fill()}}
cv.parentNode.addEventListener('pointermove',function(e){var r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;draw()});
cv.parentNode.addEventListener('pointerleave',function(){mx=my=-999;draw()});
addEventListener('resize',size);new MutationObserver(draw).observe(root,{attributes:true});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',draw);
/* diaporama du hero : change chaque seconde, zoom avant */
var sl=$$('.bgs .sl'),si=0;
setInterval(function(){var o=sl[si];o.classList.remove('on');o.classList.add('out');setTimeout(function(){o.classList.remove('out')},900);si=(si+1)%sl.length;sl[si].classList.remove('out');void sl[si].offsetWidth;sl[si].classList.add('on')},5000);
/* équipe : on duplique la série pour une boucle continue vers la gauche */
var st=$('.tk .set');if(st){var cl=st.cloneNode(true);cl.setAttribute('aria-hidden','true');$$('a',cl).forEach(function(a){a.tabIndex=-1});st.parentNode.appendChild(cl)}
size();
})();
