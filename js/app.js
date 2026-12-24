/* ============================================================
   APP LOGIC — you don't need to edit this file.
   Reads js/config.js and builds the 3D flip-book.
   ============================================================ */
(function(){
  "use strict";
  var C = (typeof CONFIG !== 'undefined') ? CONFIG : (window.CONFIG || {});
  var S = C.settings || {};
  var EXTS = ['jpg','jpeg','png','webp','JPG','JPEG','PNG'];
  var folder = (C.photos && C.photos.folder) || 'photos';
  var count  = (C.photos && C.photos.count)  || 6;
  // phones: lighter load so it stays as smooth as desktop
  var isMobile = (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) || window.innerWidth < 820;
  var reelCount = isMobile ? Math.min(count, 14) : count;   // fewer photos cycle on phones (saves image memory)

  /* ---------- theme + settings ---------- */
  if (C.theme) { for (var k in C.theme) { document.documentElement.style.setProperty(k, C.theme[k]); } }
  if (S.reelSeconds) document.documentElement.style.setProperty('--reel', S.reelSeconds + 's');
  if (S.railWidth)   document.documentElement.style.setProperty('--rail', S.railWidth + 'px');
  var flipSec = S.flipSeconds || 0.95;
  document.documentElement.style.setProperty('--flip', flipSec + 's');
  var flipMs = flipSec * 1000;

  /* ---------- fill text from config ---------- */
  function set(id, val, asHTML){ var el=document.getElementById(id); if(!el||val==null)return; if(asHTML)el.innerHTML=val; else el.textContent=val; }
  function g(o,key){ return o ? o[key] : undefined; }

  set('coverEyebrow','Merry Christmas · ' + (C.year||''));
  set('coverTitle', g(C.cover,'title'), true);
  set('coverSubtitle', g(C.cover,'subtitle'));
  set('coverMadeFor', g(C.cover,'madeFor'));
  set('coverName', C.herName);
  set('coverCue', g(C.cover,'cue'));
  set('noteLabel', C.noteLabel); set('noteText', C.note);
  set('hsKicker', g(C.howStarted,'kicker')); set('hsTag', g(C.howStarted,'tag')); set('hsCaption', g(C.howStarted,'caption'));
  set('lmKicker', g(C.littleMoments,'kicker')); set('lmCaption', g(C.littleMoments,'caption'));
  set('memLabel', C.memoryLabel); set('memText', C.memory);
  set('favKicker', g(C.favorite,'kicker')); set('favTag', g(C.favorite,'tag')); set('favCaption', g(C.favorite,'caption'));
  set('lovesTitle', g(C.loves,'title'));
  var ul = document.getElementById('lovesList');
  if (ul && C.loves && C.loves.items){ ul.innerHTML=''; C.loves.items.forEach(function(t){ var li=document.createElement('li'); li.textContent=t; ul.appendChild(li); }); }

  // the little moments — build a mini gallery.
  // Uses littleMoments.photos (a list of file names) if given, otherwise littleMoments.count with m1, m2 …
  var lmGrid = document.getElementById('lmGrid');
  if (lmGrid){
    function addCell(name, label){
      var cell = document.createElement('div'); cell.className='photo'; cell.setAttribute('data-photo', name);
      var hh = document.createElement('span'); hh.className='hint'; hh.textContent = label; cell.appendChild(hh);
      lmGrid.appendChild(cell);
    }
    var lmList = (C.littleMoments && C.littleMoments.photos);
    if (lmList && lmList.length){
      lmList.forEach(function(name){ addCell(name, name); });
    } else {
      var lmN = (C.littleMoments && C.littleMoments.count) || 6;
      for (var m=1; m<=lmN; m++){ addCell('m'+m, 'm'+m); }
    }
  }

  // the "her" spread (pages 8 & 9) — two mini galleries.
  // Uses her.photos (a list of file names) split across the two pages, else her.count with her1, her2 …
  function herCell(el, name){
    if (!el) return;
    var cell = document.createElement('div'); cell.className='photo'; cell.setAttribute('data-photo', name);
    var hh = document.createElement('span'); hh.className='hint'; hh.textContent = name; cell.appendChild(hh);
    el.appendChild(cell);
  }
  var herG1 = document.getElementById('herGrid'), herG2 = document.getElementById('herGrid2');
  var herList = (C.her && C.her.photos);
  if (herList && herList.length){
    var herHalf = Math.ceil(herList.length / 2);
    herList.forEach(function(name, i){ herCell(i < herHalf ? herG1 : herG2, name); });
  } else {
    var herPer = (C.her && C.her.count) || 9;
    for (var hi=0; hi<herPer; hi++){ herCell(herG1, 'her'+(hi+1)); }
    for (var hj=0; hj<herPer; hj++){ herCell(herG2, 'her'+(herPer+hj+1)); }
  }
  set('closeTitle', g(C.close,'title')); set('closeBody', g(C.close,'body')); set('closeSign', g(C.close,'sign'));
  set('backCoverText', C.backCover);

  /* ---------- photo loading ---------- */
  function loadInto(el, name, i){
    i = i || 0; if (i >= EXTS.length) return;
    var url = folder + '/' + name + '.' + EXTS[i];
    var img = new Image();
    img.onload  = function(){ el.style.backgroundImage="url('"+url+"')"; el.classList.add('has-img'); };
    img.onerror = function(){ loadInto(el, name, i+1); };
    img.src = url;
  }
  document.querySelectorAll('[data-photo]').forEach(function(slot){ loadInto(slot, slot.getAttribute('data-photo'), 0); });

  // side film reels — use photos.reel (a list of file names) if given, else photo1..count
  var reelNames = (C.photos && C.photos.reel && C.photos.reel.length)
      ? C.photos.reel.slice()
      : (function(){ var a=[]; for(var rn=1; rn<=count; rn++) a.push('photo'+rn); return a; })();
  if (isMobile) reelNames = reelNames.slice(0, Math.min(reelNames.length, 14));   // fewer on phones
  document.querySelectorAll('.reel').forEach(function(reel){
    var down = reel.classList.contains('down');
    var order = reelNames.slice();
    if(down) order.reverse();
    function makeSet(){ var frag=document.createDocumentFragment();
      order.forEach(function(name){ var f=document.createElement('div'); f.className='frame';
        loadInto(f,name,0); frag.appendChild(f); }); return frag; }
    reel.appendChild(makeSet()); reel.appendChild(makeSet());
  });

  /* ---------- the book ---------- */
  var stage = document.querySelector('.stage');
  var book  = document.getElementById('book');
  var leaves = [].slice.call(book.querySelectorAll('.leaf'));
  var N = leaves.length;            // 6
  var maxFlipped = N - 1;           // 5 (last turn shows the back cover)
  var flipped = 0;                  // how many leaves are turned
  var side = 'R';                   // phone: which half is centered ('L'/'R')
  var isPhone = false;
  var pageW = 320, halfW = 160;
  var busy = false;

  var prevBtn = document.getElementById('prev');
  var nextBtn = document.getElementById('next');
  var counter = document.getElementById('counter');

  /* ---------- thick-book page edges ---------- */
  var stackR = book.querySelector('.textblock.right');
  var stackL = book.querySelector('.textblock.left');
  function edgeShadow(px, dir){
    var step=1.3, n=Math.max(0, Math.round(px/step)), sx=(dir==='right'?1:-1), out=[], i;
    for(i=1;i<=n;i++){ out.push((sx*i*step).toFixed(1)+'px '+(i*step).toFixed(1)+'px 0 '+((i%2)?'#fbf4e4':'#e7dabf')); }
    out.push((sx*(n*step+1.6)).toFixed(1)+'px '+(n*step+1.6).toFixed(1)+'px 3px rgba(60,35,10,.4)');
    return out.join(',');
  }
  function updateThickness(){
    if(!stackR||!stackL) return;
    var per=4;                              // page-edge thickness per leaf
    var rightPx=(N-flipped)*per, leftPx=flipped*per;
    if(rightPx>0.5){ stackR.style.boxShadow=edgeShadow(rightPx,'right'); stackR.classList.add('on'); } else { stackR.classList.remove('on'); }
    if(leftPx>0.5){ stackL.style.boxShadow=edgeShadow(leftPx,'left'); stackL.classList.add('on'); } else { stackL.classList.remove('on'); }
  }

  function render(){
    leaves.forEach(function(lf,i){
      var turned = i < flipped;
      lf.classList.toggle('flipped', turned);
      lf.style.zIndex = turned ? (100 + i) : (N - i);
    });
    var off;
    if (flipped === 0) off = -halfW;                       // centre the cover
    else if (isPhone) off = (side === 'L') ? halfW : -halfW;
    else off = 0;                                          // desktop: full spread
    book.style.transform = 'translateX(' + off + 'px)';
    counter.textContent = (flipped === 0) ? 'Cover' : (flipped + ' / ' + maxFlipped);
    prevBtn.disabled = (flipped === 0);
    nextBtn.disabled = (flipped === maxFlipped) && (!isPhone || side === 'R');
    document.body.classList.toggle('book-open', flipped > 0);   // tuck the envelope behind the open book
    updateThickness();
  }

  function setState(nf, ns){
    var moving = null;
    if (nf > flipped) moving = leaves[flipped];   // turning this leaf forward
    else if (nf < flipped) moving = leaves[nf];   // un-turning this leaf
    flipped = nf; side = ns; busy = true;
    render();
    if (moving) moving.style.zIndex = 300;        // keep the moving page on top
    setTimeout(function(){ busy = false; render(); }, flipMs + 40);
  }

  function next(){
    if (busy) return;
    if (isPhone){
      if (flipped === 0) setState(1, 'L');
      else if (side === 'L') setState(flipped, 'R');
      else if (flipped < maxFlipped) setState(flipped + 1, 'L');
    } else {
      if (flipped < maxFlipped) setState(flipped + 1, 'R');
    }
  }
  function prev(){
    if (busy) return;
    if (isPhone){
      if (flipped === 0) return;
      if (side === 'R') setState(flipped, 'L');
      else setState(flipped - 1, 'R');            // L -> previous spread's right page (or cover)
    } else {
      if (flipped > 0) setState(flipped - 1, 'R');
    }
  }

  prevBtn.addEventListener('click', prev);
  nextBtn.addEventListener('click', next);

  // click the right half to advance, left half to go back (cover: always opens)
  stage.addEventListener('click', function(e){
    if (busy) return;
    if (flipped === 0){ next(); return; }
    if (e.clientX > window.innerWidth / 2) next(); else prev();
  });

  // keyboard
  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape'){ if (photoOpen) closePhoto(); else if (letterOpen) closeLetter(); return; }
    if (letterOpen || photoOpen) return;    // overlay open: don't turn pages
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft')  prev();
  });

  // swipe
  var sx=0, sy=0;
  stage.addEventListener('touchstart', function(e){ sx=e.touches[0].clientX; sy=e.touches[0].clientY; }, {passive:true});
  stage.addEventListener('touchend', function(e){
    var dx=e.changedTouches[0].clientX-sx, dy=e.changedTouches[0].clientY-sy;
    if (Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)) { if (dx<0) next(); else prev(); }
  }, {passive:true});

  /* ---------- responsive sizing ---------- */
  function layout(){
    isPhone = window.innerWidth < 820;
    if (!isPhone && flipped === 0) side = 'R';
    var vw = window.innerWidth, vh = window.innerHeight;
    var availH = vh - 24 - 78;                 // top margin + nav
    var railAllow = isPhone ? 8 : ((parseInt(getComputedStyle(document.documentElement).getPropertyValue('--rail')) || 96) + 18);
    var availW = vw - railAllow * 2;
    var ratio = 0.72;                          // page width / height
    var ph, pw;
    if (isPhone){
      pw = Math.min(availW * 0.96, availH * ratio);
      ph = pw / ratio;
      if (ph > availH){ ph = availH; pw = ph * ratio; }
    } else {
      ph = Math.min(availH, 600);
      pw = ph * ratio;
      if (pw * 2 > availW){ pw = availW / 2; ph = pw / ratio; }
    }
    pageW = Math.round(pw); halfW = pageW / 2;
    document.documentElement.style.setProperty('--page-w', pageW + 'px');
    document.documentElement.style.setProperty('--page-h', Math.round(ph) + 'px');
    render();
  }
  window.addEventListener('resize', layout);

  // first paint without the opening transition flashing
  var book2 = book;
  book2.style.transition = 'none';
  layout();
  requestAnimationFrame(function(){ requestAnimationFrame(function(){ book2.style.transition = ''; }); });

  /* ---------- snow ---------- */
  var cv = document.getElementById('snow');
  if (S.snow === false) { if (cv) cv.style.display='none'; }
  else {
    var ctx = cv.getContext('2d'), flakes=[];
    var tints=['rgba(255,255,255,0.98)','rgba(226,236,255,0.95)','rgba(206,224,255,0.9)'];
    var snowN = isMobile ? 34 : 58;      // fewer flakes on phones
    var snowBlur = isMobile ? 0 : 4;     // canvas shadow-blur is the costly part on phones
    function rs(){ cv.width=window.innerWidth; cv.height=window.innerHeight; }
    rs(); window.addEventListener('resize', rs);
    for (var f2=0; f2<snowN; f2++){ flakes.push({x:Math.random()*cv.width,y:Math.random()*cv.height,r:Math.random()*2.6+1,sp:Math.random()*1+0.4,dr:Math.random()*0.6-0.3,c:tints[f2%tints.length]}); }
    ctx.shadowColor='rgba(200,220,255,0.55)';
    (function snow(){ ctx.clearRect(0,0,cv.width,cv.height); ctx.shadowBlur=snowBlur;
      for (var i=0;i<flakes.length;i++){ var f=flakes[i]; ctx.beginPath(); ctx.arc(f.x,f.y,f.r,0,6.28); ctx.fillStyle=f.c; ctx.fill();
        f.y+=f.sp; f.x+=f.dr; if(f.y>cv.height){f.y=-5;f.x=Math.random()*cv.width;} if(f.x>cv.width)f.x=0; if(f.x<0)f.x=cv.width; }
      requestAnimationFrame(snow); })();
  }

  /* ---------- the letter ---------- */
  var L = C.letter || {};
  set('letterHint', L.hint);
  set('letterTo', L.to);
  set('letterBody', L.body);
  set('letterSign', L.sign);

  var overlay  = document.getElementById('letterOverlay');
  var letterBtn = document.getElementById('letterBtn');
  var letterClose = document.getElementById('letterClose');
  var letterOpen = false;

  function openLetter(e){
    if (e){ e.stopPropagation(); e.preventDefault(); }
    if (!overlay) return;
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden','false');
    letterOpen = true;
  }
  function closeLetter(e){
    if (e && e.stopPropagation) e.stopPropagation();
    if (!overlay) return;
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden','true');
    letterOpen = false;
  }

  if (letterBtn)   letterBtn.addEventListener('click', openLetter);
  if (letterClose) letterClose.addEventListener('click', closeLetter);
  if (overlay) overlay.addEventListener('click', function(e){
    // tap the dim backdrop (not the paper) to close
    if (e.target === overlay || e.target.classList.contains('letter-stage')) closeLetter(e);
  });

  /* ---------- fullscreen photo viewer ---------- */
  var photoOverlay = document.getElementById('photoOverlay');
  var photoFull    = document.getElementById('photoFull');
  var photoCloseBtn= document.getElementById('photoClose');
  var photoOpen = false;

  function openPhoto(src){
    if (!photoOverlay || !photoFull || !src) return;
    photoFull.src = src;
    photoOverlay.classList.add('open');
    photoOverlay.setAttribute('aria-hidden','false');
    photoOpen = true;
  }
  function closePhoto(){
    if (!photoOverlay) return;
    photoOverlay.classList.remove('open');
    photoOverlay.setAttribute('aria-hidden','true');
    photoOpen = false;
  }

  // click any photo in the book (that has an image) to open it full screen
  book.addEventListener('click', function(e){
    var ph = e.target.closest ? e.target.closest('.photo.has-img') : null;
    if (!ph) return;
    var bg = ph.style.backgroundImage;
    var m  = bg && bg.match(/url\(["']?(.*?)["']?\)/);
    if (!m) return;
    e.stopPropagation();              // don't let the page turn
    openPhoto(m[1]);
  });

  if (photoCloseBtn) photoCloseBtn.addEventListener('click', function(e){ e.stopPropagation(); closePhoto(); });
  if (photoOverlay)  photoOverlay.addEventListener('click', closePhoto);   // tap anywhere to close
})();
