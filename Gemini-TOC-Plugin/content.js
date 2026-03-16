// 1. 创建 UI 框架
const sidebar = document.createElement('div');
sidebar.id = 'gemini-toc-sidebar';
document.body.appendChild(sidebar);

// 展开图标 (折叠时才显示)
const expandIcon = document.createElement('div');
expandIcon.className = 'toc-expand-icon';
expandIcon.innerText = '◀';
sidebar.appendChild(expandIcon);

const header = document.createElement('div');
header.className = 'toc-header';
sidebar.appendChild(header);

const title = document.createElement('div');
title.className = 'toc-title';
title.innerText = '📑 我的对话';
header.appendChild(title);

const refreshBtn = document.createElement('div');
refreshBtn.className = 'toc-refresh';
refreshBtn.innerText = '🔄';
refreshBtn.title = '手动刷新';
header.appendChild(refreshBtn);

const listContainer = document.createElement('div');
listContainer.className = 'toc-list-container';
sidebar.appendChild(listContainer);

let currentMsgCount = 0;

// 2. 更新目录核心逻辑
function updateTOC(forceRefresh = false) {
    const userMessages = document.querySelectorAll('.user-query-bubble-with-background');
    if (!forceRefresh && userMessages.length === currentMsgCount) return;
    
    currentMsgCount = userMessages.length;
    listContainer.innerHTML = ''; 

    userMessages.forEach((msg, index) => {
        const textElem = msg.querySelector('.query-text-line');
        if (!textElem) return;
        const text = textElem.textContent.trim();
        if (!text) return;

        const item = document.createElement('div');
        item.className = 'toc-item';
        item.innerText = `${index + 1}. ${text.substring(0, 15)}${text.length > 15 ? '...' : ''}`;
        item.title = text;

        item.addEventListener('click', () => {
            msg.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
        listContainer.appendChild(item);
    });
}

refreshBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // 阻止事件冒泡，防止触发拖拽
    updateTOC(true);
    refreshBtn.style.transform = 'rotate(180deg)';
    setTimeout(() => refreshBtn.style.transform = 'none', 200);
});

setTimeout(() => updateTOC(true), 2000);
setTimeout(() => updateTOC(true), 5000);

let updateTimer;
const observer = new MutationObserver(() => {
    clearTimeout(updateTimer);
    updateTimer = setTimeout(() => updateTOC(), 800); 
});
observer.observe(document.body, { childList: true, subtree: true, characterData: true });

// =========================================
// 3. 拖拽与边缘吸附逻辑 (核心新增功能)
// =========================================
let isDragging = false;
let startX, startY, initialLeft, initialTop;

// 按下鼠标，开始拖拽
header.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.clientX;
    startY = e.clientY;
    
    // 获取当前面板的确切位置
    const rect = sidebar.getBoundingClientRect();
    initialLeft = rect.left;
    initialTop = rect.top;

    // 拖拽时取消动画过渡，防止延迟感
    sidebar.style.transition = 'none';
});

// 鼠标移动
document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    
    // 计算移动距离
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    
    // 更新位置 (把 right 设置为 auto，改用 left 和 top 绝对定位)
    sidebar.style.right = 'auto';
    sidebar.style.left = `${initialLeft + dx}px`;
    sidebar.style.top = `${initialTop + dy}px`;
});

// 松开鼠标，结束拖拽并判断是否吸附
document.addEventListener('mouseup', (e) => {
    if (!isDragging) return;
    isDragging = false;
    
    // 恢复动画过渡
    sidebar.style.transition = 'width 0.3s, height 0.3s, border-radius 0.3s, background 0.3s, padding 0.3s';
    
    const rect = sidebar.getBoundingClientRect();
    const distanceToRightEdge = window.innerWidth - rect.right;

    // 如果距离浏览器右侧边缘小于 50px，触发折叠
    if (distanceToRightEdge < 50) {
        sidebar.classList.add('collapsed');
        // 记录折叠前的高度，方便展开时留在原高度
        sidebar.dataset.lastTop = rect.top; 
    }
});

// 点击折叠状态的侧边栏，恢复展开
sidebar.addEventListener('click', (e) => {
    if (sidebar.classList.contains('collapsed')) {
        sidebar.classList.remove('collapsed');
        
        // 恢复到距离右边 20px 的默认展开位置
        sidebar.style.left = 'auto';
        sidebar.style.right = '20px';
        sidebar.style.top = `${sidebar.dataset.lastTop || 80}px`;
    }
});