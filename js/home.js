/* ================= LOOTDROP :: landing page ================= */

const HomePage = (function(){
  const SLIDES = [
    { img:1, title:'Night streets, tight corners', text:'Tactical shooters reward sound and patience. Every corner is a decision.' },
    { img:2, title:'Worlds worth walking', text:'Open-world RPGs hide their best views behind a long climb.' },
    { img:3, title:'One lane, five players', text:'MOBAs are a team argument that resolves in about 15 minutes.' },
    { img:4, title:'The drop is the moment', text:'Battle royales start with a jump and a prayer. Loot decides the rest.' },
    { img:5, title:'City lights, no sleep', text:'Cyberpunk cityscapes are the best excuse for a photo mode.' },
    { img:6, title:'Survive the quiet', text:'Survival games are about the ten minutes between fights.' },
    { img:7, title:'Build it your way', text:'Sandbox games hand you the tools and step back.' },
    { img:8, title:'The stage is the game', text:'Esports arenas turn a match into a room full of noise.' },
    { img:9, title:'Anime skies and long quests', text:'Stylised RPGs live on character pulls and good music.' },
    { img:10, title:'Flat out, lights on', text:'Racing games are the cleanest test of reflexes on a screen.' }
  ];

  let index = 0;
  let auto = null;

  function buildCarousel(){
    document.getElementById('carouselTrack').innerHTML = SLIDES.map(s =>
      '<div class="carousel-slide"><img src="' + stillPath(s.img) + '" alt="' + App.esc(s.title) + '" loading="lazy">' +
      '<div class="carousel-caption"><h3>' + App.esc(s.title) + '</h3><p>' + App.esc(s.text) + '</p></div></div>'
    ).join('');
    document.getElementById('carDots').innerHTML = SLIDES.map((s, i) =>
      '<button data-slide="' + i + '" aria-label="Go to still ' + (i + 1) + '"' + (i === 0 ? ' class="on"' : '') + '></button>'
    ).join('');
    document.getElementById('carPrev').innerHTML = UI_ICON.left;
    document.getElementById('carNext').innerHTML = UI_ICON.right;
    go(0);
  }

  function go(n){
    index = (n + SLIDES.length) % SLIDES.length;
    document.getElementById('carouselTrack').style.transform = 'translateX(-' + (index * 100) + '%)';
    document.querySelectorAll('#carDots button').forEach((d, i) => d.classList.toggle('on', i === index));
  }

  function startAuto(){
    stopAuto();
    auto = setInterval(() => go(index + 1), 5000);
  }
  function stopAuto(){ if(auto) clearInterval(auto); auto = null; }

  function reviews(){
    const list = getReviews().slice(0, 3);
    document.getElementById('homeReviews').innerHTML = list.map(r =>
      '<article class="review-card glass">' +
        '<div class="review-head">' +
          '<span class="avatar">' + r.name.split(' ').map(w => w.charAt(0)).join('').slice(0,2) + '</span>' +
          '<div class="review-who"><b>' + App.esc(r.name) + '</b><span>' + r.date + '</span></div>' +
          '<div style="margin-left:auto" class="stars">' + new Array(r.stars).fill(starIcon()).join('') + '</div>' +
        '</div>' +
        '<p class="review-text">' + App.esc(r.text) + '</p>' +
        '<div class="review-game">Bought: ' + App.esc(r.game) + '</div>' +
      '</article>').join('');
  }

  function init(){
    const logo = document.getElementById('heroLogo');
    if(logo) logo.innerHTML = logoMark();
    document.getElementById('f1').innerHTML = uiIcon('bolt');
    document.getElementById('f2').innerHTML = uiIcon('shield');
    document.getElementById('f3').innerHTML = uiIcon('ticket');
    buildCarousel();
    startAuto();
    const car = document.getElementById('carousel');
    car.addEventListener('mouseenter', stopAuto);
    car.addEventListener('mouseleave', startAuto);
    document.getElementById('carPrev').addEventListener('click', () => { go(index - 1); startAuto(); });
    document.getElementById('carNext').addEventListener('click', () => { go(index + 1); startAuto(); });
    document.getElementById('carDots').addEventListener('click', e => {
      const b = e.target.closest('[data-slide]');
      if(b){ go(Number(b.dataset.slide)); startAuto(); }
    });
    reviews();
  }

  document.addEventListener('DOMContentLoaded', init);
  return { init };
})();
