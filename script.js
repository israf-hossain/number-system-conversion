// Elements
const userInput = document.getElementById('userInput');
const baseBtns = document.querySelectorAll('.base-btn');
const outputs = {
    10: document.getElementById('resDecimal'),
    2: document.getElementById('resBinary'),
    8: document.getElementById('resOctal'),
    16: document.getElementById('resHex')
};

let currentBase = 10;

// Validation Rules
const validators = {
    2: /^[01.]+$/,
    8: /^[0-7.]+$/,
    10: /^[0-9.]+$/,
    16: /^[0-9a-fA-F.]+$/
};

// --- Initialization ---
baseBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        baseBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentBase = parseInt(btn.dataset.base);
        convert();
    });
});

userInput.addEventListener('input', convert);

// --- Conversion Logic ---
function convert() {
    const val = userInput.value.trim();
    
    if (!val) {
        updateAll("");
        return;
    }

    // Check if valid for the selected base
    const isValid = validators[currentBase].test(val) && val.split('.').length <= 2;

    if (!isValid) {
        updateAll("Invalid Input");
        return;
    }

    try {
        const decimal = toDecimal(val, currentBase);
        
        outputs[10].value = decimal.toString(10).toUpperCase();
        outputs[2].value = fromDecimal(decimal, 2);
        outputs[8].value = fromDecimal(decimal, 8);
        outputs[16].value = fromDecimal(decimal, 16);
    } catch (e) {
        updateAll("Error");
    }
}

function toDecimal(str, base) {
    if (!str.includes('.')) return parseInt(str, base);
    const [int, frac] = str.split('.');
    let res = parseInt(int, base) || 0;
    for (let i = 0; i < frac.length; i++) {
        res += parseInt(frac[i], base) / Math.pow(base, i + 1);
    }
    return res;
}

function fromDecimal(num, base) {
    let intPart = Math.floor(num);
    let fracPart = num - intPart;
    let res = intPart.toString(base).toUpperCase();
    
    if (fracPart > 0) {
        res += ".";
        for (let i = 0; i < 8; i++) { // 8 decimal places
            fracPart *= base;
            let digit = Math.floor(fracPart);
            res += digit.toString(base).toUpperCase();
            fracPart -= digit;
            if (fracPart === 0) break;
        }
    }
    return res;
}

function updateAll(msg) {
    Object.values(outputs).forEach(input => input.value = msg);
}

// Dark Mode Toggle Logic
const themeBtn = document.getElementById('themeToggle');
themeBtn?.addEventListener('click', () => {
    const mode = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', mode);
    themeBtn.textContent = mode === 'dark' ? '☀️' : '🌙';
});