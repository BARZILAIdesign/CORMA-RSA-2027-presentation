/* Phone support: upright layout, touch bar, load-as-you-go pictures. */
(function(){
  var root=document.documentElement,idx=0,bar,num,prev,next;
  function deck(){return document.querySelector('deck-stage');}
  function slides(){return [].slice.call(document.querySelectorAll('section[data-label]'));}
  function touch(){return window.matchMedia('(hover:none),(pointer:coarse)').matches;}
  function load(all){
    var t=touch();
    slides().forEach(function(s,i){
      var near=all||(i>=idx-2&&i<=idx+3),far=t&&!all&&(i<idx-7||i>idx+8);
      if(!near&&!far)return;
      [].forEach.call(s.querySelectorAll('img[data-src]'),function(im){
        var u=im.getAttribute('data-src');
        if(near){if(im.getAttribute('src')!==u)im.setAttribute('src',u);}
        else if(im.hasAttribute('src'))im.removeAttribute('src');
      });
    });
  }
  function paint(){
    if(!bar)return;var t=slides().length;
    num.innerHTML='<b>'+(idx+1)+'</b> / '+t;prev.disabled=idx===0;next.disabled=idx===t-1;
  }
  function layout(){
    var d=deck();if(!d)return;
    var w=window.innerWidth,h=window.innerHeight;
    if(window.visualViewport&&window.visualViewport.scale>1.05)return;
    var p=h/w>1.15&&(touch()||w<=820);
    if(p){
      var H=Math.max(1240,Math.min(2500,Math.round(1080*h/w)));
      root.setAttribute('data-portrait','');
      root.style.setProperty('--H',H+'px');root.style.setProperty('--mk',Math.max(.6,Math.min(1.15,(H-960)/822)).toFixed(3));root.style.setProperty('--ip',Math.max(20,Math.min(72,(H-1000)/14)).toFixed(0)+'px');
      if(d.getAttribute('height')!==String(H)||d.getAttribute('width')!=='1080'){d.setAttribute('width','1080');d.setAttribute('height',String(H));}
    }else{
      root.removeAttribute('data-portrait');
      if(d.getAttribute('width')!=='1920'){d.setAttribute('width','1920');d.setAttribute('height','1080');}
    }
  }
  function build(){
    bar=document.createElement('nav');bar.id='m-bar';bar.setAttribute('aria-label','Slides');
    var a=function(d){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>';};
    bar.innerHTML='<button type="button" data-a="i">INDEX</button><div class="grp"><button type="button" data-a="p" aria-label="Previous slide">'+a('M15 5l-7 7 7 7')+'</button><span class="n"></span><button type="button" data-a="n" aria-label="Next slide">'+a('M9 5l7 7-7 7')+'</button></div>';
    document.body.appendChild(bar);num=bar.querySelector('.n');prev=bar.querySelector('[data-a=p]');next=bar.querySelector('[data-a=n]');
    bar.addEventListener('click',function(e){
      var b=e.target.closest('button');if(!b||b.disabled)return;var d=deck(),k=b.getAttribute('data-a');
      if(k==='i'){d.goTo(slides().findIndex(function(s){return s.getAttribute('data-label')==='Index';}));return;}
      d.goTo(idx+(k==='n'?1:-1));
    });
    paint();
  }
  document.addEventListener('slidechange',function(e){if(e.detail&&typeof e.detail.index==='number')idx=e.detail.index;load();paint();});
  window.addEventListener('pageshow',layout);
  window.addEventListener('beforeprint',function(){load(true);});
  function again(){layout();setTimeout(function(){layout();window.dispatchEvent(new Event('resize'));},350);}
  window.addEventListener('resize',layout);window.addEventListener('orientationchange',again);
  /* up/down swipe = change slide (left/right is handled by the stage) */
  function zoomed(){return window.visualViewport&&window.visualViewport.scale>1.05;}
  var sx=0,sy=0,st=0;
  document.addEventListener('touchstart',function(e){if(e.touches.length!==1||zoomed()){st=0;return;}sx=e.touches[0].clientX;sy=e.touches[0].clientY;st=Date.now();},{passive:true});
  document.addEventListener('touchend',function(e){
    if(!st||Date.now()-st>800)return;st=0;var c=e.changedTouches[0],dx=c.clientX-sx,dy=c.clientY-sy,d=deck();
    if(Math.abs(dy)>48&&Math.abs(dy)>Math.abs(dx)*1.5&&d&&d.goTo){var i=idx+(dy<0?1:-1);if(i>=0&&i<slides().length)d.goTo(i);}
  },{passive:true});
  var n=0,t=setInterval(function(){
    if(slides().length&&deck()&&deck().goTo){clearInterval(t);
      var act=slides().findIndex(function(s){return s.hasAttribute('data-deck-active');});if(act>=0)idx=act;
      build();layout();load();window.dispatchEvent(new Event('resize'));}
    else if(++n>400)clearInterval(t);
  },50);
})();
