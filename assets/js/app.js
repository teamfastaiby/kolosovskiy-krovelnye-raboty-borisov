(function(){
  "use strict";
  var $=function(s,c){return (c||document).querySelector(s)},
      $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  var bg=$('.bg'), nav=$('.nav');
  if(bg&&nav){bg.addEventListener('click',function(){var o=nav.classList.toggle('mopen');bg.setAttribute('aria-expanded',o?'true':'false');});}

  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12,rootMargin:'0px 0px -8% 0px'});
    $$('.rv').forEach(function(el){io.observe(el);});
  }else{$$('.rv').forEach(function(el){el.classList.add('in');});}

  $$('.faq__i').forEach(function(it){
    var q=$('.faq__q',it), a=$('.faq__a',it);
    if(!q) return;
    q.addEventListener('click',function(){
      var on=it.classList.contains('on');
      $$('.faq__i').forEach(function(o){o.classList.remove('on');var oa=$('.faq__a',o);if(oa)oa.style.maxHeight='0px';});
      if(!on){it.classList.add('on');a.style.maxHeight=(a.scrollHeight+8)+'px';}
    });
  });

  /* развёртка кровли */
  var DATA={
    gable:{t:'Двускатная',view:'вид с торца',items:[
      ['01','Конёк','Верхнее ребро, где сходятся два ската.'],
      ['02','Скаты','Две плоскости кровли с уклоном в разные стороны.'],
      ['03','Фронтонный свес','Выступ кровли над торцевой стеной.'],
      ['04','Карнизный свес','Нижний выступ, который защищает стену.'],
      ['05','Водосток','Желоб по карнизу собирает воду со скатов.']]},
    hip:{t:'Вальмовая',view:'вид с фасада',items:[
      ['01','Конёк','Короткое верхнее ребро кровли.'],
      ['02','Вальмы','Торцевые треугольные скаты.'],
      ['03','Ендова','Внутреннее ребро, где сходятся скаты.'],
      ['04','Карнизный свес','Выступ кровли по периметру.'],
      ['05','Водосток','Желоба по всем карнизам.']]},
    shed:{t:'Односкатная',view:'вид с торца',items:[
      ['01','Скат','Одна плоскость с уклоном в одну сторону.'],
      ['02','Верхнее примыкание','Место, где кровля примыкает к стене.'],
      ['03','Карнизный свес','Нижний выступ кровли.'],
      ['04','Водосток','Желоб по нижнему карнизу.']]}
  };
  var sw=$$('.roof__sw button');
  function setShape(k){
    var d=DATA[k]; if(!d) return;
    sw.forEach(function(b){b.classList.toggle('on',b.getAttribute('data-s')===k);});
    $$('.roof__g').forEach(function(g){g.style.opacity=(g.getAttribute('data-g')===k)?1:0;g.style.pointerEvents='none';});
    var vt=$('#roofView'); if(vt) vt.textContent=d.view;
    var ul=$('#roofList');
    if(ul){ul.innerHTML=d.items.map(function(i){return '<li><i>'+i[0]+'</i><div><b>'+i[1]+'</b><p>'+i[2]+'</p></div></li>';}).join('');}
  }
  if(sw.length){sw.forEach(function(b){b.addEventListener('click',function(){setShape(b.getAttribute('data-s'));});});setShape('gable');}
})();
