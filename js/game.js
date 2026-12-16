/* ================= LOOTDROP :: game detail ================= */

const GamePage = (function(){
  const qty = {};

  function itemRow(it, user){
    const member = isMember(user);
    const q = qty[it.id] || 1;
    const badges = it.tags.filter(t => t !== 'Currency' && t !== 'Skins')
      .map(t => '<span class="tag ' + (t === 'Limited Edition' ? 'tag-limit' : t === 'Out of Season' ? 'tag-season' : 'tag-sale') + '">' + t + '</span>').join('');
    return '<div class="item" data-item="' + it.id + '">' +
      '<div class="item-icon">' + itemIcon(it.icon) + '</div>' +
      '<div class="item-main">' +
        '<div class="item-name">' + App.esc(it.name) + '</div>' +
        '<div class="item-note">' + App.esc(it.note) + '</div>' +
        (badges ? '<div class="row" style="gap:5px;margin-top:6px">' + badges + '</div>' : '') +
        '<div class="item-foot">' +
          '<div class="item-price"><span class="price">' + money(unitPrice(it, user)) + '</span>' +
            (it.oldPrice ? '<span class="price-old">' + money(it.oldPrice) + '</span>' : '') +
            (member ? '<span class="tiny faint">member price</span>' : '') +
          '</div>' +
          '<div class="item-actions">' +
            '<div class="qty"><button data-step="-1" aria-label="Less">' + uiIcon('minus') + '</button>' +
              '<span data-qty>' + q + '</span>' +
              '<button data-step="1" aria-label="More">' + uiIcon('plus') + '</button></div>' +
            '<button class="add-btn" data-add aria-label="Add ' + App.esc(it.name) + ' to cart">' + uiIcon('plus') + '</button>' +
          '</div>' +
        '</div>' +
      '</div></div>';
  }

  function shelf(section){
    return '<section class="shelf">' +
      '<div class="shelf-head"><h3>' + section.title + '</h3>' +
        '<div class="row" style="gap:10px"><span class="shelf-count">' + section.items.length + ' items</span>' +
        '<div class="shelf-arrows">' +
          '<button class="icon-btn" data-scroll="-1" aria-label="Scroll left" style="width:32px;height:32px">' + uiIcon('left') + '</button>' +
          '<button class="icon-btn" data-scroll="1" aria-label="Scroll right" style="width:32px;height:32px">' + uiIcon('right') + '</button>' +
        '</div></div>' +
      '</div>' +
      '<p class="small muted" style="margin:-4px 0 12px">' + section.note + '</p>' +
      '<div class="shelf-row">' +
        section.items.map(it => '<div class="shelf-col">' + itemRow(it, currentUser()) + '</div>').join('') +
      '</div>' +
    '</section>';
  }

  function init(){
    const p = new URLSearchParams(location.search);
    const g = getGame(p.get('id')) || GAMES[0];
    pushRecent(g.id);
    document.title = g.name + ' — LootDrop';

    const user = currentUser();
    document.getElementById('gameHero').innerHTML =
      '<div class="game-hero-bg">' + coverImg(g, 'alt=""') + '</div>' +
      '<div class="game-hero-inner">' +
        '<div>' +
          '<div class="crumbs"><a href="index.html">Home</a> / <a href="games.html">Games</a> / <span>' + App.esc(g.name) + '</span></div>' +
          '<div class="row" style="gap:7px;margin-bottom:10px">' + g.genres.map(x => '<span class="tag tag-skin">' + x + '</span>').join('') + '</div>' +
          '<h1>' + App.esc(g.name) + '</h1>' +
          '<p>' + App.esc(g.blurb) + '</p>' +
          '<div class="row" style="gap:18px;margin-top:18px">' +
            '<div><b style="font-size:1.1rem">' + money(g.minPrice) + '</b><div class="tiny faint">lowest price</div></div>' +
            '<div><b style="font-size:1.1rem">' + g.itemCount + '</b><div class="tiny faint">items in stock</div></div>' +
            '<div><b style="font-size:1.1rem">' + App.esc(g.platforms) + '</b><div class="tiny faint">platforms</div></div>' +
          '</div>' +
        '</div>' +
        '<div class="install-box glass-soft">' +
          '<h4>Where to find it</h4>' +
          '<div class="install-list">' +
            '<a href="' + g.site + '" target="_blank" rel="noopener">Official site / store' + uiIcon('external') + '</a>' +
            '<a href="' + g.site + '" target="_blank" rel="noopener">Install: ' + App.esc(g.platforms) + uiIcon('external') + '</a>' +
          '</div>' +
          '<p class="tiny faint" style="margin:12px 0 0">' + App.esc(g.where) + '</p>' +
        '</div>' +
      '</div>';

    document.getElementById('gameStills').innerHTML = g.stills.map(n =>
      '<img src="' + stillPath(n) + '" alt="' + App.esc(g.name) + ' gameplay still" loading="lazy">').join('');

    const shelves = document.getElementById('shelves');
    shelves.innerHTML = g.sections.map(shelf).join('');

    /* interactions */
    shelves.addEventListener('click', e => {
      const row = e.target.closest('.shelf-col');
      const scrollBtn = e.target.closest('[data-scroll]');
      if(scrollBtn){
        const shelfRow = scrollBtn.closest('.shelf').querySelector('.shelf-row');
        shelfRow.scrollBy({ left: Number(scrollBtn.dataset.scroll) * 320, behavior:'smooth' });
        return;
      }
      if(!row) return;
      const id = row.querySelector('[data-item]').dataset.item;
      const it = getItem(id);
      if(e.target.closest('[data-step]')){
        const d = Number(e.target.closest('[data-step]').dataset.step);
        qty[id] = Math.max(1, Math.min(99, (qty[id] || 1) + d));
        row.querySelector('[data-qty]').textContent = qty[id];
        Sound.play('click');
        return;
      }
      if(e.target.closest('[data-add]')){
        addToCart(it.gameId, it.id, qty[id] || 1);
        const btn = e.target.closest('[data-add]');
        btn.classList.add('done');
        btn.innerHTML = UI_ICON.check;
        Sound.play('add');
        toast((qty[id] || 1) + ' × ' + it.name + ' added to cart', 'ok');
        setTimeout(() => { btn.classList.remove('done'); btn.innerHTML = UI_ICON.plus; }, 1100);
      }
    });

    const buy = document.getElementById('jumpToItems');
    if(buy) buy.addEventListener('click', () => {
      shelves.scrollIntoView({ behavior:'smooth', block:'start' });
    });
  }

  document.addEventListener('DOMContentLoaded', init);
  return { init };
})();
