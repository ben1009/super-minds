// Unit 8 Grammar Homework - Interactive Functions

function toggleTrans(card) {
    const content = card.querySelector('.trans-content');
    const toggle = card.querySelector('.trans-toggle');
    const isOpen = content.classList.contains('show');
    
    if (isOpen) {
        content.classList.remove('show');
        // Restore original text from data attribute, or use default
        const originalText = toggle.getAttribute('data-original') || (toggle.textContent.includes('答案') ? '🌐 答案' : '🌐 翻译');
        toggle.textContent = originalText;
    } else {
        content.classList.add('show');
        toggle.textContent = '🔼 隐藏';
    }
}

function toggleDialog(card) {
    const content = card.querySelector('.trans-content');
    const isOpen = content.classList.contains('show');
    
    if (isOpen) {
        content.classList.remove('show');
    } else {
        content.classList.add('show');
    }
}

function speakText(btn, text) {
    window.speak(text, btn, {
        rate: 0.85,
        toggle: true,
        onPlayingChange(playing) {
            btn.textContent = playing ? '⏹ 停止发音' : '🔊 点击发音';
        }
    });
}

function toggleBlank(wrapper) {
    wrapper.classList.toggle('revealed');
}

// Todo list functionality
let todoStates = {};

try {
    const saved = localStorage.getItem('grammarTodos');
    if (saved) todoStates = JSON.parse(saved);
} catch (e) { }




// Event Listeners - Modern approach instead of onclick attributes
document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    }

    // Trans cards (translation toggle) - handle click on card header area
    document.querySelectorAll('.trans-card').forEach(card => {
        card.addEventListener('click', (e) => {
            // Prevent triggering if clicking interactive elements inside
            if (e.target.closest('button') || e.target.closest('a')) return;
            toggleTrans(card);
        });
    });

    // Dialog cards
    document.querySelectorAll('.dialog-card').forEach(card => {
        card.addEventListener('click', () => toggleDialog(card));
    });

    // Vocab cards - speak text on click (excluding button clicks)
    document.querySelectorAll('.vocab-card').forEach(card => {
        card.addEventListener('click', (e) => {
            // Don't trigger if clicking the button directly
            if (e.target.closest('.audio-btn')) return;
            const btn = card.querySelector('.audio-btn');
            const text = btn.getAttribute('data-text') || card.querySelector('.word').textContent;
            speakText(btn, text);
        });
    });

    // Audio buttons
    document.querySelectorAll('.audio-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const text = btn.getAttribute('data-text') || btn.closest('.vocab-card').querySelector('.word').textContent;
            speakText(btn, text);
        });
    });

    // Blank wrappers (cloze exercise)
    document.querySelectorAll('.blank-wrapper').forEach(wrapper => {
        wrapper.addEventListener('click', () => toggleBlank(wrapper));
    });

    // Todo items
    document.querySelectorAll('.todo-item').forEach(item => {
        item.addEventListener('click', () => toggleTodoItem(item, 'grammarTodos'));
    });

    // Restore todo states
    Object.keys(todoStates).forEach(id => {
        if (todoStates[id]) {
            const item = document.querySelector('[data-todo="' + id + '"]');
            if (item) item.classList.add('completed');
        }
    });
    updateTodoProgress('grammarTodos');
});
