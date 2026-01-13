// Multi-language support: Arabic, English, French
const translations = {
    en: {
        welcome: "Welcome to MehdiGame",
        login_title: "Login",
        register_title: "Create Account",
        name_placeholder: "Enter your name",
        email_placeholder: "Enter your email",
        password_placeholder: "Password",
        confirm_password_placeholder: "Confirm password",
        login_button: "Sign In",
        register_button: "Create Account",
        logout_button: "Logout",
        select_mode: "Select Game Mode",
        play_ai: "🤖 Play vs AI",
        play_multiplayer: "👥 Play Multiplayer",
        play_online: "🌐 Play Online",
        guide_button: "📖 How to Play",
        select_difficulty: "Select Difficulty",
        difficulty_easy: "🟢 Easy - Perfect for beginners",
        difficulty_medium: "🟡 Medium - Good challenge",
        difficulty_hard: "🔴 Hard - Unbeatable AI",
        your_turn: "Your Turn",
        ai_turn: "AI is thinking...",
        you_won: "🎉 You Won!",
        you_lost: "😢 You Lost",
        its_a_draw: "🤝 It's a Draw",
        reset_button: "Reset Game",
        back_button: "← Back",
        settings_title: "⚙️ Settings",
        sound_settings: "🔊 Sound Settings",
        master_volume: "Master Volume",
        enable_effects: "Enable Sound Effects",
        enable_music: "Enable Background Music",
        game_settings: "🎮 Game Settings",
        game_speed: "Game Speed",
        speed_slow: "Slow",
        speed_normal: "Normal",
        speed_fast: "Fast",
        speed_extreme: "Extreme",
        display_settings: "🎨 Display Settings",
        color_theme: "Color Theme",
        theme_cyberpunk: "Cyberpunk",
        theme_ocean: "Ocean",
        theme_forest: "Forest",
        theme_sunset: "Sunset",
        guide_title: "How to Play",
        guide_objective: "Objective",
        guide_objective_text: "Get three of your marks in a row (horizontally, vertically, or diagonally) to win!",
        guide_keyboard: "Keyboard Shortcuts",
        guide_shortcuts_text: "1-9: Move | R: Reset | M: Sound | ESC: Menu | P: Settings | H: Help",
        guide_tips: "Pro Tips",
        guide_tips_text: "Control the center, block your opponent, and create double threats!",
        admin_title: "Admin Dashboard",
        total_users: "Total Users",
        active_users: "Active Users",
        banned_users: "Banned Users",
        user_list: "User List",
        ban_user: "Ban",
        unban_user: "Unban",
        user_status: "Status",
        active: "Active",
        banned: "Banned",
    },
    ar: {
        welcome: "مرحبا بك في لعبة مهدي",
        login_title: "تسجيل الدخول",
        register_title: "إنشاء حساب",
        name_placeholder: "أدخل اسمك",
        email_placeholder: "أدخل بريدك الإلكتروني",
        password_placeholder: "كلمة المرور",
        confirm_password_placeholder: "تأكيد كلمة المرور",
        login_button: "دخول",
        register_button: "إنشاء الحساب",
        logout_button: "تسجيل الخروج",
        select_mode: "اختر وضع اللعبة",
        play_ai: "🤖 العب مع الذكاء الاصطناعي",
        play_multiplayer: "👥 العب مع صديق",
        play_online: "🌐 العب أون لاين",
        guide_button: "📖 كيفية اللعب",
        select_difficulty: "اختر مستوى الصعوبة",
        difficulty_easy: "🟢 سهل - مناسب للمبتدئين",
        difficulty_medium: "🟡 متوسط - تحدي جيد",
        difficulty_hard: "🔴 صعب - ذكاء اصطناعي لا يقهر",
        your_turn: "دورك",
        ai_turn: "الذكاء الاصطناعي يفكر...",
        you_won: "🎉 لقد فزت!",
        you_lost: "😢 لقد خسرت",
        its_a_draw: "🤝 تعادل",
        reset_button: "إعادة تعيين",
        back_button: "← رجوع",
        settings_title: "⚙️ الإعدادات",
        sound_settings: "🔊 إعدادات الصوت",
        master_volume: "مستوى الصوت",
        enable_effects: "تفعيل مؤثرات الصوت",
        enable_music: "تفعيل الموسيقى الخلفية",
        game_settings: "🎮 إعدادات اللعبة",
        game_speed: "سرعة اللعبة",
        speed_slow: "بطيء",
        speed_normal: "عادي",
        speed_fast: "سريع",
        speed_extreme: "سريع جدا",
        display_settings: "🎨 إعدادات العرض",
        color_theme: "مظهر اللون",
        theme_cyberpunk: "سايبر بانك",
        theme_ocean: "محيط",
        theme_forest: "غابة",
        theme_sunset: "غروب",
        guide_title: "كيفية اللعب",
        guide_objective: "الهدف",
        guide_objective_text: "احصل على ثلاثة من علاماتك في صف واحد (أفقيا أو عموديا أو قطريا) لتفوز!",
        guide_keyboard: "اختصارات لوحة المفاتيح",
        guide_shortcuts_text: "1-9: تحرك | R: إعادة تعيين | M: الصوت | ESC: القائمة | P: الإعدادات | H: المساعدة",
        guide_tips: "نصائح احترافية",
        guide_tips_text: "السيطرة على المركز، حجب خصمك، وإنشاء تهديدات مزدوجة!",
        admin_title: "لوحة التحكم",
        total_users: "إجمالي المستخدمين",
        active_users: "المستخدمون النشطون",
        banned_users: "المستخدمون المحظورون",
        user_list: "قائمة المستخدمين",
        ban_user: "حظر",
        unban_user: "فك الحظر",
        user_status: "الحالة",
        active: "نشط",
        banned: "محظور",
    },
    fr: {
        welcome: "Bienvenue dans MehdiGame",
        login_title: "Connexion",
        register_title: "Créer un compte",
        name_placeholder: "Entrez votre nom",
        email_placeholder: "Entrez votre email",
        password_placeholder: "Mot de passe",
        confirm_password_placeholder: "Confirmez le mot de passe",
        login_button: "Connexion",
        register_button: "Créer un compte",
        logout_button: "Déconnexion",
        select_mode: "Sélectionnez le mode de jeu",
        play_ai: "🤖 Jouer contre l'IA",
        play_multiplayer: "👥 Jouer avec un ami",
        play_online: "🌐 Jouer en ligne",
        guide_button: "📖 Comment jouer",
        select_difficulty: "Sélectionnez la difficulté",
        difficulty_easy: "🟢 Facile - Parfait pour les débutants",
        difficulty_medium: "🟡 Moyen - Bon défi",
        difficulty_hard: "🔴 Difficile - IA imbattable",
        your_turn: "À votre tour",
        ai_turn: "L'IA réfléchit...",
        you_won: "🎉 Vous avez gagné!",
        you_lost: "😢 Vous avez perdu",
        its_a_draw: "🤝 C'est un match nul",
        reset_button: "Réinitialiser",
        back_button: "← Retour",
        settings_title: "⚙️ Paramètres",
        sound_settings: "🔊 Paramètres audio",
        master_volume: "Volume principal",
        enable_effects: "Activer les effets sonores",
        enable_music: "Activer la musique de fond",
        game_settings: "🎮 Paramètres de jeu",
        game_speed: "Vitesse du jeu",
        speed_slow: "Lent",
        speed_normal: "Normal",
        speed_fast: "Rapide",
        speed_extreme: "Extrême",
        display_settings: "🎨 Paramètres d'affichage",
        color_theme: "Thème de couleur",
        theme_cyberpunk: "Cyberpunk",
        theme_ocean: "Océan",
        theme_forest: "Forêt",
        theme_sunset: "Coucher de soleil",
        guide_title: "Comment jouer",
        guide_objective: "Objectif",
        guide_objective_text: "Obtenez trois de vos marques d'affilée (horizontalement, verticalement ou en diagonale) pour gagner!",
        guide_keyboard: "Raccourcis clavier",
        guide_shortcuts_text: "1-9: Déplacer | R: Réinitialiser | M: Son | ESC: Menu | P: Paramètres | H: Aide",
        guide_tips: "Conseils Pro",
        guide_tips_text: "Contrôlez le centre, bloquez votre adversaire et créez des menaces doubles!",
        admin_title: "Tableau de bord administrateur",
        total_users: "Total des utilisateurs",
        active_users: "Utilisateurs actifs",
        banned_users: "Utilisateurs bannis",
        user_list: "Liste des utilisateurs",
        ban_user: "Bannir",
        unban_user: "Débannir",
        user_status: "Statut",
        active: "Actif",
        banned: "Banni",
    }
};

let currentLanguage = localStorage.getItem('language') || 'en';

// Set language
function setLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    updatePageLanguage();
}

// Update all translations on page
function updatePageLanguage() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLanguage][key]) {
            el.textContent = translations[currentLanguage][key];
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (translations[currentLanguage][key]) {
            el.placeholder = translations[currentLanguage][key];
        }
    });
}

// Get translated string
function t(key) {
    return translations[currentLanguage]?.[key] || key;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    setLanguage(currentLanguage);
    const langSelect = document.getElementById('language-select');
    if (langSelect) {
        langSelect.value = currentLanguage;
    }
});
