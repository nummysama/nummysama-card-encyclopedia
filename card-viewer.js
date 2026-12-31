{const s=document.createElement('style');s.textContent="dialog.cv3, dialog.cv3 * { box-sizing:border-box }dialog.cv3[open] {--corner:4.8% / 3.2%;--mono:DotG,\"MS Gothic\",\"Courier New\",monospace;--book:\"Times New Roman\",Times,\"Liberation Serif\",\"MS PMincho\",DotG,serif;--left:max(12px,env(safe-area-inset-left)); --right:max(12px,env(safe-area-inset-right));position:fixed; inset:0; width:100%; height:100%; height:100dvh;display:grid; grid-template-rows:auto minmax(0,1fr) auto; gap:0;max-height:none; max-width:none; min-width:0; margin:0; padding:0;border:0; border-radius:0; overflow:hidden; overscroll-behavior:contain;background:radial-gradient(ellipse at center,#22183b 0%,#0c0819eb 78%),#110d22 url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAIAAADYYG7QAAABBUlEQVR4Xu2XYQrDIAxG27Ebef8b1DNtuEDI2pjPTeMc5FFK6Q/7/KKY7sfx2FbitpJMIYQQf5JQ2spFyOcJKAlJFYZfegNKNs2DUYSyFoL60oOzEK8YNqCHUSspocyrJUtbUclidfdDNrZTVYhUSGsU+TUW3Wvs6ll2zXWglo217SWo9MOwtv20VCTVbU82p702gbv6DZnN5Jyskv2EEEJEQohICBEJISIhRCSE0E/7fmAzX+tlvYRg71wzdhSSPxh2Yy/xFXrrykVbbvgBoZQ+mJxNY0iWEP/XNY5lMyChnHsTkjNpnBUoWeMoKi07/4rXov56JnF0ICIhRCSEiIQQyyX0BNiuNQh0LfVQAAAAAElFTkSuQmCC);color:#000; color-scheme:light; font:17px/1.3 var(--book);letter-spacing:normal; text-align:left; box-shadow:none; isolation:isolate;-webkit-user-select:none; user-select:none; -webkit-tap-highlight-color:transparent;animation:cv3-fade .18s ease-out both;}dialog.cv3::backdrop { background:#100e21 }dialog.cv3 [hidden] { display:none !important }dialog.cv3 :is(.cv-head,.cv-tools,button) { display:flex; align-items:center; gap:6px }dialog.cv3 .cv-head,dialog.cv3 .cv-footer { background:#fcf; min-width:0 }dialog.cv3 .cv-head {padding:max(6px,env(safe-area-inset-top)) var(--right) 6px var(--left);border-bottom:4px double #96c;}dialog.cv3 .cv-heading { display:flex; align-items:center; gap:14px; min-width:0; margin-right:auto }dialog.cv3 .cv-head::before {content:\"3D\"; color:#fff; background:#639; border:2px outset #fff; border-radius:4px;font:18px/1 var(--mono); padding:6px 9px; margin-right:5px;}dialog.cv3 #cv3-name {color:#639; font:bold italic 25px/1.1 var(--book);overflow:hidden; white-space:nowrap; text-overflow:ellipsis; max-width:100%; padding-right:3px;}dialog.cv3 .cv-meta {background:#fff; border:1px solid #96c; color:#006; padding:4px 10px;font:bold 17px/1.2 var(--book); text-transform:capitalize; white-space:nowrap;}dialog.cv3 button {appearance:none; position:static; margin:0; border:2px outset #ddf; border-radius:0;padding:0 12px; height:44px; min-width:44px; gap:7px; flex:none; justify-content:center;font:400 16px/1.25 var(--mono); cursor:pointer; color:#000; background:#ccf;text-shadow:none; text-decoration:none; box-shadow:none; touch-action:manipulation;outline-offset:2px;}dialog.cv3 button span { color:inherit; font:inherit; white-space:nowrap }dialog.cv3 button svg { display:block; flex:none; pointer-events:none; stroke-width:2 }dialog.cv3 :is([data-cv=in],[data-cv=out],[data-cv=motion]) { padding:0 }dialog.cv3 button[aria-pressed=true] { background:#ffc; border-style:inset }@media (hover:hover) {dialog.cv3 button:enabled:hover { background:#eef }dialog.cv3 button[aria-pressed=true]:hover { background:#ff9 }}dialog.cv3 button:focus-visible { outline:2px dashed #c00 }dialog.cv3 button:disabled { color:#686876; cursor:default; background:#eee; border-color:#eee }dialog.cv3 button:enabled:active { background:#ffc; border-style:inset }dialog.cv3 .cv-footer {display:grid; justify-items:center; gap:5px; padding:7px var(--right) max(7px,env(safe-area-inset-bottom)) var(--left);border-top:4px double #96c;}dialog.cv3 .cv-tools { gap:5px; max-width:100% }dialog.cv3 button[data-cv=fit] {color:#6f6; background:#000; border:2px inset #ccc; width:64px; padding:0;font:400 18px/1 var(--mono); font-variant-numeric:tabular-nums;}dialog.cv3 button[data-cv=fit]:enabled:hover { color:#9f9; background:#102212 }dialog.cv3 .cv-separator { height:34px; width:2px; border-left:2px groove #fff; margin-inline:5px }dialog.cv3 #cv3-tips,dialog.cv3 #cv3-peel { font:16px/1.2 var(--book); text-align:center; text-wrap:balance; color:#303 }dialog.cv3 #cv3-peel { max-width:74ch; color:#000; padding:4px 10px; background:#ffc; border:2px outset #eee }dialog.cv3 .cv-live { position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%) }dialog.cv3 .cv-stage {position:relative; min-height:0; min-width:0; overflow:hidden;touch-action:none; animation:cv3-pop .38s cubic-bezier(.2,.84,.24,1) both;}dialog.cv3 :is(.cv-pan,.cv-tilt,.cv-turn) {position:absolute; width:0; height:0; left:50%; top:50%; transform-style:preserve-3d;}dialog.cv3 .cv-tilt { will-change:transform }dialog.cv3 .cv-turn::before,dialog.cv3 .cv-turn::after {position:absolute; content:\"\"; pointer-events:none; background:linear-gradient(#bfc1c7,#e8e0cd,#72737b);height:var(--edge-h); width:1.7px; transform:translate3d(var(--half),-50%,0) rotateY(90deg);}dialog.cv3 .cv-turn::after { transform:translate3d(calc(-1 * var(--half)),-50%,0) rotateY(-90deg) }dialog.cv3 :is(.cv-face,.cv-edge) {display:grid; place-items:center; position:absolute; top:0; left:0; overflow:hidden;border-radius:var(--corner); background:#181a23; transform:translate(-50%,-50%) translateZ(.85px);-webkit-backface-visibility:hidden; backface-visibility:hidden;box-shadow:0 28px 50px -12px #0009,0 8px 18px #0004;cursor:grab; touch-action:none;}dialog.cv3 .cv-edge {background:linear-gradient(125deg,#dadde4,#8e8b8a 55%,#393d48);box-shadow:none; transform:translate(-50%,-50%); pointer-events:none;-webkit-backface-visibility:visible; backface-visibility:visible;overflow:visible; transform-style:preserve-3d;}dialog.cv3 .cv-edge::before,dialog.cv3 .cv-edge::after {content:\"\"; position:absolute; left:4%; width:92%; height:1.7px;background:linear-gradient(90deg,#adacb2,#fffdf1,#b9b4b5); transform:rotateX(90deg);}dialog.cv3 .cv-edge::before { top:-.3px }dialog.cv3 .cv-edge::after { bottom:-.3px }dialog.cv3 .cv-face::after {content:\"\"; position:absolute; inset:0; border-radius:inherit;box-shadow:inset 0 0 0 1px #ffffff35; pointer-events:none;}dialog.cv3 .cv-back { transform:translate(-50%,-50%) rotateY(180deg) translateZ(.85px) }dialog.cv3 .cv-face:active { cursor:grabbing }dialog.cv3.cv-magnified .cv-face { cursor:move }dialog.cv3.cv-magnified :is(.cv-foil i,.cv-foil b,.cv-glow) { will-change:auto }dialog.cv3 .cv-face img {display:block; position:absolute; inset:0; margin:0; width:100%; height:100%;max-width:none; max-height:none; object-fit:contain; padding:0; border:none;border-radius:0; box-shadow:none; pointer-events:none; -webkit-user-drag:none;}dialog.cv3 .cv-missing { color:#fff; font-size:clamp(13px,3vw,19px); text-align:center; padding:10px; background:#336 }dialog.cv3 .cv-missing .cv-coat { display:none }dialog.cv3 :is(.cv-coat,.cv-foil) { position:absolute; inset:0; pointer-events:none }dialog.cv3 .cv-coat { overflow:hidden }dialog.cv3 .cv-foil { mask-mode:luminance; mask-size:100% 100%; mask-repeat:no-repeat; overflow:hidden; isolation:isolate }dialog.cv3 :is(.cv-foil i,.cv-foil b,.cv-glow) {display:block; position:absolute; inset:-32%; pointer-events:none; will-change:transform;}dialog.cv3 .cv-glow {inset:-50%; opacity:.31; mix-blend-mode:screen;background:radial-gradient(ellipse 21% 16% at 50% 50%,#fffa,#e1efff24 43%,transparent 95%),linear-gradient(117deg,transparent 38%,#ffffff12 44%,#fff4 49.6%,#fff6 50%,#fff1 52%,transparent 56%,#fff1 57%,transparent 58%);}dialog.cv3[data-finish=glossy] .cv-coat {border-radius:inherit; box-shadow:inset 1px 1px 2px #ffffff8c,inset -1px -1px 3px #ffffff36;}dialog.cv3[data-finish=glossy] .cv-glow {opacity:.62;background:radial-gradient(ellipse 9% 14% at 48% 48%,#ffffff7d,#ffffff1f 49%,transparent 100%),radial-gradient(ellipse 27% 36% at 42% 44%,#ffffff38,#ffffff0c 66%,transparent),radial-gradient(ellipse 36% 64% at 103% 49%,transparent 78%,#ffffff21 92%,#ffffff52 94%,#ffffff16 95%,transparent);}dialog.cv3[data-finish=glossy] .cv-glow::before {content:\"\"; position:absolute; inset:0;background:radial-gradient(ellipse 54% 80% at 0% 50%,transparent 62%,#ffffff10 75%,#ffffff42 85%,#ffffff61 90%,#ffffffbd 91.2%,#ffffff40 91.8%,#ffffff0a 93%,transparent 94%,transparent 95%,#ffffff73 95.4%,transparent 96.2%);mask-image:radial-gradient(ellipse 24% 39% at 48% 49%,#000 9%,#000b 54%,transparent 100%);}dialog.cv3 .cv-foil span,dialog.cv3[data-finish=glossy] .cv-foil { display:none }dialog.cv3[data-finish$=prism] .cv-foil i {background:radial-gradient(ellipse 32% 30%,#fffa,#75fffe40 36%,transparent 88%); opacity:.23;}dialog.cv3[data-finish$=prism] .cv-foil span {display:block; position:absolute; inset:0; overflow:hidden;mask-mode:luminance; mask-size:100% 100%; mask-repeat:no-repeat;mask-image:linear-gradient(transparent,transparent);}dialog.cv3 .cv-foil b {background:repeating-linear-gradient(var(--ray,110deg),#592eff66 0%,#008affee 2%,#00faff 4%,#10ffa2 5.5%,#fff 6.4%,#faff94 7.1%,#ffcf00 8%,#ff5422 10%,#ff158af0 12%,#de2effba 14%,#683efb38 16%,#592eff66 18%);}dialog.cv3 .cv-foil span:nth-of-type(2) { --ray:148deg }dialog.cv3 .cv-foil span:nth-of-type(3) { --ray:123deg }dialog.cv3[data-finish=holo] .cv-foil i {background:repeating-linear-gradient(115deg,#ff306a 0%,#ffa12c 5%,#ffff63 10%,#37ffd7 15%,#3870ff 21%,#cb45ff 27%,#ff306a 32%) 50% 50% / 235% 155%;mask-image:radial-gradient(ellipse 41% 46%,#000 12%,#000c 48%,#0002 100%);}dialog.cv3[data-finish=metal] .cv-foil i {background:linear-gradient(110deg,#333844 20%,#c3d0e8 30%,#353744 37%,#818994 44%,#fff9e6 48%,#fff 50%,#b1b6c8 56%,#272534 61%,#c0cede 72%,#121116 80%);}dialog.cv3[data-finish=metal] .cv-foil::after {content:\"\"; position:absolute; inset:0;background:repeating-linear-gradient(178deg,#fff4 0 1px,#0005 1px 2px,transparent 2px 4px,#0003 4px 5px);}@media (max-width:760px) {dialog.cv3 #cv3-name { font-size:21px }dialog.cv3 .cv-heading { flex-direction:column; align-items:start; gap:2px }dialog.cv3 .cv-meta { background:none; border:0; padding:0; font:15px/1.1 var(--book); white-space:normal }dialog.cv3 [data-cv=close] { padding:0 }dialog.cv3 [data-cv=close] span { display:none }}@media (max-width:500px), (max-height:500px) {dialog.cv3 .cv-head::before { display:none }dialog.cv3 .cv-head { gap:5px }dialog.cv3 #cv3-name { font-size:19px }dialog.cv3 .cv-tools button { padding-inline:0 }dialog.cv3 button:is([data-cv=flip],[data-cv=foil]) { padding-inline:8px }dialog.cv3 :is([data-cv=flip],[data-cv=foil]) svg { display:none }dialog.cv3 .cv-separator { margin-inline:1px }dialog.cv3 #cv3-tips,dialog.cv3 #cv3-peel { font-size:14px }}@media (max-width:365px) {dialog.cv3[open] { --right:max(7px,env(safe-area-inset-right)); --left:max(7px,env(safe-area-inset-left)) }dialog.cv3 .cv-tools { gap:3px }dialog.cv3 button:is([data-cv=flip],[data-cv=foil]) { padding-inline:4px; font-size:15px }dialog.cv3 .cv-footer { gap:4px }}@media (max-height:500px) and (orientation:landscape) {dialog.cv3[open] {grid-template-rows:1fr; grid-template-columns:minmax(0,1fr) calc(72px + env(safe-area-inset-right));padding-left:env(safe-area-inset-left);}dialog.cv3 .cv-head {position:absolute; top:max(8px,env(safe-area-inset-top)); left:max(8px,env(safe-area-inset-left));padding:0; z-index:1; flex-direction:column-reverse; background:none; border:0;}dialog.cv3 .cv-head [data-cv=close] { padding:0 }dialog.cv3 [data-cv=close] span { display:none }dialog.cv3 .cv-heading,dialog.cv3 #cv3-tips { position:absolute; clip-path:inset(50%); width:1px; height:1px; overflow:hidden }dialog.cv3 .cv-footer { align-items:center; padding:0 env(safe-area-inset-right) 0 0; border-top:0; border-left:4px double #96c }dialog.cv3 .cv-tools { flex-direction:column }dialog.cv3 .cv-tools button { width:60px; font-size:15px; padding:0 }dialog.cv3 .cv-tools button[data-cv=fit] { width:60px }dialog.cv3 .cv-stage { margin-left:58px }dialog.cv3[data-finish=double-prism] .cv-stage { margin-bottom:52px }dialog.cv3 #cv3-peel { position:absolute; bottom:max(4px,env(safe-area-inset-bottom)); left:calc(53px + var(--left)); right:calc(72px + var(--right)); margin:auto; font-size:13px; padding:2px 3px }dialog.cv3 .cv-separator { height:2px; width:40px; border:0; border-top:2px groove #fff; margin:1px auto }}@media (prefers-reduced-motion:reduce) {dialog.cv3[open],dialog.cv3 .cv-stage { animation:none }dialog.cv3 button { transition:none }dialog.cv3 :is(.cv-foil i,.cv-foil b,.cv-glow,.cv-tilt) { will-change:auto }}";document.head.append(s)}
/* Card Viewer, made for this site on 27 December 2026. One instance, no requests or listeners until opened.
   Two changes here: a finish it has no effect for keeps our own word for it, and never says Plain when we don't know (finishLabel), and a back can say it's only probably this card's (backLabel) */
(() => {
  'use strict';
  let active;
  const finishes = ['none', 'plain', 'glossy', 'prism', 'double-prism', 'hidden-prism', 'holo', 'metal'];
  const clamp = (v, n = 1) => Math.max(-n, Math.min(n, v));
  const icon = path => '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + path + '"/></svg>';

  // Older CDX entries use f/pl. Newer entries have fi, va and named fields in fx.
  // Only the selected printing counts, never file names, notes or lists of possible versions.
  function printing(options) {
    const d = options.record || options;
    const key = s => typeof s === 'string' ? s.toLowerCase().replace(/[\s_(),:–—-]+/g,'-').replace(/^-|-$/g,'') : '';
    const variant = key(d.va || d.variant || d.variation || options.variation || options.variant);
    const finish = key(d.fi || d.f || d.finish || options.finish);
    const prism = /^(hidden-prism|double-prism)(?:-(unpeeled|peeled|back-peeled|peeled-back|front-peeled))?$/;
    const match = prism.exec(variant) || prism.exec(finish);
    // A specific prism variant takes priority even when its cover is catalogued as Normal.
    const kind = match ? match[1] : finish === 'normal' || finish === 'no-foil' ? 'plain' :
      finishes.includes(finish) ? finish : 'none';
    const field = /(?:^|\|)Layer~([^|.]+)/i.exec(d.fx || '');
    const layer = key(d.pl || d.layer || field?.[1] || options.layer) || match?.[2] || variant;
    const sealed = layer === 'unpeeled' || layer === 'covered';
    const peeled = !sealed && (layer === 'peeled' || layer === 'front-peeled' || d.peeled === true || options.peeled === true);
    const backPeeled = kind === 'double-prism' && !sealed && (
      layer === 'back-peeled' || layer === 'peeled-back' || d.backPeeled === true || options.backPeeled === true ||
      (peeled && key(d.peelSide || options.peelSide) === 'back'));
    return { kind, peeled, backPeeled };
  }

  // Measure small highlights in the scan once. The photo and the map share
  // coordinates, even when the physical foil was photographed at an angle.
  function prismMap(img, layers, guide) {
    try {
      const c = document.createElement('canvas');
      const ctx = c.getContext('2d', {willReadFrequently:true});
      const scale = Math.min(1,512/Math.max(img.naturalWidth,img.naturalHeight));
      const w = c.width = Math.max(1,Math.round(img.naturalWidth*scale));
      const h = c.height = Math.max(1,Math.round(img.naturalHeight*scale));
      ctx.drawImage(guide || img,0,0,w,h);
      const src = ctx.getImageData(0,0,w,h).data;
      const strength = new Uint8ClampedArray(w*h), group = new Uint8Array(w*h);
      const r = Math.max(1,Math.round(Math.min(w,h)*.032));
      // Paired samples suppress one-sided transitions along ink outlines.
      function peak(i,a,b) {
        return Math.max(0,src[i]-Math.max(src[a],src[b]),
          src[i+1]-Math.max(src[a+1],src[b+1]),src[i+2]-Math.max(src[a+2],src[b+2]));
      }
      for (let y=0,i=0;y<h;y++) {
        const up = 4*w*Math.min(y,r), down = 4*w*Math.min(h-1-y,r);
        for (let x=0;x<w;x++,i+=4) {
          const l = 4*Math.min(x,r), t = 4*Math.min(w-1-x,r);
          const a = peak(i,i-l,i+t), b = peak(i,i-up,i+down);
          const d = peak(i,i-l-up,i+t+down), e = peak(i,i-l+down,i+t-up);
          const bright = Math.max(src[i],src[i+1],src[i+2]);
          strength[i/4] = ((a+b+d+e)*1.8-181)*Math.min(1,bright*bright/42000);
        }
      }
      // Keep connected highlights together. Adjacent facets can catch different colors.
      const queue = new Int32Array(w*h);
      let id = 0;
      for (let i=0;i<w*h;i++) {
        if (!strength[i] || group[i]) continue;
        const phase = 1 + id++ % 3;
        let n = 1;
        queue[0] = i;
        group[i] = phase;
        function add(p) {
          if (strength[p] && !group[p]) {
            group[p] = phase;
            queue[n++] = p;
          }
        }
        for (let k=0;k<n;k++) {
          const p = queue[k];
          if (p%w) add(p-1);
          if ((p+1)%w) add(p+1);
          add(p-w);
          add(p+w);
        }
        if (n<4) for (let k=0;k<n;k++) strength[queue[k]] *= .18;
      }
      const mask = ctx.createImageData(w,h), dst = mask.data;
      for (let k=1;k<=3;k++) {
        for (let i=0,p=0;i<w*h;i++,p+=4) {
          dst[p] = dst[p+1] = dst[p+2] = group[i]===k ? strength[i] : 0;
          dst[p+3] = 255;
        }
        ctx.putImageData(mask,0,0);
        layers[k].style.maskImage = 'url("' + c.toDataURL() + '")';
      }
      c.width = 0;
    } catch {
      // An unreadable scan gets only the soft reflection, never a substitute grid.
    }
  }

  window.openCardViewer = function openCardViewer(options) {
    const { front, back, title, foilMask, backFoilMask, corner } = options;
    if (!front || !title) throw new TypeError('A front and title are required.');
    const previous = active;
    if (previous) previous.close(true);
    const opener = document.activeElement;
    const dialog = document.createElement('dialog');
    const controller = new AbortController();
    const on = (target, type, fn, opts) =>
      target.addEventListener(type, fn, { ...opts, signal: controller.signal });
    const find = selector => dialog.querySelector(selector);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const motion = window.DeviceOrientationEvent;
    const { kind, peeled, backPeeled } = printing(options);
    const glossy = kind === 'glossy', hiddenPrism = kind === 'hidden-prism';
    const covered = hiddenPrism && !peeled;
    const plain = kind === 'plain' || kind === 'none';
    const hasFoil = !plain && !glossy && !covered;
    const prism = hasFoil && kind.endsWith('prism');
    const effect = glossy ? 'Glossy' : hasFoil ? 'Foil' : 'Gloss';
    const twoSided = backPeeled && !!back;
    const marker = previous?.marker || 'cv-' + Math.random().toString(36).slice(2);
    const buttons = {
      close: 'M6 6l12 12M18 6 6 18',
      flip: 'M12 3v3m0 3v6m0 3v3M8 5 3 8v8l5 3zM16 5l5 3v8l-5 3z',
      foil: 'M10 3c0 6-2 9-8 9 6 0 8 3 8 9 0-6 2-9 8-9-6 0-8-3-8-9zm9-1v6m-3-3h6',
      motion: 'M10 3 5 16l9 4 5-13zM4 4 2 9m20 6-2 5',
      in: 'M5 12h14M12 5v14', out: 'M5 12h14'
    };
    function button(key, label, caption = '') {
      return '<button type="button" data-cv="' + key + '" aria-label="' + label + '" title="' + label + '">' +
        (buttons[key] ? icon(buttons[key]) : '') + (caption ? '<span>' + caption + '</span>' : '') + '</button>';
    }
    dialog.className = 'cv3';
    dialog.setAttribute('aria-labelledby', 'cv3-name');
    dialog.setAttribute('aria-describedby', 'cv3-tips');
    dialog.dataset.finish = kind;
    const coating = plain ? '' : '<div class="cv-coat"><div class="cv-foil"><i></i>' +
      (prism ? '<span><b></b></span>'.repeat(3) : '') + '</div><div class="cv-glow"></div></div>';
    dialog.innerHTML =
      '<div class="cv-head"><div class="cv-heading"><div id="cv3-name"></div><div class="cv-meta"></div></div>' +
        button('motion', 'Motion tilt') + button('close', 'Close viewer', 'Close') + '</div>' +
      '<div class="cv-stage"><div class="cv-pan"><div class="cv-tilt"><div class="cv-turn">' +
        '<div class="cv-face cv-front"><img alt="" draggable="false">' + coating + '</div>' +
        '<div class="cv-face cv-back"><img alt="" draggable="false">' + (twoSided ? coating : '') + '</div>' +
        '<div class="cv-edge"></div>' +
      '</div></div></div></div>' +
      '<div class="cv-footer"><div class="cv-tools" role="group" aria-label="Card controls">' +
        button('flip', 'Flip card', 'Flip') + (plain ? '' : button('foil', effect, effect)) +
        '<div class="cv-separator"></div>' + button('out', 'Zoom out') +
        button('fit', 'Reset view', '100%') + button('in', 'Zoom in') +
      '</div><div id="cv3-tips"></div></div><span class="cv-live" role="status" aria-live="polite"></span>';
    const stage = find('.cv-stage'), pan = find('.cv-pan'), tilt = find('.cv-tilt');
    const faces = [find('.cv-front'), find('.cv-back')];
    const surfaces = faces.map(face => {
      const coat = face.querySelector('.cv-coat');
      if (!coat) return null;
      const foil = coat.querySelector('.cv-foil');
      return { coat, foil, layers:foil.children, glow:coat.querySelector('.cv-glow') };
    });
    const live = find('.cv-live'), tips = find('#cv3-tips');
    if (kind === 'double-prism') {
      const note = document.createElement('div');
      note.setAttribute('id','cv3-peel');
      note.textContent = backPeeled
        ? 'Peeling the back of this type of double prism reveals a prism picture on both sides.'
        : 'Some double-prism cards become double-sided when the back is peeled. This version has prism on the front only.';
      find('.cv-footer').append(note);
      dialog.setAttribute('aria-describedby','cv3-peel cv3-tips');
    }
    const control = k => find('[data-cv="' + k + '"]');
    const motionBtn = control('motion'), foilBtn = control('foil');
    const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
    const label = kind === 'plain' ? 'Plain' : plain ? options.finishLabel || '' : glossy ? 'Glossy' : kind.replaceAll('-', ' ');
    const radius = typeof corner === 'number' ? corner + 'px' : corner;
    if (radius && /^(?:\d+|\d*\.\d+)(?:px|%)(?:\s*\/\s*(?:\d+|\d*\.\d+)(?:px|%))?$/.test(radius)) dialog.style.setProperty('--corner', radius);
    find('#cv3-name').textContent = title;
    find('#cv3-name').title = title;
    control('close').autofocus = true;
    motionBtn.hidden = true;
    foilBtn?.setAttribute('aria-pressed', 'true');
    motionBtn.setAttribute('aria-pressed', 'false');
    const root = document.documentElement;
    const saved = ['overflow','padding-right'].map(prop => [prop,root.style.getPropertyValue(prop),root.style.getPropertyPriority(prop)]);
    const scrollX = window.scrollX, scrollY = window.scrollY;
    const before = root.clientWidth, inset = parseFloat(getComputedStyle(root).paddingRight);
    root.style.setProperty('overflow', 'hidden', 'important');
    if (root.clientWidth > before) root.style.setProperty('padding-right', (inset + root.clientWidth - before) + 'px', 'important');
    document.body.append(dialog);
    dialog.showModal();
    let pushed = previous?.pushed || false;
    if (!pushed) {
      try { history.pushState({ cv3: marker }, ''); pushed = true; } catch {}
    }
    active = { close, marker, pushed };
    let closed = false, side = 0, frame = 0, lastFrame = 0, zoom = 1, x = 0, y = 0;
    let wantX = 0, wantY = 0, rx = 0, ry = 0, light = true, sensor = false, origin;
    let rect, w, h, gesture, tap, paintPan = true;
    let roll = 0, yaw = 0, pitch = 0, fitScale = 1;
    let flight, preview, touched = false, shownYaw = 0;
    const rad = Math.PI / 180;
    const touches = new Map();
    const announce = text => { live.textContent = text; };
    const unavailable = i => faces[i].classList.contains('cv-missing');
    function update() {
      const name = side ? options.backLabel || 'Back' : 'Front';
      const state = backPeeled ? ' · Back peeled' : covered ? ' · Unpeeled' :
        (hiddenPrism || kind === 'double-prism') && peeled ? ' · Peeled' : '';
      find('.cv-meta').textContent = name + (side ? (twoSided && !unavailable(1) ? ' · Prism' : '') : (label && ' · ' + label) + state);
      faces.forEach((face, i) => face.setAttribute('aria-hidden', String(i !== side)));
      if (foilBtn) {
        if (side && document.activeElement === foilBtn) control('flip').focus({preventScroll:true});
        foilBtn.disabled = !surfaces[side] || unavailable(side);
      }
      announce(name + (unavailable(side) ? '. Picture not available.' : ''));
    }
    function request() {
      if (!closed && !frame) frame = requestAnimationFrame(draw);
    }
    function aim(a = 0, b = 0) {
      wantX = reduced.matches || zoom > 1 ? 0 : clamp(a);
      wantY = reduced.matches || zoom > 1 ? 0 : clamp(b);
      request();
    }
    function draw(time) {
      frame = 0;
      const weight = reduced.matches || zoom > 1 ? 1 : 1 - Math.exp(-Math.min(40, time - lastFrame || 17) / (wantX || wantY ? 52 : 103));
      lastFrame = time;
      rx += (wantX - rx) * weight;
      ry += (wantY - ry) * weight;
      if (Math.abs(wantX-rx) + Math.abs(wantY-ry) < .001) { rx = wantX; ry = wantY; }
      else request();
      if (paintPan) {
        const pct = Math.round(zoom * 100) + '%';
        if (control('fit').lastChild.textContent !== pct) {
          control('fit').lastChild.textContent = pct;
          control('fit').setAttribute('aria-label', 'Reset view, currently ' + pct);
        }
        dialog.classList.toggle('cv-magnified', zoom > 1);
        paintPan = false;
      }
      // One camera and one orientation for the print, edge, lighting and reverse.
      const room = Math.max(0, 89 - Math.abs(yaw - Math.round(yaw/180)*180));
      let turn = yaw + clamp(rx*20, room), tip = pitch - 15*ry;
      if (flight) {
        flight.start ??= time;
        const t = Math.min(1, (time-flight.start)/445);
        turn = flight.from + (yaw-flight.from)*t*t*(3-2*t);
        if (t < 1) request(); else flight = null;
      } else if (preview != null) {
        if (preview < 0) preview = time;
        const t = Math.min(1, (time-preview)/1500);
        turn = -26 * Math.sin(2*Math.PI*t) * (1-t*t);
        tip = 11 * Math.sin(Math.PI*t);
        if (t < 1) request(); else { preview = null; turn = tip = 0; }
      }
      shownYaw = turn;
      const cy = Math.cos(turn*rad), sy = Math.sin(turn*rad);
      const cx = Math.cos(tip*rad), sx = Math.sin(tip*rad);
      const cr = Math.cos(roll*rad), sr = Math.sin(roll*rad);
      const focal = Math.max(w,h,1)*2.35;
      let size = fitScale;
      // Project the four corners to keep the nearer edge inside the viewport at 1x.
      for (let i=0; i<4; i++) {
        const a = (i&1 ? .5 : -.5)*w, b = (i&2 ? .5 : -.5)*h;
        const ix = a*cy, iy = a*sy*sx + b*cx;
        const depth = 1 - (b*sx - a*sy*cx)/focal;
        size = Math.min(size, rect.width*.486*depth/(Math.abs(ix*cr-iy*sr)||1),
                              rect.height*.486*depth/(Math.abs(ix*sr+iy*cr)||1));
      }
      pan.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) scale(' + (zoom*size) + ') perspective(' + focal + 'px)';
      tilt.style.transform = 'rotateZ(' + roll + 'deg) rotateX(' + tip + 'deg) rotateY(' + turn + 'deg)';
      // During a flip, shade the face actually facing the camera, including mid-animation.
      const reverse = cy < 0, surface = surfaces[+reverse];
      if (!surface || !light || !rect.width || !rect.height) return;
      const {glow,foil,layers} = surface;

      // The lamp stays above and left of the viewer. Project the halfway vector
      // between lamp and eye onto the card's two surface axes, in card space.
      const hx = -.13 - (reduced.matches ? 0 : .38*x/rect.width);
      const hy = -.17 - (reduced.matches ? 0 : .38*y/rect.height);
      const xx = hx*cr + hy*sr, yy = hy*cr - hx*sr;
      const u = clamp((xx*cy - (cx-yy*sx)*sy) * (reverse ? -1 : 1));
      const v = clamp(yy*cx + sx);
      const hotX = clamp(1.85*u), hotY = clamp(1.85*v);
      const slant = Math.sqrt(Math.max(0,1-(cx*cy)**2));
      const flash = Math.min(1,slant*2.65) * (.45 + .55*cx*Math.abs(cy));
      const move = (el, i, j) => { el.style.transform = 'translate3d(' + i + '%,' + j + '%,0)'; };
      if (glossy) {
        // A clear wet film reflects the lamp. Its white glint grows at grazing angles.
        const edge = (1 - cx*cy)**2;
        const angle = 23 + 15*u - 9*v;
        glow.style.transform = 'translate3d(' + (hotX*15 + u*5) + '%,' +
          (hotY*14 + v*4) + '%,0) rotate(' + angle + 'deg)';
        glow.style.opacity = .62 + .27*flash + .18*edge;
        return;
      }
      move(glow,hotX*24,hotY*24);
      glow.style.opacity = prism ? .11 + flash*.29 : .31 + flash*.67;
      if (foil.hidden) return;
      // The soft reflection is independent of the facet colors.
      move(layers[0], u*13+hotX*6,v*13+hotY*6);
      if (prism) {
        // One full spectrum every 18% of the light layer, with distinct directions.
        for (let k=1;k<=3;k++) {
          const d = (k*6 + (k===2 ? -41 : 37)*u + (k===3 ? -36 : 29)*v) % 18;
          const beam = layers[k].firstChild;
          move(beam,d,d);
          beam.style.opacity = .79 + .21*Math.cos(16*u-11*v+k*2.094);
        }
      }
      foil.style.opacity = prism ? .32 + .68*Math.min(1,flash*2) : .18 + .37*flash;
    }
    // Fit the rotated rectangle without changing the aspect ratio of either photo.
    function bounds() {
      const c = Math.abs(Math.cos(roll*rad)), s = Math.abs(Math.sin(roll*rad));
      const width = w*c + h*s, height = h*c + w*s;
      fitScale = width && height ? Math.min(1, rect.width*.89/width, rect.height*.92/height) : 1;
      return [width*fitScale*zoom, height*fitScale*zoom];
    }
    function constrain() {
      // Keep a grabbable part on screen, including after a turn or viewport change.
      const [width,height] = bounds();
      x = clamp(x, Math.max(0, rect.width/2-28, (width-rect.width)/2+12));
      y = clamp(y, Math.max(0, rect.height/2-28, (height-rect.height)/2+12));
      paintPan = true;
      request();
    }
    function faceChanged() {
      const next = +(Math.cos(yaw*rad) < 0);
      if (next !== side) {
        side = next;
        dialog.classList.toggle('cv-reverse', !!side);
        measure();
        update();
      }
      request();
    }
    function turnTo(degrees, tip) {
      flight = null;
      yaw = degrees;
      pitch = clamp(tip,68);
      rx = ry = 0;
      aim();
      faceChanged();
    }
    function reset() {
      x = y = roll = pitch = rx = ry = 0;
      flight = null;
      shownYaw = yaw = side*180;
      scale(1);
      announce('View centered. Rotation reset. Zoom 100%.');
    }
    function measure() {
      const box = stage.getBoundingClientRect();
      const width = stage.clientWidth, height = stage.clientHeight;
      rect = {width, height, left:box.left+(box.width-width)/2, top:box.top+(box.height-height)/2};
      const frontImg = faces[0].firstChild;
      const sizes = faces.map(face => {
        const image = face.firstChild.naturalWidth ? face.firstChild : frontImg;
        const ratio = image.naturalWidth ? image.naturalWidth / image.naturalHeight : .65;
        const height = Math.min(rect.height * .92, rect.width * .89 / ratio, 1024, 1150 / ratio);
        const width = height * ratio;
        face.style.width = width + 'px';
        face.style.height = height + 'px';
        return [width,height];
      });
      [w,h] = sizes[side];
      const edge = find('.cv-edge');
      edge.style.width = Math.min(sizes[0][0], sizes[1][0]) + 'px';
      edge.style.height = Math.min(sizes[0][1], sizes[1][1]) + 'px';
      const turn = find('.cv-turn');
      turn.style.setProperty('--half', (w/2 - .6) + 'px');
      turn.style.setProperty('--edge-h', h * .94 + 'px');
      constrain();
    }
    function scale(next, px = 0, py = 0, sx = px, sy = py, twist = 0) {
      // Anchor pinch, twist and wheel at the point under the fingers.
      const oldScale = zoom * fitScale;
      const before = zoom;
      zoom = Math.min(5, Math.max(1, next));
      if ((before > 1) !== (zoom > 1)) hint();
      if (twist) { roll = (roll + twist/rad) % 360; bounds(); }
      const factor = zoom * fitScale / oldScale;
      const u = x-sx, v = y-sy, c = Math.cos(twist), s = Math.sin(twist);
      x = px + (u*c - v*s) * factor;
      y = py + (u*s + v*c) * factor;
      constrain();
      aim();
    }
    function clearTap() { clearTimeout(tap?.timer); tap = null; }
    function flip(direction = 1, start = yaw) {
      clearTap();
      flight = reduced.matches ? null : {from:shownYaw};
      yaw = start + direction*180;
      aim();
      if (zoom > 1) scale(1);
      faceChanged();
    }
    function close(replace = false) {
      if (closed) return;
      closed = true;
      active = null;
      clearTap();
      cancelAnimationFrame(frame);
      touches.clear();
      observer.disconnect();
      controller.abort();
      dialog.close();
      dialog.remove();
      for (const face of faces) face.firstChild.removeAttribute('src');
      if (prism) for (const s of surfaces) if (s) for (const layer of s.layers) layer.style.maskImage = '';
      for (const [prop,value,priority] of saved) {
        if (value) root.style.setProperty(prop,value,priority);
        else root.style.removeProperty(prop);
      }
      if (opener?.isConnected) opener.focus({preventScroll:true});
      if (window.scrollY !== scrollY || window.scrollX !== scrollX)
        window.scrollTo({left:scrollX,top:scrollY,behavior:'instant'});
      if (!replace && pushed && history.state?.cv3 === marker) history.back();
    }
    function sensorEvent(e) {
      if (!sensor || e.gamma == null || e.beta == null || touches.size || zoom > 1) return;
      const a = (window.screen?.orientation?.angle ?? window.orientation ?? 0) * Math.PI / 180;
      if (!origin || origin.a !== a) origin = { a, u:e.gamma, v:e.beta };
      const u = (e.gamma - origin.u) / 23, v = (e.beta - origin.v) / 23;
      aim(u*Math.cos(a) + v*Math.sin(a), v*Math.cos(a) - u*Math.sin(a));
    }
    function setSensor(enabled) {
      sensor = enabled;
      origin = null;
      motionBtn.setAttribute('aria-pressed', String(sensor));
      if (sensor) on(window,'deviceorientation',sensorEvent);
      else { window.removeEventListener('deviceorientation',sensorEvent); aim(); }
    }
    async function motionClick() {
      if (sensor) return setSensor(false);
      try {
        if (motion.requestPermission && await motion.requestPermission() !== 'granted') throw Error();
        if (!closed && !reduced.matches) setSensor(true);
      } catch { announce('Motion tilt is unavailable. Use the card controls instead.'); }
    }
    function preference() {
      if (reduced.matches && document.activeElement === motionBtn) control('close').focus({preventScroll:true});
      motionBtn.hidden = !motion || !window.isSecureContext || reduced.matches ||
        (!navigator.maxTouchPoints && !motion.requestPermission);
      if (reduced.matches) {
        setSensor(false);
        rx = ry = pitch = 0;
        yaw = side*180;
        flight = preview = null;
      }
      hint();
    }
    function hint() {
      tips.textContent = (zoom > 1 ? 'Drag to pan' : 'Drag to turn') +
        (fine ? '   ·   Click to flip   ·   Scroll to zoom' : '   ·   Tap to flip   ·   Pinch to zoom');
    }
    function manual() {
      touched = true;
      if (preview != null) { preview = null; request(); }
    }
    const actions = {
      close: () => close(), flip: () => flip(), motion: motionClick,
      foil: () => {
        light = !light;
        foilBtn.setAttribute('aria-pressed',String(light));
        for (const surface of surfaces) if (surface) surface.coat.hidden = !light;
        request();
      },
      in: () => scale(zoom * 1.45, x, y), out: () => scale(zoom / 1.45, x, y), fit: reset
    };
    const point = e => ({ x:e.clientX - rect.left - rect.width/2, y:e.clientY - rect.top - rect.height/2 });
    const dist = (a,b) => Math.hypot(a.x-b.x,a.y-b.y);
    function pair() {
      const [a,b] = touches.values();
      return { x:(a.x+b.x)/2, y:(a.y+b.y)/2, d:Math.max(1,dist(a,b)), angle:Math.atan2(b.y-a.y,b.x-a.x) };
    }
    function track(p) { aim(2*(p.x-x)/w,2*(p.y-y)/h); }
    on(stage,'pointerdown',e => {
      if (e.button !== 0 || touches.size >= 2) return;
      manual();
      if (tap && dist(tap, point(e)) < 38) clearTimeout(tap.timer);
      const p = point(e);
      stage.setPointerCapture(e.pointerId);
      touches.set(e.pointerId,p);
      if (touches.size > 1) {
        clearTap();
        gesture = { pair:pair(), multi:true };
      } else {
        gesture = { p, x, y, yaw, pitch, t:e.timeStamp, spin:(zoom === 1) !== !!e.shiftKey,
          outside:!e.target.closest('.cv-face'), moved:false };
        if (!gesture.outside && !gesture.spin && zoom === 1) track(p);
      }
    });
    on(stage,'pointermove',e => {
      const p = point(e);
      if (!touches.has(e.pointerId)) {
        if (!touches.size && e.pointerType !== 'touch' && !sensor && !reduced.matches && !preview && zoom === 1 && !(yaw%180) && !pitch)
          e.target.closest('.cv-face') ? track(p) : (wantX || wantY) && aim();
        return;
      }
      touches.set(e.pointerId,p);
      if (touches.size === 2) {
        const now = pair(), prev = gesture.pair;
        const twist = Math.min(now.d,prev.d) < 10 ? 0 : now.angle-prev.angle;
        scale(zoom * now.d / prev.d, now.x, now.y, prev.x, prev.y, twist);
        gesture.pair = now;
        return;
      }
      const g = gesture;
      if (!g.moved && dist(p,g.p) > (e.pointerType === 'mouse' ? 3 : 8)) {
        g.moved = true;
        clearTap();
      }
      if (!g.moved || (g.outside && !g.spin)) return;
      const dx = p.x-g.p.x, dy = p.y-g.p.y;
      if (g.spin) {
        turnTo(g.yaw + dx*180/Math.min(410,rect.width*.78),
               g.pitch - dy*80/Math.min(310,rect.height*.56));
      } else {
        x = g.x + dx;
        y = g.y + dy;
        constrain();
        // A lifted card tips toward its direction of travel, then settles in place.
        aim((g.p.x-g.x)*.8/w + dx/Math.min(w*.47,185), (g.p.y-g.y)*.8/h + dy/Math.min(h*.44,210));
      }
    });
    function release(e) {
      if (!touches.delete(e.pointerId)) return;
      if (touches.size) {
        gesture = { multi:true, moved:true, p:touches.values().next().value, x, y };
        return;
      }
      const g = gesture, p = point(e);
      gesture = null;
      aim();
      if (e.type !== 'pointerup' || g.multi) { clearTap(); return; }
      const dx = p.x-g.p.x, dy = p.y-g.p.y;
      if (g.outside) { if (!g.moved && dist(p,g.p) < 9) close(); return; }
      // Only a quick touch flick completes the turn automatically.
      if (g.spin && e.pointerType === 'touch' && zoom === 1 && e.timeStamp-g.t < 225 &&
          Math.abs(dx) > Math.max(85,Math.min(125,w*.33)) && Math.abs(dx) > Math.abs(dy)*2.5) {
        x = g.x;
        y = g.y;
        pitch = g.pitch;
        return flip(Math.sign(dx),g.yaw);
      }
      if (g.moved || dist(p,g.p) > 8 || e.timeStamp-g.t > 650) { clearTap(); return; }
      if (tap && dist(tap,p) < 38) { clearTap(); scale(zoom > 1 ? 1 : 2.4,p.x,p.y); }
      else { clearTap(); tap = { ...p, timer:setTimeout(flip,290) }; }
    }
    for (const type of ['pointerup','pointercancel','lostpointercapture']) on(stage,type,release);
    on(stage,'pointerleave',() => { if (!touches.size && !sensor) aim(); });
    on(dialog,'wheel',e => {
      manual();
      e.preventDefault();
      clearTap();
      const p = point(e), unit = e.deltaMode === 0 ? 1 : e.deltaMode === 1 ? 16 : rect.height;
      scale(zoom * Math.exp(clamp(-e.deltaY * unit * (e.ctrlKey ? .011 : .0028),.65)),p.x,p.y);
    },{ passive:false });
    on(dialog,'click',e => {
      manual();
      const key = e.target.closest('[data-cv]')?.dataset.cv;
      if (key) { clearTap(); actions[key](); }
      else if (!e.detail && e.target.closest('.cv-face')) flip();
      else if (!stage.contains(e.target) && !e.target.closest('.cv-tools')) close();
    });
    on(dialog,'keydown',e => {
      e.stopPropagation();
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      manual();
      const k = e.key;
      if (k === 'Escape') { e.preventDefault(); close(); return; }
      if (k === '+' || k === '=') actions.in();
      else if (k === '-') actions.out();
      else if (k === '0') actions.fit();
      else if (k.toLowerCase() === 'f' && foilBtn && !foilBtn.disabled) actions.foil();
      else if (k.toLowerCase() === 'b') { if (!e.repeat) flip(); }
      else if (k.startsWith('Arrow')) {
        const dx = +(k === 'ArrowRight') - +(k === 'ArrowLeft');
        const dy = +(k === 'ArrowDown') - +(k === 'ArrowUp');
        if (e.shiftKey) {
          x += dx * 26;
          y += dy * 26;
          constrain();
        } else if (zoom === 1) {
          turnTo(yaw + dx * 10,pitch - dy * 10);
          announce((side ? 'Back. ' : 'Front. ') + Math.round(yaw%360) + ' degrees turn, ' + Math.round(pitch) + ' degrees tilt.');
        } else {
          x -= dx * 55;
          y -= dy * 55;
          constrain();
        }
      } else return;
      e.preventDefault();
    });
    on(dialog,'cancel',e => { e.preventDefault(); close(); });
    on(dialog,'close',() => close());
    on(window,'popstate',() => close(true));
    on(window,'pagehide',() => close(true));
    on(reduced,'change',preference);
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    on(window,'resize',measure);
    on(stage,'animationend',measure);
    function missing(i) {
      const face = faces[i];
      face.classList.add('cv-missing');
      face.firstChild.hidden = true;
      const span = document.createElement('span');
      span.textContent = 'Picture not available';
      face.append(span);
      measure();
      update();
    }
    preference();
    measure();
    update();
    if (options.side && back) { touched = true; shownYaw = yaw = 180; faceChanged(); } // the back was clicked
    surfaces.forEach((surface,i) => {
      if (!surface) return;
      const {foil} = surface, src = i ? backFoilMask : foilMask;
      foil.hidden = !hasFoil || !!src;
      if (!src || !hasFoil || !CSS.supports('mask-mode', 'luminance')) return;
      const mask = new Image();
      on(mask,'load',() => {
        foil.style.maskImage = 'url("' + mask.src.replaceAll('"','%22') + '")';
        foil.hidden = false;
        request();
      });
      mask.src = src;
    });
    faces.forEach((face,i) => {
      const image = face.firstChild, src = i ? back : front;
      if (!src) { missing(i); return; }
      image.alt = title + (i ? ', back' : ', front');
      image.decoding = 'async';
      on(image,'load',() => {
        if (prism && surfaces[i] && CSS.supports('mask-mode','luminance'))
          prismMap(image,surfaces[i].layers,i && options.backPrismGuide);
        if (!i && !plain && !covered && !touched && !reduced.matches) preview = -1;
        measure();
      });
      on(image,'error',() => missing(i));
      image.src = src;
    });
    return () => close();
  };
})();

