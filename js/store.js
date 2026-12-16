/* ================= LOOTDROP :: store =================
   Cart, accounts, orders and reviews in localStorage. Demo only, never real. */

const DB = {
  read(key, fallback){
    try {
      const raw = localStorage.getItem(key);
      if(raw === null) return fallback;
      return JSON.parse(raw);
    } catch(e){ return fallback; }
  },
  write(key, value){
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch(e){ return false; }
  }
};

const MEMBERSHIP_FEE = 1000;
const POINTS_PER_PESO = 20;   /* 1 point per ₱20 */
const POINTS_VALUE = 0.5;     /* 100 points = ₱50 */
const VOUCHER_VALUE = 100;

/* ---------- accounts ---------- */
function loadUsers(){
  let users = DB.read('ld_users', null);
  if(!users || !Array.isArray(users)){
    users = JSON.parse(JSON.stringify(DEMO_USERS));
    DB.write('ld_users', users);
  }
  return users;
}
function saveUsers(users){ DB.write('ld_users', users); }

function currentUser(){
  const name = DB.read('ld_session', null);
  if(!name) return null;
  return loadUsers().find(u => u.name.toLowerCase() === String(name).toLowerCase()) || null;
}
function refreshUser(user){
  const users = loadUsers();
  const i = users.findIndex(u => u.name.toLowerCase() === user.name.toLowerCase());
  if(i > -1){ users[i] = user; saveUsers(users); }
  return user;
}
function loginUser(name, pass){
  const users = loadUsers();
  const u = users.find(x => x.name.toLowerCase() === name.trim().toLowerCase());
  if(!u) return { ok:false, field:'name', message:'Account name incorrect. Check the spelling or sign up first.' };
  if(u.pass !== pass) return { ok:false, field:'pass', message:'Password incorrect. Try again.' };
  DB.write('ld_session', u.name);
  return { ok:true, user:u };
}
function signupUser(name, email, pass){
  const users = loadUsers();
  if(users.some(u => u.name.toLowerCase() === name.trim().toLowerCase()))
    return { ok:false, field:'name', message:'That account name is taken.' };
  if(users.some(u => String(u.email).toLowerCase() === email.trim().toLowerCase()))
    return { ok:false, field:'email', message:'That email is already used.' };
  const user = {
    name: name.trim(), email: email.trim(), pass,
    member:false, points:0, voucherUsed:'', joined:new Date().toISOString().slice(0,10), orders:[]
  };
  users.push(user);
  saveUsers(users);
  DB.write('ld_session', user.name);
  return { ok:true, user };
}
function logoutUser(){
  localStorage.removeItem('ld_session');
}
function takenNames(){
  return loadUsers().map(u => u.name.toLowerCase()).concat(['shadow','admin','lootdrop']);
}

/* ---------- cart ---------- */
function getCart(){ const c = DB.read('ld_cart', []); return Array.isArray(c) ? c : []; }
function saveCart(cart){ DB.write('ld_cart', cart); }
function addToCart(gameId, itemId, qty){
  const cart = getCart();
  const line = cart.find(l => l.itemId === itemId && l.gameId === gameId);
  if(line) line.qty += (qty || 1);
  else cart.push({ gameId, itemId, qty: qty || 1 });
  saveCart(cart);
  window.dispatchEvent(new CustomEvent('cart:change'));
  return cart;
}
function setLineQty(itemId, qty){
  const cart = getCart();
  const line = cart.find(l => l.itemId === itemId);
  if(!line) return cart;
  line.qty = Math.max(1, Math.min(99, qty));
  saveCart(cart);
  window.dispatchEvent(new CustomEvent('cart:change'));
  return cart;
}
function removeLine(itemId){
  const cart = getCart().filter(l => l.itemId !== itemId);
  saveCart(cart);
  window.dispatchEvent(new CustomEvent('cart:change'));
  return cart;
}
function clearGameLines(gameId){
  const cart = getCart().filter(l => l.gameId !== gameId);
  saveCart(cart);
  window.dispatchEvent(new CustomEvent('cart:change'));
  return cart;
}
function cartCount(){
  return getCart().reduce((n, l) => n + (l.qty || 1), 0);
}
function cartLines(){
  return getCart().map(l => {
    const item = getItem(l.itemId);
    const game = getGame(l.gameId);
    if(!item || !game) return null;
    return { line:l, item, game, qty:l.qty, total:item.price * l.qty };
  }).filter(Boolean);
}
function cartGroups(){
  const byGame = new Map();
  cartLines().forEach(row => {
    if(!byGame.has(row.game.id)) byGame.set(row.game.id, { game:row.game, rows:[], total:0, count:0 });
    const g = byGame.get(row.game.id);
    g.rows.push(row);
    g.total += row.total;
    g.count += row.qty;
  });
  return Array.from(byGame.values());
}

/* ---------- money helpers ---------- */
function isMember(user){ return !!(user && user.member); }
function unitPrice(item, user){
  const p = item.price;
  return isMember(user) ? Math.round(p * 0.95) : p;
}
function memberSaving(item, user){
  return isMember(user) ? (item.price - unitPrice(item, user)) : 0;
}
function pointsFor(amount){ return Math.floor(amount / POINTS_PER_PESO); }
function voucherAvailable(user){
  if(!isMember(user)) return false;
  const month = new Date().toISOString().slice(0, 7);
  return user.voucherUsed !== month;
}
function useVoucher(user){
  if(!voucherAvailable(user)) return false;
  user.voucherUsed = new Date().toISOString().slice(0, 7);
  refreshUser(user);
  return true;
}

/* ---------- orders ---------- */
function makeOrderId(){
  return 'LD-' + Math.floor(100000 + Math.random() * 899999);
}
function saveOrder(order){
  const user = currentUser();
  if(!user) return order;
  user.orders = user.orders || [];
  user.orders.unshift(order);
  user.points = (user.points || 0) + pointsFor(order.total);
  refreshUser(user);
  return order;
}

/* ---------- reviews ---------- */
function getReviews(){
  const extra = DB.read('ld_reviews', []);
  return extra.concat(REVIEW_SEED);
}
function addReview(review){
  const extra = DB.read('ld_reviews', []);
  if(extra.length && extra[0].mine) return { ok:false, message:'You already posted a review in this browser.' };
  review.mine = true;
  extra.unshift(review);
  DB.write('ld_reviews', extra);
  return { ok:true };
}

/* ---------- recently viewed ---------- */
function pushRecent(gameId){
  let list = DB.read('ld_recent', []);
  list = list.filter(id => id !== gameId);
  list.unshift(gameId);
  DB.write('ld_recent', list.slice(0, 4));
}
function getRecent(){
  return DB.read('ld_recent', []).map(getGame).filter(Boolean);
}
