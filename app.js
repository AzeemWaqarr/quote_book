// ===== Quote Journal App =====

// Sample quotes to start with
let quotes = [
    {
        id: 1,
        text: "So we beat on, boats against the current, borne back ceaselessly into the past.",
        book: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        annotation: "this ending always gets me... the way he captures how we keep reaching for things we can never quite grasp 🥺",
        mood: "sad",
        style: "torn-paper",
        highlight: "yellow",
        font: "caveat",
        liked: true,
        saved: true
    },
    {
        id: 2,
        text: "I have loved the stars too fondly to be fearful of the night.",
        book: "The Old Astronomer",
        author: "Sarah Williams",
        annotation: "found this in a poetry book at 2am and cried a little tbh",
        mood: "inspiration",
        style: "sticky-pink",
        highlight: "pink",
        font: "dancing",
        liked: true,
        saved: false
    },
    {
        id: 3,
        text: "Whatever our souls are made of, his and mine are the same.",
        book: "Wuthering Heights",
        author: "Emily Brontë",
        annotation: "",
        mood: "love",
        style: "notebook",
        highlight: "pink",
        font: "playfair",
        liked: false,
        saved: true
    },
    {
        id: 4,
        text: "It does not do to dwell on dreams and forget to live.",
        book: "Harry Potter and the Sorcerer's Stone",
        author: "J.K. Rowling",
        annotation: "dumbledore really said touch grass but make it magical ✨",
        mood: "wisdom",
        style: "sticky-yellow",
        highlight: "yellow",
        font: "mali",
        liked: true,
        saved: false
    },
    {
        id: 5,
        text: "Not all those who wander are lost.",
        book: "The Fellowship of the Ring",
        author: "J.R.R. Tolkien",
        annotation: "this one's been my life motto since i was 14 🗺️",
        mood: "inspiration",
        style: "polaroid",
        highlight: "green",
        font: "amatic",
        liked: true,
        saved: true
    },
    {
        id: 6,
        text: "One cannot think well, love well, sleep well, if one has not dined well.",
        book: "A Room of One's Own",
        author: "Virginia Woolf",
        annotation: "virginia woolf understood self care before it was a thing",
        mood: "wisdom",
        style: "sticky-blue",
        highlight: "blue",
        font: "garamond",
        liked: false,
        saved: false
    },
    {
        id: 7,
        text: "In three words I can sum up everything I've learned about life: it goes on.",
        book: "The Poetry of Robert Frost",
        author: "Robert Frost",
        annotation: "simple but hits different when you're going through stuff",
        mood: "life",
        style: "torn-paper",
        highlight: "orange",
        font: "typewriter",
        liked: true,
        saved: false
    },
    {
        id: 8,
        text: "The only way out of the labyrinth of suffering is to forgive.",
        book: "Looking for Alaska",
        author: "John Green",
        annotation: "alaska young really said some things that changed my whole perspective",
        mood: "sad",
        style: "notebook",
        highlight: "purple",
        font: "caveat",
        liked: false,
        saved: true
    },
    {
        id: 9,
        text: "You pierce my soul. I am half agony, half hope.",
        book: "Persuasion",
        author: "Jane Austen",
        annotation: "captain wentworth's letter is the most romantic thing ever written and i will die on this hill 💕",
        mood: "love",
        style: "sticky-pink",
        highlight: "pink",
        font: "dancing",
        liked: true,
        saved: true
    },
    {
        id: 10,
        text: "And now that you don't have to be perfect, you can be good.",
        book: "East of Eden",
        author: "John Steinbeck",
        annotation: "read this during a really hard semester and it helped so much",
        mood: "inspiration",
        style: "sticky-yellow",
        highlight: "yellow",
        font: "marker",
        liked: true,
        saved: false
    }
];

// State
let currentFilter = 'all';
let currentTheme = 'cute';
let selectedMood = '';
let selectedStyle = 'sticky-yellow';
let selectedHighlight = 'yellow';
let selectedFont = 'caveat';

// Washi tape colors
const washiColors = ['pink', 'mint', 'lavender', 'peach', 'blue'];

// Theme-specific doodles
const themeDoodles = {
    'cute': ['✿', '♡', '✧', '☆', '❀', '♪', '☁', '⋆', '°', '✎', '🌸', '🦋', '🌙', '💫', '🎀', '🍰', '🧸', '✨'],
    'dark-academia': ['📜', '🕯️', '📖', '🪶', '🖋️', '⚜️', '☕', '🗝️', '📚', '🎭', '⌛', '🦉', '✒️', '🌿'],
    'cottagecore': ['🌸', '🌿', '🍄', '🌻', '🦋', '🐝', '🌷', '🍃', '🌼', '🐇', '🧺', '🪻', '☘️', '🌾'],
    'vintage': ['✒️', '📜', '🕰️', '🌹', '✉️', '🪞', '☕', '🎞️', '💌', '🗝️', '📻', '🎩', '⚜️', '🌸'],
    'ocean': ['🐚', '🌊', '🐠', '⚓', '🦑', '🏖️', '🐳', '🦀', '💎', '🌴', '🐬', '⛵', '🦪', '🪸'],
    'midnight': ['🌙', '✨', '⭐', '🔮', '💜', '🦋', '🌌', '💫', '☽', '🌠', '✧', '🪻', '🔵', '💎'],
    'sakura': ['🌸', '💗', '🎀', '💮', '🌺', '✿', '♡', '🦋', '🍡', '🎐', '👘', '🌷', '💕', '🌹'],
    'forest': ['🌲', '🍃', '🌿', '🍂', '🦌', '🌳', '🍁', '🐿️', '🦎', '🌱', '🪵', '🍀', '🦉', '🌾']
};

// Theme-specific annotation icons
const themeAnnotationIcons = {
    'cute': ['💭', '📝', '✏️', '💕', '🎀'],
    'dark-academia': ['📜', '🖋️', '📖', '☕', '🕯️'],
    'cottagecore': ['🌿', '📝', '🌸', '🍵', '🧺'],
    'vintage': ['✒️', '📜', '💌', '🌹', '☕'],
    'ocean': ['🐚', '📝', '🌊', '💙', '⚓'],
    'midnight': ['🌙', '✨', '💭', '🔮', '✏️'],
    'sakura': ['🌸', '📝', '💗', '🎀', '✿'],
    'forest': ['🍃', '📝', '🌿', '🌲', '🍂']
};

// Get doodles for current theme
function getDoodles() {
    return themeDoodles[currentTheme] || themeDoodles['cute'];
}

// Get annotation icon for current theme
function getAnnotationIcon() {
    const icons = themeAnnotationIcons[currentTheme] || themeAnnotationIcons['cute'];
    return icons[Math.floor(Math.random() * icons.length)];
}

// Get random item
const random = (arr) => arr[Math.floor(Math.random() * arr.length)];

// Generate unique ID
const generateId = () => Date.now() + Math.random();

// ===== Render Functions =====

function renderQuoteCard(quote) {
    const highlightStyle = quote.highlight !== 'none' 
        ? `--highlight-color: var(--highlight-${quote.highlight})` 
        : '';
    
    const washiTape1 = random(washiColors);
    const washiTape2 = random(washiColors.filter(c => c !== washiTape1));
    const doodles = getDoodles();
    const doodle = random(doodles);
    const annotationIcon = getAnnotationIcon();
    
    // Random rotation for organic feel
    const rotation = (Math.random() - 0.5) * 4;
    
    const fontClass = quote.font ? `font-${quote.font}` : 'font-caveat';
    
    return `
        <div class="quote-card ${quote.style}" style="transform: rotate(${rotation}deg)" data-id="${quote.id}">
            ${quote.style === 'sticky-yellow' || quote.style === 'sticky-pink' || quote.style === 'sticky-blue' 
                ? `<div class="pin"></div>` 
                : `<div class="washi-tape top-left ${washiTape1}"></div>
                   <div class="washi-tape top-right ${washiTape2}"></div>`
            }
            <div class="card-inner" onclick="openDetail(${quote.id})">
                <p class="quote-text ${quote.highlight !== 'none' ? 'highlighted' : ''} ${fontClass}" style="${highlightStyle}">
                    "${quote.text}"
                </p>
                <div class="quote-source">
                    <span class="book-title pencil-underline">${quote.book}</span><br>
                    <span class="author-name">— ${quote.author}</span>
                </div>
                ${quote.annotation ? `
                    <div class="quote-annotation" data-icon="${annotationIcon}">
                        ${quote.annotation}
                    </div>
                ` : ''}
                <span class="mood-tag">${getMoodEmoji(quote.mood)} ${quote.mood}</span>
                <span class="card-doodle doodle-corner">${doodle}</span>
            </div>
            <div class="card-actions">
                <button class="action-btn ${quote.liked ? 'liked' : ''}" onclick="toggleLike(${quote.id}, event)">
                    ${quote.liked ? '♥' : '♡'} ${quote.liked ? 'loved' : 'love'}
                </button>
                <button class="action-btn ${quote.saved ? 'saved' : ''}" onclick="toggleSave(${quote.id}, event)">
                    ${quote.saved ? '★' : '☆'} ${quote.saved ? 'saved' : 'save'}
                </button>
            </div>
        </div>
    `;
}

function getMoodEmoji(mood) {
    const emojis = {
        love: '💕',
        life: '🌿',
        inspiration: '⭐',
        sad: '🌧',
        happy: '☀️',
        wisdom: '🦉',
        fiction: '📚'
    };
    return emojis[mood] || '✨';
}

function renderQuotes() {
    const grid = document.getElementById('quotesGrid');
    let filteredQuotes = quotes;
    
    if (currentFilter !== 'all') {
        filteredQuotes = quotes.filter(q => q.mood === currentFilter);
    }
    
    if (filteredQuotes.length === 0) {
        grid.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📖</div>
                <h3>no quotes here yet!</h3>
                <p>add your first ${currentFilter !== 'all' ? currentFilter + ' ' : ''}quote ✨</p>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = filteredQuotes.map(q => renderQuoteCard(q)).join('');
}

function renderDetail(quoteId) {
    const quote = quotes.find(q => q.id === quoteId);
    if (!quote) return;
    
    const fontClass = quote.font ? `font-${quote.font}` : 'font-caveat';
    
    const content = document.getElementById('detailContent');
    content.innerHTML = `
        <div class="detail-quote ${fontClass}">
            ${quote.text}
        </div>
        <div class="detail-source">
            <strong>📖 ${quote.book}</strong><br>
            <em>by ${quote.author}</em>
        </div>
        ${quote.annotation ? `
            <div class="detail-annotation">
                <h4>💭 my thoughts:</h4>
                <p>${quote.annotation}</p>
            </div>
        ` : ''}
        <div class="card-actions" style="justify-content: center; border: none; padding: 1rem 0;">
            <button class="action-btn ${quote.liked ? 'liked' : ''}" onclick="toggleLike(${quote.id}, event)" style="font-size: 1.1rem;">
                ${quote.liked ? '♥' : '♡'} ${quote.liked ? 'loved' : 'love this'}
            </button>
            <button class="action-btn ${quote.saved ? 'saved' : ''}" onclick="toggleSave(${quote.id}, event)" style="font-size: 1.1rem;">
                ${quote.saved ? '★' : '☆'} ${quote.saved ? 'saved!' : 'save'}
            </button>
        </div>
    `;
}

// ===== Actions =====

function toggleLike(id, event) {
    event.stopPropagation();
    const quote = quotes.find(q => q.id === id);
    if (quote) {
        quote.liked = !quote.liked;
        renderQuotes();
        
        // Update detail if open
        if (document.getElementById('detailModal').classList.contains('active')) {
            renderDetail(id);
        }
    }
}

function toggleSave(id, event) {
    event.stopPropagation();
    const quote = quotes.find(q => q.id === id);
    if (quote) {
        quote.saved = !quote.saved;
        renderQuotes();
        
        // Update detail if open
        if (document.getElementById('detailModal').classList.contains('active')) {
            renderDetail(id);
        }
    }
}

function openDetail(id) {
    renderDetail(id);
    document.getElementById('detailModal').classList.add('active');
}

function closeDetail() {
    document.getElementById('detailModal').classList.remove('active');
}

function openAddModal() {
    document.getElementById('addQuoteModal').classList.add('active');
}

function closeAddModal() {
    document.getElementById('addQuoteModal').classList.remove('active');
    resetForm();
}

function resetForm() {
    document.getElementById('addQuoteForm').reset();
    selectedMood = '';
    selectedStyle = 'sticky-yellow';
    selectedHighlight = 'yellow';
    selectedFont = 'caveat';
    
    document.querySelectorAll('.mood-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.style-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.style === 'sticky-yellow');
    });
    document.querySelectorAll('.highlight-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.highlight === 'yellow');
    });
    document.querySelectorAll('.font-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.font === 'caveat');
    });
}

function addQuote(e) {
    e.preventDefault();
    
    const text = document.getElementById('quoteText').value.trim();
    const book = document.getElementById('bookTitle').value.trim();
    const author = document.getElementById('authorName').value.trim();
    const annotation = document.getElementById('annotation').value.trim();
    
    if (!text || !book || !author) return;
    
    const newQuote = {
        id: generateId(),
        text,
        book,
        author,
        annotation,
        mood: selectedMood || 'life',
        style: selectedStyle,
        highlight: selectedHighlight,
        font: selectedFont,
        liked: false,
        saved: false
    };
    
    quotes.unshift(newQuote);
    closeAddModal();
    renderQuotes();
    
    // Scroll to top to see new quote
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== Theme Functions =====
function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    currentTheme = theme;
    localStorage.setItem('quoteJournalTheme', theme);
    
    // Update active state
    document.querySelectorAll('.theme-option').forEach(opt => {
        opt.classList.toggle('active', opt.dataset.theme === theme);
    });
    
    // Update header doodles based on theme
    updateHeaderDoodles();
    
    // Re-render quotes with new theme decorations
    renderQuotes();
}

function updateHeaderDoodles() {
    const doodles = getDoodles();
    const headerDoodles = document.querySelector('.header-doodles');
    if (headerDoodles) {
        // Pick 5 random doodles from theme
        const selectedDoodles = [];
        for (let i = 0; i < 5; i++) {
            selectedDoodles.push(random(doodles));
        }
        headerDoodles.innerHTML = selectedDoodles.map(d => `<span>${d}</span>`).join('');
    }
}

function openThemePanel() {
    document.getElementById('themePanel').classList.add('active');
}

function closeThemePanel() {
    document.getElementById('themePanel').classList.remove('active');
}

// ===== Event Listeners =====

document.addEventListener('DOMContentLoaded', () => {
    // Load saved theme
    const savedTheme = localStorage.getItem('quoteJournalTheme') || 'cute';
    setTheme(savedTheme);
    
    renderQuotes();
    
    // Add quote button
    document.getElementById('addQuoteBtn').addEventListener('click', openAddModal);
    
    // Theme toggle
    document.getElementById('themeToggleBtn').addEventListener('click', openThemePanel);
    document.getElementById('closeThemeBtn').addEventListener('click', closeThemePanel);
    
    // Theme options
    document.querySelectorAll('.theme-option').forEach(option => {
        option.addEventListener('click', () => {
            setTheme(option.dataset.theme);
        });
    });
    
    // Close modals
    document.getElementById('closeModal').addEventListener('click', closeAddModal);
    document.getElementById('closeDetailModal').addEventListener('click', closeDetail);
    
    // Close on overlay click
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', () => {
            closeAddModal();
            closeDetail();
        });
    });
    
    // Filter tags
    document.querySelectorAll('.filter-tag').forEach(tag => {
        tag.addEventListener('click', () => {
            document.querySelectorAll('.filter-tag').forEach(t => t.classList.remove('active'));
            tag.classList.add('active');
            currentFilter = tag.dataset.category;
            renderQuotes();
        });
    });
    
    // Mood buttons
    document.querySelectorAll('.mood-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedMood = btn.dataset.mood;
        });
    });
    
    // Style buttons
    document.querySelectorAll('.style-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.style-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedStyle = btn.dataset.style;
        });
    });
    
    // Highlight buttons
    document.querySelectorAll('.highlight-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.highlight-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedHighlight = btn.dataset.highlight;
        });
    });
    
    // Font buttons
    document.querySelectorAll('.font-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.font-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedFont = btn.dataset.font;
        });
    });
    
    // Form submit
    document.getElementById('addQuoteForm').addEventListener('submit', addQuote);
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeAddModal();
            closeDetail();
            closeThemePanel();
        }
    });
    
    // Close theme panel when clicking outside
    document.addEventListener('click', (e) => {
        const themePanel = document.getElementById('themePanel');
        const themeToggle = document.getElementById('themeToggleBtn');
        if (themePanel.classList.contains('active') && 
            !themePanel.contains(e.target) && 
            !themeToggle.contains(e.target)) {
            closeThemePanel();
        }
    });
});

// Make functions global
window.toggleLike = toggleLike;
window.toggleSave = toggleSave;
window.openDetail = openDetail;
