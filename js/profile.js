/* ================= LOOTDROP :: profile ================= */

const ProfilePage = (function(){

  function render(){
    const user = currentUser();
    const area = document.getElementById('profileArea');
    if(!user){
      area.innerHTML = '<div class="state"><div class="state-art">' + uiIcon('user') + '</div>' +
        '<h3>You are not signed in</h3><p>Log in to see your orders, points and voucher.</p>' +
        '<a class="btn btn-primary" href="login.html?next=profile.html">Log in</a>' +
        '<a class="btn btn-glass" href="login.html?mode=signup&amp;next=profile.html">Create an account</a></div>';
      return;
    }
    const orders = user.orders || [];
    area.innerHTML =
      '<div class="profile-grid">' +
        '<div class="profile-card glass">' +
          '<div class="row" style="gap:14px;margin-bottom:16px">' +
            '<span class="avatar avatar-lg">' + App.esc(user.name.charAt(0).toUpperCase()) + '</span>' +
            '<div><div style="font-weight:800;font-size:1.15rem">' + App.esc(user.name) + '</div>' +
            '<div class="tiny faint">' + App.esc(user.email) + '</div>' +
            '<div style="margin-top:5px">' + App.userBadge(user) + '</div></div>' +
          '</div>' +
          '<div class="divider"></div>' +
          '<div class="sum-line"><span>Loyalty points</span><b>' + (user.points || 0) + ' pts</b></div>' +
          '<div class="sum-line"><span>Points value</span><b>' + money((user.points || 0) * POINTS_VALUE) + '</b></div>' +
          '<div class="sum-line"><span>Monthly voucher</span><b>' + (voucherAvailable(user) ? '₱100 ready' : 'Used this month') + '</b></div>' +
          '<div class="sum-line"><span>Joined</span><b>' + (user.joined || '—') + '</b></div>' +
          '<div class="row" style="margin-top:18px">' +
            '<a class="btn btn-primary btn-sm" href="games.html">Shop</a>' +
            '<a class="btn btn-glass btn-sm" href="membership.html">' + (user.member ? 'Membership' : 'Join Plus') + '</a>' +
            '<button class="btn btn-ghost btn-sm" id="logoutBtn">Log out</button>' +
          '</div>' +
        '</div>' +
        '<div class="profile-card glass">' +
          '<div class="row-between" style="margin-bottom:14px">' +
            '<h3>Order history</h3><span class="pill">' + orders.length + ' orders</span>' +
          '</div>' +
          (orders.length
            ? orders.map(o =>
                '<div class="order">' +
                  '<div class="order-head">' +
                    '<div><div class="order-id">' + o.id + '</div>' +
                    '<div style="font-weight:700">' + App.esc(o.game) + '</div></div>' +
                    '<span class="price">' + money(o.total) + '</span>' +
                  '</div>' +
                  '<div class="order-line"><span>Items</span><span style="text-align:right;max-width:70%">' + App.esc(o.item) + '</span></div>' +
                  '<div class="order-line"><span>In-game name</span><b style="color:#fff">' + App.esc(o.ign) + '</b></div>' +
                  '<div class="order-line"><span>' + o.date + ' · ' + App.esc(o.bank) + '</span><span></span></div>' +
                '</div>').join('')
            : '<div class="state" style="padding:30px"><h3>No orders yet</h3><p>Your receipts will show here after checkout.</p><a class="btn btn-glass btn-sm" href="games.html">Find a top-up</a></div>') +
        '</div>' +
      '</div>';

    document.getElementById('logoutBtn').addEventListener('click', () => {
      logoutUser();
      Sound.play('confirm');
      toast('Signed out');
      setTimeout(() => { location.href = 'index.html'; }, 600);
    });
  }

  document.addEventListener('DOMContentLoaded', render);
  return { render };
})();
