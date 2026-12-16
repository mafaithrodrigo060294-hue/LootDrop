/* calculate nig discount */

const DealsPage = (function(){

  function deals(){
    /* two best cuts per game, so the grid stays varied */
    const out = [];
    const seen = new Set();
    GAMES.forEach(g => {
      const pool = ITEMS.filter(it => it.gameId === g.id && it.discount > 0)
        .sort((a,b) => b.discount - a.discount);
      const bySection = {};
      pool.forEach(it => { if(!bySection[it.section]) bySection[it.section] = it; });
      Object.keys(bySection).slice(0, 2).forEach(k => {
        const it = bySection[k];
        const key = g.id + '|' + it.name;
        if(seen.has(key)) return;
        seen.add(key);
        out.push({ it, game:g });
      });
    });
    return out.sort((a,b) => b.it.discount - a.it.discount);
  }

  function card(x, user){
    const it = x.it, g = x.game;
    const locked = !isMember(user) && it.price >= 800;
    return '<div class="glass item" style="flex-direction:column;align-items:stretch;padding:14px">' +
      '<div class="row-between" style="margin-bottom:8px">' +
        '<span class="tag tag-sale">−' + it.discount + '%</span>' +
        (locked ? '<span class="member-lock">' + uiIcon('lock') + 'Member</span>' : '<span class="tight tiny faint">' + App.esc(g.short) + '</span>') +
      '</div>' +
      '<div class="row" style="gap:11px;align-items:flex-start">' +
        '<div class="item-icon">' + itemIcon(it.icon) + '</div>' +
        '<div style="min-width:0">' +
          '<div class="item-name">' + App.esc(it.name) + '</div>' +
          '<div class="item-note">' + App.esc(g.name) + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="item-foot" style="margin-top:14px">' +
        '<div class="item-price"><span class="price">' + money(unitPrice(it, user)) + '</span>' +
          '<span class="price-old">' + money(it.oldPrice) + '</span></div>' +
        (locked
          ? '<button class="btn btn-glass btn-sm" data-locked>Members only</button>'
          : '<button class="add-btn" data-deal-add="' + it.id + '" aria-label="Add to cart">' + uiIcon('plus') + '</button>') +
      '</div>' +
    '</div>';
  }

  function startCountdown(){
    const el = document.getElementById('dealCountdown');
    if(!el) return;
    const tick = () => {
      const now = new Date();
      const end = new Date(now);
      end.setHours(24,0,0,0);
      let left = Math.max(0, Math.floor((end - now) / 1000));
      const h = Math.floor(left / 3600), m = Math.floor((left % 3600) / 60), s = left % 60;
      el.innerHTML = [['Hours',h],['Minutes',m],['Seconds',s]].map(u =>
        '<div class="cd-unit"><b>' + String(u[1]).padStart(2,'0') + '</b><span>' + u[0] + '</span></div>').join('');
    };
    tick();
    setInterval(tick, 1000);
  }

  function render(){
    const user = currentUser();
    const list = deals();
    document.getElementById('dealCount').textContent = list.length + ' live deals';
    const grid = document.getElementById('dealGrid');
    grid.innerHTML = list.map(x => card(x, user)).join('');

    grid.addEventListener('click', e => {
      if(e.target.closest('[data-locked]')){
        toast('This deal is for members. Join to unlock it.', 'err');
        Sound.play('error');
        setTimeout(() => { location.href = 'membership.html'; }, 900);
        return;
      }
      const b = e.target.closest('[data-deal-add]');
      if(!b) return;
      const it = getItem(b.dataset.dealAdd);
      if(!it) return;
      addToCart(it.gameId, it.id, 1);
      b.classList.add('done');
      b.innerHTML = UI_ICON.check;
      Sound.play('add');
      toast(it.name + ' added to cart', 'ok');
      setTimeout(() => { b.classList.remove('done'); b.innerHTML = UI_ICON.plus; }, 1100);
    });
  }

  function init(){
    render();
    startCountdown();
  }

  document.addEventListener('DOMContentLoaded', init);
  return { init };
})();
