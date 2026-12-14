// ============================================================
// 📋 قائمة الألعاب
// (title و description يمكن أن يكونا نصاً عادياً أو { en, ar })
// ============================================================
const games = [
    {
        id: 'parking-master',
        title: { en: 'Parking Master', ar: 'ماستر الباركنج' },
        description: { en: '10 parking levels with stars — parallel and perpendicular spots, cones and tight gaps. Earn coins and buy cars!', ar: '10 مراحل باركنج بالنجوم — ركن متوازي وعمودي ومخاريط ومساحات ضيقة. اجمع العملات واشترِ سيارات!' },
        icon: 'games/cars/parking-master/cover.jpg',
        category: 'cars',
        url: 'games/cars/parking-master/index.html'
    },
    {
        id: 'circuit-rush',
        title: { en: 'Circuit Rush', ar: 'سباق الحلبة' },
        description: { en: 'Race 3 AI drivers or up to 4 friends online on 3 circuits. Win coins and upgrade your garage!', ar: 'تسابق ضد 3 خصوم أو مع أصدقائك أونلاين (حتى 4) على 3 حلبات. اربح العملات وطوّر الكراج!' },
        icon: 'games/cars/circuit-rush/cover.jpg',
        category: 'cars',
        url: 'games/cars/circuit-rush/index.html'
    },
    {
        id: 'drift-arena',
        title: { en: 'Drift Arena', ar: 'ساحة الدرفت' },
        description: { en: 'Slide around the cones, chain drifts for huge combos, and duel your friends online!', ar: 'انزلق حول المخاريط، اربط الدرفت لمضاعفات ضخمة، وتحدَّ أصدقاءك أونلاين!' },
        icon: 'games/cars/drift-arena/cover.jpg',
        category: 'cars',
        url: 'games/cars/drift-arena/index.html'
    },
    {
        id: 'traffic-rush',
        title: { en: 'Traffic Rush', ar: 'زحمة الطريق' },
        description: { en: 'Weave through highway traffic, score close calls, and survive as long as you can!', ar: 'تعرّج بين سيارات الطريق السريع، اجمع التجاوزات الخطيرة، وصمد أطول وقت!' },
        icon: 'games/cars/traffic-rush/cover.jpg',
        category: 'cars',
        url: 'games/cars/traffic-rush/index.html'
    },
    {
        id: 'drag-duel',
        title: { en: 'Drag Duel', ar: 'مبارزة الدراج' },
        description: { en: '400 m drag race: rev, launch and shift perfectly. Beat the AI or race friends online!', ar: 'سباق دراج 400 متر: ارفع الدوران وانطلق وغيّر الجير بدقة. اهزم الكمبيوتر أو تسابق مع أصدقائك أونلاين!' },
        icon: 'games/cars/drag-duel/cover.jpg',
        category: 'cars',
        url: 'games/cars/drag-duel/index.html'
    },
    {
        id: 'neon-racer',
        title: 'Neon Racer',
        description: 'Dodge traffic in this neon 3D racing game!',
        icon: 'games/cars/neon-racer/cover.jpg',
        category: 'cars',
        url: 'games/cars/neon-racer/index.html'
    },
    {
        id: 'ghost-racing',
        title: { en: 'Ghost Racing', ar: 'سباق الشبح' },
        description: { en: 'Career races, buy and upgrade cars, and race your friends online!', ar: 'مسيرة سباقات، اشترِ سياراتك وطوّرها، وتسابق مع أصدقائك أونلاين!' },
        icon: 'games/cars/ghost-racing/cover.jpg',
        category: 'cars',
        url: 'games/cars/ghost-racing/index.html'
    },
    {
        id: 'ironhold',
        title: 'Operation Ironhold',
        description: 'Complete FPS shooter in your browser!',
        icon: 'games/action/ironhold/cover.jpg',
        category: 'action',
        url: 'games/action/ironhold/index.html'
    },
    {
        id: 'xo',
        title: 'XO Game',
        description: 'Play the classic XO game against a friend or AI!',
        icon: 'games/normal/xo/cover.jpg',
        category: 'normal',
        url: 'games/normal/xo/index.html'
    },
    {
        id: 'connect-four',
        title: 'Connect Four',
        description: 'Classic Connect Four game. Play against a friend or AI, earn coins, and unlock new shapes, boards, and colors!',
        icon: 'games/normal/Connect Four/cover.jpg',
        category: 'normal',
        url: 'games/normal/Connect Four/index.html'
    },
    {
        id: 'chess',
        title: 'Ghost Chess',
        description: 'Play chess against AI or online with friends!',
        icon: 'games/normal/chess/cover.jpg',
        category: 'memory',
        url: 'games/normal/chess/index.html'
    },
    {
        id: 'checkers',
        title: { en: 'Checkers', ar: 'الدامة' },
        description: { en: 'Classic checkers against AI, a friend, or online!', ar: 'دامة كلاسيكية ضد الكمبيوتر أو صديق أو أونلاين!' },
        icon: 'games/normal/checkers/cover.jpg',
        category: 'normal',
        url: 'games/normal/checkers/index.html'
    },
    {
        id: 'reversi',
        title: { en: 'Reversi (Othello)', ar: 'ريفرسي' },
        description: { en: 'Flip your opponent\'s discs and own the board!', ar: 'اقلب قطع خصمك واسيطر على اللوحة!' },
        icon: 'games/normal/reversi/cover.jpg',
        category: 'normal',
        url: 'games/normal/reversi/index.html'
    },
    {
        id: 'snakes-ladders',
        title: { en: 'Snakes & Ladders', ar: 'سلم وثعبان' },
        description: { en: 'Roll the dice, climb ladders, and avoid the snakes!', ar: 'ارمِ النرد، اصعد السلالم وتجنب الثعابين!' },
        icon: 'games/normal/snakes-ladders/cover.jpg',
        category: 'normal',
        url: 'games/normal/snakes-ladders/index.html'
    },
    {
        id: 'mancala',
        title: { en: 'Mancala', ar: 'مانكالا' },
        description: { en: 'Sow the stones, capture, and win extra turns!', ar: 'وزّع الحجارة، استولِ على حجارة الخصم واربح أدوار إضافية!' },
        icon: 'games/normal/mancala/cover.jpg',
        category: 'normal',
        url: 'games/normal/mancala/index.html'
    },
    {
        id: 'gomoku',
        title: { en: 'Gomoku', ar: 'خمسة في صف' },
        description: { en: 'Be first to line up five stones in a row!', ar: 'كن الأول في تكوين خمس حجارة متتالية!' },
        icon: 'games/normal/gomoku/cover.jpg',
        category: 'normal',
        url: 'games/normal/gomoku/index.html'
    },
    {
        id: 'ghost-market',
        title: { en: 'Ghost Market', ar: 'ماركت الشبح' },
        description: { en: '3D supermarket simulator: order stock, fill shelves and fridges, serve customers, hire staff, and run the store together online!', ar: 'محاكي سوبرماركت ثلاثي الأبعاد: اطلب البضاعة، عبّئ الرفوف والثلاجات، اخدم الزبائن، وظّف عمالًا، وأدِر المحل مع أصدقائك أونلاين!' },
        icon: 'games/normal/ghost-market/cover.jpg',
        category: 'normal',
        url: 'games/normal/ghost-market/index.html'
    },
];

// ============================================================
// 🌐 الترجمة (i18n)
// ============================================================
const translations = {
    en: {
        pageTitle: '👻 The Ghost',
        nav_games: 'Games',
        nav_stories: 'Stories',
        nav_videos: 'Videos',
        nav_about: 'About',
        hero_subtitle: 'Welcome to the world of games — play, enjoy, and watch',
        hero_btn1: 'Start Playing',
        hero_btn2: 'Watch Videos',
        hero_stories: 'Read Stories',
        games_title: 'Games',
        cat_all: 'All',
        cat_cars: 'Cars',
        cat_climb: 'Climbing',
        cat_normal: 'Normal',
        cat_memory: 'Memory',
        cat_puzzle: 'Puzzles',
        cat_action: 'Action',
        no_games: 'No games in this category yet',
        videos_title: 'Videos',
        videos_soon: 'Coming very soon!',
        videos_desc: 'We will add a videos section here after completing the games.',
        about_title: 'About',
        about_desc: 'Welcome to The Ghost 👻 — a games and videos site I built. Every game here is made with love. Follow me for more content!',
        footer_copy: '© All rights reserved',
        footer_contact: 'Contact me:'
    },
    ar: {
        pageTitle: '👻 The Ghost — ذا جوست',
        nav_games: 'الألعاب',
        nav_stories: 'القصص',
        nav_videos: 'الفيديوهات',
        nav_about: 'عن الموقع',
        hero_subtitle: 'أهلاً بك في عالم الألعاب — استمتع، العب، وشاهد',
        hero_btn1: 'ابدأ اللعب',
        hero_btn2: 'شاهد الفيديوهات',
        hero_stories: 'اقرأ القصص',
        games_title: 'الألعاب',
        cat_all: 'الكل',
        cat_cars: 'سيارات',
        cat_climb: 'تسلق',
        cat_normal: 'عادية',
        cat_memory: 'ذاكرة',
        cat_puzzle: 'ألغاز',
        cat_action: 'حرب',
        no_games: 'لا توجد ألعاب في هذا القسم بعد',
        videos_title: 'الفيديوهات',
        videos_soon: 'قريباً جداً!',
        videos_desc: 'سنضيف قسماً لمشاهدة الفيديوهات هنا بعد إكمال الألعاب.',
        about_title: 'عن الموقع',
        about_desc: 'مرحباً بك في The Ghost 👻 — موقع ألعاب وفيديوهات من صنعي. كل الألعاب هنا صنعت بحب لتستمتع بوقتك. تابعني لمزيد من المحتوى!',
        footer_copy: '© جميع الحقوق محفوظة',
        footer_contact: 'تواصل معي:'
    }
};

// نفس المفتاح تستخدمه الألعاب، فتتبع لغة الموقع تلقائياً
let currentLang = localStorage.getItem('ghostLang') || 'en';

function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('ghostLang', lang);

    const t = translations[lang];
    const html = document.getElementById('htmlRoot');

    if(!html) return;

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
    if(langBtn) langBtn.innerHTML = '<span class="material-symbols-outlined">translate</span> ' + (lang === 'en' ? 'AR' : 'EN');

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
    en: { cars: 'Cars', climb: 'Climbing', normal: 'Normal', memory: 'Memory', puzzle: 'Puzzles', action: 'Action' },
    ar: { cars: 'سيارات', climb: 'تسلق', normal: 'عادية', memory: 'ذاكرة', puzzle: 'ألغاز', action: 'حرب' }
};
const catIcons = { cars: 'directions_car', climb: 'landscape', normal: 'casino', memory: 'psychology', puzzle: 'extension', action: 'swords' };;

// يرجع النص بلغة الموقع الحالية (نص عادي أو { en, ar })
function L(v) {
    return (v && typeof v === 'object') ? (v[currentLang] || v.en) : v;
}

function createCard(game) {
    const a = document.createElement('a');
    a.className = 'game-card';
    a.href = game.url;

    a.innerHTML = `
        <div class="game-thumb" style="padding: 0; overflow: hidden;">
            <img src="${game.icon}" style="width: 100%; height: 100%; object-fit: cover; display: block;" alt="${L(game.title)}">
        </div>
        <div class="game-info">
            <h3>${L(game.title)}</h3>
            <p>${L(game.description)}</p>
            <span class="game-tag"><span class="material-symbols-outlined">${catIcons[game.category] || 'sports_esports'}</span>${catNames[currentLang][game.category] || game.category}</span>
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

document.addEventListener('DOMContentLoaded', () => {
    catButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            catButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.cat;
            renderGames();
        });
    });

    const langBtn = document.getElementById('langBtn');
    if(langBtn) {
        langBtn.addEventListener('click', () => {
            applyLanguage(currentLang === 'en' ? 'ar' : 'en');
        });
    }

    const yearEl = document.getElementById('year');
    if(yearEl) yearEl.textContent = new Date().getFullYear();

    applyLanguage(currentLang);
});
