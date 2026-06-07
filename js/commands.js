const commandsList = [
    { name: 'ls', desc: 'Показать содержимое директории', example: 'ls -la' },
    { name: 'cd', desc: 'Сменить текущую директорию', example: 'cd /home' },
    { name: 'pwd', desc: 'Вывести текущий путь', example: 'pwd' },
    { name: 'grep', desc: 'Поиск текста по шаблону', example: 'grep "error" log.txt' },
    { name: 'ps', desc: 'Список процессов', example: 'ps aux' },
    { name: 'kill', desc: 'Завершить процесс по PID', example: 'kill 1234' },
    { name: 'chmod', desc: 'Изменить права доступа', example: 'chmod 755 script.sh' },
    { name: 'top', desc: 'Мониторинг процессов', example: 'top' }
];

function renderCommandsPage() {
    const app = document.getElementById('app');
    let html = `<h2>Справочник команд UNIX</h2><div class="command-grid">`;
    commandsList.forEach(cmd => {
        html += `
            <div class="command-card">
                <h3>${cmd.name}</h3>
                <p>${cmd.desc}</p>
                <code style="background:#1a2a2a; padding:4px; display:inline-block;">${cmd.example}</code>
                <button class="simulate-btn" data-cmd="${cmd.name}">▶ Симуляция</button>
                <div class="sim-output" style="margin-top:8px; font-size:0.8rem; color:#9accb0;"></div>
            </div>
        `;
    });
    html += `</div>`;
    app.innerHTML = html;

    document.querySelectorAll('.simulate-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const cmdName = e.target.dataset.cmd;
            const outputDiv = e.target.nextElementSibling;
            let simulation = `$ ${cmdName}\n`;
            if (cmdName === 'ls') simulation += 'file1.txt  file2.log  documents/';
            else if (cmdName === 'ps') simulation += '  PID TTY          TIME CMD\n 1234 pts/0    00:00:01 bash\n 5678 pts/0    00:00:00 ps';
            else if (cmdName === 'kill') simulation += 'Сигнал TERM отправлен процессу.';
            else simulation += `[Симуляция] Команда ${cmdName} выполнена успешно.`;
            outputDiv.innerText = simulation;
        });
    });
}