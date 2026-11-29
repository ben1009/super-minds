/**
 * Super Minds - Common JavaScript Utilities
 * Shared functions for navigation, toggles, and UI interactions
 */

// ============================================
// Constants
// ============================================

/**
 * Selector for homework progress checkboxes
 * Prefer explicit data hooks, but keep the legacy Unit 7 markup as a fallback.
 */
const HOMEWORK_CHECKBOX_SELECTOR = '[data-progress-checkbox="homework"], .check-item input[type="checkbox"]';

// ============================================
// Mobile Navigation
// ============================================

/**
 * Toggle mobile menu visibility
 * Requires an element with id="mobileMenu"
 */
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    if (menu) {
        menu.classList.toggle('hidden');
    }
}

// ============================================
// Toggle/Accordion Utilities
// ============================================

/**
 * Toggle an element's visibility with class toggling
 * @param {HTMLElement} element - The element to toggle
 * @param {string} showClass - The class that indicates visibility (default: 'show')
 * @param {HTMLElement} iconElement - Optional icon to rotate
 */
function toggleVisibility(element, showClass = 'show', iconElement = null) {
    element.classList.toggle(showClass);
    
    if (iconElement) {
        const isShown = element.classList.contains(showClass);
        iconElement.style.transform = isShown ? 'rotate(180deg)' : 'rotate(0deg)';
    }
}

/**
 * Generic toggle function for quiz/answer items
 * @param {HTMLElement} container - The container element that was clicked
 * @param {string} answerSelector - Selector for the answer element (default: '.quiz-answer')
 * @param {string} iconSelector - Selector for the icon element (default: '[data-lucide="chevron-down"]')
 */
function toggleQuizAnswer(container, answerSelector = '.quiz-answer', iconSelector = '[data-lucide="chevron-down"]') {
    const answer = container.querySelector(answerSelector);
    const icon = container.querySelector(iconSelector);
    
    if (answer) {
        toggleVisibility(answer, 'show', icon);
    }
    
    // Re-initialize icons if using Lucide
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

/**
 * Show / hide quiz answer with correct/wrong highlighting
 * Uses the data-correct attribute on each quiz option
 * @param {HTMLElement} element - The clicked quiz option
 * @param {boolean} isCorrect - Whether the clicked option is correct
 */
if (typeof showQuizAnswer !== 'function') {
    window.showQuizAnswer = function(element, isCorrect) {
        const card = element.closest('.reading-card');
        if (!card) return;
        const revealed = card.classList.contains('revealed');

        if (revealed) {
            card.classList.remove('revealed');
            card.querySelectorAll('.quiz-option').forEach(function(opt) {
                opt.classList.remove('correct', 'wrong');
                opt.setAttribute('aria-pressed', 'false');
            });
            const box = card.querySelector('.quiz-answer-box');
            if (box) box.classList.remove('show');
        } else {
            card.classList.add('revealed');
            card.querySelectorAll('.quiz-option').forEach(function(opt) {
                if (opt.dataset.correct === 'true') {
                    opt.classList.add('correct');
                }
            });
            element.setAttribute('aria-pressed', 'true');
            if (!isCorrect) {
                element.classList.remove('correct');
                element.classList.add('wrong');
            }

            const box = card.querySelector('.quiz-answer-box');
            if (box) {
                const feedback = box.querySelector('.quiz-feedback');
                if (feedback) feedback.textContent = isCorrect ? 'Correct! ' : 'Not quite. ';
                box.classList.add('show');
            }
        }
    };
}

/** Select one quiz choice at a time within its reading card. */
function selectQuizAnswer(element, isCorrect) {
    const card = element.closest('.reading-card');
    if (!card) return;
    const wasSelected = element.getAttribute('aria-pressed') === 'true';

    card.classList.remove('revealed');
    card.querySelectorAll('.quiz-option').forEach(function(option) {
        option.classList.remove('correct', 'wrong');
        option.setAttribute('aria-pressed', 'false');
    });
    const answerBox = card.querySelector('.quiz-answer-box');
    if (answerBox) answerBox.classList.remove('show');

    if (wasSelected) return;
    card.classList.add('revealed');
    element.classList.add(isCorrect ? 'correct' : 'wrong');
    element.setAttribute('aria-pressed', 'true');
    const box = card.querySelector('.quiz-answer-box');
    if (box) {
        const feedback = box.querySelector('.quiz-feedback');
        if (feedback) feedback.textContent = isCorrect ? 'Correct! ' : 'Not quite. ';
        box.classList.add('show');
    }
}

/**
 * Toggle translation visibility in story sections
 * @param {HTMLElement} container - The container element that was clicked
 */
if (typeof toggleTranslation !== 'function') {
    window.toggleTranslation = function(container) {
        const trans = container.querySelector('.translation');
        const icon = container.querySelector('.chevron-icon');
        const hint = container.querySelector('.translate-hint');
        
        if (trans) {
            toggleVisibility(trans, 'show', icon);
            container.setAttribute('aria-expanded', trans.classList.contains('show') ? 'true' : 'false');
            if (hint) {
                const isShown = trans.classList.contains('show');
                hint.textContent = isShown
                    ? (hint.dataset.hide || '🌐 点击隐藏翻译')
                    : (hint.dataset.show || '🌐 点击显示翻译');
            }
        }
    };
}

/**
 * Toggle comprehension answer visibility
 * @param {HTMLElement} container - The container element that was clicked
 */
function toggleCompAnswer(container) {
    const answer = container.querySelector('.comp-a');
    if (answer) {
        answer.classList.toggle('show');
        container.setAttribute('aria-expanded', answer.classList.contains('show') ? 'true' : 'false');
    }
}

/**
 * Toggle timeline detail expansion
 * @param {HTMLElement} node - The timeline node element
 */
function toggleTimeline(node) {
    const detail = node.querySelector('.timeline-detail');
    if (detail) {
        const isExpanded = detail.classList.contains('expanded');
        
        if (isExpanded) {
            detail.classList.remove('expanded');
            node.classList.remove('active');
        } else {
            detail.classList.add('expanded');
            node.classList.add('active');
        }
    }
}

/**
 * Toggle answer mask reveal
 * @param {HTMLElement} element - The answer mask element
 */
window.toggleAnswer = function(element) {
    if (!element) {
        return;
    }

    // Support both answer-mask styles:
    // - Unit 7 masks use `revealed`
    // - Baseball / legacy answer panels use `show`
    const showClasses = ['hidden', 'show', 'interactive-answer', 'quiz-answer-box', 'answer-section', 'answer-table', 'word-quiz-blank', 'blank'];
    const usesShowClass = showClasses.some(cls => element.classList.contains(cls));

    element.classList.toggle(usesShowClass ? 'show' : 'revealed');
    
    // Add click feedback animation
    element.style.transform = 'scale(0.98)';
    setTimeout(() => {
        element.style.transform = '';
    }, 100);
};

// ============================================
// Progress Tracking
// ============================================

/**
 * Update homework progress bar and save to localStorage
 * @param {string} storageKey - Key for localStorage (default: 'homeworkProgress')
 * @param {string} checkboxSelector - Selector for checkboxes (default: HOMEWORK_CHECKBOX_SELECTOR)
 */
if (typeof updateProgress !== 'function') {
    window.updateProgress = function(storageKey, checkboxSelector) {
        storageKey = storageKey || 'homeworkProgress';
        checkboxSelector = checkboxSelector || HOMEWORK_CHECKBOX_SELECTOR;
        const checkboxes = document.querySelectorAll(checkboxSelector);
        const checked = Array.from(checkboxes).filter(cb => cb.checked);
        const progress = checkboxes.length ? (checked.length / checkboxes.length) * 100 : 0;
        
        const progressBar = document.getElementById('progressBar');
        const progressText = document.getElementById('progress-text');
        
        if (progressBar) {
            progressBar.style.width = progress + '%';
        }
        if (progressText) {
            progressText.textContent = checked.length + '/' + checkboxes.length + ' 完成';
        }
        
        const progressData = {
            checked: Array.from(checkboxes).map(cb => cb.checked),
            date: new Date().toLocaleDateString()
        };
        localStorage.setItem(storageKey, JSON.stringify(progressData));
    };
}

/**
 * Toggle checkbox completion state
 * @param {HTMLInputElement} checkbox - The checkbox element
 */
function toggleComplete(checkbox) {
    const label = checkbox.closest('label');
    if (label) {
        label.classList.toggle('completed', checkbox.checked);
    }
    updateProgress();
}

/**
 * Restore progress from localStorage
 * @param {string} storageKey - Key for localStorage (default: 'homeworkProgress')
 * @param {string} checkboxSelector - Selector for checkboxes (default: HOMEWORK_CHECKBOX_SELECTOR)
 */
function restoreProgress(storageKey = 'homeworkProgress', checkboxSelector = HOMEWORK_CHECKBOX_SELECTOR) {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
        try {
            const data = JSON.parse(saved);
            const checkboxes = document.querySelectorAll(checkboxSelector);
            
            checkboxes.forEach((cb, index) => {
                if (data.checked && data.checked[index]) {
                    cb.checked = true;
                    const label = cb.closest('label');
                    if (label) {
                        label.classList.add('completed');
                    }
                }
            });
            
            updateProgress(storageKey);
        } catch (e) {
            // Silently ignore corrupt progress data
        }
    }
}

// ============================================
// Clipboard Utilities
// ============================================

/**
 * Copy text to clipboard with feedback
 * @param {string} text - The text to copy
 * @param {string} feedbackId - ID of feedback element to show
 */
function copyToClipboard(text, feedbackId = 'copy-feedback') {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            const feedback = document.getElementById(feedbackId);
            if (feedback) {
                feedback.classList.remove('hidden');
                setTimeout(() => feedback.classList.add('hidden'), 2000);
            }
        }).catch(() => {
            // Ignore clipboard errors
        });
    }
}

// ============================================
// Tab Switching
// ============================================

/**
 * Switch between tab contents
 * @param {string} tabName - The ID of the tab to show
 * @param {Object} options - Configuration options
 * @param {string} options.contentSelector - Selector for tab content (default: '.tab-content')
 * @param {string} options.btnSelector - Selector for tab buttons (default: '.tab-btn')
 * @param {string} options.activeBtnClass - Class for active button (default: 'bg-blue-900 text-white')
 * @param {string} options.inactiveBtnClass - Class for inactive button (default: 'bg-gray-200 text-gray-700')
 */
function switchTab(tabName, options = {}) {
    const defaults = {
        contentSelector: '.tab-content',
        btnSelector: '.tab-btn',
        activeBtnClass: 'bg-blue-900 text-white',
        inactiveBtnClass: 'bg-gray-200 text-gray-700',
        btnIdPrefix: 'btn-'
    };
    
    const config = { ...defaults, ...options };
    
    // Hide all tab contents
    document.querySelectorAll(config.contentSelector).forEach(content => {
        content.classList.remove('active');
    });
    
    // Show selected tab
    const selectedTab = document.getElementById(tabName);
    if (selectedTab) {
        selectedTab.classList.add('active');
    }
    
    // Update button styles
    const activeClasses = config.activeBtnClass.split(' ');
    const inactiveClasses = config.inactiveBtnClass.split(' ');
    
    document.querySelectorAll(config.btnSelector).forEach(btn => {
        btn.classList.remove(...activeClasses);
        btn.classList.add(...inactiveClasses);
    });
    
    const selectedBtn = document.getElementById(config.btnIdPrefix + tabName);
    if (selectedBtn) {
        selectedBtn.classList.remove(...inactiveClasses);
        selectedBtn.classList.add(...activeClasses);
    }
}

// ============================================
// Navigation
// ============================================

const NAV_LINKS = {
    A: {
        home: { href: '../../index.html', label: '首页 Home' },
        unit7: {
            label: 'Unit 7',
            triggerHref: 'present-continuous-course.html',
            pages: [
                { key: 'unit7-course', href: 'present-continuous-course.html', label: '📖 现在进行时 Course' },
                { key: 'unit7-homework', href: 'present-continuous-homework.html', label: '✏️ 作业 Homework' }
            ]
        },
        unit8: {
            label: 'Unit 8',
            triggerHref: '../unit8/gerunds-ball-sports.html',
            pages: [
                { key: 'unit8-sports', href: '../unit8/gerunds-ball-sports.html', label: '⚾ 球类运动 Sports' },
                { key: 'unit8-vehicles', href: '../unit8/amazing-vehicles-reading.html', label: '🚌 交通工具 Vehicles' },
                { key: 'unit8-reading', href: '../unit8/fun-things-we-do-reading.html', label: '📚 补充阅读 Reading' },
                { key: 'unit8-homework', href: '../unit8/question-words-grammar-homework.html', label: '✏️ 语法作业 Homework' }
            ]
        },
        unit9: {
            label: 'Unit 9',
            triggerHref: '../unit9/holiday-plans-grammar-review.html',
            pages: [
                { key: 'unit9-grammar', href: '../unit9/holiday-plans-grammar-review.html', label: '🌴 假期计划语法 Grammar' },
                { key: 'unit9-fairytales', href: '../unit9/fairy-tales-reading.html', label: '🏰 Fairy Tales 童话' }
            ]
        },
        sm3: {
            label: 'SM3',
            triggerHref: '../../sm3/unit0/explorers-be-good-at.html',
            pages: [
                { key: 'sm3-unit0', href: '../../sm3/unit0/explorers-be-good-at.html', label: '🧭 Unit 0 Explorers' },
                { key: 'sm3-unit1', href: '../../sm3/unit1/school-subjects-like-doing.html', label: '📚 Unit 1 Subjects' },
                { key: 'sm3-unit1-story', href: '../../sm3/unit1/story-part.html', label: '📖 Unit 1 Story' },
                { key: 'sm3-unit2', href: '../../sm3/unit2/there-is-there-are-picnic.html', label: '🧺 Unit 2 There be' },
                { key: 'sm3-unit2-breakfast', href: '../../sm3/unit2/breakfast-foods-simple-present.html', label: '🍳 Unit 2 Breakfast' },
                { key: 'sm3-unit3-routines', href: '../../sm3/unit3/daily-routines-frequency-adverbs.html', label: '⏰ Unit 3 Routines' },
                { key: 'sm3-unit3-saving-water', href: '../../sm3/unit3/saving-water.html', label: '💧 Unit 3 Saving Water' },
                { key: 'sm3-unit5-past', href: '../../sm3/unit5/past-was-were.html', label: '🕰️ Unit 5 Was / Were' },
                { key: 'sm3-unit6-comparatives', href: '../../sm3/unit6/comparatives-superlatives.html', label: '📏 Unit 6 Comparatives' },
                { key: 'sm3-unit6-numbers', href: '../../sm3/unit6/numbers-and-gadgets.html', label: '🔢 Unit 6 Numbers' },
                { key: 'sm3-unit5-trap', href: '../../sm3/unit5/the-trap-vocabulary.html', label: '🦈 Unit 5 The Trap' }
            ]
        },

        review: {
            label: '复习 Review',
            triggerHref: '../review/review-units-1-3.html',
            pages: [
                { key: 'review-units-1-3', href: '../review/review-units-1-3.html', label: '📝 Units 1-3 复习' },
                { key: 'review-unit-4', href: '../review/review-unit-4.html', label: '🍎 Unit 4 复习' },
                { key: 'review-unit-5', href: '../review/review-unit-5.html', label: '🛏️ Unit 5 复习' },
                { key: 'review-unit-5-lecture2', href: '../review/review-unit-5-lecture2.html', label: '❓ Unit 5 第二讲' }
            ]
        }
    },
    B_unit8: {
        home: { href: '../../index.html', label: '首页 Home' },
        unit7: {
            label: 'Unit 7',
            triggerHref: '../unit7/present-continuous-course.html',
            pages: [
                { key: 'unit7-course', href: '../unit7/present-continuous-course.html', label: '📖 现在进行时 Course' },
                { key: 'unit7-homework', href: '../unit7/present-continuous-homework.html', label: '✏️ 作业 Homework' }
            ]
        },
        unit8: {
            label: 'Unit 8',
            triggerHref: 'gerunds-ball-sports.html',
            pages: [
                { key: 'unit8-sports', href: 'gerunds-ball-sports.html', label: '⚾ 球类运动 Sports' },
                { key: 'unit8-vehicles', href: 'amazing-vehicles-reading.html', label: '🚌 交通工具 Vehicles' },
                { key: 'unit8-reading', href: 'fun-things-we-do-reading.html', label: '📚 补充阅读 Reading' },
                { key: 'unit8-homework', href: 'question-words-grammar-homework.html', label: '✏️ 语法作业 Homework' }
            ]
        },
        unit9: {
            label: 'Unit 9',
            triggerHref: '../unit9/holiday-plans-grammar-review.html',
            pages: [
                { key: 'unit9-grammar', href: '../unit9/holiday-plans-grammar-review.html', label: '🌴 假期计划语法 Grammar' },
                { key: 'unit9-fairytales', href: '../unit9/fairy-tales-reading.html', label: '🏰 Fairy Tales 童话' }
            ]
        },
        sm3: {
            label: 'SM3',
            triggerHref: '../../sm3/unit0/explorers-be-good-at.html',
            pages: [
                { key: 'sm3-unit0', href: '../../sm3/unit0/explorers-be-good-at.html', label: '🧭 Unit 0 Explorers' },
                { key: 'sm3-unit1', href: '../../sm3/unit1/school-subjects-like-doing.html', label: '📚 Unit 1 Subjects' },
                { key: 'sm3-unit1-story', href: '../../sm3/unit1/story-part.html', label: '📖 Unit 1 Story' },
                { key: 'sm3-unit2', href: '../../sm3/unit2/there-is-there-are-picnic.html', label: '🧺 Unit 2 There be' },
                { key: 'sm3-unit2-breakfast', href: '../../sm3/unit2/breakfast-foods-simple-present.html', label: '🍳 Unit 2 Breakfast' },
                { key: 'sm3-unit3-routines', href: '../../sm3/unit3/daily-routines-frequency-adverbs.html', label: '⏰ Unit 3 Routines' },
                { key: 'sm3-unit3-saving-water', href: '../../sm3/unit3/saving-water.html', label: '💧 Unit 3 Saving Water' },
                { key: 'sm3-unit5-past', href: '../../sm3/unit5/past-was-were.html', label: '🕰️ Unit 5 Was / Were' },
                { key: 'sm3-unit6-comparatives', href: '../../sm3/unit6/comparatives-superlatives.html', label: '📏 Unit 6 Comparatives' },
                { key: 'sm3-unit6-numbers', href: '../../sm3/unit6/numbers-and-gadgets.html', label: '🔢 Unit 6 Numbers' },
                { key: 'sm3-unit5-trap', href: '../../sm3/unit5/the-trap-vocabulary.html', label: '🦈 Unit 5 The Trap' }
            ]
        },

        review: {
            label: '复习 Review',
            triggerHref: '../review/review-units-1-3.html',
            pages: [
                { key: 'review-units-1-3', href: '../review/review-units-1-3.html', label: '📝 Units 1-3 复习' },
                { key: 'review-unit-4', href: '../review/review-unit-4.html', label: '🍎 Unit 4 复习' },
                { key: 'review-unit-5', href: '../review/review-unit-5.html', label: '🛏️ Unit 5 复习' },
                { key: 'review-unit-5-lecture2', href: '../review/review-unit-5-lecture2.html', label: '❓ Unit 5 第二讲' }
            ]
        }
    },
    B_unit9: {
        home: { href: '../../index.html', label: '首页 Home' },
        unit7: {
            label: 'Unit 7',
            triggerHref: '../unit7/present-continuous-course.html',
            pages: [
                { key: 'unit7-course', href: '../unit7/present-continuous-course.html', label: '📖 现在进行时 Course' },
                { key: 'unit7-homework', href: '../unit7/present-continuous-homework.html', label: '✏️ 作业 Homework' }
            ]
        },
        unit8: {
            label: 'Unit 8',
            triggerHref: '../unit8/gerunds-ball-sports.html',
            pages: [
                { key: 'unit8-sports', href: '../unit8/gerunds-ball-sports.html', label: '⚾ 球类运动 Sports' },
                { key: 'unit8-vehicles', href: '../unit8/amazing-vehicles-reading.html', label: '🚌 交通工具 Vehicles' },
                { key: 'unit8-reading', href: '../unit8/fun-things-we-do-reading.html', label: '📚 补充阅读 Reading' },
                { key: 'unit8-homework', href: '../unit8/question-words-grammar-homework.html', label: '✏️ 语法作业 Homework' }
            ]
        },
        unit9: {
            label: 'Unit 9',
            triggerHref: 'holiday-plans-grammar-review.html',
            pages: [
                { key: 'unit9-grammar', href: 'holiday-plans-grammar-review.html', label: '🌴 假期计划语法 Grammar' },
                { key: 'unit9-fairytales', href: 'fairy-tales-reading.html', label: '🏰 Fairy Tales 童话' }
            ]
        },
        sm3: {
            label: 'SM3',
            triggerHref: '../../sm3/unit0/explorers-be-good-at.html',
            pages: [
                { key: 'sm3-unit0', href: '../../sm3/unit0/explorers-be-good-at.html', label: '🧭 Unit 0 Explorers' },
                { key: 'sm3-unit1', href: '../../sm3/unit1/school-subjects-like-doing.html', label: '📚 Unit 1 Subjects' },
                { key: 'sm3-unit1-story', href: '../../sm3/unit1/story-part.html', label: '📖 Unit 1 Story' },
                { key: 'sm3-unit2', href: '../../sm3/unit2/there-is-there-are-picnic.html', label: '🧺 Unit 2 There be' },
                { key: 'sm3-unit2-breakfast', href: '../../sm3/unit2/breakfast-foods-simple-present.html', label: '🍳 Unit 2 Breakfast' },
                { key: 'sm3-unit3-routines', href: '../../sm3/unit3/daily-routines-frequency-adverbs.html', label: '⏰ Unit 3 Routines' },
                { key: 'sm3-unit3-saving-water', href: '../../sm3/unit3/saving-water.html', label: '💧 Unit 3 Saving Water' },
                { key: 'sm3-unit5-past', href: '../../sm3/unit5/past-was-were.html', label: '🕰️ Unit 5 Was / Were' },
                { key: 'sm3-unit6-comparatives', href: '../../sm3/unit6/comparatives-superlatives.html', label: '📏 Unit 6 Comparatives' },
                { key: 'sm3-unit6-numbers', href: '../../sm3/unit6/numbers-and-gadgets.html', label: '🔢 Unit 6 Numbers' },
                { key: 'sm3-unit5-trap', href: '../../sm3/unit5/the-trap-vocabulary.html', label: '🦈 Unit 5 The Trap' }
            ]
        },

        review: {
            label: '复习 Review',
            triggerHref: '../review/review-units-1-3.html',
            pages: [
                { key: 'review-units-1-3', href: '../review/review-units-1-3.html', label: '📝 Units 1-3 复习' },
                { key: 'review-unit-4', href: '../review/review-unit-4.html', label: '🍎 Unit 4 复习' },
                { key: 'review-unit-5', href: '../review/review-unit-5.html', label: '🛏️ Unit 5 复习' },
                { key: 'review-unit-5-lecture2', href: '../review/review-unit-5-lecture2.html', label: '❓ Unit 5 第二讲' }
            ]
        }
    },
    B_review: {
        home: { href: '../../index.html', label: '首页 Home' },
        unit7: {
            label: 'Unit 7',
            triggerHref: '../unit7/present-continuous-course.html',
            pages: [
                { key: 'unit7-course', href: '../unit7/present-continuous-course.html', label: '📖 现在进行时 Course' },
                { key: 'unit7-homework', href: '../unit7/present-continuous-homework.html', label: '✏️ 作业 Homework' }
            ]
        },
        unit8: {
            label: 'Unit 8',
            triggerHref: '../unit8/gerunds-ball-sports.html',
            pages: [
                { key: 'unit8-sports', href: '../unit8/gerunds-ball-sports.html', label: '⚾ 球类运动 Sports' },
                { key: 'unit8-vehicles', href: '../unit8/amazing-vehicles-reading.html', label: '🚌 交通工具 Vehicles' },
                { key: 'unit8-reading', href: '../unit8/fun-things-we-do-reading.html', label: '📚 补充阅读 Reading' },
                { key: 'unit8-homework', href: '../unit8/question-words-grammar-homework.html', label: '✏️ 语法作业 Homework' }
            ]
        },
        unit9: {
            label: 'Unit 9',
            triggerHref: '../unit9/holiday-plans-grammar-review.html',
            pages: [
                { key: 'unit9-grammar', href: '../unit9/holiday-plans-grammar-review.html', label: '🌴 假期计划语法 Grammar' },
                { key: 'unit9-fairytales', href: '../unit9/fairy-tales-reading.html', label: '🏰 Fairy Tales 童话' }
            ]
        },
        sm3: {
            label: 'SM3',
            triggerHref: '../../sm3/unit0/explorers-be-good-at.html',
            pages: [
                { key: 'sm3-unit0', href: '../../sm3/unit0/explorers-be-good-at.html', label: '🧭 Unit 0 Explorers' },
                { key: 'sm3-unit1', href: '../../sm3/unit1/school-subjects-like-doing.html', label: '📚 Unit 1 Subjects' },
                { key: 'sm3-unit1-story', href: '../../sm3/unit1/story-part.html', label: '📖 Unit 1 Story' },
                { key: 'sm3-unit2', href: '../../sm3/unit2/there-is-there-are-picnic.html', label: '🧺 Unit 2 There be' },
                { key: 'sm3-unit2-breakfast', href: '../../sm3/unit2/breakfast-foods-simple-present.html', label: '🍳 Unit 2 Breakfast' },
                { key: 'sm3-unit3-routines', href: '../../sm3/unit3/daily-routines-frequency-adverbs.html', label: '⏰ Unit 3 Routines' },
                { key: 'sm3-unit3-saving-water', href: '../../sm3/unit3/saving-water.html', label: '💧 Unit 3 Saving Water' },
                { key: 'sm3-unit5-past', href: '../../sm3/unit5/past-was-were.html', label: '🕰️ Unit 5 Was / Were' },
                { key: 'sm3-unit6-comparatives', href: '../../sm3/unit6/comparatives-superlatives.html', label: '📏 Unit 6 Comparatives' },
                { key: 'sm3-unit6-numbers', href: '../../sm3/unit6/numbers-and-gadgets.html', label: '🔢 Unit 6 Numbers' },
                { key: 'sm3-unit5-trap', href: '../../sm3/unit5/the-trap-vocabulary.html', label: '🦈 Unit 5 The Trap' }
            ]
        },

        review: {
            label: '复习 Review',
            triggerHref: 'review-units-1-3.html',
            pages: [
                { key: 'review-units-1-3', href: 'review-units-1-3.html', label: '📝 Units 1-3 复习' },
                { key: 'review-unit-4', href: 'review-unit-4.html', label: '🍎 Unit 4 复习' },
                { key: 'review-unit-5', href: 'review-unit-5.html', label: '🛏️ Unit 5 复习' },
                { key: 'review-unit-5-lecture2', href: 'review-unit-5-lecture2.html', label: '❓ Unit 5 第二讲' }
            ]
        }
    },
    'B_baseball-unit8': {
        home: { href: '../index.html', label: '首页 Home' },
        unit7: {
            label: 'Unit 7',
            triggerHref: '../unit7/baseball-present-continuous-course.html',
            pages: [
                { key: 'baseball-unit7-course', href: '../unit7/baseball-present-continuous-course.html', label: '⚾ 现在进行时 Course' },
                { key: 'baseball-unit7-homework', href: '../unit7/baseball-present-continuous-homework.html', label: '✏️ 作业 Homework' }
            ]
        },
        unit8: {
            label: 'Unit 8',
            triggerHref: 'baseball-gerunds-ball-sports.html',
            pages: [
                { key: 'baseball-unit8-sports', href: 'baseball-gerunds-ball-sports.html', label: '⚾ 球类运动 Sports' }
            ]
        },
        unit9: {
            label: 'Unit 9',
            triggerHref: '../../unit9/holiday-plans-grammar-review.html',
            pages: [
                { key: 'baseball-unit9-grammar', href: '../../unit9/holiday-plans-grammar-review.html', label: '🌴 假期计划语法 Grammar' },
                { key: 'baseball-unit9-fairytales', href: '../../unit9/fairy-tales-reading.html', label: '🏰 Fairy Tales 童话' }
            ]
        },
        sm3: {
            label: 'SM3',
            triggerHref: '../../../sm3/unit0/explorers-be-good-at.html',
            pages: [
                { key: 'sm3-unit0', href: '../../../sm3/unit0/explorers-be-good-at.html', label: '🧭 Unit 0 Explorers' },
                { key: 'sm3-unit1', href: '../../../sm3/unit1/school-subjects-like-doing.html', label: '📚 Unit 1 Subjects' },
                { key: 'sm3-unit1-story', href: '../../../sm3/unit1/story-part.html', label: '📖 Unit 1 Story' },
                { key: 'sm3-unit2', href: '../../../sm3/unit2/there-is-there-are-picnic.html', label: '🧺 Unit 2 There be' },
                { key: 'sm3-unit2-breakfast', href: '../../../sm3/unit2/breakfast-foods-simple-present.html', label: '🍳 Unit 2 Breakfast' },
                { key: 'sm3-unit3-routines', href: '../../../sm3/unit3/daily-routines-frequency-adverbs.html', label: '⏰ Unit 3 Routines' },
                { key: 'sm3-unit3-saving-water', href: '../../../sm3/unit3/saving-water.html', label: '💧 Unit 3 Saving Water' },
                { key: 'sm3-unit5-past', href: '../../../sm3/unit5/past-was-were.html', label: '🕰️ Unit 5 Was / Were' },
                { key: 'sm3-unit6-comparatives', href: '../../../sm3/unit6/comparatives-superlatives.html', label: '📏 Unit 6 Comparatives' },
                { key: 'sm3-unit6-numbers', href: '../../../sm3/unit6/numbers-and-gadgets.html', label: '🔢 Unit 6 Numbers' },
                { key: 'sm3-unit5-trap', href: '../../../sm3/unit5/the-trap-vocabulary.html', label: '🦈 Unit 5 The Trap' }
            ]
        },

        review: {
            label: '复习 Review',
            triggerHref: '../../review/review-units-1-3.html',
            pages: [
                { key: 'review-units-1-3', href: '../../review/review-units-1-3.html', label: '📝 Units 1-3 复习' },
                { key: 'review-unit-4', href: '../../review/review-unit-4.html', label: '🍎 Unit 4 复习' },
                { key: 'review-unit-5', href: '../../review/review-unit-5.html', label: '🛏️ Unit 5 复习' },
                { key: 'review-unit-5-lecture2', href: '../../review/review-unit-5-lecture2.html', label: '❓ Unit 5 第二讲' }
            ]
        }
    },
    B_sm3_unit0: {
        home: { href: '../../index.html', label: '首页 Home' },
        unit7: {
            label: 'Unit 7',
            triggerHref: '../../sm2/unit7/present-continuous-course.html',
            pages: [
                { key: 'unit7-course', href: '../../sm2/unit7/present-continuous-course.html', label: '📖 现在进行时 Course' },
                { key: 'unit7-homework', href: '../../sm2/unit7/present-continuous-homework.html', label: '✏️ 作业 Homework' }
            ]
        },
        unit8: {
            label: 'Unit 8',
            triggerHref: '../../sm2/unit8/gerunds-ball-sports.html',
            pages: [
                { key: 'unit8-sports', href: '../../sm2/unit8/gerunds-ball-sports.html', label: '⚾ 球类运动 Sports' },
                { key: 'unit8-vehicles', href: '../../sm2/unit8/amazing-vehicles-reading.html', label: '🚌 交通工具 Vehicles' },
                { key: 'unit8-reading', href: '../../sm2/unit8/fun-things-we-do-reading.html', label: '📚 补充阅读 Reading' },
                { key: 'unit8-homework', href: '../../sm2/unit8/question-words-grammar-homework.html', label: '✏️ 语法作业 Homework' }
            ]
        },
        unit9: {
            label: 'Unit 9',
            triggerHref: '../../sm2/unit9/holiday-plans-grammar-review.html',
            pages: [
                { key: 'unit9-grammar', href: '../../sm2/unit9/holiday-plans-grammar-review.html', label: '🌴 假期计划语法 Grammar' },
                { key: 'unit9-fairytales', href: '../../sm2/unit9/fairy-tales-reading.html', label: '🏰 Fairy Tales 童话' }
            ]
        },
        sm3: {
            label: 'SM3',
            triggerHref: 'explorers-be-good-at.html',
            pages: [
                { key: 'sm3-unit0', href: 'explorers-be-good-at.html', label: '🧭 Unit 0 Explorers' },
                { key: 'sm3-unit1', href: '../unit1/school-subjects-like-doing.html', label: '📚 Unit 1 Subjects' },
                { key: 'sm3-unit1-story', href: '../unit1/story-part.html', label: '📖 Unit 1 Story' },
                { key: 'sm3-unit2', href: '../unit2/there-is-there-are-picnic.html', label: '🧺 Unit 2 There be' },
                { key: 'sm3-unit2-breakfast', href: '../unit2/breakfast-foods-simple-present.html', label: '🍳 Unit 2 Breakfast' },
                { key: 'sm3-unit3-routines', href: '../unit3/daily-routines-frequency-adverbs.html', label: '⏰ Unit 3 Routines' },
                { key: 'sm3-unit3-saving-water', href: '../unit3/saving-water.html', label: '💧 Unit 3 Saving Water' },
                { key: 'sm3-unit5-past', href: '../unit5/past-was-were.html', label: '🕰️ Unit 5 Was / Were' },
                { key: 'sm3-unit6-comparatives', href: '../unit6/comparatives-superlatives.html', label: '📏 Unit 6 Comparatives' },
                { key: 'sm3-unit6-numbers', href: '../unit6/numbers-and-gadgets.html', label: '🔢 Unit 6 Numbers' },
                { key: 'sm3-unit5-trap', href: '../unit5/the-trap-vocabulary.html', label: '🦈 Unit 5 The Trap' }
            ]
        },
        review: {
            label: '复习 Review',
            triggerHref: '../../sm2/review/review-units-1-3.html',
            pages: [
                { key: 'review-units-1-3', href: '../../sm2/review/review-units-1-3.html', label: '📝 Units 1-3 复习' },
                { key: 'review-unit-4', href: '../../sm2/review/review-unit-4.html', label: '🍎 Unit 4 复习' },
                { key: 'review-unit-5', href: '../../sm2/review/review-unit-5.html', label: '🛏️ Unit 5 复习' },
                { key: 'review-unit-5-lecture2', href: '../../sm2/review/review-unit-5-lecture2.html', label: '❓ Unit 5 第二讲' }
            ]
        }
    },
    B_sm3_unit1: {
        home: { href: '../../index.html', label: '首页 Home' },
        unit7: {
            label: 'Unit 7',
            triggerHref: '../../sm2/unit7/present-continuous-course.html',
            pages: [
                { key: 'unit7-course', href: '../../sm2/unit7/present-continuous-course.html', label: '📖 现在进行时 Course' },
                { key: 'unit7-homework', href: '../../sm2/unit7/present-continuous-homework.html', label: '✏️ 作业 Homework' }
            ]
        },
        unit8: {
            label: 'Unit 8',
            triggerHref: '../../sm2/unit8/gerunds-ball-sports.html',
            pages: [
                { key: 'unit8-sports', href: '../../sm2/unit8/gerunds-ball-sports.html', label: '⚾ 球类运动 Sports' },
                { key: 'unit8-vehicles', href: '../../sm2/unit8/amazing-vehicles-reading.html', label: '🚌 交通工具 Vehicles' },
                { key: 'unit8-reading', href: '../../sm2/unit8/fun-things-we-do-reading.html', label: '📚 补充阅读 Reading' },
                { key: 'unit8-homework', href: '../../sm2/unit8/question-words-grammar-homework.html', label: '✏️ 语法作业 Homework' }
            ]
        },
        unit9: {
            label: 'Unit 9',
            triggerHref: '../../sm2/unit9/holiday-plans-grammar-review.html',
            pages: [
                { key: 'unit9-grammar', href: '../../sm2/unit9/holiday-plans-grammar-review.html', label: '🌴 假期计划语法 Grammar' },
                { key: 'unit9-fairytales', href: '../../sm2/unit9/fairy-tales-reading.html', label: '🏰 Fairy Tales 童话' }
            ]
        },
        sm3: {
            label: 'SM3',
            triggerHref: '../unit0/explorers-be-good-at.html',
            pages: [
                { key: 'sm3-unit0', href: '../unit0/explorers-be-good-at.html', label: '🧭 Unit 0 Explorers' },
                { key: 'sm3-unit1', href: 'school-subjects-like-doing.html', label: '📚 Unit 1 Subjects' },
                { key: 'sm3-unit1-story', href: 'story-part.html', label: '📖 Unit 1 Story' },
                { key: 'sm3-unit2', href: '../unit2/there-is-there-are-picnic.html', label: '🧺 Unit 2 There be' },
                { key: 'sm3-unit2-breakfast', href: '../unit2/breakfast-foods-simple-present.html', label: '🍳 Unit 2 Breakfast' },
                { key: 'sm3-unit3-routines', href: '../unit3/daily-routines-frequency-adverbs.html', label: '⏰ Unit 3 Routines' },
                { key: 'sm3-unit3-saving-water', href: '../unit3/saving-water.html', label: '💧 Unit 3 Saving Water' },
                { key: 'sm3-unit5-past', href: '../unit5/past-was-were.html', label: '🕰️ Unit 5 Was / Were' },
                { key: 'sm3-unit6-comparatives', href: '../unit6/comparatives-superlatives.html', label: '📏 Unit 6 Comparatives' },
                { key: 'sm3-unit6-numbers', href: '../unit6/numbers-and-gadgets.html', label: '🔢 Unit 6 Numbers' },
                { key: 'sm3-unit5-trap', href: '../unit5/the-trap-vocabulary.html', label: '🦈 Unit 5 The Trap' }
            ]
        },
        review: {
            label: '复习 Review',
            triggerHref: '../../sm2/review/review-units-1-3.html',
            pages: [
                { key: 'review-units-1-3', href: '../../sm2/review/review-units-1-3.html', label: '📝 Units 1-3 复习' },
                { key: 'review-unit-4', href: '../../sm2/review/review-unit-4.html', label: '🍎 Unit 4 复习' },
                { key: 'review-unit-5', href: '../../sm2/review/review-unit-5.html', label: '🛏️ Unit 5 复习' },
                { key: 'review-unit-5-lecture2', href: '../../sm2/review/review-unit-5-lecture2.html', label: '❓ Unit 5 第二讲' }
            ]
        }
    },
    B_sm3_unit2: {
        home: { href: '../../index.html', label: '首页 Home' },
        unit7: {
            label: 'Unit 7',
            triggerHref: '../../sm2/unit7/present-continuous-course.html',
            pages: [
                { key: 'unit7-course', href: '../../sm2/unit7/present-continuous-course.html', label: '📖 现在进行时 Course' },
                { key: 'unit7-homework', href: '../../sm2/unit7/present-continuous-homework.html', label: '✏️ 作业 Homework' }
            ]
        },
        unit8: {
            label: 'Unit 8',
            triggerHref: '../../sm2/unit8/gerunds-ball-sports.html',
            pages: [
                { key: 'unit8-sports', href: '../../sm2/unit8/gerunds-ball-sports.html', label: '⚾ 球类运动 Sports' },
                { key: 'unit8-vehicles', href: '../../sm2/unit8/amazing-vehicles-reading.html', label: '🚌 交通工具 Vehicles' },
                { key: 'unit8-reading', href: '../../sm2/unit8/fun-things-we-do-reading.html', label: '📚 补充阅读 Reading' },
                { key: 'unit8-homework', href: '../../sm2/unit8/question-words-grammar-homework.html', label: '✏️ 语法作业 Homework' }
            ]
        },
        unit9: {
            label: 'Unit 9',
            triggerHref: '../../sm2/unit9/holiday-plans-grammar-review.html',
            pages: [
                { key: 'unit9-grammar', href: '../../sm2/unit9/holiday-plans-grammar-review.html', label: '🌴 假期计划语法 Grammar' },
                { key: 'unit9-fairytales', href: '../../sm2/unit9/fairy-tales-reading.html', label: '🏰 Fairy Tales 童话' }
            ]
        },
        sm3: {
            label: 'SM3',
            triggerHref: '../unit0/explorers-be-good-at.html',
            pages: [
                { key: 'sm3-unit0', href: '../unit0/explorers-be-good-at.html', label: '🧭 Unit 0 Explorers' },
                { key: 'sm3-unit1', href: '../unit1/school-subjects-like-doing.html', label: '📚 Unit 1 Subjects' },
                { key: 'sm3-unit1-story', href: '../unit1/story-part.html', label: '📖 Unit 1 Story' },
                { key: 'sm3-unit2', href: 'there-is-there-are-picnic.html', label: '🧺 Unit 2 There be' },
                { key: 'sm3-unit2-breakfast', href: 'breakfast-foods-simple-present.html', label: '🍳 Unit 2 Breakfast' },
                { key: 'sm3-unit3-routines', href: '../unit3/daily-routines-frequency-adverbs.html', label: '⏰ Unit 3 Routines' },
                { key: 'sm3-unit3-saving-water', href: '../unit3/saving-water.html', label: '💧 Unit 3 Saving Water' },
                { key: 'sm3-unit5-past', href: '../unit5/past-was-were.html', label: '🕰️ Unit 5 Was / Were' },
                { key: 'sm3-unit6-comparatives', href: '../unit6/comparatives-superlatives.html', label: '📏 Unit 6 Comparatives' },
                { key: 'sm3-unit6-numbers', href: '../unit6/numbers-and-gadgets.html', label: '🔢 Unit 6 Numbers' },
                { key: 'sm3-unit5-trap', href: '../unit5/the-trap-vocabulary.html', label: '🦈 Unit 5 The Trap' }
            ]
        },
        review: {
            label: '复习 Review',
            triggerHref: '../../sm2/review/review-units-1-3.html',
            pages: [
                { key: 'review-units-1-3', href: '../../sm2/review/review-units-1-3.html', label: '📝 Units 1-3 复习' },
                { key: 'review-unit-4', href: '../../sm2/review/review-unit-4.html', label: '🍎 Unit 4 复习' },
                { key: 'review-unit-5', href: '../../sm2/review/review-unit-5.html', label: '🛏️ Unit 5 复习' },
                { key: 'review-unit-5-lecture2', href: '../../sm2/review/review-unit-5-lecture2.html', label: '❓ Unit 5 第二讲' }
            ]
        }
    },
    C: {
        'baseball-unit7-course': {
            home: { href: '../index.html', label: '⚾ Super Minds' },
            links: [
                { href: '../index.html', label: '🏠 首页' },
                { href: 'baseball-present-continuous-homework.html', label: '📚 课后作业' },
                { href: '../unit8/baseball-gerunds-ball-sports.html', label: '🏏 Unit 8' },
                { href: '../../unit9/holiday-plans-grammar-review.html', label: '🌴 Unit 9' },
                { href: '../../unit9/fairy-tales-reading.html', label: '🏰 Fairy Tales' },
                { href: '../../review/review-units-1-3.html', label: '📝 复习 1-3' },
                { href: '../../review/review-unit-4.html', label: '🍎 复习 4' },
                { href: '../../review/review-unit-5.html', label: '🛏️ 复习 5' },
                { href: '../../review/review-unit-5-lecture2.html', label: '❓ Unit 5 第二讲' },
                { href: '../../../sm3/unit1/story-part.html', label: '📖 SM3 Unit 1 Story' },
                { href: '../../../sm3/unit2/there-is-there-are-picnic.html', label: '🧺 SM3 Unit 2 There be' },
                { href: '../../../sm3/unit2/breakfast-foods-simple-present.html', label: '🍳 SM3 Unit 2 Breakfast' },
                { href: '../../../sm3/unit3/daily-routines-frequency-adverbs.html', label: '⏰ SM3 Unit 3 Routines' },
                { href: '../../../sm3/unit3/saving-water.html', label: '💧 SM3 Unit 3 Saving Water' }
            ],
            activeLabel: '⚾ Unit 7',
            separators: [0, 1, 2, 3, 4, 5, 8]
        },
        'baseball-unit7-homework': {
            home: { href: '../index.html', label: '⚾ Super Minds' },
            links: [
                { href: '../index.html', label: '🏠 首页' },
                { href: 'baseball-present-continuous-course.html', label: '⚾ Unit 7' },
                { href: '../unit8/baseball-gerunds-ball-sports.html', label: '🏏 Unit 8' },
                { href: '../../unit9/holiday-plans-grammar-review.html', label: '🌴 Unit 9' },
                { href: '../../unit9/fairy-tales-reading.html', label: '🏰 Fairy Tales' },
                { href: '../../review/review-units-1-3.html', label: '📝 复习 1-3' },
                { href: '../../review/review-unit-4.html', label: '🍎 复习 4' },
                { href: '../../review/review-unit-5.html', label: '🛏️ 复习 5' },
                { href: '../../review/review-unit-5-lecture2.html', label: '❓ Unit 5 第二讲' },
                { href: '../../../sm3/unit1/story-part.html', label: '📖 SM3 Unit 1 Story' },
                { href: '../../../sm3/unit2/there-is-there-are-picnic.html', label: '🧺 SM3 Unit 2 There be' },
                { href: '../../../sm3/unit2/breakfast-foods-simple-present.html', label: '🍳 SM3 Unit 2 Breakfast' },
                { href: '../../../sm3/unit3/daily-routines-frequency-adverbs.html', label: '⏰ SM3 Unit 3 Routines' },
                { href: '../../../sm3/unit3/saving-water.html', label: '💧 SM3 Unit 3 Saving Water' }
            ],
            activeLabel: '📚 课后作业',
            separators: [0, 1, 2, 3, 4, 5, 8]
        }
    }
};

NAV_LINKS.B_sm3_unit3 = {
    ...NAV_LINKS.B_sm3_unit2,
    sm3: {
        ...NAV_LINKS.B_sm3_unit2.sm3,
        pages: [
            { key: 'sm3-unit0', href: '../unit0/explorers-be-good-at.html', label: '🧭 Unit 0 Explorers' },
            { key: 'sm3-unit1', href: '../unit1/school-subjects-like-doing.html', label: '📚 Unit 1 Subjects' },
            { key: 'sm3-unit1-story', href: '../unit1/story-part.html', label: '📖 Unit 1 Story' },
            { key: 'sm3-unit2', href: '../unit2/there-is-there-are-picnic.html', label: '🧺 Unit 2 There be' },
            { key: 'sm3-unit2-breakfast', href: '../unit2/breakfast-foods-simple-present.html', label: '🍳 Unit 2 Breakfast' },
            { key: 'sm3-unit3-routines', href: 'daily-routines-frequency-adverbs.html', label: '⏰ Unit 3 Routines' },
            { key: 'sm3-unit3-saving-water', href: 'saving-water.html', label: '💧 Unit 3 Saving Water' },
            { key: 'sm3-unit5-past', href: '../unit5/past-was-were.html', label: '🕰️ Unit 5 Was / Were' },
            { key: 'sm3-unit6-comparatives', href: '../unit6/comparatives-superlatives.html', label: '📏 Unit 6 Comparatives' },
            { key: 'sm3-unit6-numbers', href: '../unit6/numbers-and-gadgets.html', label: '🔢 Unit 6 Numbers' },
            { key: 'sm3-unit5-trap', href: '../unit5/the-trap-vocabulary.html', label: '🦈 Unit 5 The Trap' }
        ]
    }
};

NAV_LINKS.B_sm3_unit5 = {
    ...NAV_LINKS.B_sm3_unit3,
    sm3: {
        ...NAV_LINKS.B_sm3_unit3.sm3,
        pages: [
            { key: 'sm3-unit0', href: '../unit0/explorers-be-good-at.html', label: '🧭 Unit 0 Explorers' },
            { key: 'sm3-unit1', href: '../unit1/school-subjects-like-doing.html', label: '📚 Unit 1 Subjects' },
            { key: 'sm3-unit1-story', href: '../unit1/story-part.html', label: '📖 Unit 1 Story' },
            { key: 'sm3-unit2', href: '../unit2/there-is-there-are-picnic.html', label: '🧺 Unit 2 There be' },
            { key: 'sm3-unit2-breakfast', href: '../unit2/breakfast-foods-simple-present.html', label: '🍳 Unit 2 Breakfast' },
            { key: 'sm3-unit3-routines', href: '../unit3/daily-routines-frequency-adverbs.html', label: '⏰ Unit 3 Routines' },
            { key: 'sm3-unit3-saving-water', href: '../unit3/saving-water.html', label: '💧 Unit 3 Saving Water' },
            { key: 'sm3-unit5-past', href: 'past-was-were.html', label: '🕰️ Unit 5 Was / Were' },
            { key: 'sm3-unit6-comparatives', href: '../unit6/comparatives-superlatives.html', label: '📏 Unit 6 Comparatives' },
            { key: 'sm3-unit6-numbers', href: '../unit6/numbers-and-gadgets.html', label: '🔢 Unit 6 Numbers' },
            { key: 'sm3-unit5-trap', href: 'the-trap-vocabulary.html', label: '🦈 Unit 5 The Trap' }
        ]
    }
};

NAV_LINKS.B_sm3_unit6 = {
    ...NAV_LINKS.B_sm3_unit5,
    sm3: {
        ...NAV_LINKS.B_sm3_unit5.sm3,
        pages: [
            { key: 'sm3-unit0', href: '../unit0/explorers-be-good-at.html', label: '🧭 Unit 0 Explorers' },
            { key: 'sm3-unit1', href: '../unit1/school-subjects-like-doing.html', label: '📚 Unit 1 Subjects' },
            { key: 'sm3-unit1-story', href: '../unit1/story-part.html', label: '📖 Unit 1 Story' },
            { key: 'sm3-unit2', href: '../unit2/there-is-there-are-picnic.html', label: '🧺 Unit 2 Picnic' },
            { key: 'sm3-unit2-breakfast', href: '../unit2/breakfast-foods-simple-present.html', label: '🍳 Unit 2 Breakfast' },
            { key: 'sm3-unit3-routines', href: '../unit3/daily-routines-frequency-adverbs.html', label: '⏰ Unit 3 Routines' },
            { key: 'sm3-unit3-saving-water', href: '../unit3/saving-water.html', label: '💧 Unit 3 Saving Water' },
            { key: 'sm3-unit5-past', href: '../unit5/past-was-were.html', label: '🕰️ Unit 5 Was / Were' },
            { key: 'sm3-unit5-trap', href: '../unit5/the-trap-vocabulary.html', label: '🦈 Unit 5 The Trap' },
            { key: 'sm3-unit6-comparatives', href: 'comparatives-superlatives.html', label: '📏 Unit 6 Comparatives' },
            { key: 'sm3-unit6-numbers', href: 'numbers-and-gadgets.html', label: '🔢 Unit 6 Numbers' }
        ]
    }
};

function getUnitFromActive(active) {
    if (active.startsWith('baseball-unit7')) return 'baseball-unit7';
    if (active.startsWith('baseball-unit8')) return 'baseball-unit8';
    if (active.startsWith('sm3-unit0')) return 'sm3_unit0';
    if (active.startsWith('sm3-unit1')) return 'sm3_unit1';
    if (active.startsWith('sm3-unit2')) return 'sm3_unit2';
    if (active.startsWith('sm3-unit3')) return 'sm3_unit3';
    if (active.startsWith('sm3-unit5')) return 'sm3_unit5';
    if (active.startsWith('sm3-unit6')) return 'sm3_unit6';
    if (active.startsWith('unit7')) return 'unit7';
    if (active.startsWith('unit8')) return 'unit8';
    if (active.startsWith('unit9')) return 'unit9';
    if (active.startsWith('review')) return 'review';
    return '';
}

function renderNav(config) {
    const container = document.getElementById('site-nav');
    if (!container) return;

    let html = '';
    switch (config.pattern) {
        case 'A':
            html = buildNavPatternA(config.active);
            break;
        case 'B':
            html = buildNavPatternB(config.active, config.brandIcon);
            break;
        case 'C':
            html = buildNavPatternC(config.active);
            break;

    }
    
    container.outerHTML = html;
    
    // Bind mobile menu toggle via addEventListener instead of inline onclick
    const mobileBtn = document.querySelector('#site-nav button[data-action="toggle-mobile-menu"]');
    if (mobileBtn) {
        mobileBtn.addEventListener('click', toggleMobileMenu);
    }
}

function buildNavPatternA(active) {
    const links = NAV_LINKS.A;
    const isSm2 = !active.startsWith('sm3-unit');
    const isSm3 = active.startsWith('sm3-unit');
    const hasSm3 = links.sm3;

    const homeClass = (!isSm2 && !isSm3)
        ? 'px-3 py-2 text-sm font-medium text-white bg-white/20 rounded-lg border-b-2 border-yellow-400'
        : 'px-3 py-2 text-sm font-medium text-white/90 hover:text-white hover:bg-white/10 rounded-lg transition-all';

    function triggerClass(isActive) {
        return isActive
            ? 'px-3 py-2 text-sm font-medium text-white bg-white/20 rounded-lg border-b-2 border-yellow-400 flex items-center gap-1'
            : 'px-3 py-2 text-sm font-medium text-white/90 hover:text-white hover:bg-white/10 rounded-lg transition-all flex items-center gap-1';
    }

    function dropdownItemClass(itemKey) {
        return active === itemKey
            ? 'block px-4 py-2 text-sm text-gray-700 bg-blue-50 font-medium whitespace-normal break-words leading-snug'
            : 'block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 whitespace-normal break-words leading-snug';
    }

    function mobileItemClass(itemKey) {
        return active === itemKey
            ? 'block px-3 py-2 text-sm font-medium text-white bg-white/20 rounded-lg border-l-4 border-yellow-400'
            : 'block px-3 py-2 text-sm font-medium text-white/90 hover:text-white hover:bg-white/10 rounded-lg transition-all';
    }

    function sm2Group(label, pages) {
        return '<div class="min-w-40">\n' +
            '                                <div class="px-3 py-1 text-xs font-bold text-gray-400 uppercase tracking-wider mt-1">' + label + '</div>\n' +
            '                                ' + pages.map(function(p) { return '<a href="' + p.href + '" class="' + dropdownItemClass(p.key) + '">' + p.label + '</a>'; }).join('\n                                ') + '\n' +
            '                            </div>';
    }

    function mobileGroup(label, pages) {
        return '<div class="text-white/70 text-xs mt-2 mb-1">' + label + '</div>\n' +
            pages.map(function(p) { return '<a href="' + p.href + '" class="' + mobileItemClass(p.key) + '">' + p.label + '</a>'; }).join('\n');
    }

    function mobileSection(label, content, isOpen) {
        return '<details class="rounded-lg bg-white/5" ' + (isOpen ? 'open' : '') + '>\n' +
            '                            <summary class="cursor-pointer select-none px-3 py-2 text-sm font-bold text-white list-none">' + label + '</summary>\n' +
            '                            <div class="px-3 pb-3 space-y-1">\n' +
            '                                ' + content + '\n' +
            '                            </div>\n' +
            '                        </details>';
    }

    var sm2Groups = [
        sm2Group('Unit 7', links.unit7.pages),
        sm2Group('Unit 8', links.unit8.pages),
        sm2Group('Unit 9', links.unit9.pages),
        sm2Group('复习 Review', links.review.pages)
    ].join('\n                            ');

    var sm3Groups = hasSm3 ? [
        sm2Group('Unit 0', links.sm3.pages.filter(function(p) { return p.key === 'sm3-unit0'; })),
        sm2Group('Unit 1', links.sm3.pages.filter(function(p) { return p.key === 'sm3-unit1' || p.key === 'sm3-unit1-story'; })),
        sm2Group('Unit 2', links.sm3.pages.filter(function(p) { return p.key.startsWith('sm3-unit2'); })),
        sm2Group('Unit 3', links.sm3.pages.filter(function(p) { return p.key.startsWith('sm3-unit3'); })),
        sm2Group('Unit 5', links.sm3.pages.filter(function(p) { return p.key.startsWith('sm3-unit5'); })),
        sm2Group('Unit 6', links.sm3.pages.filter(function(p) { return p.key.startsWith('sm3-unit6'); }))
    ].join('\n                            ') : '';

    var mobileSm3Groups = hasSm3 ? [
        mobileGroup('Unit 0', links.sm3.pages.filter(function(p) { return p.key === 'sm3-unit0'; })),
        mobileGroup('Unit 1', links.sm3.pages.filter(function(p) { return p.key === 'sm3-unit1' || p.key === 'sm3-unit1-story'; })),
        mobileGroup('Unit 2', links.sm3.pages.filter(function(p) { return p.key.startsWith('sm3-unit2'); })),
        mobileGroup('Unit 3', links.sm3.pages.filter(function(p) { return p.key.startsWith('sm3-unit3'); })),
        mobileGroup('Unit 5', links.sm3.pages.filter(function(p) { return p.key.startsWith('sm3-unit5'); })),
        mobileGroup('Unit 6', links.sm3.pages.filter(function(p) { return p.key.startsWith('sm3-unit6'); }))
    ].join('\n                        ') : '';

    var mobileSm2Content = [
        mobileGroup('Unit 7', links.unit7.pages),
        mobileGroup('Unit 8', links.unit8.pages),
        mobileGroup('Unit 9', links.unit9.pages),
        mobileGroup('复习 Review', links.review.pages)
    ].join('\n                                ');

    var mobileSm3Section = hasSm3 ? mobileSection('SM3', mobileSm3Groups, isSm3) : '';

    return '<nav id="site-nav" class="sticky top-0 z-50 bg-gradient-to-r from-blue-600 to-blue-800 border-b-4 border-yellow-400 shadow-lg mb-8 -mt-4 -mx-4 px-4 md:-mx-8 md:px-8">\n' +
        '        <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">\n' +
        '            <div class="flex items-center justify-between h-14">\n' +
        '                <div class="flex items-center space-x-3">\n' +
        '                    <i data-lucide="book-open" class="text-white w-6 h-6"></i>\n' +
        '                    <span class="text-white text-lg font-bold">Super Minds</span>\n' +
        '                </div>\n' +
        '                <div class="hidden md:flex space-x-1 items-center">\n' +
        '                    <a href="' + links.home.href + '" class="' + homeClass + '">' + links.home.label + '</a>\n' +
        '                    <div class="relative group">\n' +
        '                        <a href="#" class="' + triggerClass(isSm2) + '" onclick="return false" aria-haspopup="true">SM2 <i data-lucide="chevron-down" class="w-4 h-4"></i></a>\n' +
        '                        <div class="absolute right-0 top-full w-[42rem] max-w-[calc(100vw-2rem)] max-h-[calc(100vh-5rem)] overflow-y-auto overscroll-contain bg-white rounded-lg shadow-lg p-3 hidden group-hover:grid group-focus-within:grid grid-cols-2 lg:grid-cols-4 gap-x-6 z-50">\n' +
        '                            ' + sm2Groups + '\n' +
        '                        </div>\n' +
        '                    </div>\n' +
        (hasSm3 ?
        '                    <div class="relative group">\n' +
        '                        <a href="' + links.sm3.triggerHref + '" class="' + triggerClass(isSm3) + '" aria-haspopup="true">SM3 <i data-lucide="chevron-down" class="w-4 h-4"></i></a>\n' +
        '                        <div class="absolute right-0 top-full min-w-72 max-h-[calc(100vh-5rem)] overflow-y-auto overscroll-contain bg-white rounded-lg shadow-lg py-2 hidden group-hover:block group-focus-within:block z-50">\n' +
        '                            ' + sm3Groups + '\n' +
        '                        </div>\n' +
        '                    </div>\n'
        : '') +
        '                </div>\n' +
        '                <button type="button" data-action="toggle-mobile-menu" aria-label="Toggle navigation menu" class="md:hidden text-white p-2 rounded-lg hover:bg-white/10">\n' +
        '                    <i data-lucide="menu" class="w-6 h-6"></i>\n' +
        '                </button>\n' +
        '            </div>\n' +
        '            <div id="mobileMenu" class="hidden md:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain pb-4">\n' +
        '                <div class="flex flex-col space-y-2">\n' +
        '                    <a href="' + links.home.href + '" class="px-3 py-2 text-sm font-medium text-white/90 hover:text-white hover:bg-white/10 rounded-lg transition-all">' + links.home.label + '</a>\n' +
        '                    ' + mobileSection('SM2', mobileSm2Content, isSm2) + '\n' +
        (hasSm3 ? '                    ' + mobileSm3Section + '\n' : '') +
        '                </div>\n' +
        '            </div>\n' +
        '        </div>\n' +
        '    </nav>';
}

function buildNavPatternB(active, brandIcon) {
    const unit = getUnitFromActive(active);
    const links = NAV_LINKS['B_' + unit];
    if (!links) return '';
    
    const icon = brandIcon || 'fa-baseball-ball';
    const isSm2 = !active.startsWith('sm3-unit');
    const isSm3 = active.startsWith('sm3-unit');
    const hasSm3 = links.sm3;

    const homeClass = 'nav-link px-3 py-2 text-sm font-medium';

    function triggerClass(isActive) {
        return isActive
            ? 'nav-link px-3 py-2 text-sm font-medium border-b-2 border-red-500'
            : 'nav-link px-3 py-2 text-sm font-medium';
    }

    function dropdownItemClass(itemKey) {
        return active === itemKey
            ? 'block px-4 py-2 text-sm text-gray-700 bg-gray-100 font-medium whitespace-normal break-words leading-snug'
            : 'block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 whitespace-normal break-words leading-snug';
    }

    function mobileItemClass(itemKey) {
        return active === itemKey
            ? 'nav-link px-3 py-2 text-sm font-medium block text-white border-l-4 border-red-500 pl-4'
            : 'nav-link px-3 py-2 text-sm font-medium block';
    }

    // Build SM2 mega-dropdown content — one group per unit
    function sm2Group(label, pages) {
        return '<div class="min-w-40">\n' +
            '                                <div class="px-3 py-1 text-xs font-bold text-gray-400 uppercase tracking-wider mt-1">' + label + '</div>\n' +
            '                                ' + pages.map(function(p) { return '<a href="' + p.href + '" class="' + dropdownItemClass(p.key) + '">' + p.label + '</a>'; }).join('\n                                ') + '\n' +
            '                            </div>';
    }

    function mobileGroup(label, pages) {
        return '<div class="text-white/70 text-xs mt-2 mb-1">' + label + '</div>\n' +
            pages.map(function(p) { return '<a href="' + p.href + '" class="' + mobileItemClass(p.key) + '">' + p.label + '</a>'; }).join('\n');
    }

    function mobileSection(label, content, isOpen) {
        return '<details class="rounded-lg bg-white/5" ' + (isOpen ? 'open' : '') + '>\n' +
            '                            <summary class="cursor-pointer select-none px-3 py-2 text-sm font-bold text-white list-none">' + label + '</summary>\n' +
            '                            <div class="px-3 pb-3 space-y-1">\n' +
            '                                ' + content + '\n' +
            '                            </div>\n' +
            '                        </details>';
    }

    var sm2Groups = [
        sm2Group('Unit 7', links.unit7.pages),
        sm2Group('Unit 8', links.unit8.pages),
        sm2Group('Unit 9', links.unit9.pages),
        sm2Group('复习 Review', links.review.pages)
    ].join('\n                            ');

    var sm3Groups = hasSm3 ? [
        sm2Group('Unit 0', links.sm3.pages.filter(function(p) { return p.key === 'sm3-unit0'; })),
        sm2Group('Unit 1', links.sm3.pages.filter(function(p) { return p.key === 'sm3-unit1' || p.key === 'sm3-unit1-story'; })),
        sm2Group('Unit 2', links.sm3.pages.filter(function(p) { return p.key.startsWith('sm3-unit2'); })),
        sm2Group('Unit 3', links.sm3.pages.filter(function(p) { return p.key.startsWith('sm3-unit3'); })),
        sm2Group('Unit 5', links.sm3.pages.filter(function(p) { return p.key.startsWith('sm3-unit5'); })),
        sm2Group('Unit 6', links.sm3.pages.filter(function(p) { return p.key.startsWith('sm3-unit6'); }))
    ].join('\n                            ') : '';

    var mobileSm3Groups = hasSm3 ? [
        mobileGroup('Unit 0', links.sm3.pages.filter(function(p) { return p.key === 'sm3-unit0'; })),
        mobileGroup('Unit 1', links.sm3.pages.filter(function(p) { return p.key === 'sm3-unit1' || p.key === 'sm3-unit1-story'; })),
        mobileGroup('Unit 2', links.sm3.pages.filter(function(p) { return p.key.startsWith('sm3-unit2'); })),
        mobileGroup('Unit 3', links.sm3.pages.filter(function(p) { return p.key.startsWith('sm3-unit3'); })),
        mobileGroup('Unit 5', links.sm3.pages.filter(function(p) { return p.key.startsWith('sm3-unit5'); })),
        mobileGroup('Unit 6', links.sm3.pages.filter(function(p) { return p.key.startsWith('sm3-unit6'); }))
    ].join('\n                        ') : '';

    var mobileSm2Content = [
        mobileGroup('Unit 7', links.unit7.pages),
        mobileGroup('Unit 8', links.unit8.pages),
        mobileGroup('Unit 9', links.unit9.pages),
        mobileGroup('复习 Review', links.review.pages)
    ].join('\n                                ');

    var mobileSm3Section = hasSm3 ? mobileSection('SM3', mobileSm3Groups, isSm3) : '';

    return '<nav id="site-nav" class="sticky top-0 z-50 bg-gradient-to-r from-green-900 to-green-800 border-b-4 border-red-700 shadow-lg">\n' +
        '        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">\n' +
        '            <div class="flex items-center justify-between h-16">\n' +
        '                <div class="flex items-center space-x-4">\n' +
        '                    <i class="fas ' + icon + ' text-white text-2xl"></i>\n' +
        '                    <span class="baseball-font text-white text-xl font-bold">Super Minds</span>\n' +
        '                </div>\n' +
        '                <div class="hidden md:flex space-x-6">\n' +
        '                    <a href="' + links.home.href + '" class="' + homeClass + '">' + links.home.label + '</a>\n' +
        '                    <div class="relative group">\n' +
        '                        <a href="#" class="' + triggerClass(isSm2) + '" onclick="return false" aria-haspopup="true">SM2 <i class="fas fa-chevron-down text-xs"></i></a>\n' +
        '                        <div class="absolute right-0 top-full w-[42rem] max-w-[calc(100vw-2rem)] max-h-[calc(100vh-5rem)] overflow-y-auto overscroll-contain bg-white rounded-lg shadow-lg p-3 hidden group-hover:grid group-focus-within:grid grid-cols-2 lg:grid-cols-4 gap-x-6 z-50">\n' +
        '                            ' + sm2Groups + '\n' +
        '                        </div>\n' +
        '                    </div>\n' +
        (hasSm3 ?
        '                    <div class="relative group">\n' +
        '                        <a href="' + links.sm3.triggerHref + '" class="' + triggerClass(isSm3) + '" aria-haspopup="true">SM3 <i class="fas fa-chevron-down text-xs"></i></a>\n' +
        '                        <div class="absolute right-0 top-full min-w-72 max-h-[calc(100vh-5rem)] overflow-y-auto overscroll-contain bg-white rounded-lg shadow-lg py-2 hidden group-hover:block group-focus-within:block z-50">\n' +
        '                            ' + sm3Groups + '\n' +
        '                        </div>\n' +
        '                    </div>\n'
        : '') +
        '                </div>\n' +
        '                <button type="button" data-action="toggle-mobile-menu" aria-label="Toggle navigation menu" class="md:hidden text-white p-2 rounded-lg hover:bg-white/10">\n' +
        '                    <i class="fas fa-bars text-xl"></i>\n' +
        '                </button>\n' +
        '            </div>\n' +
        '            <div id="mobileMenu" class="hidden md:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain pb-4">\n' +
        '                <div class="flex flex-col space-y-2">\n' +
        '                    <a href="' + links.home.href + '" class="nav-link px-3 py-2 text-sm font-medium">' + links.home.label + '</a>\n' +
        '                    ' + mobileSection('SM2', mobileSm2Content, isSm2) + '\n' +
        (hasSm3 ? '                    ' + mobileSm3Section + '\n' : '') +
        '                </div>\n' +
        '            </div>\n' +
        '        </div>\n' +
        '    </nav>';
}

function buildNavPatternC(active) {
    const config = NAV_LINKS.C[active];
    if (!config) return '';
    
    const desktopLinks = config.links.map(function(link, index) {
        var sep = config.separators.indexOf(index) !== -1 ? '\n                    <span>|</span>' : '';
        return '<a href="' + link.href + '" class="hover:text-yellow-400 transition-colors">' + link.label + '</a>' + sep;
    }).join('\n                    ');
    
    const mobileLinks = config.links.map(function(link) {
        return '<a href="' + link.href + '" class="hover:text-yellow-400 transition-colors py-1">' + link.label + '</a>';
    }).join('\n                    ');
    
    return '<nav id="site-nav" class="bg-red-800 text-white py-4 sticky top-0 z-50 shadow-lg">\n' +
        '        <div class="max-w-6xl mx-auto px-4">\n' +
        '            <div class="flex justify-between items-center">\n' +
        '                <a href="' + config.home.href + '" class="text-xl font-bold baseball-font">' + config.home.label + '</a>\n' +
        '                <div class="hidden md:flex gap-4 text-sm items-center">\n' +
        '                    ' + desktopLinks + '\n' +
        '                    <span>|</span>\n' +
        '                    <span class="text-yellow-400">' + config.activeLabel + '</span>\n' +
        '                </div>\n' +
        '                <button type="button" data-action="toggle-mobile-menu" aria-label="Toggle navigation menu" class="md:hidden text-white p-2 hover:bg-white/10 rounded">\n' +
        '                    ☰\n' +
        '                </button>\n' +
        '            </div>\n' +
        '            <div id="mobileMenu" class="hidden md:hidden mt-4 pb-2 border-t border-red-700 pt-2">\n' +
        '                <div class="flex flex-col space-y-2 text-sm">\n' +
        '                    ' + mobileLinks + '\n' +
        '                    <span class="text-yellow-400 py-1 border-l-4 border-yellow-400 pl-2">' + config.activeLabel + '</span>\n' +
        '                </div>\n' +
        '            </div>\n' +
        '        </div>\n' +
        '    </nav>';
}

// ============================================
// Reveal Answer Utilities
// ============================================

/**
 * Toggle reveal answer on a blank/fill element
 * Swaps between placeholder text and data-answer attribute
 * @param {HTMLElement} element - The element to toggle
 */
window.revealAnswer = function(element) {
    if (element.classList.contains('revealed')) {
        element.classList.remove('revealed');
        element.textContent = element.getAttribute('data-placeholder') || '_____';
        element.setAttribute('aria-pressed', 'false');
    } else {
        element.classList.add('revealed');
        element.textContent = element.getAttribute('data-answer');
        element.setAttribute('aria-pressed', 'true');
    }
};

/**
 * Toggle visibility of an element by ID, with optional cloze text support
 * @param {string} id - The ID of the element to toggle
 */
window.toggleReveal = function(id) {
    const element = document.getElementById(id);
    if (!element) return;
    
    element.classList.toggle('hidden');
    const clozeText = document.getElementById(id + '-text');
    if (clozeText) {
        clozeText.classList.toggle('hidden');
    }
};

// ============================================
// Speech / Audio Utilities
// ============================================

/**
 * Speak text using Web Speech API with optional card animation
 * @param {string} text - The text to speak
 * @param {HTMLElement} cardElement - Optional card element to animate
 */
if (typeof speak !== 'function') {
    window.speak = function(text, cardElement) {
        if (!window.speechSynthesis) return;
        window.speechSynthesis.cancel();

        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = 'en-US';
        utter.rate = 0.8;

        if (cardElement) {
            // Clear speaking state from all other cards
            document.querySelectorAll('.speaking').forEach(function(c) {
                if (c !== cardElement) c.classList.remove('speaking');
            });
            cardElement.classList.add('speaking');
            utter.onend = utter.onerror = function() {
                cardElement.classList.remove('speaking');
            };
        }

        window.speechSynthesis.speak(utter);
    };
}

// Data-driven pronunciation: click any [data-speak] element to hear it
document.addEventListener('click', function(e) {
    var el = e.target.closest('[data-speak]');
    if (!el) return;
    var text = el.getAttribute('data-speak');
    if (text) window.speak(text, el);
});

document.addEventListener('keydown', function(e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var el = e.target;
    if (!el.hasAttribute('data-speak')) return;
    e.preventDefault();
    var text = el.getAttribute('data-speak');
    if (text) window.speak(text, el);
});

// ============================================
// Todo / Progress Utilities
// ============================================

/**
 * Update progress bar based on completed todo items
 * @param {string} storageKey - localStorage key for this todo list
 */
if (typeof updateTodoProgress !== 'function') {
    window.updateTodoProgress = function(storageKey) {
        const items = document.querySelectorAll('.todo-item');
        const completed = document.querySelectorAll('.todo-item.completed');
        const bar = document.getElementById('progressBar');
        if (bar && items.length > 0) {
            const pct = Math.round((completed.length / items.length) * 100);
            bar.style.width = pct + '%';
            bar.textContent = pct === 100 ? '🎉 100% 完成！' : pct + '%';
        }
        if (storageKey) {
            const states = {};
            items.forEach(function(item) {
                const id = item.getAttribute('data-todo');
                if (id) states[id] = item.classList.contains('completed');
            });
            try {
                localStorage.setItem(storageKey, JSON.stringify(states));
            } catch (e) {
                // Silently ignore storage errors
            }
        }
    };
}

/**
 * Toggle a todo item's completed state
 * @param {HTMLElement} item - The todo item element
 * @param {string} storageKey - localStorage key for this todo list
 */
if (typeof toggleTodoItem !== 'function') {
    window.toggleTodoItem = function(item, storageKey) {
        const completed = item.classList.toggle('completed');
        item.setAttribute('aria-pressed', completed ? 'true' : 'false');
        updateTodoProgress(storageKey);
    };
}

/**
 * Reset all todo items to incomplete
 * @param {string} storageKey - localStorage key for this todo list
 */
if (typeof resetTodoItems !== 'function') {
    window.resetTodoItems = function(storageKey) {
        if (!confirm('确定要重置所有任务吗？Are you sure you want to reset all tasks?')) return;
        document.querySelectorAll('.todo-item').forEach(function(item) {
            item.classList.remove('completed');
            item.setAttribute('aria-pressed', 'false');
        });
        updateTodoProgress(storageKey);
        if (storageKey) {
            try {
                localStorage.setItem(storageKey, JSON.stringify({}));
            } catch (e) {
                // Silently ignore storage errors
            }
        }
    };
}

// ============================================
// Auto-initialization
// ============================================

/**
 * Initialize Lucide icons if available
 */
function initIcons() {
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

/**
 * Convert inline onclick handlers to addEventListener and make clickable
 * non-interactive elements keyboard-accessible. Combined into one pass
 * over the DOM for efficiency.
 */
function deinlineOnclick() {
    var interactiveTags = ['A', 'BUTTON', 'INPUT', 'SELECT', 'TEXTAREA', 'LABEL'];
    var patterns = [
        {
            regex: /^(\w+)\(this\)$/,
            bind: function(el, m) {
                const fn = window[m[1]];
                if (typeof fn !== 'function') return false;
                el.addEventListener('click', function() { fn.call(el, el); });
                return true;
            }
        },
        {
            regex: /^(\w+)\('([^']*)',\s*this\)$/,
            bind: function(el, m) {
                const fn = window[m[1]];
                const arg = m[2];
                if (typeof fn !== 'function') return false;
                el.addEventListener('click', function() { fn.call(el, arg, el); });
                return true;
            }
        },
        {
            regex: /^(\w+)\(this,\s*'([^']*)'\)$/,
            bind: function(el, m) {
                const fn = window[m[1]];
                const arg = m[2];
                if (typeof fn !== 'function') return false;
                el.addEventListener('click', function() { fn.call(el, el, arg); });
                return true;
            }
        },
        {
            regex: /^(\w+)\(this,\s*(true|false)\)$/,
            bind: function(el, m) {
                const fn = window[m[1]];
                const arg = m[2] === 'true';
                if (typeof fn !== 'function') return false;
                el.dataset.correct = arg ? 'true' : 'false';
                el.addEventListener('click', function() { fn.call(el, el, arg); });
                return true;
            }
        },
        {
            regex: /^(\w+)\('([^']*)'\)$/,
            bind: function(el, m) {
                const fn = window[m[1]];
                const arg = m[2];
                if (typeof fn !== 'function') return false;
                el.addEventListener('click', function() { fn.call(el, arg); });
                return true;
            }
        },
        {
            regex: /^(\w+)\s*\(\s*'([^']*)'\s*,\s*'([^']*)'\s*\)$/,
            bind: function(el, m) {
                const fn = window[m[1]];
                const arg1 = m[2];
                const arg2 = m[3];
                if (typeof fn !== 'function') return false;
                el.addEventListener('click', function() { fn.call(el, arg1, arg2); });
                return true;
            }
        },
        {
            regex: /^this\.classList\.toggle\('([^']*)'\)$/,
            bind: function(el, m) {
                const cls = m[1];
                el.addEventListener('click', function() { el.classList.toggle(cls); });
                return true;
            }
        },
        {
            regex: /^(\w+)\(this\);\s*event\.(\w+)\(\)$/,
            bind: function(el, m) {
                const fn = window[m[1]];
                const method = m[2];
                if (typeof fn !== 'function') return false;
                el.addEventListener('click', function(e) {
                    fn.call(el, el);
                    e[method]();
                });
                return true;
            }
        },
        {
            regex: /^(\w+)\(event,\s*'([^']*)',\s*'([^']*)'\)$/,
            bind: function(el, m) {
                const fn = window[m[1]];
                const arg1 = m[2];
                const arg2 = m[3];
                if (typeof fn !== 'function') return false;
                el.addEventListener('click', function(e) { fn.call(el, e, arg1, arg2); });
                return true;
            }
        },
        {
            regex: /^(\w+)\(\)$/,
            bind: function(el, m) {
                const fn = window[m[1]];
                if (typeof fn !== 'function') return false;
                el.addEventListener('click', function() { fn.call(el); });
                return true;
            }
        },
        {
            regex: /^event\.(\w+)\(\)$/,
            bind: function(el, m) {
                const method = m[1];
                el.addEventListener('click', function(e) { e[method](); });
                return true;
            }
        }
    ];
    var skipped = [];
    document.querySelectorAll('[onclick]').forEach(function(el) {
        // Accessibility: add role/tabindex/keyboard support to non-interactive elements
        if (interactiveTags.indexOf(el.tagName) === -1) {
            if (!el.hasAttribute('role')) {
                el.setAttribute('role', 'button');
            }
            if (!el.hasAttribute('tabindex')) {
                el.setAttribute('tabindex', '0');
            }
            if (!el.dataset.keyboardBound) {
                el.dataset.keyboardBound = 'true';
                el.addEventListener('keydown', function(e) {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        el.click();
                    }
                });
            }
        }

        var code = el.getAttribute('onclick').trim();
        var replaced = false;

        for (var i = 0; i < patterns.length; i++) {
            var m = code.match(patterns[i].regex);
            if (m && patterns[i].bind(el, m)) {
                replaced = true;
                break;
            }
        }
        
        if (replaced) {
            el.removeAttribute('onclick');
        } else {
            skipped.push(code.substring(0, 60));
        }
    });
    
    // Silently ignore skipped handlers — they remain as inline onclick
}

/**
 * Initialize common functionality on page load
 */
function initCommon() {
    // Render navigation if configured
    if (window.NAV_CONFIG && document.getElementById('site-nav')) {
        renderNav(window.NAV_CONFIG);
    }
    
    // Initialize icons (after nav injection so nav icons are also initialized)
    initIcons();
    
    // Convert inline onclick to addEventListener + add keyboard accessibility
    deinlineOnclick();
    
    // Bind copy-to-clipboard buttons via data attribute
    document.querySelectorAll('[data-copy-text]').forEach(function(btn) {
        btn.addEventListener('click', function() {
            const feedbackId = btn.getAttribute('data-copy-feedback') || 'copy-feedback';
            copyToClipboard(btn.getAttribute('data-copy-text'), feedbackId);
        });
    });
    
    // Restore progress only on homework pages (check for progress bar element)
    // Using #progressBar as it's specific to homework pages and won't conflict
    // with other pages that might have checkboxes for different purposes
    // Only restore progress on homework pages that have both a progress bar
    // and .check-item checkboxes (Unit 8/9 todo pages use their own progress system)
    const hasProgressBar = document.getElementById('progressBar');
    const hasCheckboxes = document.querySelectorAll(HOMEWORK_CHECKBOX_SELECTOR).length > 0;
    if (hasProgressBar && hasCheckboxes) {
        restoreProgress();
    }
}

// Run initialization when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCommon);
} else {
    initCommon();
}
