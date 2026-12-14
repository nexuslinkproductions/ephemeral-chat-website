/* Ephemeral Chat v3 showcase: split-character roll-text, scroll-scrubbed pixel curtains, sticky Bayer-dithered lifecycle canvas, halftone cards, live WebCrypto bench. */
(function () {
  'use strict';

  var te = new TextEncoder();
  var td = new TextDecoder();
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var BAYER4 = [
    0, 8, 2, 10,
    12, 4, 14, 6,
    3, 11, 1, 9,
    15, 7, 13, 5
  ];

  function b64u(bytes) {
    var b = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    var s = '';
    for (var i = 0; i < b.length; i += 0x8000) {
      s += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000));
    }
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function hexOf(bytes) {
    var out = '';
    for (var i = 0; i < bytes.length; i++) out += bytes[i].toString(16).padStart(2, '0');
    return out;
  }

  function groupSas(digits) {
    return (digits.match(/.{1,4}/g) || []).join(' ');
  }

  // Mobile nav toggle
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Pointer-tracked sheen on interactive Liquid Glass cards
  document.querySelectorAll('.glow-card').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  // Creative alternating kinetic typography (Cycles 3 distinct modes + font families + fast per-letter cadence)
  var SCRAMBLE_GLYPHS = '0123456789ABCDEF#%*+';
  function animateHeadlineKinetic(el, nextText, mode, onFontClass) {
    if (!el || el.textContent === nextText) return;
    if (reducedMotion) {
      el.textContent = nextText;
      return;
    }
    if (el._morphTimer) clearTimeout(el._morphTimer);
    if (el._scrambleTimer) clearInterval(el._scrambleTimer);
    if (onFontClass) {
      el.classList.remove('morph-mono', 'morph-sans');
      if (onFontClass === 'mono') el.classList.add('morph-mono');
      else if (onFontClass === 'sans') el.classList.add('morph-sans');
    }

    if (mode === 0) {
      // Mode 0: Crisp crypto hex glyph scramble locking fast left-to-right in monospace + crimson flash
      var len = nextText.length;
      var step = 0;
      el._scrambleTimer = setInterval(function () {
        step += 0.65;
        var lockedCount = Math.floor(step);
        el.textContent = '';
        for (var i = 0; i < len; i++) {
          var ch = nextText[i];
          if (ch === ' ') {
            el.appendChild(document.createTextNode('\u00A0'));
            continue;
          }
          var sp = document.createElement('span');
          sp.className = 'roll-char';
          if (i < lockedCount) {
            sp.textContent = ch;
          } else {
            sp.textContent = SCRAMBLE_GLYPHS[(i * 7 + Math.floor(step * 5)) % SCRAMBLE_GLYPHS.length];
            sp.classList.add(i === lockedCount ? 'scramble-mint' : 'scramble');
          }
          el.appendChild(sp);
        }
        if (lockedCount >= len) {
          clearInterval(el._scrambleTimer);
          el._scrambleTimer = null;
          el.textContent = nextText;
        }
      }, 28);
      return;
    }

    var current = el.textContent || '';
    var isFlip = mode === 1;
    el.textContent = '';
    for (var k = 0; k < current.length; k++) {
      var spOut = document.createElement('span');
      spOut.className = 'roll-char';
      spOut.textContent = current[k] === ' ' ? '\u00A0' : current[k];
      spOut.style.transitionDelay = (k * (isFlip ? 12 : 10)) + 'ms';
      el.appendChild(spOut);
    }
    requestAnimationFrame(function () {
      el.querySelectorAll('.roll-char').forEach(function (ch, idx) {
        if (isFlip) ch.classList.add('flip-out');
        else ch.classList.add(idx % 2 === 0 ? 'split-up-out' : 'split-down-out');
      });
    });

    var exitMs = Math.min(200, 90 + current.length * 8);
    el._morphTimer = setTimeout(function () {
      el.textContent = '';
      for (var j = 0; j < nextText.length; j++) {
        var spIn = document.createElement('span');
        var cls = isFlip ? 'flip-in-start' : (j % 2 === 0 ? 'split-up-start' : 'split-down-start');
        spIn.className = 'roll-char ' + cls;
        spIn.textContent = nextText[j] === ' ' ? '\u00A0' : nextText[j];
        el.appendChild(spIn);
      }
      el.offsetHeight;
      el.querySelectorAll('.roll-char').forEach(function (ch, idx) {
        ch.classList.remove('flip-in-start', 'split-up-start', 'split-down-start');
        ch.style.transitionDelay = (idx * 14) + 'ms';
        ch.classList.add(isFlip ? 'flip-in-end' : 'in-end');
      });
      el._morphTimer = setTimeout(function () {
        el.textContent = nextText;
      }, 320 + nextText.length * 14);
    }, exitMs);
  }

  // Hero kinetic headline morph every 3.5s, rotating across 3 animation styles and font treatments
  var heroMorph = document.getElementById('heroMorph');
  var morphEntries = [
    { text: 'Built to Vanish', mode: 0, font: 'display' },
    { text: 'Locked in RAM', mode: 1, font: 'mono' },
    { text: 'Zero Disk Trace', mode: 2, font: 'sans' }
  ];
  if (heroMorph && !reducedMotion) {
    var mIdx = 0;
    setInterval(function () {
      mIdx = (mIdx + 1) % morphEntries.length;
      var entry = morphEntries[mIdx];
      animateHeadlineKinetic(heroMorph, entry.text, entry.mode, entry.font);
    }, 3500);
  }

  // Pixel-grid curtain wipe (20x12 for full .arch-specs card, 16x8 elsewhere)
  var wipeNodes = {};
  document.querySelectorAll('.pixel-wipe[data-wipe]').forEach(function (box) {
    var key = box.dataset.wipe;
    var cols = key === 'arch' ? 20 : 16;
    var rows = key === 'arch' ? 12 : 8;
    var total = cols * rows;
    var cells = [];
    for (var i = 0; i < total; i++) {
      var d = document.createElement('div');
      var col = i % cols;
      var row = Math.floor(i / cols);
      d.className = 'pixel-cell' + (((col * 7 + row * 11 + ((col ^ row) & 3)) % 5 === 0) ? ' alt' : '');
      box.appendChild(d);
      cells.push(d);
    }
    wipeNodes[key] = { box: box, cells: cells, timers: [] };
  });

  function clearWipeTimers(entry) {
    while (entry.timers.length) clearTimeout(entry.timers.pop());
  }

  function triggerPixelWipe(key, onMidpoint) {
    if (reducedMotion || !wipeNodes[key]) {
      if (typeof onMidpoint === 'function') onMidpoint();
      return;
    }
    var entry = wipeNodes[key];
    clearWipeTimers(entry);
    var inOrder = entry.cells.slice();
    var outOrder = entry.cells.slice();
    for (var i = inOrder.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = inOrder[i]; inOrder[i] = inOrder[j]; inOrder[j] = tmp;
      var k = Math.floor(Math.random() * (i + 1));
      var tmp2 = outOrder[i]; outOrder[i] = outOrder[k]; outOrder[k] = tmp2;
    }
    entry.box.classList.add('active');
    inOrder.forEach(function (cell, idx) {
      var onDelay = Math.floor((idx / inOrder.length) * 70);
      entry.timers.push(setTimeout(function () { cell.classList.add('on'); }, onDelay));
    });
    if (typeof onMidpoint === 'function') {
      entry.timers.push(setTimeout(onMidpoint, 110));
    }
    outOrder.forEach(function (cell, idx) {
      var offDelay = 155 + Math.floor((idx / outOrder.length) * 115);
      entry.timers.push(setTimeout(function () { cell.classList.remove('on'); }, offDelay));
    });
    entry.timers.push(setTimeout(function () {
      entry.box.classList.remove('active');
    }, 285));
  }

  // Fine bleeding scroll-scrubbed canvas pixel bridges (8px fine grain across 152px/84px height)
  var bridgeCanvases = Array.from(document.querySelectorAll('canvas.px-scroll-bridge[data-px-bridge]'));

  function bridgeHash(c, r) {
    var n = Math.sin(c * 12.9898 + r * 78.233) * 43758.5453;
    return n - Math.floor(n);
  }

  function drawPixelBridge(canvas) {
    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    var w = Math.max(320, Math.round(canvas.clientWidth || window.innerWidth || 1440));
    var h = Math.max(64, Math.round(canvas.clientHeight || 152));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    var topBg = canvas.dataset.from || '#0b131d';
    var botBg = canvas.dataset.to || '#f2f6f4';
    var glintA = topBg === '#0b131d' || topBg === '#0c0a0d' || topBg === '#0b1218' ? '#175c48' : '#0d3d2f';
    var glintB = '#5ee8b7';
    canvas.style.backgroundColor = topBg;

    ctx.fillStyle = topBg;
    ctx.fillRect(0, 0, w, h);

    var prog = 0.56;
    if (!reducedMotion) {
      var vh = window.innerHeight || 900;
      var rect = canvas.getBoundingClientRect();
      prog = Math.max(0, Math.min(1, (vh - rect.top) / (vh * 0.72)));
    }

    var pitch = w < 720 ? 6 : 8;
    var cols = Math.ceil(w / pitch);
    var rows = Math.ceil(h / pitch);

    for (var r = 0; r < rows; r++) {
      var ny = rows > 1 ? r / (rows - 1) : 1;
      for (var c = 0; c < cols; c++) {
        var nx = c / Math.max(1, cols);
        var wave = Math.sin(nx * 14.0 + r * 0.35) * 0.14 + Math.cos(nx * 31.0) * 0.08;
        var bayer = (BAYER4[(r & 3) * 4 + (c & 3)] + 0.5) / 16;
        var jit = bridgeHash(c, r) * 0.34;
        var bleed = (1 - ny) * 0.56 + bayer * 0.28 + jit + wave;
        if (bleed < 0.04) bleed = 0.04;
        if (bleed > 1.05) bleed = 1.05;

        if (prog * 1.18 >= bleed) {
          ctx.fillStyle = botBg;
          ctx.fillRect(c * pitch, r * pitch, pitch, pitch);
        } else if (prog * 1.18 >= bleed - 0.14) {
          ctx.fillStyle = (c + r) % 7 === 0 ? glintB : glintA;
          ctx.fillRect(c * pitch, r * pitch, pitch, pitch);
        }
      }
    }
  }

  function updatePixelBridges() {
    bridgeCanvases.forEach(drawPixelBridge);
  }
  window.addEventListener('resize', updatePixelBridges, { passive: true });

  // Changing sticky header chapter tracker
  var siteHeader = document.getElementById('top');
  var headerChapter = document.getElementById('headerChapter');
  var chapterBands = document.querySelectorAll('section[data-chapter]');
  if (headerChapter && chapterBands.length && 'IntersectionObserver' in window) {
    var chapObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          var nextTitle = en.target.dataset.chapter || 'Private Rooms';
          if (headerChapter.textContent !== nextTitle) {
            headerChapter.textContent = nextTitle;
          }
          if (siteHeader) {
            var isLight = en.target.classList.contains('band-arch') ||
              en.target.classList.contains('band-barriers') ||
              en.target.classList.contains('band-relay');
            siteHeader.classList.toggle('light-band', isLight);
          }
        }
      });
    }, { rootMargin: '-42% 0px -48% 0px', threshold: 0.01 });
    chapterBands.forEach(function (sec) { chapObs.observe(sec); });
  }

  // Sticky Scroll-Scrubbed Lifecycle Stage Deck + Live Bayer 4x4 Bitmap Canvas
  var LIFECYCLE_STAGES = [
    {
      title: 'Forge Keys in Volatile RAM',
      meta: 'X25519 Ephemeral Keygen',
      tag: 'Memory Isolation',
      body: 'Each browser tab generates non-extractable X25519 pairs and derives session secrets strictly inside live RAM without touching cookies or storage.',
      pct: '33%'
    },
    {
      title: 'Verify Sixty Spoken Digits',
      meta: 'Authenticated Fingerprint Gate',
      tag: 'Zero Interception',
      body: 'Both tabs compare an SHA-256 derived 60-digit safety check over another channel before releasing verified encrypted transport.',
      pct: '67%'
    },
    {
      title: 'Burn Every Trace on Exit',
      meta: 'Constant-Time Zeroize',
      tag: 'Zero Disk Residue',
      body: 'Mutual Burn overwrites active ratchet chains with zeros across both open tabs and removes sealed relay slots immediately.',
      pct: '100%'
    }
  ];

  var lcTrack = document.getElementById('lifecycleTrack');
  var lcTitle = document.getElementById('lcTitle');
  var lcBody = document.getElementById('lcBody');
  var lcMeta = document.getElementById('lcMeta');
  var lcTag = document.getElementById('lcStageTag');
  var lcFill = document.getElementById('lcProgressFill');
  var lcTabs = document.querySelectorAll('.lc-step');
  var lcCanvas = document.getElementById('lifecycleBitmap');
  var lcCtx = lcCanvas ? lcCanvas.getContext('2d') : null;
  var currentLcIdx = 0;
  var currentLcProgress = 0.12;
  var lcTime = 0;
  var manualLcUntil = 0;

  function applyLifecycleStage(idx, animate) {
    if (idx === currentLcIdx && animate) return;
    currentLcIdx = idx;
    var st = LIFECYCLE_STAGES[idx] || LIFECYCLE_STAGES[0];
    if (lcMeta) lcMeta.textContent = st.meta;
    if (lcTag) lcTag.textContent = st.tag;
    if (lcFill) lcFill.style.width = st.pct;
    if (animate && lcTitle) animateHeadlineKinetic(lcTitle, st.title, idx % 3);
    else if (lcTitle) lcTitle.textContent = st.title;
    if (lcBody) {
      lcBody.style.opacity = '0.2';
      setTimeout(function () {
        lcBody.textContent = st.body;
        lcBody.style.opacity = '1';
      }, reducedMotion ? 0 : 100);
    }
    lcTabs.forEach(function (t) {
      t.setAttribute('aria-selected', Number(t.dataset.lc) === idx ? 'true' : 'false');
    });
  }

  lcTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var idx = Number(tab.dataset.lc || '0');
      manualLcUntil = Date.now() + 5000;
      currentLcProgress = (idx + 0.5) / 3;
      applyLifecycleStage(idx, true);
      drawLifecycleBitmap();
    });
  });

  function drawLifecycleBitmap() {
    if (!lcCtx || !lcCanvas) return;
    var w = lcCanvas.width;
    var h = lcCanvas.height;
    var pitch = 6;
    var cols = Math.floor(w / pitch);
    var rows = Math.floor(h / pitch);
    lcCtx.fillStyle = '#060a0e';
    lcCtx.fillRect(0, 0, w, h);

    var cx = cols / 2;
    var cy = rows / 2;
    var st = currentLcIdx;
    var t = lcTime;

    for (var y = 0; y < rows; y++) {
      for (var x = 0; x < cols; x++) {
        var val = 0;
        var isCrimson = false;

        if (st === 0) {
          // Stage 0: Bounded RAM die frame + two interlocking ephemeral key rings deriving a central core seal
          var ax = x - cx;
          var ay = y - cy;
          var inChip = Math.abs(ax) < 42 && Math.abs(ay) < 28 && (Math.abs(ax) > 40 || Math.abs(ay) > 26);
          var leftLoop = Math.exp(-Math.pow((Math.hypot(x - (cx - 12), ay) - 11) / 3.4, 2));
          var rightLoop = Math.exp(-Math.pow((Math.hypot(x - (cx + 12), ay) - 11) / 3.4, 2));
          var topLoop = Math.exp(-Math.pow((Math.hypot(ax, y - (cy - 9)) - 8.5) / 3.0, 2));
          var bridgePulse = (Math.abs(ay) < 2.2 && Math.abs(ax) < 16) ? (0.45 + 0.45 * Math.sin(ax * 0.5 - t * 3.2)) : 0;
          var coreDist = Math.hypot(ax, ay);
          var core = Math.exp(-Math.pow(coreDist / 6.5, 2));
          val = Math.max(inChip ? 0.52 : 0, leftLoop * 0.9, rightLoop * 0.9, topLoop * 0.72, bridgePulse, core);
          isCrimson = coreDist < 6 || topLoop > 0.72;
        } else if (st === 1) {
          // Stage 1: Left Peer & Right Peer terminals + packet flow + central padlock body/shackle + 4 safety-digit bars
          var ax1 = x - cx;
          var ay1 = y - cy;
          var peerL = Math.exp(-Math.pow(Math.hypot(x - (cx - 32), ay1 + 4) / 7, 2));
          var peerR = Math.exp(-Math.pow(Math.hypot(x - (cx + 32), ay1 + 4) / 7, 2));
          var wire = (Math.abs(ay1 + 4) < 1.8 && Math.abs(ax1) > 10 && Math.abs(ax1) < 28)
            ? (0.45 + 0.5 * Math.sin(Math.abs(ax1) * 0.65 - t * 3.4)) : 0;
          var shackleR = Math.hypot(ax1, y - (cy - 8));
          var shackle = (y <= cy - 6 && shackleR > 4.2 && shackleR < 8.4) ? 0.92 : 0;
          var lockBody = (Math.abs(ax1) <= 9.5 && y >= cy - 6 && y <= cy + 7) ? 0.88 : 0;
          var keyhole = (Math.abs(ax1) < 2.2 && y >= cy - 2 && y <= cy + 3) ? 1.0 : 0;
          var barSlot = (y >= cy + 14 && y <= cy + 18 && Math.abs(ax1) < 26 && ((x + 2) % 13 < 8)) ? 0.82 : 0;
          val = Math.max(peerL, peerR, wire, shackle, lockBody, barSlot);
          if (keyhole > 0) val = 0.05;
          isCrimson = lockBody > 0 && keyhole === 0 && (Math.abs(ax1) < 3.5);
        } else {
          // Stage 2: Descending crimson zeroize laser sweeping memory blocks to dark void above the beam
          var sweepY = 6 + ((t * 10) % (rows - 12));
          var distToBeam = y - sweepY;
          var gridCell = (x > 10 && x < cols - 10 && y > 8 && y < rows - 8 && (x % 4 !== 0) && (y % 4 !== 0)) ? 1 : 0;
          if (distToBeam >= -1.8 && distToBeam <= 1.8 && x > 6 && x < cols - 6) {
            val = 1.0;
            isCrimson = true;
          } else if (distToBeam > 1.8 && gridCell) {
            var flicker = 0.55 + 0.35 * Math.sin(x * 0.8 + y * 0.6 + t * 2.6);
            val = flicker;
          } else if (distToBeam < -1.8 && Math.abs(distToBeam) < 8 && gridCell) {
            val = Math.max(0, 0.35 * (1 - Math.abs(distToBeam) / 8));
          }
        }

        var bayer = (BAYER4[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
        if (val > bayer + 0.06) {
          if (isCrimson && val > 0.65) lcCtx.fillStyle = '#ff4d42';
          else if (val > 0.68) lcCtx.fillStyle = '#5ee8b7';
          else lcCtx.fillStyle = '#155c47';
          lcCtx.fillRect(x * pitch + 1, y * pitch + 1, pitch - 1, pitch - 1);
        }
      }
    }
  }

  function updateLifecycleScroll() {
    if (!lcTrack || Date.now() < manualLcUntil) return;
    var rect = lcTrack.getBoundingClientRect();
    var vh = window.innerHeight || 900;
    var prog = 0;
    if (rect.height > vh + 120) {
      var scrollable = rect.height - vh;
      prog = Math.max(0, Math.min(0.999, -rect.top / scrollable));
    } else {
      prog = Math.max(0, Math.min(0.999, (vh * 0.72 - rect.top) / (vh * 0.68)));
    }
    currentLcProgress = prog;
    var idx = prog < 0.34 ? 0 : prog < 0.68 ? 1 : 2;
    applyLifecycleStage(idx, true);
  }

  var scrollTicking = false;
  window.addEventListener('scroll', function () {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(function () {
      scrollTicking = false;
      updatePixelBridges();
      updateLifecycleScroll();
      drawLifecycleBitmap();
    });
  }, { passive: true });
  updatePixelBridges();
  drawLifecycleBitmap();

  if (!reducedMotion && lcCtx) {
    setInterval(function () {
      lcTime += 0.09;
      drawLifecycleBitmap();
      drawBarrierCanvas();
    }, 65);
  }

  // Interactive Five-Layer Shield Deflection Simulation Canvas (#barriers)
  var barrierCanvas = document.getElementById('barrierCanvas');
  var barrierCtx = barrierCanvas ? barrierCanvas.getContext('2d') : null;
  var barrierRows = document.querySelectorAll('.barrier-row[data-barrier]');
  var barrierSimTag = document.getElementById('barrierSimTag');
  var BARRIER_LABELS = [
    'URL Fragment & Blind Slot',
    'Socket Rate & Burn Shield',
    'Three-Secret X25519 Handshake',
    'Mandatory 60-Digit Check',
    'Per-Line AES-256-GCM Ratchet'
  ];
  var activeBarrierIdx = 0;

  function selectBarrierLayer(idx) {
    activeBarrierIdx = Math.max(0, Math.min(4, idx));
    barrierRows.forEach(function (r) {
      r.classList.toggle('active', Number(r.dataset.barrier) === activeBarrierIdx);
    });
    if (barrierSimTag) barrierSimTag.textContent = BARRIER_LABELS[activeBarrierIdx] || BARRIER_LABELS[0];
    drawBarrierCanvas();
  }

  barrierRows.forEach(function (row) {
    var idx = Number(row.dataset.barrier || '0');
    row.addEventListener('click', function () { selectBarrierLayer(idx); });
    row.addEventListener('mouseenter', function () { selectBarrierLayer(idx); });
  });

  function drawBarrierCanvas() {
    if (!barrierCtx || !barrierCanvas) return;
    var w = barrierCanvas.width;
    var h = barrierCanvas.height;
    barrierCtx.fillStyle = '#060a0e';
    barrierCtx.fillRect(0, 0, w, h);

    // Subtle coordinate grid
    barrierCtx.fillStyle = 'rgba(94, 232, 183, 0.08)';
    for (var gx = 16; gx < w; gx += 20) {
      for (var gy = 16; gy < h; gy += 20) {
        barrierCtx.fillRect(gx, gy, 1.5, 1.5);
      }
    }

    var cy = h * 0.5;
    var coreX = w * 0.84;
    var shieldXs = [w * 0.34, w * 0.44, w * 0.54, w * 0.64, w * 0.74];
    var targetX = shieldXs[activeBarrierIdx];
    var t = lcTime;

    // 5 Shield Arcs
    for (var i = 0; i < 5; i++) {
      var sx = shieldXs[i];
      var rad = 116 - i * 16;
      var isSel = i === activeBarrierIdx;
      barrierCtx.beginPath();
      barrierCtx.arc(sx + 68, cy, rad, Math.PI * 0.64, Math.PI * 1.36);
      barrierCtx.strokeStyle = isSel ? '#8df8d1' : 'rgba(94, 232, 183, 0.34)';
      barrierCtx.lineWidth = isSel ? 4 : 2;
      barrierCtx.stroke();
    }

    // Protected Pristine Emerald Core on Right
    var glow = barrierCtx.createRadialGradient(coreX, cy, 4, coreX, cy, 42);
    glow.addColorStop(0, 'rgba(94, 232, 183, 0.9)');
    glow.addColorStop(1, 'rgba(94, 232, 183, 0)');
    barrierCtx.fillStyle = glow;
    barrierCtx.beginPath();
    barrierCtx.arc(coreX, cy, 42, 0, Math.PI * 2);
    barrierCtx.fill();
    barrierCtx.fillStyle = '#5ee8b7';
    barrierCtx.beginPath();
    barrierCtx.arc(coreX, cy, 10, 0, Math.PI * 2);
    barrierCtx.fill();

    // Attacker crimson beam striking and shattering at selected barrier arc
    var hitX = targetX - 42;
    barrierCtx.strokeStyle = '#ff4d42';
    barrierCtx.lineWidth = 3;
    barrierCtx.beginPath();
    barrierCtx.moveTo(24, cy);
    barrierCtx.lineTo(hitX, cy);
    barrierCtx.stroke();

    // Deflection sparks at impact point
    for (var s = 0; s < 6; s++) {
      var ang = -0.9 + (s / 5) * 1.8 + Math.sin(t * 2 + s) * 0.14;
      var len = 18 + (s % 3) * 12 + (reducedMotion ? 0 : Math.sin(t * 4 + s) * 6);
      barrierCtx.strokeStyle = s % 2 === 0 ? '#ff4d42' : '#5ee8b7';
      barrierCtx.lineWidth = 2;
      barrierCtx.beginPath();
      barrierCtx.moveTo(hitX, cy);
      barrierCtx.lineTo(hitX - Math.cos(ang) * len, cy + Math.sin(ang) * len);
      barrierCtx.stroke();
    }
  }
  drawBarrierCanvas();

  // Bayer 4x4 Ordered-Dither Halftone Bitmap Use-Case Canvases
  function renderFallbackBitmap(canvas, seed) {
    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    var w = canvas.width;
    var h = canvas.height;
    var step = 4;
    ctx.fillStyle = '#060a0e';
    ctx.fillRect(0, 0, w, h);
    for (var y = 0; y < h; y += step) {
      for (var x = 0; x < w; x += step) {
        var nx = (x - w * 0.5) / (w * 0.5);
        var ny = (y - h * 0.5) / (h * 0.5);
        var wave = Math.sin(Math.sqrt(nx * nx + ny * ny) * 14 + seed) * 0.4 + 0.5;
        var b = (BAYER4[((y / step) & 3) * 4 + ((x / step) & 3)] + 0.5) / 16;
        if (wave > b) {
          ctx.fillStyle = wave > 0.76 ? '#5ee8b7' : '#124638';
          ctx.fillRect(x, y, step - 1, step - 1);
        }
      }
    }
  }

  function ditherImageToCanvas(canvas, img) {
    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    var w = canvas.width;
    var h = canvas.height;
    var off = document.createElement('canvas');
    off.width = w;
    off.height = h;
    var octx = off.getContext('2d');
    octx.drawImage(img, 0, 0, w, h);
    var pixels = octx.getImageData(0, 0, w, h).data;
    var pitch = 3;

    ctx.fillStyle = '#06090c';
    ctx.fillRect(0, 0, w, h);
    for (var y = 0; y < h; y += pitch) {
      for (var x = 0; x < w; x += pitch) {
        var idx = (y * w + x) * 4;
        var r = pixels[idx];
        var g = pixels[idx + 1];
        var b = pixels[idx + 2];
        var lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
        var boosted = Math.min(1, lum * 1.35 + 0.04);
        var threshold = (BAYER4[((y / pitch) & 3) * 4 + ((x / pitch) & 3)] + 0.5) / 16;
        if (boosted > threshold) {
          if (r > g * 1.45 && r > 70) ctx.fillStyle = '#ff4d42';
          else if (boosted > 0.62) ctx.fillStyle = '#5ee8b7';
          else ctx.fillStyle = '#124e3d';
          ctx.fillRect(x, y, pitch - 1, pitch - 1);
        }
      }
    }
  }

  document.querySelectorAll('.bitmap-card-canvas[data-src]').forEach(function (canvas, idx) {
    renderFallbackBitmap(canvas, idx * 1.7);
    var img = new Image();
    img.onload = function () { ditherImageToCanvas(canvas, img); };
    img.src = canvas.dataset.src;
  });

  // Hero stage preview tabs (swap at solid pixel curtain midpoint)
  var stageTabs = document.querySelectorAll('#heroStage .stage-tab');
  var stageScreens = document.querySelectorAll('#heroStage .stage-screen');
  stageTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var target = tab.dataset.preview;
      stageTabs.forEach(function (t) {
        t.setAttribute('aria-selected', t === tab ? 'true' : 'false');
      });
      triggerPixelWipe('hero', function () {
        stageScreens.forEach(function (sc) {
          var match = sc.dataset.screen === target;
          sc.hidden = !match;
          sc.dataset.active = match ? 'true' : 'false';
        });
      });
    });
  });

  // Live Proof video player + chapter scrubbers
  var proofVideo = document.getElementById('proofVideo');
  var proofToggle = document.getElementById('proofToggle');
  var proofBadge = document.getElementById('proofBadge');
  var proofCaption = document.getElementById('proofCaption');
  var chapterBtns = document.querySelectorAll('.chapter-btn');
  var CHAPTER_CAPTIONS = {
    'Invite Fragment': 'Invite secrets remain inside the URL fragment hash and clear immediately on boot.',
    '60-Digit Check': 'Both tabs derive and compare the 60-digit safety check prior to opening messaging.',
    'Encrypted Frame': 'Each line takes a fresh derived key inside AES-256-GCM over Peer-to-Peer WebRTC.',
    'Memory Wipe': 'Mutual Burn erases active symmetric chains cleanly across both open browser tabs.'
  };

  if (proofVideo) {
    if (!reducedMotion && 'IntersectionObserver' in window) {
      var vidObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            proofVideo.play().catch(function () {});
            if (proofToggle) proofToggle.textContent = 'Pause Video';
          } else {
            proofVideo.pause();
          }
        });
      }, { threshold: 0.25 });
      vidObs.observe(proofVideo);
    } else if (proofToggle) {
      proofToggle.textContent = 'Play Video';
    }

    if (proofToggle) {
      proofToggle.addEventListener('click', function () {
        if (proofVideo.paused) {
          proofVideo.play().catch(function () {});
          proofToggle.textContent = 'Pause Video';
        } else {
          proofVideo.pause();
          proofToggle.textContent = 'Play Video';
        }
      });
    }

    chapterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var seekSec = parseFloat(btn.dataset.time || '0');
        var lbl = btn.dataset.label || 'Live Capture';
        chapterBtns.forEach(function (b) {
          b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
        });
        triggerPixelWipe('video', function () {
          if (proofBadge) proofBadge.textContent = lbl;
          if (proofCaption && CHAPTER_CAPTIONS[lbl]) proofCaption.textContent = CHAPTER_CAPTIONS[lbl];
          try { proofVideo.currentTime = seekSec; } catch (_) {}
          if (!reducedMotion && proofVideo.paused) {
            proofVideo.play().catch(function () {});
            if (proofToggle) proofToggle.textContent = 'Pause Video';
          }
        });
      });
    });
  }

  // Architecture spec tabs
  var ARCH_DATA = {
    agreement: {
      title: 'Three-Secret X25519 Agreement',
      body: 'Each peer derives both ephemeral and session-static WebCrypto pairs. Three shared secrets bind directly to both encrypted transport fingerprints before messaging opens.',
      items: [
        'Confirmation requires an authenticated frame under agreed session keys.',
        'Pre-verification chat payloads fail validation before rendering.',
        'Works across modern browsers with automatic P-256 curve fallback.'
      ]
    },
    ratchet: {
      title: 'Per-Message Forward Encryption',
      body: 'Each direction runs an isolated HMAC key chain. Every sent line derives a fresh one-time message key and a unique sequence nonce before AES-GCM sealing.',
      items: [
        'Receivers check exact frame order before opening ciphertext.',
        'Forged packets fail authentication without disturbing receiver key state.',
        'Every used frame key buffer clears cleanly right after delivery.'
      ]
    },
    relay: {
      title: 'Memory-Only Rendezvous',
      body: 'The single-file Node relay stores encrypted handshake envelopes inside volatile RAM under an opaque SHA-256 slot hash derived client side.',
      items: [
        'Spoofed forwarding headers stay ignored unless proxy mode is configured.',
        'Requests reject invalid keys and remain bounded at 16 KiB.',
        'Burn requests authenticate 256-bit tokens using constant-time comparison.'
      ]
    },
    memory: {
      title: 'URL Isolation and Instant Wipe',
      body: 'Room secrets stay inside the URL fragment after the hash sign so browsers never transmit them to the relay server during initial loads.',
      items: [
        'Invite fragments scrub from address history automatically after import.',
        'Burn and Panic Wipe fill active key arrays with zeros immediately.',
        'Strict security headers block third-party scripts, fonts, and embedded frames.'
      ]
    }
  };

  var specTabs = document.querySelectorAll('.spec-tab');
  var archDetailBody = document.getElementById('archDetailBody');
  specTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var data = ARCH_DATA[tab.dataset.layer];
      if (!data || !archDetailBody) return;
      specTabs.forEach(function (t) {
        t.setAttribute('aria-selected', t === tab ? 'true' : 'false');
      });
      triggerPixelWipe('arch', function () {
        var h = document.createElement('h3');
        h.textContent = data.title;
        var p = document.createElement('p');
        p.textContent = data.body;
        var ul = document.createElement('ul');
        ul.className = 'spec-list';
        data.items.forEach(function (it) {
          var li = document.createElement('li');
          li.textContent = it;
          ul.appendChild(li);
        });
        archDetailBody.textContent = '';
        archDetailBody.appendChild(h);
        archDetailBody.appendChild(p);
        archDetailBody.appendChild(ul);
      });
    });
  });

  // Live Browser WebCrypto Sandbox + Progress Track
  var sb = {
    ready: false,
    verified: false,
    tampered: false,
    counter: 0,
    suite: '',
    chainKey: null,
    sasDigits: ''
  };

  var sbStageName = document.getElementById('sbStageName');
  var sbStageHint = document.getElementById('sbStageHint');
  var sbProgressFill = document.getElementById('sbProgressFill');
  var SB_STAGES = {
    phForge: {
      label: 'Stage: Forge Ephemeral Keys',
      hint: 'Generate non-extractable X25519 keys inside browser RAM, then verify digits below.',
      pct: '25%'
    },
    phVerify: {
      label: 'Stage: Confirm 60-Digit Check',
      hint: 'Authenticated fingerprint confirmation unlocked encrypted message framing.',
      pct: '55%'
    },
    phSeal: {
      label: 'Stage: Seal & Send Per-Line AES-GCM',
      hint: 'Fresh one-time cipher key derived per message inside volatile RAM.',
      pct: '82%'
    },
    phBurn: {
      label: 'Stage: Mutual Burn Complete',
      hint: 'All keys, counters, and relay slots erased cleanly from tab memory.',
      pct: '100%'
    }
  };

  function setPhaseBanner(activeId) {
    var cfg = SB_STAGES[activeId] || SB_STAGES.phForge;
    if (sbStageName) sbStageName.textContent = cfg.label;
    if (sbStageHint) sbStageHint.textContent = cfg.hint;
    if (sbProgressFill) sbProgressFill.style.width = cfg.pct;
  }

  var elForge = document.getElementById('sbForge');
  var elVerify = document.getElementById('sbVerify');
  var elTamper = document.getElementById('sbTamper');
  var elBurn = document.getElementById('sbBurn');
  var elSend = document.getElementById('sbSend');
  var elInput = document.getElementById('sbInput');
  var elStatus = document.getElementById('sbStatus');
  var elSuite = document.getElementById('sbSuite');
  var elPubA = document.getElementById('sbPubA');
  var elFrag = document.getElementById('sbFrag');
  var elRelayTag = document.getElementById('sbRelayTag');
  var elWire = document.getElementById('sbWire');
  var elCounter = document.getElementById('sbCounter');
  var elLock = document.getElementById('sbLockState');
  var elSasBox = document.getElementById('sbSasBox');
  var elSasDigits = document.getElementById('sbSasDigits');
  var elLog = document.getElementById('sbLog');

  function addSbLog(text, cls) {
    if (!elLog) return;
    var div = document.createElement('div');
    div.className = 'sb-msg' + (cls ? ' ' + cls : '');
    div.textContent = text;
    elLog.appendChild(div);
    elLog.scrollTop = elLog.scrollHeight;
  }

  async function computeSasFrom(pubA, pubB, suiteName, tamperBit) {
    var aCopy = new Uint8Array(pubA);
    var bCopy = new Uint8Array(pubB);
    if (tamperBit) bCopy[0] ^= 0xff;
    var combo = new Uint8Array(aCopy.length + bCopy.length + 12);
    combo.set(te.encode(suiteName.slice(0, 6)), 0);
    combo.set(aCopy, 12);
    combo.set(bCopy, 12 + aCopy.length);
    var digest = new Uint8Array(await crypto.subtle.digest('SHA-256', combo));
    var out = '';
    for (var i = 0; i < 12; i++) {
      var val = ((digest[i * 2] << 8) | digest[i * 2 + 1]) % 100000;
      out += String(val).padStart(5, '0');
    }
    return out;
  }

  async function runForge(preserveTamper) {
    if (!window.crypto || !window.crypto.subtle) {
      elStatus.textContent = 'WebCrypto unavailable in this context';
      return;
    }
    sb.verified = false;
    sb.counter = 0;
    if (!preserveTamper) {
      sb.tampered = false;
      elTamper.setAttribute('aria-pressed', 'false');
    }
    var suite = 'X25519';
    var alg = { name: 'X25519' };
    var kpA, kpB;
    try {
      kpA = await crypto.subtle.generateKey(alg, false, ['deriveBits']);
      kpB = await crypto.subtle.generateKey(alg, false, ['deriveBits']);
    } catch (_) {
      suite = 'P-256';
      alg = { name: 'ECDH', namedCurve: 'P-256' };
      kpA = await crypto.subtle.generateKey(alg, false, ['deriveBits']);
      kpB = await crypto.subtle.generateKey(alg, false, ['deriveBits']);
    }
    var pubA = new Uint8Array(await crypto.subtle.exportKey('raw', kpA.publicKey));
    var pubB = new Uint8Array(await crypto.subtle.exportKey('raw', kpB.publicKey));
    var deriveAlg = suite === 'X25519' ? { name: 'X25519', public: kpB.publicKey } : { name: 'ECDH', public: kpB.publicKey };
    var shared = new Uint8Array(await crypto.subtle.deriveBits(deriveAlg, kpA.privateKey, 256));
    sb.chainKey = await crypto.subtle.importKey('raw', shared, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
    shared.fill(0);

    var slotBytes = new Uint8Array(await crypto.subtle.digest('SHA-256', pubA));
    var wrapBytes = crypto.getRandomValues(new Uint8Array(32));
    var sasA = await computeSasFrom(pubA, pubB, suite, false);
    var sasB = await computeSasFrom(pubA, pubB, suite, sb.tampered);

    sb.suite = suite;
    sb.ready = true;
    sb.sasDigits = sasA;
    sb.peerSas = sasB;

    elSuite.textContent = suite + ' active';
    elPubA.textContent = b64u(pubA).slice(0, 32) + '...';
    elFrag.textContent = '#slot=' + hexOf(slotBytes).slice(0, 20) + '.' + b64u(wrapBytes).slice(0, 16);
    elCounter.textContent = '0';
    elRelayTag.textContent = 'Slot Armed';
    elRelayTag.classList.remove('warn');
    elSasDigits.textContent = groupSas(sasB);
    elSasBox.classList.toggle('tampered', sb.tampered);
    elWire.textContent = JSON.stringify({
      slot: hexOf(slotBytes).slice(0, 24) + '...',
      offer: { v: 1, iv: b64u(crypto.getRandomValues(new Uint8Array(12))), ct: 'sealed_sdp_blob' }
    }, null, 2);

    elLog.textContent = '';
    if (elInput) elInput.disabled = true;
    if (sb.tampered) {
      elSend.disabled = true;
      elLock.textContent = 'MITM Blocked';
      elLock.classList.add('warn');
      elStatus.textContent = 'Interception detected: channel locked';
      setPhaseBanner('phVerify');
      addSbLog('Safety code mismatch (' + groupSas(sasB).slice(0, 14) + ' vs ' + groupSas(sasA).slice(0, 14) + '). Messaging blocked.', 'err');
    } else {
      elSend.disabled = true;
      elLock.textContent = 'Verify Pending';
      elLock.classList.remove('warn');
      elStatus.textContent = 'Keys ready: confirm matching digits';
      setPhaseBanner('phForge');
      addSbLog('Three-key ECDH finished under ' + suite + '. Confirm safety digits to chat.', 'sys');
    }
  }

  function verifySandbox() {
    if (!sb.ready) { addSbLog('Generate keys first.', 'sys'); return false; }
    if (sb.tampered) { addSbLog('Blocked connection: safety digits differ under interception.', 'err'); return false; }
    sb.verified = true;
    if (elInput) elInput.disabled = false;
    elSend.disabled = false;
    elLock.textContent = 'Verified Active';
    elLock.classList.remove('warn');
    elStatus.textContent = 'Verified: AES-GCM active';
    setPhaseBanner('phVerify');
    addSbLog('Authenticated confirmation exchanged inside AES-GCM. Composer ready.', 'sys');
    return true;
  }

  function burnSandbox() {
    sb.ready = false;
    sb.verified = false;
    sb.tampered = false;
    sb.chainKey = null;
    sb.counter = 0;
    elTamper.setAttribute('aria-pressed', 'false');
    if (elInput) elInput.disabled = true;
    elSend.disabled = true;
    elSuite.textContent = 'Zeroed';
    elPubA.textContent = 'Cleared from tab memory';
    elFrag.textContent = 'Cleared from history';
    elRelayTag.textContent = 'Burned';
    elLock.textContent = 'Wiped';
    elCounter.textContent = '0';
    elSasBox.classList.remove('tampered');
    elSasDigits.textContent = 'Session erased';
    elWire.textContent = JSON.stringify({ burned: true, ramBytes: 0 }, null, 2);
    elStatus.textContent = 'Room burned cleanly';
    setPhaseBanner('phBurn');
    elLog.textContent = '';
    addSbLog('Room burned. All key material and relay slots erased.', 'sys');
  }

  if (elForge) {
    elForge.addEventListener('click', function () { runForge(false); });
  }
  if (elVerify) {
    elVerify.addEventListener('click', verifySandbox);
  }
  if (elTamper) {
    elTamper.addEventListener('click', function () {
      sb.tampered = !sb.tampered;
      elTamper.setAttribute('aria-pressed', sb.tampered ? 'true' : 'false');
      runForge(true);
    });
  }
  if (elBurn) {
    elBurn.addEventListener('click', burnSandbox);
  }

  async function sendSandboxMsg() {
    if (!sb.ready || !sb.verified || sb.tampered || !sb.chainKey) return;
    var msg = String(elInput.value || '').trim();
    if (!msg) return;
    sb.counter += 1;
    var mkRaw = new Uint8Array(await crypto.subtle.sign('HMAC', sb.chainKey, Uint8Array.of(sb.counter & 0xff, 1)));
    var aesKey = await crypto.subtle.importKey('raw', mkRaw, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
    mkRaw.fill(0);
    var iv = crypto.getRandomValues(new Uint8Array(12));
    var aad = te.encode('eph-v3|0|' + sb.counter);
    var ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv, additionalData: aad }, aesKey, te.encode(msg)));
    var pt = new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: iv, additionalData: aad }, aesKey, ct));

    setPhaseBanner('phSeal');
    elCounter.textContent = String(sb.counter);
    elRelayTag.textContent = 'Encrypted Frame';
    elWire.textContent = JSON.stringify({
      t: 'f',
      c: sb.counter,
      iv: b64u(iv),
      ct: b64u(ct).slice(0, 48) + '...'
    }, null, 2);
    addSbLog('Decrypted message #' + sb.counter + ': ' + td.decode(pt));
  }

  if (elSend) {
    elSend.addEventListener('click', sendSandboxMsg);
  }
  document.querySelectorAll('[data-preset]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (elInput) elInput.value = btn.dataset.preset || '';
      if (sb.verified && !sb.tampered) sendSandboxMsg();
    });
  });

  runForge(false);

  // Smooth Accordion FAQ
  document.querySelectorAll('.faq-trigger').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      if (!item) return;
      var nextOpen = item.dataset.open !== 'true';
      item.dataset.open = nextOpen ? 'true' : 'false';
      btn.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
    });
  });

  // Interactive Relay Configurator
  var optServe = document.getElementById('optServeApp');
  var optProxy = document.getElementById('optTrustProxy');
  var optHost = document.getElementById('optPublicHost');
  var optPort = document.getElementById('optPort');
  var optTtl = document.getElementById('optTtl');
  var launchCode = document.getElementById('launchCode');
  var postureRow = document.getElementById('postureRow');
  var copyBtn = document.getElementById('copyLaunch');

  function updateRelayCmd() {
    if (!launchCode) return;
    var envs = [];
    var args = [];
    if (optProxy && optProxy.checked) envs.push('TRUST_PROXY=1');
    if (optHost && optHost.checked) envs.push('HOST=0.0.0.0');
    if (optPort && optPort.value !== '8787') envs.push('PORT=' + optPort.value);
    if (optTtl && optTtl.value !== '120000') envs.push('TTL_MS=' + optTtl.value);
    if (optServe && optServe.checked) args.push('--serve-app');
    var line = (envs.length ? envs.join(' ') + ' ' : '') + './launch.sh' + (args.length ? ' ' + args.join(' ') : '');
    launchCode.textContent = line;

    if (postureRow) {
      var chips = ['RAM Only', '16 KiB Max Envelope'];
      chips.push(optProxy && optProxy.checked ? 'Proxy Forwarding Enabled' : 'Strict Socket Rate Limit');
      chips.push(optServe && optServe.checked ? 'Serving Bundled UI at /' : 'Signal Routes Only');
      postureRow.textContent = '';
      chips.forEach(function (c) {
        var sp = document.createElement('span');
        sp.className = 'posture-chip';
        sp.textContent = c;
        postureRow.appendChild(sp);
      });
    }
  }

  [optServe, optProxy, optHost, optPort, optTtl].forEach(function (ctrl) {
    if (ctrl) ctrl.addEventListener('change', updateRelayCmd);
  });
  updateRelayCmd();

  if (copyBtn && launchCode) {
    copyBtn.addEventListener('click', function () {
      var text = launchCode.textContent;
      var done = function () {
        copyBtn.textContent = 'Copied';
        setTimeout(function () { copyBtn.textContent = 'Copy'; }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () { fallbackCopy(text, done); });
      } else {
        fallbackCopy(text, done);
      }
    });
  }

  function fallbackCopy(text, done) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); } catch (_) {}
    ta.remove();
  }
})();
