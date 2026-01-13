let currentUser = null;
let board = Array(9).fill(null);
let mySymbol = 'X';
let currentTurn = 'X';
let gameActive = false;
let difficulty = 'medium';
let gameSpeed = localStorage.getItem('gameSpeed') || 'normal';
// Note: currentLanguage is declared in i18n.js, not here
let timerInterval = null;

const WIN_SCHEMES = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

const SPEED_CONFIG = {
    slow: 1500,
    normal: 800,
    fast: 400,
    extreme: 100
};

// Helper function for translations
function t(key) {
    return (typeof translations !== 'undefined' && translations[currentLanguage]?.[key]) || key;
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') showSection('mode-section');
    if (e.key === 'r' || e.key === 'R') resetGame();
    if (e.key === 'm' || e.key === 'M') soundManager.toggleEffects();
    if (e.key >= '1' && e.key <= '9' && gameActive) cellClick(parseInt(e.key) - 1);
});

// --- Authentication (FIXED & WORKING) ---
async function login() {
    console.log('🔐 Login attempt...');
    
    const nameEl = document.getElementById('user-name');
    const emailEl = document.getElementById('user-email');
    
    if (!nameEl || !emailEl) {
        alert('❌ Form not found!');
        return;
    }
    
    const name = nameEl.value.trim();
    const email = emailEl.value.trim();
    
    if (!name || !email) {
        alert('Please enter name and email!');
        return;
    }
    
    try {
        const res = await fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, name })
        });
        
        if (!res.ok) {
            alert('Login error: ' + res.status);
            return;
        }
        
        const data = await res.json();
        console.log('✅ Login success:', data);
        
        currentUser = {
            _id: data._id,
            name: data.name,
            email: data.email,
            score: data.score || 0,
            role: data.role || 'user',
            banned: data.banned || false
        };
        
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        // Clear form
        nameEl.value = '';
        emailEl.value = '';
        
        // Update UI
        soundManager.playEffect('notification');
        setupAuthUI();
        
        // Show game mode - HIDE auth, SHOW game selection
        const authSec = document.getElementById('auth-section');
        const gameSelSec = document.getElementById('game-selection-section');
        
        if (authSec) {
            authSec.classList.add('hidden');
        }
        if (gameSelSec) {
            gameSelSec.classList.remove('hidden');
        }
        
        console.log('✅ Sections updated - Game selection shown');
        
    } catch (err) {
        console.error('Login error:', err);
        alert('Error: ' + err.message);
    }
}

async function register() {
    console.log('📝 Register attempt...');
    
    const nameEl = document.getElementById('register-name');
    const emailEl = document.getElementById('register-email');
    
    if (!nameEl || !emailEl) {
        alert('❌ Register form not found!');
        return;
    }
    
    const name = nameEl.value.trim();
    const email = emailEl.value.trim();
    
    if (!name || !email) {
        alert('Please fill all fields!');
        return;
    }
    
    if (!email.includes('@')) {
        alert('Invalid email!');
        return;
    }
    
    try {
        const res = await fetch('/api/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, name })
        });
        
        if (!res.ok) {
            const err = await res.json();
            alert('Error: ' + (err.error || res.status));
            return;
        }
        
        const data = await res.json();
        console.log('✅ Register success:', data);
        
        alert('✅ Account created! Now login.');
        switchAuthTab('login');
        
        // Populate login form
        const loginName = document.getElementById('user-name');
        const loginEmail = document.getElementById('user-email');
        if (loginName) loginName.value = name;
        if (loginEmail) loginEmail.value = email;
        
    } catch (err) {
        console.error('Register error:', err);
        alert('Error: ' + err.message);
    }
}

function handleGoogleLogin() {
    soundManager.playEffect('click');
    alert("🔜 Google Auth coming soon! For now, please use email login.");
}

function setupAuthUI() {
    // Update user info in navbar
    const userInfoEl = document.getElementById('user-info');
    if (userInfoEl) {
        userInfoEl.textContent = currentUser.name;
    }
    
    // Update profile name if it exists
    const profileNameEl = document.getElementById('profile-name');
    if (profileNameEl) {
        profileNameEl.textContent = currentUser.name;
    }
    
    // Show profile and logout links if they exist
    const profileLink = document.getElementById('profile-link');
    if (profileLink) {
        profileLink.style.display = 'block';
    }
    
    const logoutLink = document.getElementById('logout-link');
    if (logoutLink) {
        logoutLink.style.display = 'block';
    }

    // Add admin button if user is admin
    if (currentUser.role === 'admin') {
        const adminContainer = document.getElementById('admin-btn-container');
        if (adminContainer) {
            const adminBtn = document.createElement('button');
            adminBtn.className = 'btn-secondary-neon mt-4';
            adminBtn.style.width = '100%';
            adminBtn.innerHTML = '<i class="fas fa-lock"></i> Admin Dashboard';
            adminBtn.onclick = showAdminPanel;
            adminContainer.innerHTML = '';
            adminContainer.appendChild(adminBtn);
        }
    }
    
    console.log('✅ UI Setup Complete:', currentUser.name);
}

function showAdminPanel() {
    if (currentUser && currentUser.role === 'admin') {
        soundManager.playEffect('click');
        showSection('admin-section');
        loadAdminData();
    }
}

function switchAuthTab(tab) {
    soundManager.playEffect('click');
    document.getElementById('login-form').classList.toggle('hidden', tab !== 'login');
    document.getElementById('register-form').classList.toggle('hidden', tab !== 'register');
    document.querySelectorAll('.tab-button').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}

// Navigation - Simplified version
function showSection(id) {
    soundManager.playEffect('click');
    document.querySelectorAll('.section').forEach(s => s.classList.add('hidden'));
    const section = document.getElementById(id);
    if (section) section.classList.remove('hidden');
}

function logout() {
    soundManager.playEffect('click');
    currentUser = null;
    localStorage.removeItem('currentUser');
    
    // Clear user info
    const userInfoEl = document.getElementById('user-info');
    if (userInfoEl) {
        userInfoEl.textContent = '';
    }
    
    // Clear inputs
    const nameInput = document.getElementById('user-name');
    if (nameInput) nameInput.value = '';
    
    const emailInput = document.getElementById('user-email');
    if (emailInput) emailInput.value = '';
    
    // Hide admin button
    const adminContainer = document.getElementById('admin-btn-container');
    if (adminContainer) {
        adminContainer.innerHTML = '';
    }
    
    // Go back to auth section
    showSection('auth-section');
    resetGame();
    console.log('✅ Logged out');
}

// --- Sound Settings ---
function toggleSoundEffects() {
    soundManager.toggleEffects();
    const el = document.getElementById('enable-effects');
    if (el) el.checked = soundManager.settings.enableEffects;
}

function toggleBackgroundMusic() {
    soundManager.toggleMusic();
    const el = document.getElementById('enable-music');
    if (el) el.checked = soundManager.settings.enableMusic;
}

function updateMasterVolume() {
    const volumeEl = document.getElementById('master-volume');
    if (!volumeEl) return;
    const value = volumeEl.value;
    const displayEl = document.getElementById('master-volume-display');
    if (displayEl) displayEl.textContent = value;
    soundManager.setMasterVolume(value);
}

function updateEffectsVolume() {
    const volumeEl = document.getElementById('effects-volume');
    if (!volumeEl) return;
    const value = volumeEl.value;
    const displayEl = document.getElementById('effects-volume-display');
    if (displayEl) displayEl.textContent = value;
    soundManager.setEffectsVolume(value);
}

function updateMusicVolume() {
    const volumeEl = document.getElementById('music-volume');
    if (!volumeEl) return;
    const value = volumeEl.value;
    const displayEl = document.getElementById('music-volume-display');
    if (displayEl) displayEl.textContent = value;
    soundManager.setMusicVolume(value);
}

// --- Game Settings ---
function toggleAnimations() {
    const el = document.getElementById('enable-animations');
    if (!el) return;
    const enabled = el.checked;
    document.body.style.animation = enabled ? '' : 'none';
    localStorage.setItem('animations', enabled);
}

function toggleDarkMode() {
    const darkModeEl = document.getElementById('dark-mode');
    const themeIcon = document.getElementById('theme-icon');
    
    // Toggle dark mode
    const isDark = document.body.classList.toggle('light-mode');
    
    // Update icon
    if (themeIcon) {
        themeIcon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
    }
    
    // Save preference
    localStorage.setItem('darkMode', isDark ? 'off' : 'on');
    soundManager.playEffect('click');
}

function updateGameSpeed() {
    const speedEl = document.getElementById('game-speed');
    if (!speedEl) return;
    
    const speed = speedEl.value;
    gameSpeed = speed;
    const displays = { slow: 'Slow', normal: 'Normal', fast: 'Fast', extreme: 'Extreme' };
    const displayEl = document.getElementById('game-speed-display');
    if (displayEl) {
        displayEl.textContent = displays[speed];
    }
    localStorage.setItem('gameSpeed', speed);
    soundManager.playEffect('click');
}

function updateBackgroundEffect() {
    const effectEl = document.getElementById('background-effect');
    if (!effectEl) return;
    
    const effect = effectEl.value;
    localStorage.setItem('backgroundEffect', effect);
    soundManager.playEffect('click');
}

function updateTheme() {
    const theme = document.getElementById('theme').value;
    localStorage.setItem('theme', theme);
    soundManager.playEffect('click');
}

// --- Game Logic ---
function startGame(diff = 'medium') {
    difficulty = diff;
    board = Array(9).fill(null);
    gameActive = true;
    currentTurn = 'X';
    mySymbol = 'X';
    
    showSection('game-section');
    updateBoardUI();
    setStatus('Your Turn');
    soundManager.playEffect('notification');
}

function setStatus(msg) {
    const statusEl = document.getElementById('status-message') || document.getElementById('game-status');
    if (statusEl) {
        statusEl.textContent = msg;
    }
}

function makeMove(index, symbol) {
    if (index >= 0 && index < 9 && board[index] === null) {
        board[index] = symbol;
        updateBoardUI();
        
        if (checkWin(board, symbol)) {
            const result = symbol === 'X' ? '🎉 You Won!' : '😢 You Lost';
            endGame(result);
            return;
        }
        
        if (board.every(cell => cell !== null)) {
            endGame('🤝 Draw Game');
            return;
        }
        
        currentTurn = symbol === 'X' ? 'O' : 'X';
    }
}

function cellClick(index) {
    if (isLocalPvP) {
        cellClickPvP(index);
        return;
    }

    if (!gameActive || board[index]) {
        soundManager.playEffect('lose');
        return;
    }

    makeMove(index, 'X');
    soundManager.playEffect('move');

    setTimeout(() => {
        if (gameActive) {
            aiMove();
        }
    }, SPEED_CONFIG[gameSpeed] || 800);
}



function updateBoardUI() {
    document.querySelectorAll('.cell').forEach((cell, i) => {
        cell.textContent = '';
        if (board[i] === 'X') {
            const span = document.createElement('span');
            span.textContent = '✕';
            span.className = 'neon-x';
            cell.appendChild(span);
        } else if (board[i] === 'O') {
            const span = document.createElement('span');
            span.textContent = '◯';
            span.className = 'neon-o';
            cell.appendChild(span);
        }
    });
}

function startTimer() {
    clearInterval(timerInterval);
    let timeLeft = 100;
    const bar = document.getElementById('timer-bar');
    
    timerInterval = setInterval(() => {
        timeLeft -= 1;
        bar.style.width = timeLeft + '%';
        
        if (timeLeft <= 30) {
            bar.classList.add('timer-warning');
            if (timeLeft % 10 === 0) soundManager.playEffect('timer');
        } else {
            bar.classList.remove('timer-warning');
        }
        
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            if (currentTurn === mySymbol && gameActive) {
                const available = board.map((v, i) => v === null ? i : null).filter(v => v !== null);
                if (available.length > 0) cellClick(available[Math.floor(Math.random() * available.length)]);
            }
        }
    }, 100);
}

function endGame(result) {
    gameActive = false;
    clearInterval(timerInterval);
    setStatus(result);
    
    // Add score when player wins
    if (currentUser && result.includes('Victory')) {
        const points = difficulty === 'hard' ? 30 : difficulty === 'medium' ? 20 : 10;
        addScore(currentUser.name, points, currentUser.role);
        updateLeaderboard();
    }
}

function resetGame() {
    soundManager.playEffect('click');
    board = Array(9).fill(null);
    gameActive = false;
    updateBoardUI();
    setStatus('Your Turn');
    if (currentUser) {
        startGame(difficulty);
    }
}

// --- AI Logic ---
function aiMove() {
    if (!gameActive) return;

    let bestMove;
    if (difficulty === 'easy') {
        bestMove = getRandomMove();
    } else if (difficulty === 'medium') {
        bestMove = findWinOrBlock() ?? getRandomMove();
    } else {
        bestMove = minimax(board, 'O').index;
    }

    if (bestMove !== undefined) {
        makeMove(bestMove, 'O');
        soundManager.playEffect('move');
    }
}

function getRandomMove() {
    const empty = board.map((v, i) => v === null ? i : null).filter(v => v !== null);
    return empty[Math.floor(Math.random() * empty.length)];
}

function findWinOrBlock() {
    for (let i = 0; i < 9; i++) {
        if (board[i]) continue;
        
        board[i] = 'O';
        if (checkWin(board, 'O')) {
            board[i] = null;
            return i;
        }
        board[i] = null;

        board[i] = 'X';
        if (checkWin(board, 'X')) {
            board[i] = null;
            return i;
        }
        board[i] = null;
    }
    return null;
}

function minimax(newBoard, player) {
    const availSpots = newBoard.map((v, i) => v === null ? i : null).filter(v => v !== null);

    if (checkWin(newBoard, 'X')) return { score: -10 };
    if (checkWin(newBoard, 'O')) return { score: 10 };
    if (availSpots.length === 0) return { score: 0 };

    const moves = [];
    for (let i = 0; i < availSpots.length; i++) {
        let move = {};
        move.index = availSpots[i];
        newBoard[availSpots[i]] = player;

        if (player === 'O') {
            move.score = minimax(newBoard, 'X').score;
        } else {
            move.score = minimax(newBoard, 'O').score;
        }

        newBoard[availSpots[i]] = null;
        moves.push(move);
    }

    let bestMove;
    if (player === 'O') {
        let bestScore = -10000;
        for (let i = 0; i < moves.length; i++) {
            if (moves[i].score > bestScore) {
                bestScore = moves[i].score;
                bestMove = i;
            }
        }
    } else {
        let bestScore = 10000;
        for (let i = 0; i < moves.length; i++) {
            if (moves[i].score < bestScore) {
                bestScore = moves[i].score;
                bestMove = i;
            }
        }
    }
    return moves[bestMove];
}

function checkWin(b, p) {
    return WIN_SCHEMES.some(s => s.every(i => b[i] === p));
}

// --- Admin Panel ---
async function loadAdminData() {
    try {
        const res = await fetch('/api/admin/users', {
            headers: { 'admin-email': currentUser.email }
        });
        const users = await res.json();
        
        const tbody = document.getElementById('users-list');
        tbody.innerHTML = '';
        users.forEach(u => {
            const statusBadge = u.banned 
                ? '<span class="badge-status badge-banned"><i class="fas fa-ban"></i> BANNED</span>' 
                : '<span class="badge-status badge-active"><i class="fas fa-check-circle"></i> ACTIVE</span>';
            
            tbody.innerHTML += `
                <div class="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg mb-2">
                    <div class="text-left flex-1">
                        <p class="font-semibold text-white">${u.name}</p>
                        <p class="text-xs text-slate-400">${u.email}</p>
                    </div>
                    <div class="flex items-center gap-3">
                        ${statusBadge}
                        <span class="badge-custom" style="margin: 0;">${u.role.toUpperCase()}</span>
                        ${u.email !== currentUser.email ? 
                            `<button onclick="toggleBan('${u.email}')" class="btn-neon btn-sm" style="padding: 8px 12px;"><i class="fas fa-lock"></i> Ban</button>` : 
                            '<span class="text-xs italic text-slate-400">(You)</span>'}
                    </div>
                </div>
            `;
        });

        document.getElementById('stats-users').textContent = users.length;
        document.getElementById('stats-banned').textContent = users.filter(u => u.banned).length;
    } catch (err) {
        console.error('Error loading admin data:', err);
    }
}

async function toggleBan(targetEmail) {
    soundManager.playEffect('click');
    try {
        await fetch('/api/admin/toggle-ban', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ adminEmail: currentUser.email, targetEmail })
        });
        loadAdminData();
    } catch (err) {
        console.error('Error toggling ban:', err);
    }
}

// Load game settings on startup
document.addEventListener('DOMContentLoaded', () => {
    const savedSpeed = localStorage.getItem('gameSpeed') || 'normal';
    gameSpeed = savedSpeed;

    // Theme toggle
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('light-mode');
            const isDark = !document.body.classList.contains('light-mode');
            localStorage.setItem('theme-mode', isDark ? 'dark' : 'light');
            themeToggle.textContent = isDark ? '🌙' : '☀️';
        });

        // Load saved theme
        if (localStorage.getItem('theme-mode') === 'light') {
            document.body.classList.add('light-mode');
            themeToggle.textContent = '☀️';
        }
    }

    // Language selector
    const langSelector = document.getElementById('language-selector');
    if (langSelector) {
        langSelector.addEventListener('change', (e) => {
            if (typeof setLanguage === 'function') {
                setLanguage(e.target.value);
            }
        });
    }

    console.log('🎮 MehdiGame initialized - Dark Mode + Multi-Language enabled');
});

// ===== PROFILE MANAGEMENT =====
function updateProfileImage(input) {
    if (input.files && input.files[0]) {
        const reader = new FileReader();
        reader.onload = function(e) {
            localStorage.setItem('profileImage', e.target.result);
            soundManager.playEffect('click');
        };
        reader.readAsDataURL(input.files[0]);
    }
}

function saveProfile() {
    const username = document.getElementById('profile-username').value;
    const role = document.getElementById('profile-role').value;
    
    if (!username) {
        alert('Please enter a username');
        return;
    }

    if (currentUser) {
        currentUser.name = username;
        currentUser.role = role;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        document.getElementById('user-info').textContent = `${username} [${role}]`;
        soundManager.playEffect('win');
        alert('Profile updated!');
    }
}

function changeLanguagePreference(lang) {
    setLanguage(lang);
    if (currentUser) {
        currentUser.language = lang;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
    }
}

function loadProfile() {
    if (currentUser) {
        const username = document.getElementById('profile-username');
        const email = document.getElementById('profile-email');
        if (username) username.value = currentUser.name || '';
        if (email) email.value = currentUser.email || '';
    }
}

// ===== LOCAL PvP GAME =====
let isLocalPvP = false;
let pvpScores = { player1: 0, player2: 0 };

function startLocalPvP() {
    isLocalPvP = true;
    mySymbol = 'X';
    currentTurn = 'X';
    board = Array(9).fill(null);
    gameActive = true;
    soundManager.playEffect('move');
    showSection('game-section');
    setStatus('🔴 Player 1 (X) - Your Turn');
}

function cellClickPvP(index) {
    if (!gameActive || board[index]) {
        soundManager.playEffect('lose');
        return;
    }

    board[index] = currentTurn;
    soundManager.playEffect('move');
    updateBoardUI();

    if (checkWin(currentTurn)) {
        soundManager.playEffect('win');
        if (currentTurn === 'X') pvpScores.player1++;
        else pvpScores.player2++;
        setStatus(`${currentTurn} Won! Score - P1: ${pvpScores.player1} | P2: ${pvpScores.player2}`);
        gameActive = false;
        updateLeaderboard();
        return;
    }

    if (board.every(cell => cell)) {
        soundManager.playEffect('draw');
        setStatus(`🤝 Draw! Score - P1: ${pvpScores.player1} | P2: ${pvpScores.player2}`);
        gameActive = false;
        return;
    }

    currentTurn = currentTurn === 'X' ? 'O' : 'X';
    const playerNum = currentTurn === 'X' ? 1 : 2;
    const symbol = currentTurn === 'X' ? '❌' : '⭕';
    setStatus(`${symbol} Player ${playerNum} - Your Turn`);
}

// ===== LEADERBOARD =====
let userScores = JSON.parse(localStorage.getItem('userScores')) || [];

function addScore(username, score, role = 'user') {
    const user = userScores.find(u => u.name === username);
    if (user) {
        user.score = (user.score || 0) + score;
    } else {
        userScores.push({ name: username, score, role });
    }
    userScores.sort((a, b) => b.score - a.score);
    localStorage.setItem('userScores', JSON.stringify(userScores));
}

function updateLeaderboard() {
    const list = document.getElementById('leaderboard-list');
    if (!list) return;

    try {
        const scores = Array.isArray(userScores) ? userScores : [];
        if (scores.length === 0) {
            list.innerHTML = '<div class="glass p-3 text-center">No scores yet. Play a game!</div>';
            return;
        }

        const sorted = [...scores].sort((a, b) => (b.score || 0) - (a.score || 0));
        
        list.innerHTML = sorted.map((user, idx) => {
            let medal = '  ';
            if (idx === 0) medal = '🥇';
            else if (idx === 1) medal = '🥈';
            else if (idx === 2) medal = '🥉';

            return `
                <div class="glass p-3 mb-2 d-flex justify-content-between align-items-center">
                    <div>
                        <span style="font-size: 1.5rem; margin-right: 10px;">${medal}</span>
                        <strong>${user.name || 'Unknown'}</strong>
                    </div>
                    <div style="color: var(--primary); font-weight: bold;">
                        ${user.score || 0} pts
                    </div>
                </div>
            `;
        }).join('');
    } catch (err) {
        console.error('Leaderboard error:', err);
        list.innerHTML = '<div class="glass p-3">Error loading leaderboard</div>';
    }
}

console.log('🎮 MehdiGame loaded - Ready to play!');