// --- 原生JavaScript功能 ---
// 功能一：夜间模式切换
const darkModeButton = document.getElementById('toggle-dark-mode');
const bodyElement = document.body;

// 监听夜间模式按钮点击
darkModeButton.addEventListener('click', function() {
    // 切换body的dark-mode类（控制样式切换）
    bodyElement.classList.toggle('dark-mode');
    // 优化体验：切换按钮文字
    if (bodyElement.classList.contains('dark-mode')) {
        darkModeButton.textContent = '日间模式';
    } else {
        darkModeButton.textContent = '夜间模式';
    }
});

// 功能二：动态添加项目经历
const addProjectBtn = document.getElementById('add-project-btn');
const newProjectInput = document.getElementById('new-project-input');
// 精准选择项目经历的ul列表（避免与其他list-group冲突）
const projectList = document.querySelector('.section-title + .list-group');

// 监听添加项目按钮点击
addProjectBtn.addEventListener('click', function() {
    // 获取输入框内容（去除前后空格）
    const newProjectText = newProjectInput.value.trim();

    // 验证输入不为空
    if (newProjectText === '') {
        alert('请输入项目名称！');
        return;
    }

    // 创建新的列表项
    const newListItem = document.createElement('li');
    newListItem.className = 'list-group-item'; // 继承Bootstrap样式
    newListItem.textContent = newProjectText;

    // 添加到项目列表中
    projectList.appendChild(newListItem);

    // 清空输入框（优化体验）
    newProjectInput.value = '';
    // 输入框聚焦（方便连续添加）
    newProjectInput.focus();
});

// --- jQuery功能（等待文档加载完成后执行） ---
$(document).ready(function() {
    // 功能三：点击技能项后淡出隐藏
    $('#skills-list li').on('click', function() {
        $(this).fadeOut(300); // 300ms动画时长，更流畅
    });

    // 功能四：个人简介展开/收起（滑动效果）
    const bioTitle = $('#bio-content').prev('.section-title'); // 找到简介标题
    bioTitle.css('cursor', 'pointer'); // 鼠标变为手型，提示可点击

    // 监听标题点击
    bioTitle.on('click', function() {
        $('#bio-content').slideToggle(300); // 滑动切换显示/隐藏
        // 优化体验：切换标题旁的箭头
        if ($('#bio-content').is(':visible')) {
            bioTitle.html('个人简介 <i class="bi bi-chevron-up"></i>');
        } else {
            bioTitle.html('个人简介 <i class="bi bi-chevron-down"></i>');
        }
    });

    // 额外优化：给简介标题添加默认箭头（需Bootstrap图标支持，若不需要可删除）
    bioTitle.html('个人简介 <i class="bi bi-chevron-up"></i>');
});