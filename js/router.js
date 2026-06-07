const pages = {
    home: `
        <div style="text-align: center;">
            <h2>Добро пожаловать в мир UNIX</h2>
            <p>UNIX семейство многопользовательских операционных систем, основанных на идеях, заложенных в 1969 году в AT&T Bell Labs.</p>
            <p><strong>Философия UNIX:</strong> «Всё есть файл», маленькие утилиты, каналы (pipes) и модульность.</p>
            <hr style="margin: 20px 0; border-color: #2f6f6f;">
            <h3>Что вы найдёте на этом сайте?</h3>
            <ul style="display: inline-block; text-align: left;">
                <li>Справочник популярных команд</li>
                <li>Калькулятор прав доступа chmod (число ↔ символы)</li>
                <li>Дерево процессов (можно "убить" процесс)</li>
                <li>Симулятор терминала с поддержкой: ls, ps, help, clear, calc</li>
            </ul>
            <p style="margin-top: 25px;">Выберите раздел в меню выше ⬆️</p>
        </div>
    `,
    commands: '<div class="loader">Загрузка команд...</div>',
    chmod: '<div class="loader">Загрузка калькулятора...</div>',
    processes: '<div class="loader">Загрузка дерева процессов...</div>',
    terminal: '<div class="loader">Загрузка терминала...</div>'
};

function renderPage(pageId) {
    const app = document.getElementById('app');
    if (pageId === 'home') {
        app.innerHTML = `<div>... главная ...</div>`;
    } else if (pageId === 'commands') {
        if (typeof renderCommandsPage === 'function') renderCommandsPage();
        else app.innerHTML = '<p>Ошибка загрузки команд</p>';
    } else if (pageId === 'chmod') {
        if (typeof renderChmodPage === 'function') renderChmodPage();
        if (typeof initChmodEvents === 'function') initChmodEvents();
    } else if (pageId === 'processes') {
        if (typeof renderProcessesPage === 'function') renderProcessesPage();
        if (typeof initProcessTree === 'function') initProcessTree();
    } else if (pageId === 'terminal') {
        if (typeof renderTerminalPage === 'function') renderTerminalPage();
        if (typeof initTerminal === 'function') initTerminal();
    }
}

document.querySelectorAll('[data-page]').forEach(btn => {
    btn.addEventListener('click', (e) => {
        renderPage(e.target.dataset.page);
    });
});
renderPage('home');