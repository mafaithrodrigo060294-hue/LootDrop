/* condition sa authentication or whatnot
   Email + account name + password. Names checked as you type. */

const AuthPage = (function(){
  let mode = 'login';
  let nameOk = false;

  const PASS_RULES = [
    { key:'len', label:'8 to 10 characters', test:v => v.length >= 8 && v.length <= 10 },
    { key:'cap', label:'One capital letter', test:v => /[A-Z]/.test(v) },
    { key:'num', label:'One number', test:v => /[0-9]/.test(v) },
    { key:'sym', label:'One special character', test:v => /[^A-Za-z0-9]/.test(v) }
  ];

  function setMsg(el, text, type){
    el.textContent = text || '';
    el.className = 'msg' + (type ? ' ' + type : '');
  }

  function safeNext(){
    const n = new URLSearchParams(location.search).get('next') || '';
    return /^[a-z0-9-]+\.html$/i.test(n) ? n : 'index.html';
  }

  function setMode(next){
    mode = next;
    document.querySelectorAll('.tab').forEach(t => t.classList.toggle('on', t.dataset.mode === mode));
    document.getElementById('signupForm').hidden = mode !== 'signup';
    document.getElementById('loginForm').hidden = mode !== 'login';
    document.getElementById('authTitle').textContent = mode === 'signup' ? 'Create your account' : 'Welcome back';
    document.getElementById('authSub').textContent = mode === 'signup'
      ? 'One account for every game. It takes about a minute.'
      : 'Log in to check out, see your orders and use member perks.';
  }

  function passwordState(v){
    return PASS_RULES.map(r => ({ label:r.label, ok:r.test(v) }));
  }

  function paintPassword(v){
    const list = document.getElementById('passChecks');
    const state = passwordState(v);
    list.innerHTML = state.map(s => '<li class="' + (s.ok ? 'pass' : '') + '">' + s.label + '</li>').join('');
    const all = state.every(s => s.ok);
    const msg = document.getElementById('passMsg');
    if(!v){ setMsg(msg, ''); return all; }
    if(all) setMsg(msg, 'Password looks good.', 'ok');
    else setMsg(msg, 'Needs 8–10 characters, one capital, one number and one special character.', 'err');
    return all;
  }

  function checkName(value, done){
    const msg = document.getElementById('nameMsg');
    const v = value.trim();
    if(!v){ setMsg(msg, ''); nameOk = false; return; }
    if(!/^[A-Za-z0-9_]{3,16}$/.test(v)){
      nameOk = false;
      setMsg(msg, 'Use 3–16 letters, numbers or underscores.', 'err');
      return;
    }
    setMsg(msg, 'Checking availability…');
    setTimeout(() => {
      const taken = takenNames().includes(v.toLowerCase());
      nameOk = !taken;
      if(taken) setMsg(msg, 'That account name is taken. Try another.', 'err');
      else setMsg(msg, 'Name is available.', 'ok');
      done && done();
    }, 320);
  }

  function init(){
    const p = new URLSearchParams(location.search);
    if(p.get('mode') === 'signup') setMode('signup');
    else setMode('login');

    document.querySelectorAll('.tab').forEach(t => t.addEventListener('click', () => {
      setMode(t.dataset.mode);
      Sound.play('click');
      if(location.search.indexOf('mode=') > -1){
        const u = new URL(location.href);
        u.searchParams.set('mode', t.dataset.mode);
        history.replaceState(null, '', u);
      }
    }));

    /* sign up */
    const suName = document.getElementById('suName');
    let nameTimer;
    suName.addEventListener('input', () => {
      clearTimeout(nameTimer);
      nameOk = false;
      nameTimer = setTimeout(() => checkName(suName.value), 600);
    });
    const suPass = document.getElementById('suPass');
    suPass.addEventListener('input', () => paintPassword(suPass.value));
    paintPassword('');

    document.getElementById('signupForm').addEventListener('submit', e => {
      e.preventDefault();
      const email = document.getElementById('suEmail').value.trim();
      const name = suName.value.trim();
      const pass = suPass.value;
      const pass2 = document.getElementById('suPass2').value;
      const msg = document.getElementById('suMsg');

      if(!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email)){
        setMsg(msg, 'Enter a valid email address, like you@example.com.', 'err');
        Sound.play('error'); return;
      }
      if(!/^[A-Za-z0-9_]{3,16}$/.test(name)){
        setMsg(msg, 'Account name needs 3–16 letters, numbers or underscores.', 'err');
        Sound.play('error'); return;
      }
      if(takenNames().includes(name.toLowerCase())){
        setMsg(msg, 'That account name is taken.', 'err');
        Sound.play('error'); return;
      }
      if(!passwordState(pass).every(r => r.ok)){
        setMsg(msg, 'Password does not meet the rules yet. Check the list below the field.', 'err');
        Sound.play('error'); return;
      }
      if(pass !== pass2){
        setMsg(msg, 'The two passwords do not match.', 'err');
        Sound.play('error'); return;
      }
      const res = signupUser(name, email, pass);
      if(!res.ok){ setMsg(msg, res.message, 'err'); Sound.play('error'); return; }
      Sound.play('success');
      toast('Welcome to LootDrop, ' + res.user.name + '!', 'ok');
      setTimeout(() => { location.href = safeNext(); }, 700);
    });

    /* log in */
    document.getElementById('loginForm').addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('loginName').value.trim();
      const pass = document.getElementById('loginPass').value;
      const msg = document.getElementById('loginMsg');
      if(!name){ setMsg(msg, 'Enter your account name.', 'err'); Sound.play('error'); return; }
      const res = loginUser(name, pass);
      if(!res.ok){
        setMsg(msg, res.message, 'err');
        if(res.field === 'name') document.getElementById('loginName').classList.add('is-error');
        if(res.field === 'pass') document.getElementById('loginPass').classList.add('is-error');
        Sound.play('error');
        return;
      }
      Sound.play('success');
      toast('Signed in as ' + res.user.name + (res.user.member ? ' · Member' : ' · Non-member'), 'ok');
      setTimeout(() => { location.href = safeNext(); }, 650);
    });

    document.querySelectorAll('.demo-fill').forEach(b => b.addEventListener('click', () => {
      const u = b.dataset.user;
      document.getElementById('loginName').value = u;
      document.getElementById('loginPass').value = b.dataset.pass;
      setMode('login');
      Sound.play('click');
      toast('Demo details filled. Press Log in.', 'ok');
    }));
  }

  document.addEventListener('DOMContentLoaded', init);
  return { init };
})();
