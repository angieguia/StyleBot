// ════════════════════════════════════════════
// USER AUTH (credentials in IndexedDB too)
//
// NOTE: passwords are base64-encoded (not hashed/salted) and stored
// in the browser's IndexedDB. This is fine for a local demo but is
// NOT secure authentication — do not reuse this pattern for anything
// that holds real user data. See README for details.
// ════════════════════════════════════════════
function getCurrentUser() { return sessionStorage.getItem('sb_user'); }
function setCurrentUser(u) { sessionStorage.setItem('sb_user', u); }
function clearCurrentUser() { sessionStorage.removeItem('sb_user'); }

async function getUsers() {
  return (await dbGet('users', '__all__')) || {};
}
async function saveUsers(u) {
  await dbPut('users', '__all__', u);
}

// ── AUTH UI ──
let authMode = 'login';
function switchTab(mode) {
  authMode = mode;
  document.querySelectorAll('.auth-tab').forEach((t, i) => {
    t.classList.toggle('active', (i===0&&mode==='login')||(i===1&&mode==='signup'));
  });
  document.getElementById('auth-submit').textContent = mode==='login' ? 'Sign In' : 'Create Account';
  document.getElementById('auth-msg').textContent = '';
  document.getElementById('auth-msg').className = 'auth-msg';
}
function setAuthMsg(msg, type='error') {
  const el = document.getElementById('auth-msg');
  el.textContent = msg; el.className = 'auth-msg ' + type;
}

async function handleAuth() {
  const username = document.getElementById('auth-username').value.trim();
  const password = document.getElementById('auth-password').value;
  if (!username || !password) { setAuthMsg('Please fill in both fields.'); return; }
  const users = await getUsers();
  if (authMode === 'signup') {
    if (users[username]) { setAuthMsg('Username already taken.'); return; }
    if (password.length < 4) { setAuthMsg('Password must be at least 4 characters.'); return; }
    users[username] = btoa(password);
    await saveUsers(users);
    setAuthMsg('Account created! Signing you in…', 'success');
    setTimeout(() => loginUser(username), 800);
  } else {
    if (!users[username] || users[username] !== btoa(password)) {
      setAuthMsg('Invalid username or password.'); return;
    }
    loginUser(username);
  }
}

async function loginUser(username) {
  setCurrentUser(username);
  document.getElementById('username-display').textContent = username;

  // Load images from IndexedDB
  const [tops, bottoms, shoes] = await Promise.all([
    loadImages(username, 'tops'),
    loadImages(username, 'bottoms'),
    loadImages(username, 'shoes'),
  ]);
  closet.tops = tops;
  closet.bottoms = bottoms;
  closet.shoes = shoes;
  idx.tops = 0; idx.bottoms = 0; idx.shoes = 0;

  // Fade out auth screen
  const authEl = document.getElementById('auth-screen');
  authEl.style.transition = 'opacity 0.5s ease';
  authEl.style.opacity = '0';

  setTimeout(() => {
    authEl.style.display = 'none';
    // Run bubble animation, THEN fade in app
    runBubbleIntro(() => {
      const appEl = document.getElementById('app');
      appEl.style.display = 'block';
      // Small rAF delay to let display:block paint before opacity transition
      requestAnimationFrame(() => requestAnimationFrame(() => {
        appEl.classList.add('show');
        ['tops','bottoms','shoes'].forEach(cat => updateUI(cat));
        resizeOcean();
      }));
    });
  }, 550);
}

function handleLogout() {
  clearCurrentUser();
  closet.tops = []; closet.bottoms = []; closet.shoes = [];
  idx.tops = 0; idx.bottoms = 0; idx.shoes = 0;
  document.getElementById('app-inner').classList.remove('split');
  const appEl = document.getElementById('app');
  appEl.classList.remove('show');
  // Wait for fade-out, then hide
  setTimeout(() => { appEl.style.display = 'none'; }, 1000);
  const authEl = document.getElementById('auth-screen');
  authEl.style.display = 'flex';
  authEl.style.opacity = '0';
  authEl.style.transition = 'none';
  document.getElementById('auth-username').value = '';
  document.getElementById('auth-password').value = '';
  setAuthMsg(''); switchTab('login');
  requestAnimationFrame(() => {
    authEl.style.transition = 'opacity 0.7s ease';
    authEl.style.opacity = '1';
  });
}
