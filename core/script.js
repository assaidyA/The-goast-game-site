// ============================================================
// 📋 قائمة الألعاب — أضف ألعابك هنا!
// category: cars | climb | normal | memory | puzzle
// ============================================================
const games = [
    {
        id: 'neon-racer',
        title: 'Neon Racer',
        description: 'Dodge traffic in this neon 3D racing game!',
        icon: '🏎️',
        category: 'cars',
        url: 'games/cars/neon-racer/index.html'
    },
    // الألعاب ستضاف هنا لاحقاً
];

// ============================================================
// 🌐 الترجمة (i18n)
// ============================================================
const translations = {
    en: {
        pageTitle: '👻 The Ghost',
        nav_games: '🎮 Games',
        nav_videos: '🎬 Videos',
        nav_about: 'ℹ️ About',
        hero_subtitle: 'Welcome to the world of games — play, enjoy, and watch',
        hero_btn1: '🎮 Start Playing',
        hero_btn2: '🎬 Watch Videos',
        games_title: '🎮 Games',
        cat_all: 'All',
        cat_cars: '🚗 Cars',
        cat_climb: '🧗 Climbing',
        cat_normal: '🎯 Normal',
        cat_memory: '🧠 Memory',
        cat_puzzle: '🧩 Puzzles',
        no_games: '😕 No games in this category yet',
        videos_title: '🎬 Videos',
        videos_soon: 'Coming very soon!',
        videos_desc: 'We will add a videos section here after completing the games.',
        about_title: 'ℹ️ About',
        about_desc: 'Welcome to The Ghost 👻 — a games and videos site I built. Every game here is made with love. Follow me for more content!',
        footer_copy: '© All rights reserved',
        footer_contact: 'Contact me:'
    },
    ar: {
        pageTitle: '👻 The Ghost — ذا جوست',
        nav_games: '🎮 الألعاب',
        nav_videos: '🎬 الفيديوهات',
        nav_about: 'ℹ️ عن الموقع',
        hero_subtitle: 'أهلاً بك في عالم الألعاب — استمتع، العب، وشاهد',
        hero_btn1: '🎮 ابدأ اللعب',
        hero_btn2: '🎬 شاهد الفيديوهات',
        games_title: '🎮 الألعاب',
        cat_all: 'الكل',
        cat_cars: '🚗 سيارات',
        cat_climb: '🧗 تسلق',
        cat_normal: '🎯 عادية',
        cat_memory: '🧠 ذاكرة',
        cat_puzzle: '🧩 ألغاز',
        no_games: '😕 لا توجد ألعاب في هذا القسم بعد',
        videos_title: '🎬 الفيديوهات',
        videos_soon: 'قريباً جداً!',
        videos_desc: 'سنضيف قسماً لمشاهدة الفيديوهات هنا بعد إكمال الألعاب.',
        about_title: 'ℹ️ عن الموقع',
        about_desc: 'مرحباً بك في The Ghost 👻 — موقع ألعاب وفيديوهات من صنعي. كل الألعاب هنا صنعت بحب لتستمتع بوقتك. تابعني لمزيد من المحتوى!',
        footer_copy: '© جميع الحقوق محفوظة',
        footer_contact: 'تواصل معي:'
    }
};

// 🌐 اللغة الافتراضية = الإنجليزية
let currentLang = localStorage.getItem('ghostLang') || 'en';

function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('ghostLang', lang);

    const t = translations[lang];
    const html = document.getElementById('htmlRoot');
    
    if(!html) return; // حماية إضافية لو العنصر مش موجود

    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

    const titleEl = document.getElementById('pageTitle');
    if(titleEl) titleEl.textContent = t.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key]) {
            if (key === 'footer_copy') {
                el.innerHTML = t.footer_copy.replace('©', `© <span id="year">${new Date().getFullYear()}</span>`);
            } else {
                el.textContent = t[key];
            }
        }
    });

    const langBtn = document.getElementById('langBtn');
    if(langBtn) langBtn.textContent = lang === 'en' ? '🌐 AR' : '🌐 EN';

    renderGames();
}

// ============================================================
// 🎮 عرض الألعاب
// ============================================================
const grid = document.getElementById('gamesGrid');
const noResults = document.getElementById('noResults');
const catButtons = document.querySelectorAll('.cat-btn');

let currentCategory = 'all';

const catNames = {
    en: { cars: '🚗 Cars', climb: '🧗 Climbing', normal: '🎯 Normal', memory: '🧠 Memory', puzzle: '🧩 Puzzles' },
    ar: { cars: '🚗 سيارات', climb: '🧗 تسلق', normal: '🎯 عادية', memory: '🧠 ذاكرة', puzzle: '🧩 ألغاز' }
};

function createCard(game) {
    const a = document.createElement('a');
    a.className = 'game-card';
    a.href = game.url;
    a.innerHTML = `
        <div class="game-thumb">${game.icon}</div>
        <div class="game-info">
            <h3>${game.title}</h3>
            <p>${game.description}</p>
            <span class="game-tag">${catNames[currentLang][game.category] || game.category}</span>
        </div>
    `;
    return a;
}

function renderGames() {
    if(!grid) return;
    grid.innerHTML = '';
    const filtered = games.filter(game =>
        currentCategory === 'all' || game.category === currentCategory
    );
    if (filtered.length === 0) {
        if(noResults) noResults.style.display = 'block';
        grid.style.display = 'none';
    } else {
        if(noResults) noResults.style.display = 'none';
        grid.style.display = 'grid';
        filtered.forEach(game => grid.appendChild(createCard(game)));
    }
}

// ============================================================
// 🚀 التشغيل (بعد تحميل الصفحة بالكامل)
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
    
    // أزرار التصنيفات
    catButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            catButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.cat;
            renderGames();
        });
    });

    // زرار تغيير اللغة
    const langBtn = document.getElementById('langBtn');
    if(langBtn) {
        langBtn.addEventListener('click', () => {
            applyLanguage(currentLang === 'en' ? 'ar' : 'en');
        });
    }

    // السنة في الفوتر
    const yearEl = document.getElementById('year');
    if(yearEl) yearEl.textContent = new Date().getFullYear();

    // تطبيق اللغة عند البدء
    applyLanguage(currentLang);
});
