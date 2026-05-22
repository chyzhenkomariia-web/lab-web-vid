let score = 0;
let timeLeft = 30;
let timerID = null;
let moveID = null;
let isPlaying = false;

// відкрити модалку
function openModal(id) {
    closeAllModals();
    document.getElementById(id).classList.add('active');
    document.getElementById('overlay').classList.add('active');
}

function closeAllModals() {
    document.getElementById('modal1').classList.remove('active');
    document.getElementById('modal2').classList.remove('active');
    document.getElementById('modal3').classList.remove('active');
    document.getElementById('overlay').classList.remove('active');
    if (isPlaying) gameOver();
}

document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeAllModals();
});


// ===== ЗАВДАННЯ 1 =====

function analyzeText() {
    const text = document.getElementById('textInput').value;

    if (text.trim() === '') {
        alert('Введіть текст!');
        return;
    }

    // прибираємо зайві пробіли вручну
    let cleaned = '';
    let prevSpace = false;

    for (let i = 0; i < text.length; i++) {
        if (text[i] === ' ') {
            if (!prevSpace && cleaned.length > 0) {
                cleaned += ' ';
            }
            prevSpace = true;
        } else {
            cleaned += text[i];
            prevSpace = false;
        }
    }

    // рахуємо слова
    let words = 0;
    let inWord = false;

    for (let i = 0; i < cleaned.length; i++) {
        if (cleaned[i] !== ' ' && !inWord) {
            words++;
            inWord = true;
        } else if (cleaned[i] === ' ') {
            inWord = false;
        }
    }

    document.getElementById('cleanText').textContent = cleaned;
    document.getElementById('charCount').textContent = cleaned.length;
    document.getElementById('wordCount').textContent = words;
    document.getElementById('textResult').style.display = 'block';
}


// ===== ЗАВДАННЯ 2 =====

function startGame() {
    score = 0;
    timeLeft = 30;
    isPlaying = true;

    document.getElementById('score').textContent = 0;
    document.getElementById('timer').textContent = 30;
    document.getElementById('gameOverMsg').style.display = 'none';
    document.getElementById('catchBtn').style.display = 'block';

    moveBtn();

    clearInterval(timerID);
    timerID = setInterval(tick, 1000);

    clearInterval(moveID);
    moveID = setInterval(moveBtn, 1600);
}

function tick() {
    timeLeft--;
    document.getElementById('timer').textContent = timeLeft;
    if (timeLeft <= 0) gameOver();
}

function moveBtn() {
    const arena = document.getElementById('gameArena');
    const btn = document.getElementById('catchBtn');
    const x = Math.random() * (arena.offsetWidth - btn.offsetWidth - 10);
    const y = Math.random() * (arena.offsetHeight - btn.offsetHeight - 10);
    btn.style.left = x + 'px';
    btn.style.top = y + 'px';
}

function catchIt() {
    if (!isPlaying) return;
    score++;
    document.getElementById('score').textContent = score;
    moveBtn();
}

document.onmousemove = function (e) {
    if (!isPlaying) return;
    const btn = document.getElementById('catchBtn');
    const r = btn.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    if (Math.sqrt(dx * dx + dy * dy) < 75) moveBtn();
}

function gameOver() {
    isPlaying = false;
    clearInterval(timerID);
    clearInterval(moveID);
    document.getElementById('catchBtn').style.display = 'none';
    document.getElementById('gameOverMsg').innerHTML =
        '<span class="final-score">' + score + '</span>' +
        '<span class="final-label">натискань · кінець гри</span>';
    document.getElementById('gameOverMsg').style.display = 'block';
}



function convertNumber() {
    const numStr = document.getElementById('numInput').value;
    const from = parseInt(document.getElementById('fromBase').value);
    const to = parseInt(document.getElementById('toBase').value);

    document.getElementById('numResult').style.display = 'none';
    document.getElementById('numError').style.display = 'none';

    if (numStr === '') {
        document.getElementById('numError').textContent = 'Введіть число!';
        document.getElementById('numError').style.display = 'block';
        return;
    }

    const dec = parseInt(numStr, from);

    if (isNaN(dec)) {
        document.getElementById('numError').textContent = 'Невірне число для цієї системи!';
        document.getElementById('numError').style.display = 'block';
        return;
    }

    document.getElementById('convFrom').textContent = numStr.toUpperCase() + ' (' + from + ')';
    document.getElementById('convTo').textContent = dec.toString(to).toUpperCase();

    const bases = [2, 8, 10, 16];
    const names = ['Двійкова', 'Вісімкова', 'Десяткова', 'Шістнадцяткова'];
    let html = '';

    for (let i = 0; i < bases.length; i++) {
        html += '<div class="base-row">';
        html += '<span class="base-label">' + names[i] + ' (' + bases[i] + ')</span>';
        html += '<span class="base-val">' + dec.toString(bases[i]).toUpperCase() + '</span>';
        html += '</div>';
    }

    document.getElementById('allBases').innerHTML = html;
    document.getElementById('numResult').style.display = 'block';
}