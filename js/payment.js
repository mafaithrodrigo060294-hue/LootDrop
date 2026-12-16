/*payment helpers 
   Bank picker, QR drawing and a countdown. All simulated. */

const Payment = (function(){

  function banksHTML(selected){
    return BANKS.map(b =>
      '<button class="bank' + (selected === b.id ? ' on' : '') + '" data-bank="' + b.id + '">' +
        '<span class="bank-logo" style="background:linear-gradient(150deg,' + b.color + 'cc,' + b.color + ')">' + b.short + '</span>' +
        b.name +
      '</button>'
    ).join('');
  }

  function bindBanks(root, onPick){
    root.addEventListener('click', e => {
      const b = e.target.closest('[data-bank]');
      if(!b) return;
      root.querySelectorAll('.bank').forEach(x => x.classList.remove('on'));
      b.classList.add('on');
      Sound.play('click');
      onPick(b.dataset.bank);
    });
  }

  function bankName(id){
    const b = BANKS.find(x => x.id === id);
    return b ? b.name : '—';
  }

  function randomRef(){
    const n = Math.floor(100000 + Math.random() * 899999);
    return 'REF-' + n;
  }

  /* Made up QR: para demo ra gyod */
  function drawQR(canvas, seed){
    const size = 33;
    const cell = 8;
    canvas.width = size * cell;
    canvas.height = size * cell;
    const c = canvas.getContext('2d');
    if(!c) return;
    const rnd = rngFor(hashSeed(String(seed)));
    const grid = [];
    for(let y=0;y<size;y++){
      grid[y] = [];
      for(let x=0;x<size;x++) grid[y][x] = rnd() > 0.52 ? 1 : 0;
    }
    function finder(ox, oy){
      for(let y=0;y<7;y++) for(let x=0;x<7;x++){
        const edge = x === 0 || x === 6 || y === 0 || y === 6;
        const core = x >= 2 && x <= 4 && y >= 2 && y <= 4;
        grid[oy + y][ox + x] = edge || core ? 1 : 0;
      }
      for(let y=-1;y<8;y++) for(let x=-1;x<8;x++){
        const gx = ox + x, gy = oy + y;
        if(gx < 0 || gy < 0 || gx >= size || gy >= size) continue;
        if(x === -1 || y === -1 || x === 7 || y === 7) grid[gy][gx] = 0;
      }
    }
    finder(0,0); finder(size - 7,0); finder(0,size - 7);
    for(let y=0;y<size;y++) for(let x=0;x<size;x++){
      if(!grid[y][x]) continue;
      c.fillStyle = '#160a34';
      c.fillRect(x * cell, y * cell, cell, cell);
    }
    /* centre mark */
    c.fillStyle = '#E638CE';
    c.fillRect(15 * cell, 15 * cell, cell, cell);
  }

  function qrPanel(opts){
    return '' +
    '<div class="qr-box" id="qrBox">' +
      '<div class="qr-frame"><canvas id="qrCanvas" width="264" height="264" aria-label="Payment QR code"></canvas></div>' +
      '<div class="qr-meta">Amount to send<b>' + money(opts.amount) + '</b>ref ' + opts.ref + ' · ' + bankName(opts.bank) + '</div>' +
      '<div class="timer" id="qrTimer">Expires in 01:30</div>' +
      '<button class="btn btn-primary btn-block" id="paidBtn">' + 'I have paid' + '</button>' +
      '<p class="tiny faint" style="margin:0;text-align:center">Demo only. No money moves. This QR is generated for the project.</p>' +
    '</div>';
  }

  function startTimer(el, seconds, onEnd){
    let left = seconds;
    const tick = () => {
      if(!document.body.contains(el)){ clearInterval(id); return; }
      const m = Math.floor(left / 60), s = left % 60;
      el.textContent = 'Expires in ' + String(m).padStart(2,'0') + ':' + String(s).padStart(2,'0');
      el.classList.toggle('low', left <= 20);
      if(left <= 0){ clearInterval(id); onEnd && onEnd(); }
      left--;
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }

  function modal(opts){
    const back = document.createElement('div');
    back.className = 'modal-backdrop';
    back.innerHTML = '<div class="modal glass" role="dialog" aria-modal="true">' +
      '<div class="modal-head"><div><h3>' + App.esc(opts.title) + '</h3>' +
        (opts.sub ? '<p>' + App.esc(opts.sub) + '</p>' : '') + '</div>' +
        '<button class="modal-close" aria-label="Close">' + UI_ICON.close + '</button></div>' +
      '<div class="modal-body">' + opts.body + '</div></div>';
    document.body.appendChild(back);
    const close = () => {
      back.remove();
      document.removeEventListener('keydown', onKey);
      opts.onClose && opts.onClose();
    };
    const onKey = e => { if(e.key === 'Escape') close(); };
    back.addEventListener('click', e => { if(e.target === back) close(); });
    back.querySelector('.modal-close').addEventListener('click', () => { Sound.play('click'); close(); });
    document.addEventListener('keydown', onKey);
    Sound.play('open');
    return { el: back, close };
  }

  return { banksHTML, bindBanks, bankName, drawQR, qrPanel, startTimer, randomRef, modal };
})();
