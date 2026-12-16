/* ================= LOOTDROP :: membership ================= */

const MembershipPage = (function(){

  function memberSince(user){
    return user.memberSince || user.joined || '—';
  }

  function heroCopy(isMemberNow){
    const h1 = document.querySelector('.member-hero h1');
    const lede = document.querySelector('.member-hero .lede');
    const eyebrow = document.querySelector('.member-hero .eyebrow');
    if(!h1) return;
    if(isMemberNow){
      eyebrow.textContent = 'Your membership';
      h1.innerHTML = 'You are in.<br><span style="color:var(--yellow)">Thanks for joining.</span>';
      lede.textContent = 'Your 5% discount is already on every item. Points, voucher and receipts live on your profile.';
    } else {
      eyebrow.textContent = 'LootDrop Plus';
      h1.innerHTML = 'Not a member yet?<br><span style="color:var(--yellow)">Join us.</span>';
      lede.textContent = 'One small yearly fee, then every top-up gets cheaper. No game account name needed for the membership payment.';
    }
  }

  function render(){
    const user = currentUser();
    const area = document.getElementById('memberArea');
    heroCopy(!!(user && user.member));
    if(user && user.member){
      area.innerHTML =
        '<div class="plan glass best" style="max-width:620px;margin:0 auto;text-align:center">' +
          '<div class="plan-flag">Member</div>' +
          '<div class="state-art" style="margin-inline:auto;background:radial-gradient(circle at 35% 25%,#FFF6C4,#FFE14D)">' + uiIcon('trophy') + '</div>' +
          '<h2>You are a LootDrop member</h2>' +
          '<p class="muted small">Since ' + memberSince(user) + '. Your 5% discount applies automatically at every checkout.</p>' +
          '<div class="grid grid-3" style="margin:22px 0">' +
            '<div class="glass-soft" style="padding:14px"><b style="font-size:1.3rem">' + (user.points || 0) + '</b><div class="tiny faint">loyalty points</div></div>' +
            '<div class="glass-soft" style="padding:14px"><b style="font-size:1.3rem">' + (voucherAvailable(user) ? '₱100' : 'Used') + '</b><div class="tiny faint">monthly voucher</div></div>' +
            '<div class="glass-soft" style="padding:14px"><b style="font-size:1.3rem">5%</b><div class="tiny faint">off every item</div></div>' +
          '</div>' +
          (voucherAvailable(user) && cartCount()
            ? '<a class="btn btn-primary" href="cart.html">Use voucher at checkout</a>'
            : '<a class="btn btn-glass" href="games.html">Shop with your discount</a>') +
        '</div>';
      return;
    }

    area.innerHTML =
      '<div class="plan glass best" style="max-width:460px;margin:0 auto">' +
        '<div class="plan-flag">Best value</div>' +
        '<span class="eyebrow">LootDrop Plus</span>' +
        '<h3 style="font-size:1.3rem">One year of perks</h3>' +
        '<div class="plan-price"><b>₱1,000</b><span>per year</span></div>' +
        '<p class="small muted" style="margin:0">Less than ₱84 a month. If you buy one ₱2,000 top-up a year, the voucher alone almost pays for it.</p>' +
        '<ul>' +
          '<li>' + uiIcon('check') + 'Automatic 5% discount on every item, every order</li>' +
          '<li>' + uiIcon('check') + '₱100 voucher drop every month</li>' +
          '<li>' + uiIcon('check') + 'Loyalty points: 1 point per ₱20, 100 points = ₱50 off</li>' +
          '<li>' + uiIcon('check') + 'Gold member badge on your profile</li>' +
        '</ul>' +
        '<button class="btn btn-primary btn-block" id="joinBtn">Be a member now</button>' +
        '<p class="tiny faint" style="text-align:center;margin:12px 0 0">No game account name needed. Pay with the same banks.</p>' +
      '</div>';
    document.getElementById('joinBtn').addEventListener('click', () => {
      if(!currentUser()){
        toast('Log in or sign up first, then join', 'err');
        setTimeout(() => { location.href = 'login.html?next=membership.html'; }, 800);
        return;
      }
      joinFlow();
    });
  }

  function joinFlow(){
    const body =
      '<p class="small muted" style="margin-top:0">Choose a bank, scan the code with your bank app, then confirm. This is a demo payment.</p>' +
      '<div class="bank-grid" id="joinBanks">' + Payment.banksHTML('') + '</div>' +
      '<div id="joinPay" style="margin-top:16px"></div>';

    const m = Payment.modal({ title:'LootDrop Plus · ₱1,000 / year', sub:'Membership payment', body });
    let bank = '';
    Payment.bindBanks(m.el.querySelector('#joinBanks'), (id) => {
      bank = id;
      const pay = m.el.querySelector('#joinPay');
      const ref = Payment.randomRef();
      pay.innerHTML = Payment.qrPanel({ amount:MEMBERSHIP_FEE, ref, bank });
      Payment.drawQR(pay.querySelector('#qrCanvas'), ref + 'member');
      Payment.startTimer(pay.querySelector('#qrTimer'), 90, () => {
        pay.querySelector('#paidBtn').disabled = true;
        toast('Code expired. Close and try again.', 'err');
      });
      pay.querySelector('#paidBtn').addEventListener('click', () => {
        const user = currentUser();
        if(!user) return;
        user.member = true;
        user.memberSince = new Date().toISOString().slice(0,10);
        user.points = (user.points || 0) + 100;
        user.voucherUsed = '';
        user.orders = user.orders || [];
        user.orders.unshift({
          id: makeOrderId(), gameId:'membership', game:'LootDrop Plus',
          item:'Annual membership (1 year)', ign:'—', bank:Payment.bankName(bank),
          total:MEMBERSHIP_FEE, date:new Date().toISOString().slice(0,10)
        });
        refreshUser(user);
        Sound.play('success');
        m.close();
        toast('Welcome to LootDrop Plus. 5% off is on.', 'ok');
        document.querySelectorAll('.profile-chip .badge').forEach(b => {
          b.className = 'badge badge-member';
          b.textContent = 'Member';
        });
        render();
        App.updateCartBadge();
      });
    });
  }

  document.addEventListener('DOMContentLoaded', render);
  return { render };
})();
