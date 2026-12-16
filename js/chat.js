/* Custommer service bot. very little knowledge only no AI behind it
   A scripted assistant. It knows this site, not the world. 
   you can add words for bot to recognize also pwede magwrite inyo kaugalingon command. add lang sa rules*/

const ChatBot = (function(){
  const RULES = [
    { k:['hi','hello','hey','yo','good morning','good evening','kumusta'], a:'Hello! I am Dottie, the LootDrop helper. I can explain delivery, payments, membership and how to use the site. What do you need?' },
    { k:['how long','delivery','deliver','how fast','when will i get','instant','waiting'], a:'Most top-ups land in 1 to 5 minutes after you press “I have paid”. Peak hours can take up to 30 minutes. If an hour passes, message us with your order ID and we will chase it.' },
    { k:['bank','gcash','maya','grab','bpi','bdo','unionbank','payment method','pay with'], a:'We take GCash, Maya, GrabPay, BPI, BDO and UnionBank. At checkout you pick one, then a personal QR code appears. Scan it in your bank app and confirm the amount.' },
    { k:['qr','code','scan','expired'], a:'Every QR is generated for that one payment and expires after 90 seconds. If it expires, close the payment step and start it again. Never send money to a QR from a chat or an email.' },
    { k:['refund','money back','cancel','wrong item','did not arrive'], a:'If the item did not arrive, keep your receipt and message us within 24 hours. We check the order ID and the in-game account name, then refund or resend. Wrong in-game names are the main cause, so please double-check before you pay.' },
    { k:['membership','member','plus','join','annual','1000','fee'], a:'LootDrop Plus costs ₱1,000 a year. You get 5% off every item, a ₱100 voucher each month and loyalty points. Join from the Membership page. Payment works the same as checkout, without a game account name.' },
    { k:['point','loyalty',' redeem','reward'], a:'You earn 1 point for every ₱20 paid. 100 points is worth ₱50 off. Redeem points at checkout in the order summary box, or check your balance on your profile.' },
    { k:['voucher','coupon','promo','code'], a:'Members get a ₱100 voucher every month. It shows as a checkbox in the order summary at checkout. One voucher per month, and it cannot be stacked with another voucher.' },
    { k:['discount','sale','5%','percent'], a:'Members get an automatic 5% off every item, before points and vouchers. Non-members still get the sale prices on the Deals page.' },
    { k:['order','track','status','history','receipt'], a:'Your orders are in your profile, newest first. Each one shows the order ID, the game, the in-game name and the amount. Keep the order ID for any support question.' },
    { k:['account name','in-game','ign','username','where do i put'], a:'The field at checkout is your name inside the game, not your LootDrop login. For Valorant that is your Riot ID. For Genshin it is your UID. Check the game page if you are unsure.' },
    { k:['wrong name','typo','wrong account'], a:'If you typed a wrong in-game name, contact us right away with the order ID. We can resend to the right name only if the coins have not landed yet.' },
    { k:['safe','scam','trust','legit'], a:'We never ask for your game password or a one-time code. Only your in-game public name, and only at checkout. Payments go through your own bank app.' },
    { k:['search','filter','genre','find','looking for'], a:'On the Games page you can search a game or an item name, then pick up to three genres and tags like Skins, Limited Edition or Discount. The results update as you type.' },
    { k:['skin','cosmetic','outfit'], a:'Skins are under each game’s page in the “Skins and cosmetics” section. Some are limited edition, and a few are out of season returns.' },
    { k:['limited','out of season','vault','retired'], a:'Limited edition items leave the store when their event ends. Out of season items are older pieces we can still source. Both are marked with a tag on the item card.' },
    { k:['cart','add','remove','save for later','quantity'], a:'Your cart groups items by game, and you can search inside it. Checkout goes one game at a time, so each game gets its own in-game name and its own payment.' },
    { k:['checkout','pay now','transaction'], a:'Checkout needs an account. You sign in, then pay one game group at a time. Each step asks for the in-game name, a bank, then shows a QR.' },
    { k:['login','log in','sign in','account'], a:'Log in with your account name and password. If you are not signed in at checkout, we send you to the login page and bring you back after.' },
    { k:['sign up','signup','register','create account'], a:'Sign up with an email, an account name and a password. The name check runs while you type, and the password needs 8–10 characters, one capital, one number and one special character.' },
    { k:['password','forgot','reset'], a:'Passwords are 8 to 10 characters with at least one capital, one number and one special character. A reset link is not built in this demo, so use your saved password.' },
    { k:['email','support','human','agent','person','contact'], a:'You can reach a person at hello@lootdrop.ph. Include your order ID and the game name. We reply within one working day.' },
    { k:['review','rating','feedback'], a:'The Reviews page shows what other players say. You can add your own with a star rating and a short note. One review per browser in this demo.' },
    { k:['about','who are you','company','team'], a:'LootDrop is a student project for a web development class. The catalog and prices are made up, and no real payment is taken.' },
    { k:['install','download','where to buy','platform'], a:'Each game page lists where to install it: the official site, Steam, Google Play or the App Store. Those links open the real stores.' },
    { k:['price','how much','cost','peso','php'], a:'All prices are in Philippine pesos. Game pages show the lowest price, and member prices are 5% lower again.' },
    { k:['cancel order'], a:'Orders start at once, so cancelling is not possible after payment. Before you pay, you can still clear the cart or remove a group.' },
    { k:['thank','thanks','salamat','ty'], a:'You are welcome. If anything else comes up, I am here.' },
    { k:['bye','goodbye','see you'], a:'Goodbye, and good luck with your pulls. Your cart will be here when you return.' }
  ];

  const CHIPS = ['How do I pay?', 'Delivery time', 'Membership price', 'I did not get my item', 'Talk to a human'];
  const email = 'hello@lootdrop.ph';
  let started = false;

  function answer(text){
    const t = text.toLowerCase();
    if(t.includes('human') || t.includes('agent') || t.includes('person'))
      return 'A person can help at ' + email + '. Add your order ID so we can find the payment right away.';
    let best = null, score = 0;
    RULES.forEach(r => {
      let s = 0;
      r.k.forEach(k => { if(t.includes(k)) s += k.length; });
      if(s > score){ score = s; best = r; }
    });
    if(best && score > 0) return best.a;
    return 'I did not catch that. I can help with delivery, payments, QR codes, membership, points, orders, cart, login and reviews. Try the buttons below, or email ' + email + '.';
  }

  function bubble(text, who){
    const b = document.createElement('div');
    b.className = 'msg-bubble ' + (who === 'user' ? 'msg-user' : 'msg-bot');
    b.textContent = text;
    document.getElementById('chatBody').appendChild(b);
    const body = document.getElementById('chatBody');
    body.scrollTop = body.scrollHeight;
    return b;
  }

  function showChips(list){
    const wrap = document.getElementById('chatChips');
    wrap.innerHTML = (list || CHIPS).map(c => '<button class="chat-chip">' + App.esc(c) + '</button>').join('');
  }

  function reply(text){
    const body = document.getElementById('chatBody');
    const typing = document.createElement('div');
    typing.className = 'typing';
    typing.innerHTML = '<i></i><i></i><i></i>';
    body.appendChild(typing);
    body.scrollTop = body.scrollHeight;
    setTimeout(() => {
      typing.remove();
      bubble(answer(text), 'bot');
      Sound.play('chat');
    }, 520 + Math.random() * 500);
  }

  function send(text){
    const v = (text || '').trim();
    if(!v) return;
    bubble(v, 'user');
    Sound.play('click');
    document.getElementById('chatInput').value = '';
    reply(v);
  }

  function open(){
    const panel = document.getElementById('chatPanel');
    panel.classList.add('open');
    Sound.play('open');
    if(!started){
      started = true;
      bubble('Hi! I am Dottie. Ask me about delivery, payments, membership or your order.', 'bot');
      showChips();
    }
    setTimeout(() => document.getElementById('chatInput').focus(), 320);
  }
  function close(){ document.getElementById('chatPanel').classList.remove('open'); }

  function init(){
    document.querySelectorAll('[data-open-chat]').forEach(b => b.addEventListener('click', open));
    document.querySelectorAll('[data-close-chat]').forEach(b => b.addEventListener('click', close));
    document.getElementById('chatForm').addEventListener('submit', e => {
      e.preventDefault();
      send(document.getElementById('chatInput').value);
    });
    document.getElementById('chatChips').addEventListener('click', e => {
      const c = e.target.closest('.chat-chip');
      if(c) send(c.textContent);
    });
  }

  document.addEventListener('DOMContentLoaded', init);
  return { open, close, answer, send };
})();
