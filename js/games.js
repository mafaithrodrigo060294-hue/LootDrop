/* ================= LOOTDROP :: games page ================= */

const GamesPage = (function(){
  const state = { q:'', genres:[], tags:[], sort:'popular' };

  function card(g){
    const tags = g.genres.map(x => '<span class="tag tag-skin">' + x + '</span>').join('');
    const sale = g.maxDiscount ? '<span class="tag tag-sale">−' + g.maxDiscount + '%</span>' : '';
    return '<a class="game-card glass" href="game.html?id=' + g.id + '">' +
      '<div class="cover">' +
        coverImg(g, 'alt="' + App.esc(g.name) + ' cover art" loading="lazy"') +
        '</div>' +
      '<div class="card-title">' +
        '<div class="cover-title">' + App.esc(g.name) + '</div>' +
        '<div class="cover-sub">' + App.esc(g.platforms) + '</div>' + sale +
      '</div>' +
      '<div class="card-body">' +
        '<div><div class="card-sub">' + g.itemCount + ' items</div><div class="card-meta">' + tags + '</div></div>' +
        '<span class="price">from ' + money(g.minPrice) + '</span>' +
      '</div></a>';
  }

  function matchText(g, q){
    if(!q) return true;
    const needle = q.toLowerCase();
    if(g.name.toLowerCase().includes(needle) || g.short.toLowerCase().includes(needle)) return true;
    return ITEMS.some(it => it.gameId === g.id && it.name.toLowerCase().includes(needle));
  }

  function results(){
    let list = GAMES.filter(g => matchText(g, state.q));
    if(state.genres.length) list = list.filter(g => state.genres.some(gen => g.genres.includes(gen)));
    if(state.tags.length) list = list.filter(g => state.tags.some(t => g.tags.includes(t)));
    if(state.sort === 'price-asc') list = list.slice().sort((a,b) => a.minPrice - b.minPrice);
    else if(state.sort === 'price-desc') list = list.slice().sort((a,b) => b.minPrice - a.minPrice);
    else if(state.sort === 'discount') list = list.slice().sort((a,b) => b.maxDiscount - a.maxDiscount);
    else if(state.sort === 'name') list = list.slice().sort((a,b) => a.name.localeCompare(b.name));
    else list = list.slice().sort((a,b) => b.itemCount - a.itemCount);
    return list;
  }

  function chips(){
    const genreWrap = document.getElementById('genreChips');
    genreWrap.innerHTML = GENRES.map(g =>
      '<button class="chip' + (state.genres.includes(g) ? ' is-on' : '') + '" data-genre="' + g + '">' + g + '</button>'
    ).join('');
    const tagWrap = document.getElementById('tagChips');
    tagWrap.innerHTML = TAGS.map(t =>
      '<button class="chip' + (state.tags.includes(t) ? ' is-on' : '') + '" data-tag="' + t + '">' + t + '</button>'
    ).join('');
    document.getElementById('genreCount').textContent = state.genres.length + ' of 3 picked';
  }

  function render(){
    chips();
    const list = results();
    const grid = document.getElementById('gameGrid');
    const count = document.getElementById('resultsCount');
    if(!list.length){
      grid.innerHTML = '<div class="state" style="grid-column:1/-1">' +
        '<div class="state-art">' + uiIcon('search') + '</div>' +
        '<h3>No games match that</h3>' +
        '<p>Try a shorter word, or clear one of the filters. The catalog has 24 games and a few hundred items.</p>' +
        '<button class="btn btn-glass" id="resetEmpty">Clear filters</button></div>';
      const b = document.getElementById('resetEmpty');
      if(b) b.addEventListener('click', clearAll);
    } else {
      grid.innerHTML = list.map(card).join('');
    }
    count.textContent = list.length + (list.length === 1 ? ' game' : ' games');
    const url = new URL(location.href);
    if(state.q) url.searchParams.set('q', state.q); else url.searchParams.delete('q');
    if(state.genres.length) url.searchParams.set('genre', state.genres.join(',')); else url.searchParams.delete('genre');
    history.replaceState(null, '', url);
  }

  function clearAll(){
    state.q = ''; state.genres = []; state.tags = []; state.sort = 'popular';
    document.getElementById('searchInput').value = '';
    document.getElementById('sortSelect').value = 'popular';
    render();
    Sound.play('click');
  }

  function renderRecent(){
    const list = getRecent();
    const wrap = document.getElementById('recentWrap');
    if(!wrap) return;
    if(!list.length){ wrap.hidden = true; return; }
    wrap.hidden = false;
    document.getElementById('recentRow').innerHTML = list.map(g =>
      '<a class="glass" href="game.html?id=' + g.id + '" style="width:150px;border-radius:16px;overflow:hidden;flex:0 0 auto;display:block">' +
        coverImg(g, 'alt="" style="width:150px;height:86px;object-fit:cover"') +
        '<div style="padding:8px 10px;font-size:.8rem;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + App.esc(g.short) + '</div>' +
      '</a>').join('');
  }

  function init(){
    const p = new URLSearchParams(location.search);
    if(p.get('q')) state.q = p.get('q');
    if(p.get('genre')) state.genres = p.get('genre').split(',').filter(g => GENRES.includes(g)).slice(0,3);
    const input = document.getElementById('searchInput');
    input.value = state.q;

    let timer;
    input.addEventListener('input', () => {
      clearTimeout(timer);
      timer = setTimeout(() => { state.q = input.value.trim(); render(); }, 180);
    });
    document.getElementById('genreChips').addEventListener('click', e => {
      const b = e.target.closest('[data-genre]');
      if(!b) return;
      const g = b.dataset.genre;
      if(state.genres.includes(g)) state.genres = state.genres.filter(x => x !== g);
      else {
        if(state.genres.length >= 3){ toast('Pick up to three genres at a time', 'err'); Sound.play('error'); return; }
        state.genres.push(g);
      }
      render();
    });
    document.getElementById('tagChips').addEventListener('click', e => {
      const b = e.target.closest('[data-tag]');
      if(!b) return;
      const t = b.dataset.tag;
      state.tags = state.tags.includes(t) ? state.tags.filter(x => x !== t) : state.tags.concat(t);
      render();
    });
    document.getElementById('sortSelect').addEventListener('change', e => { state.sort = e.target.value; render(); });
    document.getElementById('clearFilters').addEventListener('click', clearAll);

    render();
    renderRecent();
  }

  document.addEventListener('DOMContentLoaded', init);
  return { init };
})();
