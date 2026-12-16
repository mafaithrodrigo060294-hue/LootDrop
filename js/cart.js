/*if nana cart dir pede ni*/

const CartPage = (function(){
  let filter = '';

  function savedList(){ return DB.read('ld_saved', []); }

  function rowHTML(row, user){
    const it = row.item;
    return '<div class="cart-row" data-line="' + it.id + '">' +
      '<div class="item-icon">' + itemIcon(it.icon) + '</div>' +
      '<div class="item-main">' +
        '<div class="item-name">' + App.esc(it.name) + '</div>' +
        '<div class="item-note">' + App.esc(it.section === 'currency' ? 'Currency top-up' : it.section === 'skins' ? 'Cosmetic' : it.section === 'bundles' ? 'Bundle' : it.section === 'limited' ? 'Limited edition' : it.section === 'season' ? 'Out of season' : 'Discounted item') + '</div>' +
      '</div>' +
      '<div class="cart-actions">' +
        '<div class="qty"><button data-step="-1" aria-label="Less">' + uiIcon('minus') + '</button>' +
          '<span data-qty>' + row.qty + '</span>' +
          '<button data-step="1" aria-label="More">' + uiIcon('plus') + '</button></div>' +
        '<span class="price" style="min-width:76px;text-align:right">' + money(unitPrice(it, user) * row.qty) + '</span>' +
        '<button class="remove-btn" data-save>Save for later</button>' +
        '<button class="remove-btn" data-remove aria-label="Remove item">' + uiIcon('trash') + '</button>' +
      '</div>' +
    '</div>';
  }

  function groupHTML(group, user){
    const g = group.game;
    return '<div class="group glass" data-group="' + g.id + '">' +
      '<div class="group-head">' +
        coverImg(g, 'alt=""') +
        '<div><div class="g-name">' + App.esc(g.name) + '</div><div class="g-meta">' + group.count + ' item' + (group.count > 1 ? 's' : '') + ' · one payment for this game</div></div>' +
        '<div class="group-total">Group total<b>' + money(group.rows.reduce((s,r) => s + unitPrice(r.item, user) * r.qty, 0)) + '</b></div>' +
      '</div>' +
      group.rows.map(r => rowHTML(r, user)).join('') +
    '</div>';
  }

  function totals(){
    const user = currentUser();
    const rows = cartLines();
    const subtotal = rows.reduce((s,r) => s + r.item.price * r.qty, 0);
    const memberPrice = rows.reduce((s,r) => s + unitPrice(r.item, user) * r.qty, 0);
    const savings = subtotal - memberPrice;
    return { rows, subtotal, memberPrice, savings };
  }

  function renderSummary(){
    const user = currentUser();
    const t = totals();
    const el = document.getElementById('cartSummary');
    if(!t.rows.length){
      el.innerHTML = '<h3>Order summary</h3><p class="small muted">Your cart is empty.</p>' +
        '<a class="btn btn-glass btn-block" href="games.html">Browse games</a>';
      return;
    }
    el.innerHTML =
      '<h3>Order summary</h3>' +
      '<div class="sum-line"><span>' + t.rows.length + ' items</span><b>' + money(t.subtotal) + '</b></div>' +
      (user && user.member ? '<div class="sum-line save"><span>Member 5% off</span><b>−' + money(t.savings) + '</b></div>' : '') +
      (user && user.member
        ? '<div class="sum-line save"><span>Points balance</span><b>' + (user.points || 0) + ' pts</b></div>'
        : '<div class="sum-line"><span>Sign in to earn points</span><b>—</b></div>') +
      '<div class="sum-total"><span>Total</span><b>' + money(t.memberPrice) + '</b></div>' +
      '<p class="note">' + uiIcon('info') + '<span>Checkout happens one game at a time. Each game gets its own in-game account name and its own payment.</span></p>' +
      '<a class="btn btn-primary btn-block" href="checkout.html" style="margin-top:14px">Checkout · ' + money(t.memberPrice) + '</a>' +
      '<a class="btn btn-ghost btn-block" href="games.html" style="margin-top:9px">Keep shopping</a>';
  }

  function render(){
    const user = currentUser();
    let groups = cartGroups();
    if(filter) groups = groups.filter(g => g.game.name.toLowerCase().includes(filter.toLowerCase()));
    const main = document.getElementById('cartMain');
    const all = cartGroups();

    if(!all.length){
      main.innerHTML = '<div class="state">' +
        '<div class="state-art">' + uiIcon('cart') + '</div>' +
        '<h3>Your cart is empty</h3>' +
        '<p>Add currency, a bundle or a skin from any game. You can keep items here while you decide.</p>' +
        '<a class="btn btn-primary" href="games.html">Browse 24 games</a></div>';
    } else if(!groups.length){
      main.innerHTML = '<div class="state"><h3>No games match “' + App.esc(filter) + '”</h3>' +
        '<p>Your cart still has items from other games.</p>' +
        '<button class="btn btn-glass" id="clearCartSearch">Clear search</button></div>';
      const b = document.getElementById('clearCartSearch');
      if(b) b.addEventListener('click', () => { filter = ''; document.getElementById('cartSearch').value = ''; render(); });
    } else {
      main.innerHTML = groups.map(g => groupHTML(g, user)).join('');
    }

    const saved = savedList();
    const savedWrap = document.getElementById('savedWrap');
    if(saved.length){
      savedWrap.hidden = false;
      document.getElementById('savedList').innerHTML = saved.map(sl => {
        const g = getGame(sl.gameId), it = getItem(sl.itemId);
        if(!g || !it) return '';
        return '<div class="item" style="align-items:center">' +
          '<div class="item-icon">' + itemIcon(it.icon) + '</div>' +
          '<div class="item-main"><div class="item-name">' + App.esc(it.name) + '</div>' +
            '<div class="item-note">' + App.esc(g.name) + '</div></div>' +
          '<div class="row" style="gap:6px"><span class="price">' + money(it.price) + '</span>' +
            '<button class="btn btn-glass btn-sm" data-restore="' + it.id + '">Move to cart</button></div>' +
        '</div>';
      }).join('');
    } else {
      savedWrap.hidden = true;
    }
    renderSummary();
    App.updateCartBadge();
  }

  function init(){
    const input = document.getElementById('cartSearch');
    input.addEventListener('input', () => { filter = input.value.trim(); render(); });

    document.getElementById('cartMain').addEventListener('click', e => {
      const line = e.target.closest('[data-line]');
      if(!line) return;
      const id = line.dataset.line;
      if(e.target.closest('[data-step]')){
        const d = Number(e.target.closest('[data-step]').dataset.step);
        const cur = (getCart().find(l => l.itemId === id) || {}).qty || 1;
        setLineQty(id, cur + d);
        render();
        return;
      }
      if(e.target.closest('[data-remove]')){
        removeLine(id);
        Sound.play('remove');
        toast('Removed from cart');
        render();
        return;
      }
      if(e.target.closest('[data-save]')){
        const row = cartLines().find(r => r.item.id === id);
        if(!row) return;
        const saved = savedList();
        if(!saved.some(s => s.itemId === id)) saved.push({ gameId:row.game.id, itemId:id, qty:row.qty });
        DB.write('ld_saved', saved);
        removeLine(id);
        toast('Saved for later');
        render();
      }
    });

    document.getElementById('savedList').addEventListener('click', e => {
      const b = e.target.closest('[data-restore]');
      if(!b) return;
      const saved = savedList().filter(s => s.itemId !== b.dataset.restore);
      DB.write('ld_saved', saved);
      const it = getItem(b.dataset.restore);
      if(it) addToCart(it.gameId, it.id, 1);
      Sound.play('add');
      toast('Moved to cart', 'ok');
      render();
    });

    render();
  }

  document.addEventListener('DOMContentLoaded', init);
  return { init, render };
})();
