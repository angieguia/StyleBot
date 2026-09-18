// ════════════════════════════════════════════
// CLOSET
// ════════════════════════════════════════════
const closet = {tops:[], bottoms:[], shoes:[]};
const idx    = {tops:0,  bottoms:0,  shoes:0};

async function handleUpload(event, cat) {
  const file = event.target.files[0]; if (!file) return;
  const reader = new FileReader();
  reader.onloadend = async () => {
    const dataUrl = reader.result;
    closet[cat].push(dataUrl);
    idx[cat] = closet[cat].length - 1;
    updateUI(cat);
    const user = getCurrentUser();
    if (user) {
      const newIndex = closet[cat].length - 1;
      await saveImage(user, cat, newIndex, dataUrl);
      await saveCount(user, cat, closet[cat].length);
    }
  };
  reader.readAsDataURL(file);
}

function cycleItem(cat, dir) {
  if (!closet[cat].length) return;
  idx[cat] = (idx[cat] + dir + closet[cat].length) % closet[cat].length;
  updateUI(cat);
}

function handleRandomize() {
  const btn = document.getElementById('randomize-btn');
  if (!btn.classList.contains('active')) return;
  ['tops','bottoms','shoes'].forEach(cat => {
    if (closet[cat].length > 1) {
      let ni; do { ni = Math.floor(Math.random() * closet[cat].length); } while (ni === idx[cat]);
      idx[cat] = ni;
    }
    updateUI(cat);
  });
}

function updateUI(cat) {
  document.getElementById('count-' + cat).textContent = closet[cat].length;
  if (closet[cat].length > 0) {
    document.getElementById('display-' + cat).innerHTML = `
      <img src="${closet[cat][idx[cat]]}" alt="${cat}">
      <button class="delete-btn" onclick="deleteItem('${cat}')" title="Delete">✕</button>`;
  } else {
    document.getElementById('display-' + cat).innerHTML = `<span>NO ${cat.toUpperCase()}</span>`;
  }
  const ready = closet.tops.length && closet.bottoms.length && closet.shoes.length;
  document.getElementById('analyze-btn').classList.toggle('active', !!ready);
  document.getElementById('randomize-btn').classList.toggle('active', !!ready);
}

async function deleteItem(cat) {
  if (!closet[cat].length) return;
  const user = getCurrentUser();
  const delIdx = idx[cat];
  closet[cat].splice(delIdx, 1);
  idx[cat] = Math.max(0, Math.min(delIdx, closet[cat].length - 1));
  updateUI(cat);
  if (user) {
    await deleteImage(user, cat, delIdx);
  }
}

function closeResult() {
  document.getElementById('app-inner').classList.remove('split');
}
