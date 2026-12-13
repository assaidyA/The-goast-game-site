let rows = 6, cols = 7;
let board = [], currentPlayer = 'p1', gameOver = false, isAiThinking = false;
let scores = { p1: 0, p2: 0 };

let p1Name = localStorage.getItem('c4_p1Name') || 'Player 1';
let p2Name = localStorage.getItem('c4_p2Name') || 'Player 2';

const shapeCatalog = [{ id: 'circle', price: 0 }, { id: 'square', price: 100 }, { id: 'triangle', price: 200 }, { id: 'diamond', price: 300 }, { id: 'star', price: 400 }, { id: 'heart', price: 500 }];
const boardCatalog = [{ id: 'board-bg-blue', name: 'Classic Blue', price: 0 }, { id: 'board-bg-dark', name: 'Dark Board', price: 200 }, { id: 'board-bg-wood', name: 'Wood Board', price: 400 }, { id: 'board-bg-neon', name: 'Neon Board', price: 600 }];
const bgCatalog = [{ id: 'bg-default', name: 'Classic White', price: 0 }, { id: 'bg-dark', name: 'Dark Mode', price: 100 }, { id: 'bg-sunset', name: 'Sunset', price: 300 }, { id: 'bg-ocean', name: 'Ocean', price: 500 }, { id: 'bg-gold', name: 'Luxury Gold', price: 800 }, { id: 'bg-neon', name: 'Cyberpunk', price: 1200 }];
const colorCatalog = [{ hex: '#ef4444', price: 0, name: 'Red' }, { hex: '#3b82f6', price: 0, name: 'Blue' }, { hex: '#10b981', price: 0, name: 'Green' }, { hex: '#eab308', price: 50, name: 'Yellow' }, { hex: '#ec4899', price: 50, name: 'Pink' }, { hex: '#8b5cf6', price: 50, name: 'Purple' }, { hex: 'linear-gradient(45deg, #ffd700, #b8860b)', price: 200, name: 'Gold' }, { hex: 'linear-gradient(45deg, #e0e0e0, #808080)', price: 200, name: 'Silver' }, { hex: 'repeating-linear-gradient(45deg, #000, #000 10px, #fff 10px, #fff 20px)', price: 300, name: 'Striped' }];

let currentLang = localStorage.getItem('c4_lang') || 'en';
let coins = parseInt(localStorage.getItem('c4_coins')) || 0;
let ownedShapes = JSON.parse(localStorage.getItem('c4_ownedShapes')) || ['circle'];
let currentShape = localStorage.getItem('c4_currentShape') || 'circle';
let ownedBoards = JSON.parse(localStorage.getItem('c4_ownedBoards')) || ['board-bg-blue'];
let currentBoard = localStorage.getItem('c4_currentBoard') || 'board-bg-blue';
let ownedBGs = JSON.parse(localStorage.getItem('c4_ownedBGs')) || ['bg-default'];
let currentBG = localStorage.getItem('c4_currentBG') || 'bg-default';
let ownedColors = JSON.parse(localStorage.getItem('c4_ownedColors')) || ['#ef4444', '#3b82f6'];
let p1Color = localStorage.getItem('c4_p1Color') || '#ef4444';
let p2Color = localStorage.getItem('c4_p2Color') || '#3b82f6';
let sfxVolume = parseInt(localStorage.getItem('c4_sfxVolume')) || 50;
let bgmVolume = parseInt(localStorage.getItem('c4_bgmVolume')) || 50;

const boardEl = document.getElementById('board');
const statusEl = document.getElementById('status');

const dict = {
  en: { title: "Connect Four", shop: "Store", newGame: "New Game", turn1: "Turn", turn2: "Turn", turnComp: "Computer is thinking...", win1: "Wins! 🎉", win2: "Wins! 🎉", winComp: "Computer Wins! 🎉", draw: "It's a Draw! 🤝", tabInv: "Inventory", tabShapes: "Shapes", tabBoards: "Boards", tabBGs: "Backgrounds", tabColors: "Colors", tabSettings: "Settings", invShapes: "Your Shapes", invBoards: "Your Boards", invBGs: "Your Backgrounds", invColors: "Your Colors" },
  ar: { title: "الأربعة تربح", shop: "المتجر", newGame: "لعبة جديدة", turn1: "دور", turn2: "دور", turnComp: "الكمبيوتر يفكر...", win1: "فاز! 🎉", win2: "فاز! 🎉", winComp: "الكمبيوتر فاز! 🎉", draw: "تعادل! 🤝", tabInv: "الحقيبة", tabShapes: "أشكال", tabBoards: "لوحات", tabBGs: "خلفيات", tabColors: "ألوان", tabSettings: "إعدادات", invShapes: "أشكالك", invBoards: "لوحاتك", invBGs: "خلفياتك", invColors: "ألوانك" }
};

function applyThemes() {
  document.documentElement.style.setProperty('--p1-color', p1Color);
  document.documentElement.style.setProperty('--p2-color', p2Color);
  document.body.className = `shape-${currentShape} ${currentBG} ${currentBoard}`;
}

function updateNames() {
  p1Name = document.getElementById('p1NameInput').value || 'Player 1';
  p2Name = document.getElementById('p2NameInput').value || 'Player 2';
  localStorage.setItem('c4_p1Name', p1Name);
  localStorage.setItem('c4_p2Name', p2Name);
  updateUI();
}

function openHistory() {
  const list = document.getElementById('historyList');
  list.innerHTML = '';
  const profiles = JSON.parse(localStorage.getItem('c4_profiles')) || {};
  const keys = Object.keys(profiles);

  if (keys.length === 0) {
    list.innerHTML = '<p style="text-align:center;">No matches played yet.</p>';
  } else {
    keys.forEach(key => {
      const data = profiles[key];
      const names = key.split(' vs ');
      const div = document.createElement('div');
      div.className = 'history-item';
      div.style.cssText = "background: var(--bg-color); border: 1px solid var(--border-color); padding: 15px; margin-bottom: 15px; border-radius: 10px; text-align: right;";
      div.innerHTML = `
        <h3 style="margin-top:0; color:#3b82f6; border-bottom: 1px solid #ddd; padding-bottom: 5px;">${names[0]} VS ${names[1]}</h3>
        <p style="margin: 5px 0; font-weight: bold;">Total Matches: ${data.total}</p>
        <div style="display:flex; justify-content:space-between; margin-top:10px;">
            <div style="background:var(--p1-color); color:white; padding:5px 10px; border-radius:5px;">${names[0]}: ${data.p1Wins} Wins</div>
            <div style="background:var(--p2-color); color:white; padding:5px 10px; border-radius:5px;">${names[1]}: ${data.p2Wins} Wins</div>
        </div>
      `;
      list.appendChild(div);
    });
  }
  document.getElementById('historyModal').style.display = 'flex';
}

function closeHistory() { document.getElementById('historyModal').style.display = 'none'; }

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
let bgmInterval = null;

function playSFX(type) {
  if (sfxVolume === 0) return;
  if (audioCtx.state === 'suspended') audioCtx.resume();
  const osc = audioCtx.createOscillator(); const gain = audioCtx.createGain();
  osc.connect(gain); gain.connect(audioCtx.destination);
  if (type === 'drop') { osc.type = 'sine'; osc.frequency.setValueAtTime(400, audioCtx.currentTime); osc.frequency.exponentialRampToValueAtTime(200, audioCtx.currentTime + 0.1); gain.gain.setValueAtTime(sfxVolume / 100 * 0.3, audioCtx.currentTime); gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1); osc.start(); osc.stop(audioCtx.currentTime + 0.1); }
  else if (type === 'win') { osc.type = 'triangle'; [523.25, 659.25, 783.99, 1046.50].forEach((f, i) => { osc.frequency.setValueAtTime(f, audioCtx.currentTime + i * 0.1); }); gain.gain.setValueAtTime(sfxVolume / 100 * 0.2, audioCtx.currentTime); gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.6); osc.start(); osc.stop(audioCtx.currentTime + 0.6); }
}

function startBGM() {
  if (bgmInterval || bgmVolume === 0) return;
  const notes = [261.63, 329.63, 392.00, 523.25];
  let i = 0;
  bgmInterval = setInterval(() => {
    if (bgmVolume === 0) return;
    const osc = audioCtx.createOscillator(); const gain = audioCtx.createGain();
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.type = 'sine'; osc.frequency.value = notes[i % notes.length];
    gain.gain.setValueAtTime(bgmVolume / 100 * 0.05, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.8);
    osc.start(); osc.stop(audioCtx.currentTime + 0.8);
    i++;
  }, 1000);
}

document.body.addEventListener('click', () => {
  if (audioCtx.state === 'suspended') audioCtx.resume();
  if (!bgmInterval) startBGM();
}, { once: true });

function updateVolume(type, val) {
  if (type === 'sfx') { sfxVolume = val; document.getElementById('sfxVolVal').textContent = val; localStorage.setItem('c4_sfxVolume', val); }
  else if (type === 'bgm') { bgmVolume = val; document.getElementById('bgmVolVal').textContent = val; localStorage.setItem('c4_bgmVolume', val); }
}

function toggleLang() { currentLang = currentLang === 'en' ? 'ar' : 'en'; localStorage.setItem('c4_lang', currentLang); updateUI(); }

function renderShop() {
  document.getElementById('invShapes').innerHTML = ownedShapes.map(s => `<div class="shop-item"><div class="preview-cell shape-${s}" style="background:var(--p1-color);"></div><h3>${s}</h3><button onclick="selectItem('shape', '${s}')">Apply</button></div>`).join('');
  document.getElementById('invBoards').innerHTML = ownedBoards.map(b => `<div class="shop-item"><div class="preview-cell ${b}" style="background:var(--board-bg);"></div><h3>${b}</h3><button onclick="selectItem('board', '${b}')">Apply</button></div>`).join('');
  document.getElementById('invBGs').innerHTML = ownedBGs.map(bg => `<div class="shop-item ${bg}" style="background:var(--bg-color); color:var(--text-color);"><h3>${bg}</h3><button onclick="selectItem('bg', '${bg}')">Apply</button></div>`).join('');
  document.getElementById('invColors').innerHTML = ownedColors.map(c => `<div class="color-btn" style="background:${c}" onclick="selectItem('color', '${c}')"></div>`).join('');
  
  document.getElementById('shapeList').innerHTML = shapeCatalog.map(s => `<div class="shop-item"><div class="preview-cell shape-${s.id}" style="background:var(--p1-color);"></div><h3>${s.id}</h3><button onclick="buyItem('shape', '${s.id}', ${s.price})" ${ownedShapes.includes(s.id) ? 'disabled' : ''}>${ownedShapes.includes(s.id) ? 'Owned' : `${s.price} 🪙`}</button></div>`).join('');
  document.getElementById('boardList').innerHTML = boardCatalog.map(b => `<div class="shop-item"><div class="preview-cell ${b.id}" style="background:var(--board-bg);"></div><h3>${b.name}</h3><button onclick="buyItem('board', '${b.id}', ${b.price})" ${ownedBoards.includes(b.id) ? 'disabled' : ''}>${ownedBoards.includes(b.id) ? 'Owned' : `${b.price} 🪙`}</button></div>`).join('');
  document.getElementById('bgList').innerHTML = bgCatalog.map(bg => `<div class="shop-item ${bg.id}" style="background:var(--bg-color); color:var(--text-color);"><h3>${bg.name}</h3><button onclick="buyItem('bg', '${bg.id}', ${bg.price})" ${ownedBGs.includes(bg.id) ? 'disabled' : ''}>${ownedBGs.includes(bg.id) ? 'Owned' : `${bg.price} 🪙`}</button></div>`).join('');
  document.getElementById('colorList').innerHTML = colorCatalog.map(c => `<div class="shop-item"><div class="color-btn" style="background:${c.hex}; pointer-events:none;"></div><h3>${c.name}</h3><button onclick="buyItem('color', '${c.hex}', ${c.price})" ${ownedColors.includes(c.hex) ? 'disabled' : ''}>${ownedColors.includes(c.hex) ? 'Owned' : `${c.price} 🪙`}</button></div>`).join('');
}

function buyItem(type, id, price) {
  if (coins >= price) {
    coins -= price; localStorage.setItem('c4_coins', coins);
    if (type === 'shape' && !ownedShapes.includes(id)) { ownedShapes.push(id); localStorage.setItem('c4_ownedShapes', JSON.stringify(ownedShapes)); selectItem('shape', id); }
    else if (type === 'board' && !ownedBoards.includes(id)) { ownedBoards.push(id); localStorage.setItem('c4_ownedBoards', JSON.stringify(ownedBoards)); selectItem('board', id); }
    else if (type === 'bg' && !ownedBGs.includes(id)) { ownedBGs.push(id); localStorage.setItem('c4_ownedBGs', JSON.stringify(ownedBGs)); selectItem('bg', id); }
    else if (type === 'color' && !ownedColors.includes(id)) { ownedColors.push(id); localStorage.setItem('c4_ownedColors', JSON.stringify(ownedColors)); selectItem('color', id); }
    updateUI();
  }
}

function selectItem(type, id) {
  if (type === 'shape') { currentShape = id; localStorage.setItem('c4_currentShape', id); }
  else if (type === 'board') { currentBoard = id; localStorage.setItem('c4_currentBoard', id); }
  else if (type === 'bg') { currentBG = id; localStorage.setItem('c4_currentBG', id); }
  else if (type === 'color') { p1Color = id; localStorage.setItem('c4_p1Color', id); }
  applyThemes(); updateUI();
}

function updateUI() {
  const t = dict[currentLang];
  document.getElementById('gameTitle').textContent = t.title;
  document.getElementById('coinCount').textContent = coins;
  document.getElementById('langBtn').textContent = currentLang === 'en' ? '🌐 عربي' : '🌐 English';
  document.getElementById('tabBtnInv').textContent = t.tabInv;
  document.getElementById('tabBtnShapes').textContent = t.tabShapes;
  document.getElementById('tabBtnBoards').textContent = t.tabBoards;
  document.getElementById('tabBtnBGs').textContent = t.tabBGs;
  document.getElementById('tabBtnColors').textContent = t.tabColors;
  document.getElementById('tabBtnSettings').textContent = t.tabSettings;
  document.getElementById('lbl-inv-shapes').textContent = t.invShapes;
  document.getElementById('lbl-inv-boards').textContent = t.invBoards;
  document.getElementById('lbl-inv-bgs').textContent = t.invBGs;
  document.getElementById('lbl-inv-colors').textContent = t.invColors;
  document.getElementById('p1Label').innerHTML = `${p1Name}: <span id="redScore">${scores.p1}</span>`;
  document.getElementById('p2Label').innerHTML = `${document.getElementById('mode').value === 'ai' ? 'Computer' : p2Name}: <span id="yellowScore">${scores.p2}</span>`;
  document.getElementById('gameRoot').dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  if (!gameOver) statusEl.textContent = currentPlayer === 'p1' ? `${p1Name}'s ${t.turn1}` : (document.getElementById('mode').value === 'ai' ? t.turnComp : `${p2Name}'s ${t.turn2}`);
  applyThemes(); renderShop();
}

function openShop() { document.getElementById('shopModal').style.display = 'flex'; renderShop(); }
function closeShop() { document.getElementById('shopModal').style.display = 'none'; }
function switchTab(tabId) { document.querySelectorAll('.shop-content').forEach(el => el.classList.remove('active')); document.querySelectorAll('.tab-btn').forEach(el => el.classList.remove('active')); document.getElementById(tabId).classList.add('active'); event.target.classList.add('active'); }
function watchAd() { document.getElementById('adModal').style.display = 'flex'; let t = 5; document.getElementById('adTimer').textContent = t; let int = setInterval(() => { t--; document.getElementById('adTimer').textContent = t; if(t <= 0) { clearInterval(int); document.getElementById('adModal').style.display = 'none'; coins += 100; localStorage.setItem('c4_coins', coins); updateUI(); } }, 1000); }

function init() {
  board = Array.from({ length: rows }, () => Array(cols).fill(null));
  boardEl.innerHTML = ''; boardEl.style.gridTemplateColumns = `repeat(${cols}, 50px)`;
  gameOver = false; isAiThinking = false; currentPlayer = 'p1';
  document.getElementById('p1NameInput').value = p1Name;
  document.getElementById('p2NameInput').value = p2Name;
  applyThemes(); updateUI();
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const cell = document.createElement('div'); cell.className = 'cell'; cell.onclick = () => handlePlayerClick(c); boardEl.appendChild(cell); }
}

function resetBoard() { init(); }

function handlePlayerClick(col) {
  if (gameOver || isAiThinking) return;
  if (document.getElementById('mode').value === 'ai' && currentPlayer === 'p2') return;
  if (dropDisc(col)) { if (!gameOver && document.getElementById('mode').value === 'ai' && currentPlayer === 'p2') { isAiThinking = true; updateUI(); setTimeout(makeAiMove, 500); } }
}

function dropDisc(col) {
  for (let r = rows - 1; r >= 0; r--) {
    if (board[r][col] === null) {
      board[r][col] = currentPlayer; updateBoard(); playSFX('drop');
      if (checkWin(r, col, currentPlayer)) { 
        scores[currentPlayer]++; updateUI(); coins += 10; localStorage.setItem('c4_coins', coins); updateUI(); gameOver = true; setTimeout(() => playSFX('win'), 200); 
        
        let profiles = JSON.parse(localStorage.getItem('c4_profiles')) || {};
        const opponentName = document.getElementById('mode').value === 'ai' ? 'Computer' : p2Name;
        const matchupKey = [p1Name, opponentName].sort().join(' vs ');
        if (!profiles[matchupKey]) profiles[matchupKey] = { p1Wins: 0, p2Wins: 0, total: 0 };
        profiles[matchupKey].total++;
        if (currentPlayer === 'p1') profiles[matchupKey].p1Wins++;
        else profiles[matchupKey].p2Wins++;
        localStorage.setItem('c4_profiles', JSON.stringify(profiles));
        return true; 
      }
      if (board.flat().every(cell => cell === 'p1' || cell === 'p2')) { statusEl.textContent = dict[currentLang].draw; gameOver = true; return true; }
      currentPlayer = currentPlayer === 'p1' ? 'p2' : 'p1'; updateUI(); return true;
    }
  }
  return false;
}

function makeAiMove() { if (gameOver) return; let validCols = []; for (let c = 0; c < cols; c++) if (board[0][c] === null) validCols.push(c); let chosenCol = validCols[Math.floor(Math.random() * validCols.length)]; isAiThinking = false; dropDisc(chosenCol); }
function updateBoard() { const cells = boardEl.children; let idx = 0; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { cells[idx].className = 'cell' + (board[r][c] ? ' ' + board[r][c] : ''); idx++; } }
function checkWin(r, c, player) { const dirs = [[0,1], [1,0], [1,1], [1,-1]]; for (let [dr, dc] of dirs) { let count = 1; for (let step of [1, -1]) { let nr = r + dr * step, nc = c + dc * step; while (nr >= 0 && nr < rows && nc >= 0 && nc < cols && board[nr][nc] === player) { count++; nr += dr * step; nc += dc * step; } } if (count >= 4) return true; } return false; }

document.addEventListener('DOMContentLoaded', () => { init(); });
