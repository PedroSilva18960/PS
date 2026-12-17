(function(){
 var bs=document.querySelectorAll('.filters button'),ps=document.querySelectorAll('.proj');
 bs.forEach(function(b){b.addEventListener('click',function(){
  bs.forEach(function(x){x.setAttribute('aria-pressed',x===b)});
  ps.forEach(function(p){p.hidden=!(b.dataset.f==='todos'||p.dataset.c===b.dataset.f)});
 })});
 var f=document.getElementById('f'),ok=document.getElementById('ok');
 f.addEventListener('submit',function(e){e.preventDefault();
  var bad=!f.n.value.trim()||!/\S+@\S+\.\S+/.test(f.e.value)||!f.m.value.trim();
  ok.textContent=bad?'Preenche o nome, um email válido e a mensagem.':'Mensagem enviada. Obrigado, respondo em breve.';
  ok.classList.add('show');if(!bad)f.reset();
 });
 var intro=document.getElementById('intro'),de=document.documentElement;
 if(intro){
  var end=function(){if(intro.parentNode){intro.remove();de.classList.remove('lock')}};
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){end()}else{
   de.classList.add('lock');
   intro.addEventListener('animationend',function(e){if(e.animationName==='lift')end()});
   intro.addEventListener('click',function(){intro.style.animation='lift .5s ease forwards'});
   setTimeout(end,4600);
  }
 }
 var rm=matchMedia('(prefers-reduced-motion:reduce)').matches,pg=document.getElementById('pg'),fr=document.querySelector('.frame'),big=fr.querySelector('.big');
 function sc(){var h=document.documentElement,m=h.scrollHeight-h.clientHeight;pg.style.width=(m>0?h.scrollTop/m*100:0)+'%'}
 addEventListener('scroll',sc,{passive:true});sc();
 if(!rm&&matchMedia('(hover:hover)').matches){
  fr.addEventListener('pointermove',function(e){var b=fr.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;fr.style.transform='perspective(900px) rotateY('+x*10+'deg) rotateX('+(-y*10)+'deg)';big.style.transform='translate('+x*14+'px,'+y*14+'px)'});
  fr.addEventListener('pointerleave',function(){fr.style.transform='';big.style.transform=''});
 }
 if(!rm){var tv=document.getElementById('tcv'),sec=24,p2=function(n){return(n<10?'0':'')+n};setInterval(function(){sec++;tv.textContent='00:'+p2(Math.floor(sec/60)%60)+':'+p2(sec%60)},1000)}
 var g=document.querySelector('.slogan .grp');if(g&&!rm){g.parentNode.appendChild(g.cloneNode(true))}
 var lk=document.querySelectorAll('nav a'),nio=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){lk.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+en.target.id)})}})},{rootMargin:'-45% 0px -50% 0px'});
 ['servicos','projetos','sobre','processo','contacto'].forEach(function(id){nio.observe(document.getElementById(id))});
 var st=document.querySelector('.stats');
 if(st&&!rm){var cio=new IntersectionObserver(function(es){if(!es[0].isIntersecting)return;cio.disconnect();st.querySelectorAll('b').forEach(function(b){var t=b.textContent,n=parseInt(t,10),sf=t.replace(/[0-9]/g,''),t0=performance.now();(function f(now){var k=Math.min((now-t0)/1100,1);b.textContent=Math.round(n*(1-Math.pow(1-k,3)))+sf;if(k<1)requestAnimationFrame(f)})(t0)})},{threshold:.4});cio.observe(st)}
 var vids=[];
 ps.forEach(function(p){
  var th=p.querySelector('.thumb'),el;
  if(p.dataset.video){el=document.createElement('video');el.muted=true;el.loop=true;el.playsInline=true;el.preload='metadata';el.setAttribute('aria-hidden','true');if(p.dataset.poster)el.poster=p.dataset.poster;el.src=p.dataset.video+'#t=0.1';p._t='video'}
  else if(p.dataset.img){el=document.createElement('img');el.alt='';el.loading='lazy';el.src=p.dataset.img;p._t='img'}
  if(!el)return;
  el.className='pm';
  el.addEventListener('error',function(){el.remove();th.classList.remove('has-media');p._el=null});
  el.addEventListener(p._t==='video'?'loadeddata':'load',function(){th.classList.add('has-media')});
  th.insertBefore(el,th.firstChild);p._el=el;
  if(p._t==='video'&&!rm&&matchMedia('(hover:hover)').matches){
   p.addEventListener('mouseenter',function(){el.play().catch(function(){})});
   p.addEventListener('mouseleave',function(){el.pause()});
  }
 });
 var md=document.getElementById('md'),info=[
  ['Marca nova para uma padaria artesanal, do logótipo aos rótulos das embalagens.',['Logótipo e monograma','Paleta e tipografia','Rótulos e embalagens']],
  ['Vídeo para as redes sociais de um Atleta a mostrar o pace no Strava.',['Guião e realização','Montagem e cor','Versões para redes sociais']],
  ['Campanha para as redes sociais para um evento regional, com um estilo gráfico fácil de repetir.',['Modelos de publicações','Anúncios e banners','Calendário de conteúdos']],
  ['Nova imagem para um café à beira-mar, mais clara e fácil de reconhecer.',['Redesenho do logótipo','Manual de marca','Menus e papelaria']],
  ['Apresentação e kit digital para uma startup, pronto para reuniões com investidores.',['Apresentação comercial','Documentos de apoio','Elementos para o site']]
 ],map={Identidade:'Identidade gráfica',Digital:'Conteúdos digitais','Vídeo':'Vídeo'};
 ps.forEach(function(p,i){p.addEventListener('click',function(e){e.preventDefault();
  var th=p.querySelector('.thumb'),cat=p.querySelector('em').textContent,l=document.getElementById('ml');
  var mt=document.getElementById('mth');mt.className=th.className;mt.innerHTML='';
  if(p._el&&th.classList.contains('has-media')){
   var bm;
   if(p._t==='video'){bm=document.createElement('video');bm.controls=true;bm.playsInline=true;bm.preload='auto';if(p.dataset.poster)bm.poster=p.dataset.poster;bm.src=p.dataset.video;
    var t0=p._el.currentTime||0;p._el.pause();
    bm.addEventListener('loadedmetadata',function(){try{bm.currentTime=t0}catch(x){}},{once:true});
    bm.play().catch(function(){});
   }else{bm=document.createElement('img');bm.alt=p.querySelector('b').textContent;bm.src=p.dataset.img}
   bm.className='pm';mt.appendChild(bm);
  }else{mt.innerHTML='<span>'+th.textContent+'</span>'}
  document.getElementById('mc').textContent=cat;document.getElementById('mt').textContent=p.querySelector('b').textContent;
  document.getElementById('mp').textContent=info[i][0];l.innerHTML='';
  info[i][1].forEach(function(t){var li=document.createElement('li');li.textContent=t;l.appendChild(li)});
  md.dataset.cat=map[cat]||'Outro';var sw=innerWidth-de.clientWidth;de.style.paddingRight=sw>0?sw+'px':'';de.classList.add('mlock');md.showModal();
 })});
 document.getElementById('mx').addEventListener('click',function(){md.close()});
 var unlock=function(){de.classList.remove('mlock');de.style.paddingRight='';var v=document.querySelector('#mth video');if(v){v.pause();v.removeAttribute('src');v.load()}document.getElementById('mth').innerHTML=''};md.addEventListener('close',unlock);
 md.addEventListener('click',function(e){if(e.target===md)md.close()});
 document.getElementById('mgo').addEventListener('click',function(){f.t.value=md.dataset.cat;unlock();md.close()});
 var r=document.documentElement;
 document.getElementById('tg').addEventListener('click',function(){
  var d=r.getAttribute('data-theme')?r.getAttribute('data-theme')==='dark':matchMedia('(prefers-color-scheme:dark)').matches;
  r.setAttribute('data-theme',d?'light':'dark');
 });
})();