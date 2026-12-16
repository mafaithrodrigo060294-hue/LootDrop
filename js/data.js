/* Kani values naari
   Games, item catalog, banks, seeded reviews. Everything is fake demo data. */

const GENRES = ['Shooter','MOBA','RPG','Battle Royale','Sandbox','Strategy'];
const TAGS = ['Skins','Currency','Limited Edition','Out of Season','Discount'];

/* rate = pesos per unit. packs = unit amounts sold in the currency section. */
const GAMES = [
  {id:'valorant', name:'Valorant', short:'Valorant', genres:['Shooter'], art:1, unit:'VP', rate:0.45, packs:[475,1000,2050,3650], platforms:'PC',
   blurb:'A 5v5 tactical shooter where precise aim, ability timing and team info win rounds. Each agent brings a small kit of utilities, so the game rewards patience more than raw speed.',
   where:'Riot Games and the Epic Games Store', site:'https://playvalorant.com'},
  {id:'genshin', name:'Genshin Impact', short:'Genshin', genres:['RPG'], art:2, unit:'Genesis Crystals', rate:0.9, packs:[300,980,1980,3280], platforms:'PC · Mobile · PS5',
   blurb:'An open-world action RPG set in the land of Teyvat. You explore seven nations, solve elemental puzzles and collect characters, each with their own element and weapon. Generous free content, with wishes as the paid part.',
   where:'HoYoverse, the Epic Games Store and mobile stores', site:'https://genshin.hoyoverse.com'},
  {id:'mlbb', name:'Mobile Legends: Bang Bang', short:'MLBB', genres:['MOBA'], art:3, unit:'Diamonds', rate:1.15, packs:[86,172,257,706], platforms:'Mobile',
   blurb:'A fast 5v5 MOBA built for phones. Matches last around 15 minutes, with one lane jungle and clear hero roles. Popular in the Philippines, with a large local esports scene.',
   where:'Google Play, App Store and the official top-up page', site:'https://m.mobilelegends.com'},
  {id:'pubgm', name:'PUBG Mobile', short:'PUBG', genres:['Battle Royale'], art:4, unit:'UC', rate:0.85, packs:[60,325,660,1800], platforms:'Mobile',
   blurb:'A 100-player battle royale on a shrinking map. Loot weapons, armor and healing items, then survive the final circles. The classic airdrop crate is its most famous sight.',
   where:'Google Play and the App Store', site:'https://www.pubgmobile.com'},
  {id:'wildrift', name:'League of Legends: Wild Rift', short:'Wild Rift', genres:['MOBA'], art:3, unit:'Wild Cores', rate:0.62, packs:[425,1000,2150,5000], platforms:'Mobile',
   blurb:'The mobile version of League of Legends. Shorter matches, touch controls and the full roster trimmed for speed. Good for players who like drafting and map control.',
   where:'Google Play, App Store and the Riot client', site:'https://wildrift.leagueoflegends.com'},
  {id:'roblox', name:'Roblox', short:'Roblox', genres:['Sandbox'], art:7, unit:'Robux', rate:0.72, packs:[400,800,1700,4500], platforms:'PC · Mobile · Console',
   blurb:'Not one game but a platform of thousands, built by other players. Robux buys avatar items, game passes and access to experiences. Great for creative players.',
   where:'The Roblox website and mobile apps', site:'https://www.roblox.com'},
  {id:'codm', name:'Call of Duty: Mobile', short:'CODM', genres:['Shooter','Battle Royale'], art:8, unit:'CP', rate:0.55, packs:[80,420,880,2400], platforms:'Mobile',
   blurb:'Console-style shooter action on a phone. Multiplayer modes and a full battle royale, with maps and weapons from the wider series. Fast rounds, heavy gun customization.',
   where:'Google Play and the App Store', site:'https://www.callofduty.com/mobile'},
  {id:'freefire', name:'Free Fire', short:'Free Fire', genres:['Battle Royale'], art:4, unit:'Diamonds', rate:0.5, packs:[100,310,520,1060], platforms:'Mobile',
   blurb:'A short, light battle royale of 50 players on a small island. Matches run about 10 minutes, which suits low-end phones and quick breaks.',
   where:'Google Play and the App Store', site:'https://ff.garena.com'},
  {id:'hsr', name:'Honkai: Star Rail', short:'Star Rail', genres:['RPG'], art:9, unit:'Oneiric Shards', rate:1, packs:[60,300,980,1980], platforms:'PC · Mobile · PS5',
   blurb:'A turn-based space adventure from HoYoverse. You ride a train between worlds, collect characters and build teams around elements and paths. Less action, more planning.',
   where:'HoYoverse, the Epic Games Store and mobile stores', site:'https://hsr.hoyoverse.com'},
  {id:'steam', name:'Steam Wallet', short:'Steam', genres:['Sandbox'], art:5, unit:'Wallet Balance', rate:1.05, packs:[100,500,1000,2000], platforms:'PC',
   blurb:'Store credit for the biggest PC game shop. Use it for games, DLC, in-game items and seasonal sales. Money never expires and stays on your account.',
   where:'The Steam client and store website', site:'https://store.steampowered.com'},
  {id:'minecraft', name:'Minecraft', short:'Minecraft', genres:['Sandbox'], art:7, unit:'Minecoins', rate:0.42, packs:[320,1020,1720,3500], platforms:'PC · Mobile · Console',
   blurb:'The block-building classic. Mine, craft and build alone or with friends across survival and creative modes. Minecoins buy skins, textures and maps in the marketplace.',
   where:'Minecraft.net, the Microsoft Store and console stores', site:'https://www.minecraft.net'},
  {id:'apex', name:'Apex Legends', short:'Apex', genres:['Shooter','Battle Royale'], art:1, unit:'Apex Coins', rate:0.5, packs:[1000,2150,4350,6700], platforms:'PC · Console',
   blurb:'A hero battle royale built on movement. Slide, climb and grapple while three-person squads fight for the last ring. One of the faster shooters on the market.',
   where:'EA app, Steam, PlayStation and Xbox stores', site:'https://www.ea.com/games/apex-legends'},
  {id:'fortnite', name:'Fortnite', short:'Fortnite', genres:['Battle Royale','Sandbox'], art:4, unit:'V-Bucks', rate:0.4, packs:[1000,2800,5000,13500], platforms:'PC · Console · Mobile',
   blurb:'A battle royale where you can build cover in seconds. Squads drop, gather materials and fight down to the last player. Creative mode adds a huge set of player-made maps.',
   where:'Epic Games Store, console stores and the Epic website', site:'https://www.fortnite.com'},
  {id:'overwatch', name:'Overwatch 2', short:'Overwatch', genres:['Shooter'], art:8, unit:'Overwatch Coins', rate:0.55, packs:[500,1000,2200,5000], platforms:'PC · Console',
   blurb:'A team shooter of tanks, damage heroes and supports. Objectives matter more than kills, and swapping heroes mid-match is part of the plan. Bright, readable and quick to learn.',
   where:'Battle.net and console stores', site:'https://overwatch.blizzard.com'},
  {id:'lol', name:'League of Legends', short:'League', genres:['MOBA'], art:3, unit:'Riot Points', rate:0.45, packs:[650,1380,2800,5000], platforms:'PC',
   blurb:'The original big MOBA. Five roles, three lanes and a jungle, with matches of 30 minutes or more. Deep item and draft systems keep the meta moving.',
   where:'The Riot client and leagueoflegends.com', site:'https://www.leagueoflegends.com'},
  {id:'aov', name:'Arena of Valor', short:'AoV', genres:['MOBA'], art:3, unit:'Vouchers', rate:0.6, packs:[100,300,600,1200], platforms:'Mobile',
   blurb:'A mobile MOBA with a large hero pool and fast matches. Roles follow the standard tank, mage, marksman setup, with a strong ranked ladder.',
   where:'Google Play and the App Store', site:'https://www.arenaofvalor.com'},
  {id:'dota2', name:'Dota 2', short:'Dota', genres:['MOBA'], art:8, unit:'Shards', rate:0.3, packs:[100,500,1000,2000], platforms:'PC',
   blurb:'The deepest MOBA on PC. Every hero has a large kit, and item choices decide games. A steep start, then a very high skill ceiling.',
   where:'Steam', site:'https://www.dota2.com'},
  {id:'r6', name:'Rainbow Six Siege', short:'Siege', genres:['Shooter'], art:1, unit:'R6 Credits', rate:0.5, packs:[600,1200,2670,7560], platforms:'PC · Console',
   blurb:'A close-quarters shooter about breaching and holding rooms. Each operator has one job, and a single good drone can win the round.',
   where:'Ubisoft Connect, Steam and console stores', site:'https://www.ubisoft.com'},
  {id:'coc', name:'Clash of Clans', short:'CoC', genres:['Strategy'], art:7, unit:'Gems', rate:0.7, packs:[80,500,1200,2500], platforms:'Mobile',
   blurb:'Build a village, train troops and raid other players. Base layout and upgrade order matter as much as attacking skill. A long-running mobile strategy staple.',
   where:'Google Play and the App Store', site:'https://supercell.com/en/games/clashofclans'},
  {id:'cr', name:'Clash Royale', short:'Royale', genres:['Strategy'], art:7, unit:'Gems', rate:0.7, packs:[80,500,1200,2500], platforms:'Mobile',
   blurb:'A real-time card duel on two lanes. Three-minute matches, a tower to defend and a deck to tune. Easy to start, hard to master.',
   where:'Google Play and the App Store', site:'https://supercell.com/en/games/clashroyale'},
  {id:'zzz', name:'Zenless Zone Zero', short:'ZZZ', genres:['RPG'], art:9, unit:'Monochromes', rate:0.95, packs:[60,300,980,1980], platforms:'PC · Mobile · PS5',
   blurb:'A fast action RPG from HoYoverse set in a city of the future. Chain quick attacks and parries in hollow zones, then unwind in the city hub.',
   where:'HoYoverse, the Epic Games Store and mobile stores', site:'https://zenless.hoyoverse.com'},
  {id:'wuwa', name:'Wuthering Waves', short:'WuWa', genres:['RPG'], art:2, unit:'Lunites', rate:0.95, packs:[60,300,980,1980], platforms:'PC · Mobile',
   blurb:'An open-world action RPG with a heavy focus on parries and dodge timing. Exploration rewards movement practice, not just level numbers.',
   where:'Kuro Games, the Epic Games Store and mobile stores', site:'https://wutheringwaves.kurogames.com'},
  {id:'gtav', name:'GTA Online', short:'GTA Online', genres:['Sandbox'], art:5, unit:'GTA$', rate:0.005, packs:[100000,500000,1250000,3500000], platforms:'PC · Console',
   blurb:'An open city where you run businesses, races and heists with friends. Cash cards skip the grind for cars, properties and gear.',
   where:'Rockstar Games Launcher, Steam and console stores', site:'https://www.rockstargames.com/gta-online'},
  {id:'marvelrivals', name:'Marvel Rivals', short:'Rivals', genres:['Shooter'], art:8, unit:'Lattice', rate:0.55, packs:[100,500,1000,2180], platforms:'PC · Console',
   blurb:'A 6v6 hero shooter with destructible arenas and team-up moves. Flexible roles and big character kits make each match loud and fast.',
   where:'Steam, the Epic Games Store and console stores', site:'https://www.marvelrivals.com'}
];

/* ---------- seeded random so the catalog never changes between visits ---------- */
function hashSeed(str){
  let h = 2166136261;
  for(let i=0;i<str.length;i++){ h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function rngFor(seed){
  let a = seed;
  return function(){
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
const pick = (arr, rnd) => arr[Math.floor(rnd() * arr.length)];
const p9 = n => Math.max(9, Math.round(n / 10) * 10 - 1);
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

const SKIN_WORDS = ['Neon Wraith','Midnight Bloom','Crimson Vanguard','Astral Fang','Iron Lantern','Velvet Ghost','Solar Ronin','Deep Current','Glass Comet','Static Saint','Ember Fox','Lunar Cipher'];
const SKIN_KINDS = ['Set','Bundle','Outfit','Skin Pack','Coat + Weapon','Chroma Pack'];
const LIMITED_NAMES = ['Season Finale Crate','Anniversary Vault','Founder Chest','Champions Trophy Pack','Winter Vault','Golden Ticket Crate'];
const SEASON_NAMES = ['Season 3 Legacy Skin','Retired Battle Pass','Archive Weapon Skin','Vintage Hero Set','Classic Emote Pack','Old Season Bundle'];

function buildCatalog(){
  const items = [];
  GAMES.forEach((g) => {
    const rnd = rngFor(hashSeed(g.id));
    g.stills = [g.art, (g.art % 10) + 1, ((g.art + 3) % 10) + 1];
    g.sections = [];

    const add = (section, o) => {
      const it = Object.assign({ gameId:g.id, section, tags:[], icon:'coin', badge:'' }, o);
      it.id = g.id + '-' + section + '-' + items.length;
      if(it.oldPrice && it.oldPrice > it.price) it.discount = Math.round((1 - it.price / it.oldPrice) * 100);
      items.push(it);
      return it;
    };

    /* currency */
    const cur = [];
    g.packs.forEach((amount, i) => {
      const bonus = i > 1 ? Math.round(amount * (i === 2 ? 0.04 : 0.08)) : 0;
      const base = amount * g.rate;
      const price = p9(base * (i > 0 ? 1 : 1));
      const old = i === 3 ? p9(price * 1.15) : null;
      cur.push(add('currency', {
        name: fmtNum(amount) + ' ' + g.unit,
        note: bonus ? 'Includes ' + fmtNum(bonus) + ' bonus ' + g.unit : 'Straight top-up to your ' + g.name + ' account',
        price: old ? price : price,
        oldPrice: old,
        icon: g.rate > 20 ? 'voucher' : (i === 3 ? 'chest' : 'coin'),
        tags: ['Currency'].concat(old ? ['Discount'] : [])
      }));
    });
    g.sections.push({ key:'currency', title:'Currency of the game', note:'Top up ' + g.unit + ' for ' + g.name + '.', items:cur });

    /* bundles */
    const bundlePrices = [199, 499, 999];
    const bun = bundlePrices.map((price, i) => {
      const save = Math.round(price * (i === 0 ? 0.12 : i === 1 ? 0.2 : 0.28) / 10) * 10;
      return add('bundles', {
        name: ['Starter','Value','Mega'][i] + ' ' + g.short + ' Pack',
        note: 'Mixed bundle: ' + (i === 0 ? 'currency, a skin shard and a 3-day boost' : i === 1 ? 'two skins, currency and a 7-day boost' : 'a full skin set, bonus currency and a 30-day boost'),
        price,
        oldPrice: price + save,
        icon: i === 2 ? 'chest' : 'crate',
        tags: ['Skins','Currency','Discount'],
        badge: i === 1 ? 'Best value' : ''
      });
    });
    g.sections.push({ key:'bundles', title:'Bundles at a lower price', note:'More content for less than buying each part alone.', items:bun });

    /* skins */
    const skins = [];
    for(let i=0;i<5;i++){
      const name = pick(SKIN_WORDS, rnd) + ' ' + pick(SKIN_KINDS, rnd);
      const price = p9(180 + Math.floor(rnd() * 8) * 110);
      const disc = rnd() > 0.6;
      skins.push(add('skins', {
        name,
        note: g.short + ' cosmetic. ' + ['Weapon skin','Hero outfit','Emote + spray','Full set with charm','Animated skin'][i % 5] + '.',
        price: disc ? p9(price * 0.75) : price,
        oldPrice: disc ? price : null,
        icon: 'skin',
        tags: ['Skins'].concat(disc ? ['Discount'] : []),
        badge: disc ? 'Sale' : ''
      }));
    }
    g.sections.push({ key:'skins', title:'Skins and cosmetics', note:'Skins, wraps and finishes for ' + g.name + '.', items:skins });

    /* limited edition */
    const lim = LIMITED_NAMES.slice(0, 3).map((n, i) => add('limited', {
      name: g.short + ' ' + n,
      note: 'Limited run. Available while the event lasts, then gone from the store.',
      price: p9(420 + i * 380),
      oldPrice: null,
      icon: i === 1 ? 'trophy' : 'chest',
      tags: ['Limited Edition'],
      badge: i === 0 ? 'Limited' : ''
    }));
    g.sections.push({ key:'limited', title:'Limited edition drops', note:'Event items that leave the store when the timer ends.', items:lim });

    /* out of season */
    const season = SEASON_NAMES.slice(0, 3).map((n, i) => add('season', {
      name: g.short + ' ' + n.replace('Season 3', 'Season ' + (2 + Math.floor(rnd() * 5))),
      note: 'Out of season. Not sold in the in-game store any more, stock is from resale.',
      price: p9(260 + i * 240),
      oldPrice: p9(260 + i * 240 + 140),
      icon: i === 2 ? 'voucher' : 'crate',
      tags: ['Out of Season','Discount']
    }));
    g.sections.push({ key:'season', title:'Out of season returns', note:'Old season pieces, back in stock for a short time.', items:season });

    /* discounted picks from what we made */
    const pool = items.filter(it => it.gameId === g.id && it.oldPrice && it.discount);
    const sale = pool.slice(0, 4).map(it => Object.assign({}, it));
    sale.forEach(it => { it.id = it.id + '-sale'; items.push(it); });
    g.sections.push({ key:'sale', title:'On discount right now', note:'The current price cuts for this game.', items:sale });

    g.itemCount = items.filter(it => it.gameId === g.id).length;
    g.minPrice = Math.min.apply(null, items.filter(it => it.gameId === g.id).map(it => it.price));
    g.tags = Array.from(new Set(items.filter(it => it.gameId === g.id).flatMap(it => it.tags)));
    g.maxDiscount = Math.max.apply(null, [0].concat(items.filter(it => it.gameId === g.id && it.discount).map(it => it.discount)));
  });
  return items;
}

const ITEMS = buildCatalog();

function fmtNum(n){
  return Number(n).toLocaleString('en-US');
}
function money(n){
  return '₱' + Number(n).toLocaleString('en-PH', {maximumFractionDigits:0});
}
function getGame(id){
  return GAMES.find(g => g.id === id) || null;
}
function getItem(id){
  return ITEMS.find(i => i.id === id) || null;
}
/* Per-game cover: put a picture at assets/img/games/<game id>.jpg.
   If the file is missing, the old still is shown instead. */
function coverImg(g, attrs){
  return '<img src="assets/img/games/' + g.id + '.jpg" onerror="this.onerror=null;this.src=\'' +
    stillPath(g.stills[0]) + '\'" ' + attrs + '>';
}

function stillPath(n){
  return 'assets/img/still' + n + '.png';
}
function gamesOfTag(tag){
  return GAMES.filter(g => g.tags.includes(tag));
}

/* ---------- demo accounts ---------- */
const DEMO_USERS = [
  {name:'PlayerOne', email:'playerone@lootdrop.ph', pass:'Demo@123', member:false, points:120, voucherUsed:'', joined:'2026-02-14',
   orders:[{id:'LD-204418', gameId:'mlbb', game:'Mobile Legends: Bang Bang', item:'1,000 Diamonds', ign:'PlayerOne', bank:'GCash', total:1099, date:'2026-03-02'}]},
  {name:'LootQueen', email:'lootqueen@lootdrop.ph', pass:'Loot@2026', member:true, points:540, voucherUsed:'', joined:'2025-08-21',
   orders:[{id:'LD-197732', gameId:'genshin', game:'Genshin Impact', item:'1,980 Genesis Crystals', ign:'LootQueen', bank:'Maya', total:1673, date:'2026-01-19'},
           {id:'LD-199005', gameId:'valorant', game:'Valorant', item:'2,050 VP', ign:'LootQueen#PH', bank:'GCash', total:872, date:'2026-02-08'}]}
];

const BANKS = [
  {id:'gcash', name:'GCash', short:'G', color:'#007DFE'},
  {id:'maya', name:'Maya', short:'M', color:'#12B76A'},
  {id:'grab', name:'GrabPay', short:'GP', color:'#00B14F'},
  {id:'bpi', name:'BPI', short:'BPI', color:'#B02A30'},
  {id:'bdo', name:'BDO', short:'BDO', color:'#0B3C9E'},
  {id:'union', name:'UnionBank', short:'UB', color:'#F97316'}
];

const REVIEW_SEED = [
  {name:'Mika Santos', stars:5, date:'2026-11-28', game:'Genshin Impact', text:'Crystals arrived in under two minutes. I entered my UID wrong the first time and the chat assistant helped me fix it fast.'},
  {name:'Josh Dela Cruz', stars:5, date:'2026-11-21', game:'Mobile Legends: Bang Bang', text:'Cheaper than topping up inside the game. The QR is easy to scan and the receipt has everything I need.'},
  {name:'Aya Reyes', stars:4, date:'2026-11-15', game:'Valorant', text:'Clean site, the glass look is nice. Took me a moment to find where to type my Riot ID, but the flow is clear after that.'},
  {name:'Nico Bautista', stars:5, date:'2026-11-09', game:'PUBG Mobile', text:'Bought UC during a sale. The discount showed up on the summary before I paid, so no surprise charges.'},
  {name:'Trina Lim', stars:5, date:'2026-11-02', game:'Roblox', text:'Member voucher plus points saved me about a hundred pesos on my kid\u2019s order. Worth the yearly fee.'},
  {name:'Marco Villanueva', stars:4, date:'2026-10-26', game:'Apex Legends', text:'Payment took a while on my bank app, but the order still went through and the coins showed up. Support replied on the same day.'},
  {name:'Bea Aquino', stars:5, date:'2026-10-18', game:'Honkai: Star Rail', text:'Nice to see the description of each game before buying. I understood what I was paying for, which is rare.'},
  {name:'Ken Tolentino', stars:3, date:'2026-10-11', game:'Free Fire', text:'Works well on my phone. I only wish there were more skins in the out-of-season section.'},
  {name:'Lia Fernandez', stars:5, date:'2026-10-03', game:'Wild Rift', text:'Checked out two games in one cart. Each game got its own payment step, which is how it should work.'},
  {name:'Paolo Mercado', stars:4, date:'2026-09-27', game:'Clash of Clans', text:'Gems came through fast. The lobby music is a fun touch, and I like that I can turn it off.'}
];
