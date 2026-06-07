function renderChmodPage() {
    const app = document.getElementById('app');
    app.innerHTML = `
        <h2>Калькулятор прав доступа chmod</h2>
        <div class="chmod-panel">
            <div class="chmod-group">
                <h3>Владелец (user)</h3>
                <label><input type="checkbox" data-who="user" data-bit="4"> r</label>
                <label><input type="checkbox" data-who="user" data-bit="2"> w</label>
                <label><input type="checkbox" data-who="user" data-bit="1"> x</label>
                <span id="user-val">---</span>
            </div>
            <div class="chmod-group">
                <h3>Группа (group)</h3>
                <label><input type="checkbox" data-who="group" data-bit="4"> r</label>
                <label><input type="checkbox" data-who="group" data-bit="2"> w</label>
                <label><input type="checkbox" data-who="group" data-bit="1"> x</label>
                <span id="group-val">---</span>
            </div>
            <div class="chmod-group">
                <h3>Остальные (others)</h3>
                <label><input type="checkbox" data-who="others" data-bit="4"> r</label>
                <label><input type="checkbox" data-who="others" data-bit="2"> w</label>
                <label><input type="checkbox" data-who="others" data-bit="1"> x</label>
                <span id="others-val">---</span>
            </div>
        </div>
        <div style="text-align:center; margin:20px 0">
            <strong>Числовой код:</strong> <span id="octalResult">000</span>
        </div>
        <div class="reverse-input">
            <input type="number" id="octalInput" placeholder="755" min="0" max="777">
            <button id="applyOctal">➡ Преобразовать в rwx</button>
        </div>
    `;
}

function initChmodEvents() {
    function updateOctal() {
        let user = 0, group = 0, others = 0;
        document.querySelectorAll('[data-who="user"][data-bit]').forEach(cb => {
            if (cb.checked) user += parseInt(cb.dataset.bit);
        });
        document.querySelectorAll('[data-who="group"][data-bit]').forEach(cb => {
            if (cb.checked) group += parseInt(cb.dataset.bit);
        });
        document.querySelectorAll('[data-who="others"][data-bit]').forEach(cb => {
            if (cb.checked) others += parseInt(cb.dataset.bit);
        });
        const octal = `${user}${group}${others}`;
        document.getElementById('octalResult').innerText = octal;
        document.getElementById('user-val').innerText = toSymbol(user);
        document.getElementById('group-val').innerText = toSymbol(group);
        document.getElementById('others-val').innerText = toSymbol(others);
    }

    function toSymbol(num) {
        let r = (num & 4) ? 'r' : '-';
        let w = (num & 2) ? 'w' : '-';
        let x = (num & 1) ? 'x' : '-';
        return r + w + x;
    }

    function setFromOctal(oct) {
        let digits = oct.toString().padStart(3, '0');
        if (digits.length > 3) digits = digits.slice(-3);
        const [u, g, o] = digits.split('').map(Number);
        setCheckboxes('user', u);
        setCheckboxes('group', g);
        setCheckboxes('others', o);
        updateOctal();
    }

    function setCheckboxes(who, val) {
        const bits = [4,2,1];
        bits.forEach(bit => {
            const cb = document.querySelector(`[data-who="${who}"][data-bit="${bit}"]`);
            if (cb) cb.checked = (val & bit) !== 0;
        });
    }

    document.querySelectorAll('[data-bit]').forEach(cb => cb.addEventListener('change', updateOctal));
    document.getElementById('applyOctal').addEventListener('click', () => {
        let val = parseInt(document.getElementById('octalInput').value, 10);
        if (isNaN(val)) val = 0;
        if (val < 0) val = 0;
        if (val > 777) val = 777;
        setFromOctal(val);
    });
    updateOctal();
}