// 4-digit code: 1 2 0 0
const CORRECT_CODE = [2, 0, 1, 6];
let code = [0, 0, 0, 0];

function updateDisplay() {
    for (let i = 0; i < 4; i++) {
        document.getElementById(`num${i}`).textContent = code[i];
    }
}

document.querySelectorAll('.arrow').forEach(btn => {
    btn.addEventListener('click', function() {
        const dial = parseInt(this.getAttribute('data-dial'));
        if (this.classList.contains('up')) {
            code[dial] = (code[dial] + 1) % 10;
        } else {
            code[dial] = (code[dial] + 9) % 10;
        }
        updateDisplay();
    });
});

document.getElementById('unlockBtn').addEventListener('click', function() {
    const errorDiv = document.getElementById('error');
    if (
        code[0] === CORRECT_CODE[0] &&
        code[1] === CORRECT_CODE[1] &&
        code[2] === CORRECT_CODE[2] &&
        code[3] === CORRECT_CODE[3]
    ) {
        window.location.href = "./posta/posta.html";
    } else {
        errorDiv.textContent = "Wrong code. Please Try again! My bestie 💕";
    }
});

updateDisplay();
