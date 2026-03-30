const { Markup } = require('telegraf');

module.exports = (bot, userLanguage, translations) => {
    
    const getT = (ctx) => translations[userLanguage[ctx.from.id] || 'uz'];

    // 1. YORDAM TUGMASI
    bot.hears(['🔍 Yordam', '🔍 Помощь'], (ctx) => {
        const lang = userLanguage[ctx.from.id] || 'uz';
        const helpText = lang === 'ru' 
            ? `<b>Команды:</b>\n/start — Перезапуск\n/menu — Меню\n/cart — Корзина\n/settings — Настройки`
            : `<b>Buyruqlar:</b>\n/start — Qayta ishga tushirish\n/menu — Menyu\n/cart — Savatcha\n/settings — Sozlamalar`;
        ctx.replyWithHTML(helpText);
    });

    // 2. SOZLAMALAR ASOSIY MENYUSI
    bot.hears(['🛠 Sozlamalar', '🛠 Настройки'], (ctx) => {
        const lang = userLanguage[ctx.from.id] || 'uz';
        const text = lang === 'ru' ? 'Выберите настройку ⬇️' : 'Iltimos kerakli sozlamani tanlang ⬇️';
        
        const keyboard = lang === 'ru' 
            ? [['👤 Ф.И.О', '📱 Номера телефонов'], ['🏡 Адреса', '✳️ Язык'], ['⬅️ Назад']]
            : [['👤 F.I.SH', '📱 Telefon raqamlar'], ['🏡 Manzillar', '✳️ Til'], ['⬅️ Orqaga']];

        ctx.reply(text, Markup.keyboard(keyboard).resize());
    });

    // --- SOZLAMALAR ICHIDAGI TUGMALAR ---

    // A) TILNI O'ZGARTIRISH (✳️ Til / ✳️ Язык)
    bot.hears(['✳️ Til', '✳️ Язык'], (ctx) => {
        ctx.reply("Tilni tanlang / Выберите язык:", 
            Markup.inlineKeyboard([
                [Markup.button.callback("🇺🇿 O'zbekcha", 'lang_uz'), Markup.button.callback("🇷🇺 Русский", 'lang_ru')]
            ])
        );
    });

    // B) F.I.SH (👤 F.I.SH / 👤 Ф.И.О)
    bot.hears(['👤 F.I.SH', '👤 Ф.И.О'], (ctx) => {
        const lang = userLanguage[ctx.from.id] || 'uz';
        ctx.reply(lang === 'ru' ? "Ваше Ф.И.О:" : "Sizning F.I.SHingiz:");
        // Bu yerda foydalanuvchi ma'lumotini ko'rsatish yoki o'zgartirish mantiqini qo'shish mumkin
    });

    // C) TELEFON RAQAMLAR
    bot.hears(['📱 Telefon raqamlar', '📱 Номера телефонов'], (ctx) => {
        const lang = userLanguage[ctx.from.id] || 'uz';
        ctx.reply(lang === 'ru' ? "Ваши номера:" : "Sizning raqamlaringiz:");
    });


    // E) ORQAGA TUGMASI (Sozlamalardan chiqish)
    bot.hears(['⬅️ Orqaga', '⬅️ Назад'], (ctx) => {
        const lang = userLanguage[ctx.from.id] || 'uz';
        const text = lang === 'ru' ? "Главное меню" : "Asosiy menyu";
        
        // Bu yerda main.js dagi getMainMenu funksiyasini ishlata olmasligimiz sababli 
        // klaviaturani shu yerning o'zida qaytaramiz yoki ctx.reply bilan menyu chiqaramiz
        ctx.reply(text, Markup.keyboard([
            [lang === 'ru' ? '🛍 Товары' : '🛍 Mahsulotlar', lang === 'ru' ? '🛒 Корзина' : '🛒 Savatcha'],
            [lang === 'ru' ? '👤 Профиль' : '👤 Profil', lang === 'ru' ? '✍️ Отзыв' : '✍️ Fikr qoldirish'],
            [lang === 'ru' ? '🔍 Помощь' : '🔍 Yordam', lang === 'ru' ? '🛠 Настройки' : '🛠 Sozlamalar']
        ]).resize());
    });
};