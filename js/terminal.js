function progressiveDeposit(start, percent, months) {
    let sum = start;
    for (let i = 0; i < months; i++) {
        let currentRate = percent + i;
        sum *= (1 + currentRate / 100);
    }
    return sum.toFixed(2);
}

const terminalCommands = {
    help: () => 'Доступные команды: help, ls, ps, clear',
    ls: () => 'Документы  Загрузки  Музыка  Видео  unixpedia.html',
    ps: () => '  PID TTY          TIME CMD\n 1234 pts/0    00:00:01 bash\n 5678 pts/0    00:00:00 node\n 9999 pts/0    00:00:00 ps',
    clear: () => 'CLEAR'
};

function renderTerminalPage() {
    const app = document.getElementById('app');
    app.innerHTML = `
        <h2>Симулятор терминала UNIX</h2>
        <div class="terminal-window">
            <div class="terminal-output" id="term-output">
                <span>UNIXpedia terminal v1.0<br>Введите help для списка команд.<br></span>
            </div>
            <div class="terminal-input-line">
                <span class="terminal-prompt">$></span>
                <input type="text" id="term-input" autofocus>
            </div>
        </div>
    `;
}

function initTerminal() {
    const output = document.getElementById('term-output');
    const inputField = document.getElementById('term-input');

    function addLine(text, isInput = false) {
        const line = document.createElement('div');
        line.style.whiteSpace = 'pre-wrap';
        if (isInput) {
            line.innerHTML = `<span style="color:#6fcfbf;">$></span> ${escapeHtml(text)}`;
        } else {
            line.innerText = text;
        }
        output.appendChild(line);
        output.scrollTop = output.scrollHeight;
    }

    function escapeHtml(str) {
        return str.replace(/[&<>]/g, function(m) {
            if (m === '&') return '&amp;';
            if (m === '<') return '&lt;';
            if (m === '>') return '&gt;';
            return m;
        });
    }

    function processCommand(cmdLine) {
        const trimmed = cmdLine.trim();
        if (trimmed === '') return;
        addLine(trimmed, true);
        const parts = trimmed.split(/\s+/);
        const cmd = parts[0].toLowerCase();
        const args = parts.slice(1).join(' ');

        if (cmd === 'clear') {
            output.innerHTML = '';
            return;
        }
        if (terminalCommands[cmd]) {
            const result = terminalCommands[cmd](args);
            addLine(result);
        } else {
            addLine(`bash: ${cmd}: command not found. Введите help.`);
        }
    }

    inputField.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const line = inputField.value;
            processCommand(line);
            inputField.value = '';
        }
    });
}