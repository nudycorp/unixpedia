let processes = [
    { pid: 1, name: 'systemd', children: [
        { pid: 100, name: 'sshd', children: [
            { pid: 110, name: 'bash', children: [] }
        ] },
        { pid: 200, name: 'nginx', children: [] },
        { pid: 300, name: 'cron', children: [] }
    ] }
];

function renderTree(processArray, level = 0, container) {
    processArray.forEach(proc => {
        const div = document.createElement('div');
        div.className = 'process-node';
        div.style.marginLeft = `${level * 20}px`;
        div.innerHTML = `
            <span>PID ${proc.pid} : ${proc.name}</span>
            <button class="kill-btn" data-pid="${proc.pid}"> kill</button>
        `;
        container.appendChild(div);
        if (proc.children && proc.children.length) {
            renderTree(proc.children, level + 1, container);
        }
    });
}

function renderProcessesPage() {
    const app = document.getElementById('app');
    app.innerHTML = `<h2>Дерево процессов UNIX</h2><div id="process-tree-container" class="process-tree"></div><p><small>Клик "kill" – процесс исчезнет (симуляция).</small></p>`;
}

function initProcessTree() {
    const container = document.getElementById('process-tree-container');
    if (!container) return;
    function refreshTree() {
        container.innerHTML = '';
        renderTree(processes, 0, container);
        document.querySelectorAll('.kill-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const pid = parseInt(e.target.dataset.pid);
                killProcess(pid);
            });
        });
    }

    function killProcess(pid) {
        function findAndRemove(parentArray) {
            for (let i = 0; i < parentArray.length; i++) {
                if (parentArray[i].pid === pid) {
                    parentArray.splice(i, 1);
                    return true;
                }
                if (parentArray[i].children && findAndRemove(parentArray[i].children)) {
                    return true;
                }
            }
            return false;
        }
        findAndRemove(processes);
        refreshTree();
    }
    refreshTree();
}