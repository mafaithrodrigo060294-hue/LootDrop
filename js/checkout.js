/* pwede ninyo i edit ang mga rules sa chat bot. add lang sa rules array.
    pwede pud ninyo i edit ang checkout.js para sa checkout flow. 
   One payment per game group. Game account name, bank, QR, receipt. */

const CheckoutPage = (function(){
  let groups = [];
  let idx = 0;
  let ign = '';
  let bank = '';
  let timerStop = null;
  let useVoucher = false;
  let pointsUsed = 0;
  let receiptShown = false;

  function gate(){
    document.getElementById('checkoutSteps').innerHTML = '';
    document.getElementById('checkoutMain').innerHTML =
      '<div class="glass panel" style="max-width:640px;margin:0 auto;text-align:center">' +
        '<div class="state-art" style="margin-inline:auto">' + uiIcon('lock') + '</div>' +
        '<h2 style="margin-bottom:10px">Sign in to check out</h2>' +
        '<p class="lede" style="margin-inline:auto">You need an account before payment. We use it to keep your orders and to show your name on the game top-up. No account yet? Make one in a minute.</p>' +
        '<div class="row" style="justify-content:center;margin-top:20px">' +
          '<a class="btn btn-primary" href="login.html?mode=signup&amp;next=checkout.html">Create an account</a>' +
          '<a class="btn btn-glass" href="login.html?next=checkout.html">Log in</a>' +
        '</div>' +
        '<p class="tiny faint" style="margin-top:18px">Your cart is saved. Nothing is lost when you sign in.</p>' +
      '</div>';
    document.getElementById('checkoutSide').innerHTML = '';
  }

  function currentGroup(){ return groups[idx]; }

  function groupSubtotal(group, user){
    return group.rows.reduce((s,r) => s + unitPrice(r.item, user) * r.qty, 0);
  }
  function groupList(group, user){
    return group.rows.reduce((s,r) => s + r.item.price * r.qty, 0);
  }

  function calc(){
    const user = currentUser();
    const g = currentGroup();
    if(!g) return { sub:0, memberSave:0, voucher:0, pointsAmt:0, total:0 };
    const list = groupList(g, user);
    const sub = groupSubtotal(g, user);
    const voucher = (useVoucher && voucherAvailable(user)) ? VOUCHER_VALUE : 0;
    const pointsAmt = Math.min(pointsUsed * POINTS_VALUE, Math.max(0, sub - voucher));
    const total = Math.max(0, sub - voucher - pointsAmt);
    return { list, sub, memberSave:list - sub, voucher, pointsAmt, total };
  }

  function stepsHTML(){
    return groups.map((g, i) => {
      const cls = i === idx ? 'on' : (i < idx ? 'done' : '');
      return '<div class="step-pill ' + cls + '"><i>' + (i < idx ? '✓' : i + 1) + '</i>' + App.esc(g.game.short) + '</div>';
    }).join('');
  }

  function renderSide(){
    const user = currentUser();
    const g = currentGroup();
    if(!g) return;
    const c = calc();
    const side = document.getElementById('checkoutSide');
    side.innerHTML =
      '<div class="glass summary">' +
        '<h3 style="margin-bottom:12px">Order summary</h3>' +
        '<div class="sum-line"><span>' + g.count + ' items · ' + App.esc(g.game.name) + '</span><b>' + money(c.list) + '</b></div>' +
        (isMember(user) ? '<div class="sum-line save"><span>Member 5% off</span><b>−' + money(c.memberSave) + '</b></div>' : '') +
        (isMember(user) ? '<div class="sum-line"><span>Loyalty points</span><b>' + (user.points || 0) + ' pts</b></div>' : '') +
        (c.voucher ? '<div class="sum-line save"><span>Monthly voucher</span><b>−' + money(c.voucher) + '</b></div>' : '') +
        (c.pointsAmt ? '<div class="sum-line save"><span>Points redeemed (' + pointsUsed + ' pts)</span><b>−' + money(c.pointsAmt) + '</b></div>' : '') +
        '<div class="sum-total"><span>Total to pay</span><b>' + money(c.total) + '</b></div>' +
        (isMember(user)
          ? '<div class="stack" style="margin-top:14px;gap:10px">' +
              '<label class="row" style="gap:9px;font-size:.83rem;color:var(--muted)"><input type="checkbox" id="useVoucher" ' + (useVoucher ? 'checked' : '') + (voucherAvailable(user) ? '' : ' disabled') + '> Use ₱100 monthly voucher' + (voucherAvailable(user) ? '' : ' (used this month)') + '</label>' +
              '<div class="coupon-row" style="margin:0"><input class="input" id="pointsInput" type="number" min="0" step="100" max="' + (user.points || 0) + '" value="' + (pointsUsed || '') + '" placeholder="Points to redeem"><button class="btn btn-glass btn-sm" id="applyPoints">Apply</button></div>' +
              '<span class="tiny faint">100 points = ₱50 off. You have ' + (user.points || 0) + ' points.</span>' +
            '</div>'
          : '<p class="note">' + uiIcon('ticket') + '<span>Members save 5% on every item, get a monthly ₱100 voucher and earn points. <a class="link" href="membership.html">See membership</a></span></p>') +
      '</div>';

    const v = document.getElementById('useVoucher');
    if(v) v.addEventListener('change', () => { useVoucher = v.checked; updateAmount(); Sound.play('click'); });
    const ap = document.getElementById('applyPoints');
    if(ap) ap.addEventListener('click', () => {
      const max = currentUser().points || 0;
      let n = parseInt(document.getElementById('pointsInput').value || '0', 10);
      if(isNaN(n) || n < 0) n = 0;
      if(n > max){ n = max; toast('You only have ' + max + ' points', 'err'); Sound.play('error'); }
      pointsUsed = n;
      updateAmount();
      renderSide();
    });
  }

  function updateAmount(){
    const c = calc();
    const amt = document.getElementById('qrAmount');
    if(amt) amt.textContent = money(c.total);
    const paidBtn = document.getElementById('paidBtn');
    if(paidBtn) paidBtn.dataset.amount = String(c.total);
  }

  function payPanel(group){
    const user = currentUser();
    const c = calc();
    const ref = Payment.randomRef();
    const el = document.getElementById('payArea');
    el.innerHTML = Payment.qrPanel({ amount:c.total, ref, bank });
    Payment.drawQR(document.getElementById('qrCanvas'), ref + group.game.id);
    if(timerStop) timerStop();
    timerStop = Payment.startTimer(document.getElementById('qrTimer'), 90, () => {
      const t = document.getElementById('qrTimer');
      if(t){ t.textContent = 'Code expired. Press "New code".'; t.classList.add('low'); }
      const b = document.getElementById('paidBtn');
      if(b){ b.disabled = true; }
      Sound.play('error');
    });
    document.getElementById('paidBtn').addEventListener('click', () => confirmPay(group));
    Sound.play('scan');
  }

  function renderStep(){
    const user = currentUser();
    const g = currentGroup();
    if(!g) return renderDone();
    ign = ''; bank = '';
    document.getElementById('checkoutSteps').innerHTML = stepsHTML();
    document.getElementById('checkoutMain').innerHTML =
      '<div class="glass panel">' +
        '<div class="row-between" style="margin-bottom:6px">' +
          '<div><span class="eyebrow">Step ' + (idx + 1) + ' of ' + groups.length + '</span>' +
          '<h2>' + App.esc(g.game.name) + '</h2></div>' +
          '<a class="btn btn-ghost btn-sm" href="cart.html">Back to cart</a>' +
        '</div>' +
        '<p class="small muted">One game per payment. Put the exact in-game account name below, then pay with your bank app.</p>' +
        '<div style="margin:18px 0">' +
          g.rows.map(r => '<div class="cart-row" style="border-bottom:1px solid rgba(255,255,255,.06)">' +
            '<div class="item-icon">' + itemIcon(r.item.icon) + '</div>' +
            '<div class="item-main"><div class="item-name">' + App.esc(r.item.name) + ' <span class="faint small">× ' + r.qty + '</span></div>' +
              '<div class="item-note">' + App.esc(r.item.section === 'currency' ? 'Currency top-up' : 'Digital item') + '</div></div>' +
            '<span class="price">' + money(unitPrice(r.item, user) * r.qty) + '</span>' +
          '</div>').join('') +
        '</div>' +
        '<label class="field"><span class="field-label">In-game account name</span>' +
          '<input class="input" id="ignInput" placeholder="e.g. PlayerOne#PH" maxlength="20" autocomplete="off">' +
          '<span class="msg" id="ignMsg">Use the name shown inside ' + App.esc(g.game.name) + ', not your LootDrop name.</span></label>' +
        '<div class="row-between" style="margin:18px 0 8px"><h3 style="font-size:1rem">Pay with</h3><span class="tiny faint">Pick one</span></div>' +
        '<div class="bank-grid" id="bankGrid">' + Payment.banksHTML('') + '</div>' +
        '<div id="payArea" style="margin-top:16px"></div>' +
      '</div>';

    Payment.bindBanks(document.getElementById('bankGrid'), (id) => {
      bank = id;
      payPanel(g);
    });
    document.getElementById('ignInput').addEventListener('input', e => {
      const m = document.getElementById('ignMsg');
      if(e.target.value.length){
        e.target.classList.remove('is-error');
        m.className = 'msg ok';
        m.textContent = 'Will deliver to: ' + e.target.value;
      } else {
        m.className = 'msg';
        m.textContent = 'Use the name shown inside ' + g.game.name + ', not your LootDrop name.';
      }
    });
    renderSide();
  }

  function validIgn(v){
    return /^[A-Za-z0-9_#-]{2,20}$/.test(v.trim());
  }

  function confirmPay(group){
    const user = currentUser();
    const input = document.getElementById('ignInput');
    const value = (input.value || '').trim();
    if(!validIgn(value)){
      input.classList.add('is-error');
      const m = document.getElementById('ignMsg');
      m.className = 'msg err';
      m.textContent = 'Enter 2 to 20 letters, numbers, _ , - or # from your game account.';
      Sound.play('error');
      return;
    }
    if(!bank){ toast('Pick a bank first', 'err'); Sound.play('error'); return; }

    const c = calc();
    const order = {
      id: makeOrderId(),
      gameId: group.game.id,
      game: group.game.name,
      item: group.rows.map(r => r.qty + ' × ' + r.item.name).join(', '),
      ign: value,
      bank: Payment.bankName(bank),
      total: c.total,
      saved: Math.round(c.memberSave + c.voucher + c.pointsAmt),
      date: new Date().toISOString().slice(0,10)
    };

    if(pointsUsed > 0 && user){
      const fresh = currentUser();
      fresh.points = Math.max(0, (fresh.points || 0) - pointsUsed);
      refreshUser(fresh);
    }
    if(useVoucher && voucherAvailable(currentUser())){
      const fresh = currentUser();
      fresh.voucherUsed = new Date().toISOString().slice(0,7);
      refreshUser(fresh);
      useVoucher = false;
    }
    saveOrder(order);
    clearGameLines(group.game.id);
    if(timerStop) timerStop();
    Sound.play('success');
    receiptShown = true;
    renderReceipt(order);
  }

  function renderReceipt(order){
    document.getElementById('checkoutSteps').innerHTML = '';
    document.getElementById('checkoutSide').innerHTML =
      '<div class="glass summary"><h3>Order saved</h3>' +
      '<p class="small muted">You can find every receipt in your profile.</p>' +
      '<a class="btn btn-glass btn-block" href="profile.html">Open profile</a></div>';
    const left = groups.length - idx - 1;
    document.getElementById('checkoutMain').innerHTML =
      '<div class="receipt glass">' +
        '<div class="tick">' + uiIcon('check') + '</div>' +
        '<h2>Payment confirmed</h2>' +
        '<p class="small muted" style="margin:6px 0 0">Demo receipt. In a live shop this is where the coins land.</p>' +
        '<div class="receipt-rows">' +
          '<div><span>Order ID</span><b>' + order.id + '</b></div>' +
          '<div><span>Game</span><b>' + App.esc(order.game) + '</b></div>' +
          '<div><span>Items</span><b style="text-align:right">' + App.esc(order.item) + '</b></div>' +
          '<div><span>Delivered to</span><b>' + App.esc(order.ign) + '</b></div>' +
          '<div><span>Paid with</span><b>' + App.esc(order.bank) + '</b></div>' +
          '<div><span>Date</span><b>' + order.date + '</b></div>' +
          '<div><span>Amount</span><b>' + money(order.total) + '</b></div>' +
        '</div>' +
        '<div class="row" style="justify-content:center">' +
          (left > 0
            ? '<button class="btn btn-primary" id="nextGroup">Next game (' + left + ' left)</button>'
            : '<a class="btn btn-primary" href="games.html">Done, keep shopping</a>') +
          '<a class="btn btn-glass" href="profile.html">View orders</a>' +
        '</div>' +
      '</div>';
    const next = document.getElementById('nextGroup');
    if(next) next.addEventListener('click', () => {
      idx++;
      pointsUsed = 0;
      useVoucher = false;
      receiptShown = false;
      renderStep();
      window.scrollTo({ top:0, behavior:'smooth' });
    });
  }

  function renderDone(){
    document.getElementById('checkoutMain').innerHTML =
      '<div class="state"><div class="state-art">' + uiIcon('check') + '</div>' +
      '<h3>All paid</h3><p>Your cart is clear. Every order is waiting in your profile.</p>' +
      '<a class="btn btn-primary" href="games.html">Browse games</a>' +
      '<a class="btn btn-glass" href="profile.html">View orders</a></div>';
    document.getElementById('checkoutSide').innerHTML = '';
    document.getElementById('checkoutSteps').innerHTML = '';
  }

  function init(){
    const user = currentUser();
    groups = cartGroups();
    if(!user) return gate();
    if(!groups.length){
      document.getElementById('checkoutMain').innerHTML =
        '<div class="state"><div class="state-art">' + uiIcon('cart') + '</div>' +
        '<h3>Nothing to check out</h3><p>Your cart is empty. Add a top-up first.</p>' +
        '<a class="btn btn-primary" href="games.html">Browse games</a></div>';
      document.getElementById('checkoutSide').innerHTML = '';
      return;
    }
    renderStep();
  }

  document.addEventListener('DOMContentLoaded', init);
  return { init };
})();
