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
    {
        id: 'card-match',
        title: { en: 'Card Match', ar: 'مطابقة البطاقات' },
        description: { en: 'Flip cards and find all the pairs in as few moves as you can. Four growing levels.', ar: 'اقلب البطاقات وجد كل الأزواج بأقل عدد حركات. أربع مراحل متدرجة.' },
        icon: 'games/memory/card-match/cover.jpg',
        category: 'memory',
        url: 'games/memory/card-match/index.html'
    },
    {
        id: 'simon-says',
        title: { en: 'Simon Says', ar: 'سايمون' },
        description: { en: 'Watch the colors and sounds, then repeat the growing sequence.', ar: 'شاهد الألوان والأصوات ثم كرّر التسلسل المتزايد.' },
        icon: 'games/memory/simon-says/cover.jpg',
        category: 'memory',
        url: 'games/memory/simon-says/index.html'
    },
    {
        id: 'visual-memory',
        title: { en: 'Visual Memory', ar: 'الذاكرة البصرية' },
        description: { en: 'Memorize which squares light up, then tap them. The grid grows every level.', ar: 'احفظ المربعات التي تضيء ثم اضغط عليها. تكبر الشبكة مع كل مرحلة.' },
        icon: 'games/memory/visual-memory/cover.jpg',
        category: 'memory',
        url: 'games/memory/visual-memory/index.html'
    },
    {
        id: 'number-memory',
        title: { en: 'Number Memory', ar: 'ذاكرة الأرقام' },
        description: { en: 'Remember longer and longer numbers. How many digits can you hold?', ar: 'تذكّر أرقامًا أطول فأطول. كم رقمًا تستطيع حفظه؟' },
        icon: 'games/memory/number-memory/cover.jpg',
        category: 'memory',
        url: 'games/memory/number-memory/index.html'
    },
    {
        id: 'stroop-test',
        title: { en: 'Color Clash', ar: 'تحدي الألوان' },
        description: { en: 'The word says one color but is painted in another. Tap the color you SEE, not the word!', ar: 'الكلمة تقول لونًا لكنها مكتوبة بلون آخر. اضغط على اللون الذي تراه لا الذي تقرؤه!' },
        icon: 'games/memory/stroop-test/cover.jpg',
        category: 'memory',
        url: 'games/memory/stroop-test/index.html'
    },
    {
        id: 'mental-math',
        title: { en: 'Mental Math', ar: 'الحساب الذهني' },
        description: { en: 'Solve as many calculations as you can in 60 seconds. They get harder as you go.', ar: 'حلّ أكبر عدد من المسائل خلال 60 ثانية. تزداد صعوبة مع التقدم.' },
        icon: 'games/memory/mental-math/cover.jpg',
        category: 'memory',
        url: 'games/memory/mental-math/index.html'
    },
    {
        id: 'odd-one-out',
        title: { en: 'Odd One Out', ar: 'اكتشف المختلف' },
        description: { en: 'One square has a slightly different color. Find it before time runs out!', ar: 'مربع واحد لونه مختلف قليلًا. اعثر عليه قبل انتهاء الوقت!' },
        icon: 'games/memory/odd-one-out/cover.jpg',
        category: 'memory',
        url: 'games/memory/odd-one-out/index.html'
    },
    {
        id: 'path-memory',
        title: { en: 'Path Memory', ar: 'ذاكرة المسار' },
        description: { en: 'Watch the glowing path, then trace it from memory in the same order.', ar: 'شاهد المسار المضيء ثم أعد رسمه من الذاكرة بنفس الترتيب.' },
        icon: 'games/memory/path-memory/cover.jpg',
        category: 'memory',
        url: 'games/memory/path-memory/index.html'
    },
    {
        id: 'reaction-time',
        title: { en: 'Reaction Time', ar: 'سرعة الاستجابة' },
        description: { en: 'Wait for the screen to turn green, then tap as fast as you can. Five rounds.', ar: 'انتظر حتى تصبح الشاشة خضراء ثم اضغط بأسرع ما يمكن. خمس جولات.' },
        icon: 'games/memory/reaction-time/cover.jpg',
        category: 'memory',
        url: 'games/memory/reaction-time/index.html'
    },
    {
        id: 'n-back',
        title: { en: 'Dual N-Back', ar: 'ان باك' },
        description: { en: 'A brain-training classic: press MATCH when the letter is the same as two steps ago.', ar: 'لعبة تدريب ذهني كلاسيكية: اضغط "تطابق" إذا كان الحرف نفسه الذي ظهر قبل خطوتين.' },
        icon: 'games/memory/n-back/cover.jpg',
        category: 'memory',
        url: 'games/memory/n-back/index.html'
    },
    {
        id: 'sliding-puzzle',
        title: { en: 'Sliding Puzzle', ar: 'أحجية الأرقام المنزلقة' },
        description: { en: 'Slide the tiles into order. Choose 3×3, 4×4 or 5×5.', ar: 'حرّك البلاطات لترتيبها. اختر 3×3 أو 4×4 أو 5×5.' },
        icon: 'games/puzzle/sliding-puzzle/cover.jpg',
        category: 'puzzle',
        url: 'games/puzzle/sliding-puzzle/index.html'
    },
    {
        id: 'game-2048',
        title: { en: '2048', ar: '٢٠٤٨' },
        description: { en: 'Merge equal tiles to reach 2048. Use arrow keys or swipe.', ar: 'ادمج البلاطات المتساوية للوصول إلى 2048. استخدم الأسهم أو اسحب بإصبعك.' },
        icon: 'games/puzzle/game-2048/cover.jpg',
        category: 'puzzle',
        url: 'games/puzzle/game-2048/index.html'
    },
    {
        id: 'minesweeper',
        title: { en: 'Minesweeper', ar: 'كاسح الألغام' },
        description: { en: 'Clear the board without touching a mine. Use flag mode on phones.', ar: 'امسح اللوحة دون لمس لغم. استخدم وضع الأعلام على الجوال.' },
        icon: 'games/puzzle/minesweeper/cover.jpg',
        category: 'puzzle',
        url: 'games/puzzle/minesweeper/index.html'
    },
    {
        id: 'sudoku',
        title: { en: 'Sudoku', ar: 'سودوكو' },
        description: { en: 'Fill the grid so every row, column and box has the numbers 1–9. Three difficulty levels.', ar: 'املأ الشبكة بحيث يحتوي كل صف وعمود ومربع على الأرقام 1–9. ثلاثة مستويات صعوبة.' },
        icon: 'games/puzzle/sudoku/cover.jpg',
        category: 'puzzle',
        url: 'games/puzzle/sudoku/index.html'
    },
    {
        id: 'lights-out',
        title: { en: 'Lights Out', ar: 'أطفئ الأنوار' },
        description: { en: 'Turn off every light. Each tap flips the tile and its neighbors.', ar: 'أطفئ كل الأنوار. كل ضغطة تقلب المربع وجيرانه.' },
        icon: 'games/puzzle/lights-out/cover.jpg',
        category: 'puzzle',
        url: 'games/puzzle/lights-out/index.html'
    },
    {
        id: 'tower-of-hanoi',
        title: { en: 'Tower of Hanoi', ar: 'برج هانوي' },
        description: { en: 'Move the whole tower to the last peg. Never place a big disc on a small one.', ar: 'انقل البرج كله إلى العمود الأخير. لا تضع قرصًا كبيرًا فوق صغير.' },
        icon: 'games/puzzle/tower-of-hanoi/cover.jpg',
        category: 'puzzle',
        url: 'games/puzzle/tower-of-hanoi/index.html'
    },
    {
        id: 'flood-it',
        title: { en: 'Flood It', ar: 'أغمر اللوحة' },
        description: { en: 'Flood the whole board with one color in the fewest moves, starting from the top-left.', ar: 'أغمر اللوحة كلها بلون واحد بأقل حركات، بدءًا من الزاوية العلوية اليسرى.' },
        icon: 'games/puzzle/flood-it/cover.jpg',
        category: 'puzzle',
        url: 'games/puzzle/flood-it/index.html'
    },
    {
        id: 'maze-runner',
        title: { en: 'Maze Runner', ar: 'متاهة الجري' },
        description: { en: 'Find your way through ever-bigger mazes. Reach the green exit as fast as you can.', ar: 'اعثر على طريقك عبر متاهات تكبر باستمرار. صِل إلى المخرج الأخضر بأسرع ما يمكن.' },
        icon: 'games/puzzle/maze-runner/cover.jpg',
        category: 'puzzle',
        url: 'games/puzzle/maze-runner/index.html'
    },
    {
        id: 'peg-solitaire',
        title: { en: 'Peg Solitaire', ar: 'سوليتير الأوتاد' },
        description: { en: 'Jump pegs over each other to remove them. Leave just one peg — best in the center!', ar: 'اقفز بالأوتاد فوق بعضها لإزالتها. اترك وتدًا واحدًا — والأفضل في المنتصف!' },
        icon: 'games/puzzle/peg-solitaire/cover.jpg',
        category: 'puzzle',
        url: 'games/puzzle/peg-solitaire/index.html'
    },
    {
        id: 'picture-swap',
        title: { en: 'Picture Swap', ar: 'أحجية الصورة' },
        description: { en: 'Swap tiles to rebuild the picture. Pick 3×3, 4×4 or 5×5.', ar: 'بدّل البلاطات لإعادة بناء الصورة. اختر 3×3 أو 4×4 أو 5×5.' },
        icon: 'games/puzzle/picture-swap/cover.jpg',
        category: 'puzzle',
        url: 'games/puzzle/picture-swap/index.html'
    },
    {
        id: 'ghost-restaurant',
        title: { en: 'Ghost Restaurant', ar: 'مطعم الشبح' },
        description: { en: '3D restaurant simulator: order ingredients, cook, serve tables, clean, hire chefs/waiters/cleaners, change the floor, decorate, expand, and play co-op online.', ar: 'محاكي مطعم ثلاثي الأبعاد: اطلب المكونات، اطبخ، قدّم للطاولات، نظّف، وظّف طباخين ونُدلًا وعمال نظافة، غيّر الأرضية، زيّن، وسّع، والعب مع أصدقائك أونلاين.' },
        icon: 'games/normal/ghost-restaurant/cover.jpg',
        category: 'normal',
        url: 'games/normal/ghost-restaurant/index.html'
    },
    {
        id: 'rps-duel',
        title: { en: 'Rock Paper Scissors', ar: 'حجر ورقة مقص' },
        description: { en: 'Best of 5 rounds. Play the AI, a friend on one device, or online.', ar: 'أفضل من 5 جولات. العب ضد الكمبيوتر أو صديقك على نفس الجهاز أو أونلاين.' },
        icon: 'games/normal/rps-duel/cover.jpg',
        category: 'normal',
        url: 'games/normal/rps-duel/index.html'
    },
    {
        id: 'tug-of-war',
        title: { en: 'Tug of War', ar: 'شد الحبل' },
        description: { en: 'Tap faster than your rival to pull the rope to your side! AI, two on one device, or online.', ar: 'اضغط أسرع من خصمك لتسحب الحبل إلى جهتك! ضد الكمبيوتر أو لاعبان على جهاز واحد أو أونلاين.' },
        icon: 'games/normal/tug-of-war/cover.jpg',
        category: 'normal',
        url: 'games/normal/tug-of-war/index.html'
    },
    {
        id: 'reaction-duel',
        title: { en: 'Reaction Duel', ar: 'مبارزة الأعصاب' },
        description: { en: 'Wait for GO and tap first! First to 5 points. Tapping early loses the round.', ar: 'انتظر كلمة انطلق واضغط أولًا! الأول إلى 5 نقاط. الضغط المبكر يخسّرك الجولة.' },
        icon: 'games/normal/reaction-duel/cover.jpg',
        category: 'normal',
        url: 'games/normal/reaction-duel/index.html'
    },
    {
        id: 'dots-and-boxes',
        title: { en: 'Dots and Boxes', ar: 'النقاط والمربعات' },
        description: { en: 'Draw lines and close boxes to score. Complete a box and play again!', ar: 'ارسم الخطوط وأغلق المربعات لتسجل. أكمل مربعًا والعب مرة أخرى!' },
        icon: 'games/normal/dots-and-boxes/cover.jpg',
        category: 'normal',
        url: 'games/normal/dots-and-boxes/index.html'
    },
    {
        id: 'pong-duel',
        title: { en: 'Pong Duel', ar: 'بونغ' },
        description: { en: 'Classic pong! Beat the AI, play with a friend on one device, or online. First to 7.', ar: 'لعبة بونغ الكلاسيكية! اهزم الكمبيوتر أو العب مع صديق على جهاز واحد أو أونلاين. الأول إلى 7.' },
        icon: 'games/normal/pong-duel/cover.jpg',
        category: 'normal',
        url: 'games/normal/pong-duel/index.html'
    },
    {
        id: 'memory-duel',
        title: { en: 'Memory Duel', ar: 'مبارزة الذاكرة' },
        description: { en: 'Take turns flipping cards. Match a pair to keep your turn — most pairs wins. AI, one device, or online.', ar: 'تناوبا على قلب البطاقات. طابق زوجًا لتحتفظ بدورك — الأكثر أزواجًا يفوز. ضد الكمبيوتر أو جهاز واحد أو أونلاين.' },
        icon: 'games/memory/memory-duel/cover.jpg',
        category: 'memory',
        url: 'games/memory/memory-duel/index.html'
    },
    {
        id: 'math-duel',
        title: { en: 'Math Duel', ar: 'مبارزة الحساب' },
        description: { en: 'Both players get the same question. First correct answer scores! 10 rounds vs AI or a friend online.', ar: 'يحصل اللاعبان على نفس السؤال. أول إجابة صحيحة تسجّل نقطة! 10 جولات ضد الكمبيوتر أو صديق أونلاين.' },
        icon: 'games/puzzle/math-duel/cover.jpg',
        category: 'puzzle',
        url: 'games/puzzle/math-duel/index.html'
    },
    {
        id: 'battleship',
        title: { en: 'Battleship', ar: 'المعركة البحرية' },
        description: { en: 'Hide your fleet, then sink the enemy ships. Play the AI or a friend online — each player keeps their board secret.', ar: 'أخفِ أسطولك ثم أغرق سفن الخصم. العب ضد الكمبيوتر أو صديق أونلاين — كل لاعب يحتفظ بلوحته سرية.' },
        icon: 'games/normal/battleship/cover.jpg',
        category: 'normal',
        url: 'games/normal/battleship/index.html'
    },
    {
        id: 'snake-classic',
        title: { en: 'Snake', ar: 'الثعبان' },
        description: { en: 'Eat the apples, grow longer and never hit yourself or the walls.', ar: 'كل التفاح، وكبّر ثعبانك، ولا تصطدم بنفسك أو بالجدران.' },
        icon: 'games/action/snake-classic/cover.jpg',
        category: 'action',
        url: 'games/action/snake-classic/index.html'
    },
    {
        id: 'whack-a-mole',
        title: { en: 'Whack-a-Mole', ar: 'اضرب الخُلد' },
        description: { en: 'Tap the moles as they pop up — avoid the bombs! 30 seconds.', ar: 'اضرب الخلد عندما يظهر — وتجنب القنابل! 30 ثانية.' },
        icon: 'games/action/whack-a-mole/cover.jpg',
        category: 'action',
        url: 'games/action/whack-a-mole/index.html'
    },
    {
        id: 'hangman',
        title: { en: 'Hangman', ar: 'المشنقة' },
        description: { en: 'Guess the hidden word letter by letter before you run out of tries. English and Arabic words.', ar: 'خمّن الكلمة المخفية حرفًا حرفًا قبل أن تنتهي محاولاتك. كلمات بالعربية والإنجليزية.' },
        icon: 'games/puzzle/hangman/cover.jpg',
        category: 'puzzle',
        url: 'games/puzzle/hangman/index.html'
    },
    {
        id: 'higher-lower',
        title: { en: 'Higher or Lower', ar: 'أعلى أم أدنى' },
        description: { en: 'Will the next card be higher or lower? Build the longest streak you can.', ar: 'هل ستكون البطاقة التالية أعلى أم أدنى؟ ابنِ أطول سلسلة ممكنة.' },
        icon: 'games/normal/higher-lower/cover.jpg',
        category: 'normal',
        url: 'games/normal/higher-lower/index.html'
    },
    {
        id: 'mafia',
        title: { en: 'Mafia One', ar: 'مافيا واحد' },
        description: { en: 'Hidden-role party game for 3–100 players with sound and music. Play with AI players, or online with friends on their own devices — roles are assigned automatically by player count.', ar: 'لعبة أدوار سرية لـ 3–100 لاعب مع صوت وموسيقى. العب ضد لاعبين بالذكاء الاصطناعي أو أونلاين مع أصدقائك كلٌّ على جهازه — توزَّع الأدوار تلقائيًا حسب العدد.' },
        icon: 'games/normal/mafia/cover.jpg',
        category: 'normal',
        url: 'games/normal/mafia/index.html'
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
