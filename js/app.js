/* ================= LOOTDROP :: app shell =================
   Nav, drawer, footer, toasts and global sound binding. */

const App = (function(){
  const PAGES = [
    {href:'index.html', label:'Home', key:'home'},
    {href:'games.html', label:'Games', key:'games'},
    {href:'membership.html', label:'Membership', key:'membership'},
    {href:'deals.html', label:'Deals', key:'deals'}
  ];
  const MORE = [
    {href:'contact.html', label:'Contact Us', key:'contact', icon:'chat'},
    {href:'reviews.html', label:'Reviews', key:'reviews', icon:'sparkle'},
    {href:'about.html', label:'About Us', key:'about', icon:'info'}
  ];

  function esc(s){
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }

  function userBadge(user){
    return user && user.member
      ? '<span class="badge badge-member">Member</span>'
      : '<span class="badge badge-non">Non-member</span>';
  }

  function navHTML(active){
    const user = currentUser();
    const count = cartCount();
    const links = PAGES.map(p =>
      '<a class="nav-link' + (active === p.key ? ' active' : '') + '" href="' + p.href + '">' + p.label + '</a>'
    ).join('');
    const moreItems = MORE.map(m =>
      '<a class="drop-link" href="' + m.href + '">' + uiIcon(m.icon) + m.label + '</a>'
    ).join('');
    const chip = user
      ? '<a class="profile-chip" href="profile.html" title="Open your profile">' +
          '<span class="avatar">' + esc(user.name.charAt(0).toUpperCase()) + '</span>' +
          '<span class="who"><b>' + esc(user.name) + '</b>' + userBadge(user) + '</span>' +
        '</a>'
      : '<a class="btn btn-primary btn-sm" href="login.html">Sign in</a>';

    return '' +
    '<nav class="nav" aria-label="Main">' +
      '<div class="nav-inner glass">' +
        '<a class="brand" href="index.html" aria-label="LootDrop home">' +
          '<span class="brand-logo">' + logoMark() + '</span>' +
          '<span class="brand-name">LOOTDROP</span>' +
        '</a>' +
        '<div class="nav-links">' +
          links +
          '<div class="nav-drop">' +
            '<button class="nav-link" id="moreBtn" aria-expanded="false">More' + uiIcon('down') + '</button>' +
            '<div class="drop-menu glass" id="moreMenu">' + moreItems + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="nav-tools">' +
          '<a class="icon-btn" href="games.html" title="Search games" aria-label="Search games">' + uiIcon('search') + '</a>' +
          '<a class="icon-btn cart-btn" href="cart.html" title="Your cart" aria-label="Your cart">' + uiIcon('cart') +
            (count ? '<span class="cart-count">' + (count > 99 ? '99+' : count) + '</span>' : '') + '</a>' +
          '<button class="icon-btn" data-sound-toggle aria-pressed="' + Sound.isOn() + '" title="' +
            (Sound.isOn() ? 'Sound on' : 'Sound off') + '" aria-label="Toggle sound">' +
            uiIcon(Sound.isOn() ? 'sparkle' : 'lock') + '</button>' +
          chip +
          '<button class="icon-btn menu-btn" id="menuBtn" aria-label="Open menu" aria-expanded="false">' + uiIcon('menu') + '</button>' +
        '</div>' +
      '</div>' +
    '</nav>' +
    '<div class="mobile-drawer glass" id="drawer">' +
      PAGES.map(p => '<a class="drawer-link' + (active === p.key ? ' active' : '') + '" href="' + p.href + '">' + p.label + '</a>').join('') +
      '<div class="drawer-sep"></div>' +
      MORE.map(m => '<a class="drawer-link' + (active === m.key ? ' active' : '') + '" href="' + m.href + '">' + m.label + uiIcon(m.icon) + '</a>').join('') +
      '<div class="drawer-sep"></div>' +
      '<a class="drawer-link" href="' + (user ? 'profile.html' : 'login.html') + '">' + (user ? 'My profile' : 'Sign in') + uiIcon('user') + '</a>' +
    '</div>';
  }

  function footerHTML(){
    return '' +
    '<footer class="footer">' +
      '<div class="container">' +
        '<div class="footer-grid">' +
          '<div class="foot-brand">' +
            '<a class="brand" href="index.html"><span class="brand-logo" style="width:34px;height:34px">' + logoMark() + '</span><span class="brand-name">LOOTDROP</span></a>' +
            '<p>Your one-stop shop for game credits, skins and limited drops. Instant delivery, honest prices, real support.</p>' +
            '<div class="pay-chips"><span>GCash</span><span>Maya</span><span>GrabPay</span><span>BPI</span><span>BDO</span><span>UnionBank</span></div>' +
          '</div>' +
          '<div class="foot-col"><h4>Shop</h4>' +
            '<a href="games.html">All games</a><a href="deals.html">Deals</a><a href="cart.html">Cart</a><a href="membership.html">Membership</a>' +
          '</div>' +
          '<div class="foot-col"><h4>Company</h4>' +
            '<a href="about.html">About us</a><a href="reviews.html">Reviews</a><a href="contact.html">Contact us</a><a href="profile.html">My account</a>' +
          '</div>' +
          '<div class="foot-col"><h4>Help</h4>' +
            '<a href="contact.html">Chat with us</a><a href="contact.html#faq">FAQ</a><a href="login.html">Sign up</a><a href="about.html#project">Project notes</a>' +
          '</div>' +
        '</div>' +
        '<div class="foot-bottom">' +
          '<span>© <span id="year"></span> LootDrop. Student project, no real payments.</span>' +
          '<span>Prices in PHP · Made with HTML, CSS and JS</span>' +
        '</div>' +
      '</div>' +
    '</footer>';
  }

  function toast(message, type){
    let wrap = document.querySelector('.toast-wrap');
    if(!wrap){
      wrap = document.createElement('div');
      wrap.className = 'toast-wrap';
      wrap.setAttribute('role','status');
      wrap.setAttribute('aria-live','polite');
      document.body.appendChild(wrap);
    }
    const t = document.createElement('div');
    t.className = 'toast ' + (type || '');
    t.innerHTML = '<i></i><span>' + esc(message) + '</span>';
    wrap.appendChild(t);
    setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 320); }, 2600);
  }

  function bindChrome(){
    const btn = document.getElementById('menuBtn');
    const drawer = document.getElementById('drawer');
    if(btn && drawer){
      btn.addEventListener('click', () => {
        const open = drawer.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(open));
        Sound.play(open ? 'open' : 'click');
      });
      drawer.addEventListener('click', e => {
        if(e.target.closest('a')){
          drawer.classList.remove('open');
          btn.setAttribute('aria-expanded','false');
        }
      });
    }
    const moreBtn = document.getElementById('moreBtn');
    const moreMenu = document.getElementById('moreMenu');
    if(moreBtn && moreMenu){
      moreBtn.addEventListener('click', e => {
        e.stopPropagation();
        const open = moreMenu.classList.toggle('open');
        moreBtn.setAttribute('aria-expanded', String(open));
        Sound.play('open');
      });
      document.addEventListener('click', e => {
        if(!e.target.closest('.nav-drop')) moreMenu.classList.remove('open');
      });
    }
    document.querySelectorAll('[data-sound-toggle]').forEach(b => {
      b.addEventListener('click', () => {
        const on = Sound.toggle();
        toast(on ? 'Sound on' : 'Sound off', on ? 'ok' : '');
      });
    });
    const year = document.getElementById('year');
    if(year) year.textContent = new Date().getFullYear();

    /* global hover + click sounds */
    let lastHovered = null;
    document.addEventListener('pointerover', e => {
      const hit = e.target.closest('a, button, .game-card, .item, .chip, .bank, .contact-card, .shelf-col');
      if(!hit || hit === lastHovered) return;
      lastHovered = hit;
      Sound.hover();
    });
    document.addEventListener('click', e => {
      if(e.target.closest('a, button, .game-card, .chip, .bank')) Sound.play('click');
    });
  }

  function updateCartBadge(){
    const count = cartCount();
    document.querySelectorAll('.cart-count').forEach(n => n.remove());
    const cartBtn = document.querySelector('.cart-btn');
    if(cartBtn && count){
      const span = document.createElement('span');
      span.className = 'cart-count';
      span.textContent = count > 99 ? '99+' : count;
      cartBtn.appendChild(span);
    }
  }

  function mount(){
    const active = document.body.dataset.page || '';
    const navSlot = document.getElementById('site-nav');
    const footSlot = document.getElementById('site-footer');
    if(navSlot) navSlot.innerHTML = navHTML(active);
    if(footSlot) footSlot.innerHTML = footerHTML();
    bindChrome();
    window.addEventListener('cart:change', updateCartBadge);
  }

  document.addEventListener('DOMContentLoaded', mount);

  return { mount, toast, esc, updateCartBadge, userBadge };
})();

function toast(msg, type){ App.toast(msg, type); }
