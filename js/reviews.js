/* ================= LOOTDROP :: reviews ================= */

const ReviewsPage = (function(){
  let stars = 5;

  function starsHTML(n){
    return '<span class="stars" aria-label="' + n + ' out of 5 stars">' +
      new Array(n).fill(starIcon()).join('') + '</span>';
  }

  function initials(name){
    return name.split(' ').map(w => w.charAt(0)).join('').slice(0,2).toUpperCase();
  }

  function render(){
    const list = getReviews();
    document.getElementById('reviewList').innerHTML = list.map(r =>
      '<article class="review-card glass">' +
        '<div class="review-head">' +
          '<span class="avatar">' + initials(r.name) + '</span>' +
          '<div class="review-who"><b>' + App.esc(r.name) + '</b><span>' + r.date + '</span></div>' +
          '<div style="margin-left:auto">' + starsHTML(r.stars) + '</div>' +
        '</div>' +
        '<p class="review-text">' + App.esc(r.text) + '</p>' +
        '<div class="review-game">Bought: ' + App.esc(r.game) + '</div>' +
      '</article>'
    ).join('');
    document.getElementById('reviewCount').textContent = list.length + ' reviews';
  }

  function paintStars(){
    document.querySelectorAll('#starPicker button').forEach(b => {
      b.classList.toggle('on', Number(b.dataset.star) <= stars);
    });
    document.getElementById('starLabel').textContent = stars + ' of 5';
  }

  function init(){
    render();
    const user = currentUser();
    if(user) document.getElementById('revName').value = user.name;

    document.getElementById('revGame').innerHTML = GAMES.map(g => '<option>' + App.esc(g.name) + '</option>').join('');
    paintStars();
    document.getElementById('starPicker').addEventListener('click', e => {
      const b = e.target.closest('[data-star]');
      if(!b) return;
      stars = Number(b.dataset.star);
      paintStars();
      Sound.play('click');
    });

    document.getElementById('reviewForm').addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('revName').value.trim();
      const game = document.getElementById('revGame').value;
      const text = document.getElementById('revText').value.trim();
      const msg = document.getElementById('revMsg');
      if(name.length < 2){
        msg.className = 'msg err';
        msg.textContent = 'Add a name, at least 2 characters.';
        Sound.play('error');
        return;
      }
      if(text.length < 15){
        msg.className = 'msg err';
        msg.textContent = 'Write a little more, at least 15 characters.';
        Sound.play('error');
        return;
      }
      const res = addReview({ name, stars, date:new Date().toISOString().slice(0,10), game, text });
      if(!res.ok){
        msg.className = 'msg err';
        msg.textContent = res.message;
        Sound.play('error');
        return;
      }
      msg.className = 'msg ok';
      msg.textContent = 'Review posted. Thank you!';
      Sound.play('success');
      toast('Review added', 'ok');
      document.getElementById('revText').value = '';
      render();
      document.getElementById('reviewList').scrollIntoView({ behavior:'smooth', block:'start' });
    });
  }

  document.addEventListener('DOMContentLoaded', init);
  return { init };
})();
