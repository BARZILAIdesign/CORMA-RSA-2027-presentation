/* Films: play with sound on arrival, pause on leave. If the phone blocks sound, start silent and show TAP FOR SOUND. */
(function(){
  var cur=0,pill=null;
  function films(){return [].slice.call(document.querySelectorAll('[data-film]'));}
  function secs(){return document.querySelectorAll('section[data-label]');}
  function at(i){var s=secs()[i];return s?s.querySelector('[data-film]'):null;}
  function cover(v){return v.parentNode.querySelector('[data-film-play]');}
  function touch(){return window.matchMedia('(hover:none),(pointer:coarse)').matches;}
  function wire(v){
    if(v.__w)return;v.__w=1;v.setAttribute('playsinline','');v.setAttribute('webkit-playsinline','');v.playsInline=true;
    v.addEventListener('play',function(){var o=cover(v);if(o)o.style.display='none';v.controls=!touch();ui();});
    v.addEventListener('pause',function(){if(touch()&&!v.ended&&v.__stop){var o=cover(v);if(o)o.style.display='flex';}ui();});
    v.addEventListener('ended',function(){var o=cover(v);v.controls=false;if(o)o.style.display='flex';ui();});
    v.addEventListener('volumechange',ui);
  }
  function prep(v,pre){wire(v);var p=v.getAttribute('data-poster');if(p&&v.getAttribute('poster')!==p)v.setAttribute('poster',p);
    if(pre&&!v.getAttribute('src')){v.preload='auto';v.src=v.getAttribute('data-src');}}
  function play(v){
    prep(v,true);v.__stop=0;if(v.ended)v.currentTime=0;v.muted=false;v.removeAttribute('muted');
    var p=v.play();
    if(p&&p.catch)p.catch(function(e){
      if(at(cur)!==v||(e&&e.name==='AbortError'))return;
      v.muted=true;v.setAttribute('muted','');var q=v.play();if(q&&q.catch)q.catch(function(){});ui();
    });
  }
  function ui(){
    var v=at(cur),on=!!(v&&v.muted&&!v.paused);
    if(!pill&&on){pill=document.createElement('button');pill.type='button';pill.id='m-sound';pill.textContent='TAP FOR SOUND';document.body.appendChild(pill);
      pill.addEventListener('click',function(e){e.stopPropagation();var a=at(cur);if(a){a.muted=false;a.removeAttribute('muted');a.currentTime=0;var p=a.play();if(p&&p.catch)p.catch(function(){});ui();}});}
    if(pill)pill.style.display=on?'block':'none';
  }
  document.addEventListener('click',function(e){
    if(!e.target||!e.target.closest)return;
    var o=e.target.closest('[data-film-play]');if(o){play(o.parentNode.querySelector('[data-film]'));return;}
    if(touch()){var v=e.target.closest('[data-film]');if(v){e.stopPropagation();e.preventDefault();if(v.muted&&!v.paused){v.muted=false;ui();}else if(v.paused)play(v);else{v.__stop=1;v.pause();}}}
  },true);
  document.addEventListener('slidechange',function(e){
    cur=e&&e.detail&&typeof e.detail.index==='number'?e.detail.index:0;var a=at(cur);
    films().forEach(function(v){if(v!==a&&!v.paused)v.pause();});
    for(var k=1;k<4;k++){var n=at(cur+k);if(n)prep(n,true);}
    if(a)play(a);ui();
  });
  document.addEventListener('visibilitychange',function(){var a=at(cur);if(document.hidden&&a&&!a.paused)a.pause();});
  /* giveaway zoom waits for a real mouse move after each slide change */
  var hx=null,hy=null,R=document.documentElement;
  document.addEventListener('slidechange',function(){R.setAttribute('data-hold','');hx=null;});
  window.addEventListener('pointermove',function(e){if(!R.hasAttribute('data-hold'))return;if(hx===null){hx=e.screenX;hy=e.screenY;return;}if(Math.abs(e.screenX-hx)+Math.abs(e.screenY-hy)>6)R.removeAttribute('data-hold');},{passive:true});
})();
