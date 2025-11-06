const targetTextElement = document.getElementById('target-text');
const typingInput = document.getElementById('typing-input');
const startBtn = document.getElementById('start-btn');
const resetBtn = document.getElementById('reset-btn');
const resultBox = document.getElementById('result-box');
const wpmResult = document.getElementById('wpm-result');
const accuracyResult = document.getElementById('accuracy-result');

// Contoh kalimat untuk tes
const texts = [
    "Kucing hitam melompati pagar tinggi dengan sangat lincah.",
    "Komputer kuantum membuka era baru dalam dunia perhitungan.",
    "Bintang-bintang bersinar terang di langit malam yang gelap gulita.",
    "Air mengalir deras dari pegunungan menuju lautan luas.",
    "Belajar coding membutuhkan ketekunan dan latihan yang konsisten."
];

let currentText = '';
let startTime = 0;
let totalKeystrokes = 0;
let correctKeystrokes = 0;
let testRunning = false;

/**
 * Memuat teks acak ke dalam elemen target.
 */
function loadNewText() {
    const randomIndex = Math.floor(Math.random() * texts.length);
    currentText = texts[randomIndex];
    targetTextElement.textContent = currentText;
    typingInput.value = '';
}

/**
 * Logika saat tes dimulai.
 */
function startTest() {
    if (testRunning) return;

    loadNewText();
    typingInput.disabled = false;
    typingInput.focus();
    startTime = new Date().getTime();
    testRunning = true;
    totalKeystrokes = 0;
    correctKeystrokes = 0;

    startBtn.textContent = 'Mengetik...';
    startBtn.disabled = true;
    resetBtn.disabled = false;
    resultBox.classList.add('hidden');
    typingInput.classList.remove('incorrect', 'correct');
}

/**
 * Logika saat input mengetik berubah.
 */
function handleTyping() {
    if (!testRunning) return;

    const typedText = typingInput.value;
    const targetLength = currentText.length;
    const typedLength = typedText.length;

    // Periksa apakah tes selesai
    if (typedLength === targetLength && typedText === currentText) {
        finishTest();
        return;
    }

    // Visualisasi kesalahan
    let isCorrect = true;
    for (let i = 0; i < typedLength; i++) {
        if (typedText[i] !== currentText[i]) {
            isCorrect = false;
            break;
        }
    }
    
    // Memberi warna latar pada input saat terjadi kesalahan
    if (typedLength > 0) {
        if (!isCorrect) {
            typingInput.classList.add('incorrect');
            typingInput.classList.remove('correct');
        } else {
            typingInput.classList.remove('incorrect');
            typingInput.classList.add('correct');
        }
    } else {
         typingInput.classList.remove('incorrect', 'correct');
    }

    // Melacak keystrokes untuk akurasi
    if (typedLength > totalKeystrokes) { // Hanya hitung jika karakter baru ditambahkan
        totalKeystrokes++;
        if (typedText.slice(-1) === currentText[typedLength - 1]) {
            correctKeystrokes++;
        }
    }
    totalKeystrokes = typedLength; // Cara yang lebih sederhana: anggap setiap karakter yang ada adalah keystroke.
    
    // Hitung karakter yang benar
    correctKeystrokes = 0;
    for (let i = 0; i < typedLength; i++) {
        if (typedText[i] === currentText[i]) {
            correctKeystrokes++;
        } else {
            // Berhenti menghitung karakter yang benar saat menemukan kesalahan pertama
            break; 
        }
    }
}

/**
 * Logika saat tes selesai.
 */
function finishTest() {
    const endTime = new Date().getTime();
    const timeElapsed = (endTime - startTime) / 1000; // Waktu dalam detik
    
    const words = currentText.split(' ').length;
    
    // Perhitungan WPM
    // WPM = (Total Kata / Waktu dalam Menit)
    const wpm = Math.round((words / timeElapsed) * 60);

    // Perhitungan Akurasi
    const typedText = typingInput.value;
    // Hitung akurasi berdasarkan total karakter yang benar dibandingkan dengan total karakter target
    const targetLength = currentText.length;
    let finalCorrectChars = 0;
    for (let i = 0; i < targetLength; i++) {
        if (typedText[i] === currentText[i]) {
            finalCorrectChars++;
        }
    }

    // Jika typedText lebih pendek dari currentText, hitung kesalahan untuk karakter yang hilang
    const accuracy = ((finalCorrectChars / targetLength) * 100).toFixed(2);
    
    wpmResult.textContent = wpm >= 0 ? wpm : 0;
    accuracyResult.textContent = accuracy >= 0 ? accuracy : 0;

    typingInput.disabled = true;
    testRunning = false;

    startBtn.textContent = 'Mulai Tes';
    startBtn.disabled = false;
    resetBtn.disabled = false;
    resultBox.classList.remove('hidden');
    typingInput.classList.remove('incorrect', 'correct');
}

/**
 * Logika untuk mereset tes.
 */
function resetTest() {
    testRunning = false;
    startTime = 0;
    typingInput.disabled = true;
    typingInput.value = '';
    targetTextElement.textContent = 'Klik "Mulai Tes" untuk menguji kecepatan Anda.';
    startBtn.textContent = 'Mulai Tes';
    startBtn.disabled = false;
    resetBtn.disabled = true;
    resultBox.classList.add('hidden');
    typingInput.classList.remove('incorrect', 'correct');
}

// --- Event Listeners ---
startBtn.addEventListener('click', startTest);
resetBtn.addEventListener('click', resetTest);
typingInput.addEventListener('input', handleTyping);

// Inisialisasi awal
document.addEventListener('DOMContentLoaded', resetTest);