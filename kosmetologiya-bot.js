const { Telegraf, Markup } = require('telegraf');
const setupExtraHandlers = require('./ExtraHandlers'); // YANGI FAYLNI ULASH

const bot = new Telegraf('8555678315:AAF-oMRIKy6F3Gtv71plTsNRqcY3IH8EQCU');
// Istalgancha admin IDlarini qo'shishingiz mumkin
const ADMINS = [1897270284, 1300316621];

// --- MA'LUMOTLAR ---
const userLanguage = {}; 
const userStates = {}; 
const userData = {}; 
const carts = {}; 
const currentProduct = {};
const savedAddresses = {}; 



// --- REKLAMA UCHUN BAZA VA FUNKSIYA ---
const fs = require('fs');

function saveUser(id) {
    const filePath = './users.json';
    let users = [];
    if (fs.existsSync(filePath)) {
        try {
            users = JSON.parse(fs.readFileSync(filePath, 'utf8'));
        } catch (e) { users = []; }
    }
    if (!users.includes(id)) {
        users.push(id);
        fs.writeFileSync(filePath, JSON.stringify(users, null, 2));
    }
}

const CONTACT_INFO = {
    card: "8600 1234 5678 9012", // O'zingizning karta raqamingiz
    phone: "+998 90 123 45 67",  // Call center raqamingiz
    owner: "F.I.SH"              // Karta egasi (ixtiyoriy)
};


const translations = {
    uz: {
        welcome: "Xush kelibsiz!", main_menu: "Asosiy menyu:",
        products: "🛍 Mahsulotlar", cart: "🛒 Savatcha", profile: "👤 Profil", feedback: "✍️ Fikr qoldirish",
        help: "🔍 Yordam", settings: "🛠 Sozlamalar", 
        back: "⬅️ Orqaga", add_cart: "savatga qo'shildi", order: "📋 Buyurtmani rasmiylashtirish",
        empty_cart: "Savatchangiz bo'sh. 🛒", total: "Jami", remove: "❌ Olib tashlash",
        enter_full_name: "Iltimos, ism va familiyangizni kiriting:", phone_prompt: "Telefon raqamingizni yuboring:", send_phone: "📱 Raqamni yuborish",
        success_order: "Tabriklaymiz! 🎉 Buyurtmangiz qabul qilindi.",
        select_district: "Manzilingizni tanlang yoki yangi manzil kiriting\n\nTumanni tanlang",
        enter_street: "Ko'cha nomini kiriting", enter_house: "Uyingizni raqamini kiriting",
        send_location: "Iltimos joylashuvni yuboring", btn_location: "📍 Joylashuvni yuborish",
        ready: "✅ Tayyor", new_address: "Yangi manzil kiritish",
        thanks_stars: "Baho uchun rahmat! Fikringiz bo'lsa yozing:", thanks_feedback: "Rahmat! Adminga yetkazildi.",
        feedback_how: "Xizmat ko'rsatish sifatini baholang:", other_feedback: "💬 Boshqa fikrlar",
        thanks_order: "Xaridingiz uchun rahmat! 😊",
        invalid_phone: "Iltimos, telefon raqamingizni to'g'ri formatda kiriting (Masalan: +998901234567) yoki pastdagi tugmani bosing.",
        admin_panel: "Admin Panel 🛠", stats: "📊 Statistika", send_ads: "📢 Reklama yuborish", add_product: "➕ Mahsulot qo'shish",
        how_many: "Nechta olasiz?",
        stars: [
            { text: '⭐⭐⭐⭐⭐ A\'lo', score: 5 }, { text: '⭐⭐⭐⭐ Yaxshi', score: 4 },
            { text: '⭐⭐⭐ O\'rtacha', score: 3 }, { text: '⭐⭐ Yomon', score: 2 }, { text: '⭐ Juda yomon', score: 1 }
        ]
    },
    ru: {
        welcome: "Добро пожаловать!", main_menu: "Главное меню:",
        products: "🛍 Товары", cart: "🛒 Корзина", profile: "👤 Профиль", feedback: "✍️ Отзыв",
        help: "🔍 Помощь", settings: "🛠 Настройки", 
        back: "⬅️ Назад", add_cart: "добавлено", order: "📋 Оформить заказ",
        empty_cart: "Пусто. 🛒", total: "Итого", remove: "❌ Удалить",
        enter_full_name: "Пожалуйста, введите ваше имя и фамилию:",  phone_prompt: "Отправьте номер:", send_phone: "📱 Отправить номер",
        success_order: "Заказ принят! 🎉",
        select_district: "Выберите район", enter_street: "Улица", enter_house: "Дом",
        send_location: "Отправьте локацию", btn_location: "📍 Отправить локацию",
        ready: "✅ Готово", new_address: "Новый адрес",
        thanks_stars: "Спасибо за оценку! Напишите отзыв:", thanks_feedback: "Передано админу.",
        feedback_how: "Оцените качество обслуживания:", other_feedback: "💬 Другое",
        thanks_order: "Спасибо за покупку! 😊",
        invalid_phone: "Пожалуйста, введите номер телефона в правильном формате (Например: +998901234567) или нажмите кнопку ниже.",
        how_many: "Сколько штук возьмете?",
        stars: [
            { text: '⭐⭐⭐⭐⭐ Отлично', score: 5 }, { text: '⭐⭐⭐⭐ Хорошо', score: 4 },
            { text: '⭐⭐⭐ Средне', score: 3 }, { text: '⭐⭐ Плохо', score: 2 }, { text: '⭐ Очень плохо', score: 1 }
        ]
    }
};

const mahsulotlar = [
    {
        id: 1,
        nomi_uz: "MaxGlow Mask",
        nomi_ru: "MaxGlow Mask",
        narxi: 10000,
        rasm_uz: "images/gemini.png",
        // rasm_uz: "images/yarimtamaska.jpg",
        rasm_ru: "images/maksglowNew.png",
        tarif_uz: "Tabiiy ekstrakt sirka bilan to'ldirilgan ushbu Glow Peel niqobi terini tirnash xususiyati keltirmasdan, muloyimlik bilan tozalaydi va teringizni yorqinligini yaxshilaydi. Ushbu niqobdan foydalanish teringizni har qachongidan ham porloq va namlangan qiladi.",
        tarif_ru: "Эта маска Glow Peel, обогащенная натуральным экстрактом уксуса, мягко отшелушивает кожу, не раздражая ее, и улучшает ее сияние. После использования этой маски ваша кожа будет выглядеть ярче и увлажненнее, чем когда-либо."
    },
    {
        id: 2,
        nomi_uz: "M-GF cream",
        nomi_ru: "M-GF cream",
        narxi: 20000,
        rasm_uz: "images/mgf-cream2_uz.translated.jpg",
        rasm_ru: "images/mgf-cream2.png",
        tarif_uz: "Terining regeneratsiyasi va yangilanishiga yordam beradi, Faol va invaziv muolajalardan so‘ng terini quvvatlaydi. Teri teksturasi va tarangligini yaxshilaydi",
        tarif_ru: "Способствует регенерации и обновлению кожи. Поддерживает кожу после активных и инвазивных процедур. Улучшает текстуру и упругость кожи. "
    },
    {
        id: 3,
        nomi_uz: "ABL ampula",
        nomi_ru: "ABL ",
        narxi: 30000,
        rasm_uz: "images/ABL1_uz.png",
        rasm_ru: "images/ABL1.jpg",
        tarif_uz: "Xusnbuzarga moyil yog‘li va muammoli teri uchun, shuningdek shahar muhitining ta’siriga duch keladigan teri uchun ishlatiladi.",
        tarif_ru: "Предназначено для жирной и проблемной кожи, склонной к акне, а также для кожи, подверженной воздействию городской среды."
    },
    {
        id: 4,
        nomi_uz: "Ageless ampula",
        nomi_ru: "Ageless",
        narxi: 40000,
        rasm_uz: "images/ageless_2_uz.png",
        rasm_ru: "images/ageless_2.jpg",
        tarif_uz: "Yuzdagi ajinlarni yo`qotuvchi va lifting(osilib qolgan terini ko`tarish) effektini beruvchi. Barcha turdagi terilar uchun, ayniqsa keksaygan, quruq va suvsizlangan teriga mos keladi. Oziqlantiradi va Egiluvchanlikni oshiradi.",
        tarif_ru: "Средство, избавляющее от морщин на лице и оказывающее лифтинг-эффект (подтягивание обвисшей кожи). Подходит для всех типов кожи, особенно для возрастной, сухой и обезвоженной. Питает и повышает упругость."
    },
    {
        id: 5,
        nomi_uz: "Gel Cleanser",
        nomi_ru: "Gel Cleanser",
        narxi: 50000,
        rasm_uz: "images/gel_cleanser1_uz.png",
        rasm_ru: "images/gel_cleanser.png",
        tarif_uz: "Kundalik tozalash uchun yumshoq muozanatlashtiruvchi gel. Terini qurutmasdan tarangliksiz chuqur tozalaydi, terini namlaydi va himoya to`sig`ini qo`llab-quvvatlaydi.Terini keyingi faol parvarishga tayyorlaydi. ",
        tarif_ru: "Мягкий балансирующий гель для ежедневного очищения. Глубоко очищает кожу без пересушивания и чувства стянутости, увлажняет кожу и поддерживает её защитный барьер. Подготавливает кожу к последующему активному уходу."
    },
    {
        id: 6,
        nomi_uz: "MG-F cream",
        nomi_ru: "MG-F cream",
        narxi: 60000,
        rasm_uz: "images/mgf-cream2_uz.translated.jpg",
        rasm_ru: "images/mgf-cream-ru.png",
        tarif_uz: "Xira, notekkis va notekkis teriga foydalanadi. O`likhujayralar to`planib qolgan terilar yoqotadi. Terini faol parvarish va muolajaga tayyorlashdan oldin foydalaniladi. ",
        tarif_ru: "Для тусклой кожи и кожи с неровной текстурой, Удаляет ороговевшие клетки кожи, Для подготовки кожи к процедурам и активному уходу."
    },
    {
        id: 7,
        nomi_uz: "MG-F ampula",
        nomi_ru: "MG-F ampula",
        narxi: 70000,
        rasm_uz: "images/mgf-ampule_uz.translated.jpg",
        rasm_ru: "images/mgf-ampule.jpg",
        tarif_uz: "Terining tabiiy himoyasini kuchaytirib, sezuvchanlikdan xalos etadi. Lahzalik xotirjamlik: qizarish va ta'sirlanishni tezda bartaraf qiladi.Teriga sog‘lom jilo, elastiklik va chinakam qulaylikni qaytaradi.",
        tarif_ru: "Укрепляет кожный барьер и снижает чувствительность. Успокаивает раздраженную кожу и уменьшает покраснения. Восстанавливает комфорт, упругость и здоровый тон кожи."
    },
    {
        id: 8,
        nomi_uz: "Exo-1 cream",
        nomi_ru: "Exo-1 cream",
        narxi: 80000,
        rasm_uz: "images/exo-cream-uz.jpg",
        rasm_ru: "images/exo-cream-rus.jpg",
        tarif_uz: "Teri to'sig'ini mustahkamlaydi, kuperoz va ekzema holatida terini tiklaydi. hujayralar yangilanishini rag'batlantiradi va muolajalardan keyin tiklanishni tezlashtiradi. stress va vaqtdan oldin qarishdan himoya qiladi, teri tonusini (tarangligini) oshiradi.",
        tarif_ru: "Укрепляют барьер и восстанавливают кожу при куперозе и экземе. Стимулируют обновление клеток и ускоряют восстановление после процедур. Защищает от стресса и преждевременного старения, повышая тонус кожи."
    }
   
];

const getT = (ctx) => translations[userLanguage[ctx.from.id] || 'uz'];


const getMainMenu = (ctx) => {
    const t = getT(ctx);
    let buttons = [[t.products, t.cart], [t.profile, t.feedback], [t.help, t.settings]];
    
    // Agar foydalanuvchi admin bo'lsa, qo'shimcha tugma chiqadi
    if (ADMINS.includes(ctx.from.id)) { 
    buttons.push(["Admin Panel 🛠"]);
    }
    return Markup.keyboard(buttons).resize();
};

const showProducts = (ctx) => {
    const lang = userLanguage[ctx.from.id] || 'uz';
    const buttons = [];
    for (let i = 0; i < mahsulotlar.length; i += 2) {
        const row = [lang === 'uz' ? mahsulotlar[i].nomi_uz : mahsulotlar[i].nomi_ru];
        if (mahsulotlar[i+1]) row.push(lang === 'uz' ? mahsulotlar[i+1].nomi_uz : mahsulotlar[i+1].nomi_ru);
        buttons.push(row);
    }
    buttons.push([getT(ctx).back]);
    return ctx.reply(getT(ctx).products, Markup.keyboard(buttons).resize());
};
async function finishOrder(ctx, userId, t) {
    const clientName = userData[userId]?.fullName || userData[userId]?.name || ctx.from.first_name;

    const adminReport = `🚀 <b>YANGI BUYURTMA</b>\n\n` +
                        `👤 Mijoz: ${clientName}\n` +
                        `📍 Manzil: ${userData[userId]?.address || 'Kiritilmagan'}\n` +
                        `📞 Tel: ${userData[userId]?.phone || 'Kiritilmagan'}`;

    // Barcha adminlarga xabar yuborish
    for (const adminId of ADMINS) {
        try {
            await bot.telegram.sendMessage(adminId, adminReport, { parse_mode: 'HTML' });
            
            if (userData[userId]?.location) {
                await bot.telegram.sendLocation(adminId, userData[userId].location.latitude, userData[userId].location.longitude);
            }
        } catch (e) {
            console.log(`${adminId} ga xabar yetib bormadi.`);
        }
    }

    delete userStates[userId];
    carts[userId] = []; 
    return ctx.reply(t.thanks_order, getMainMenu(ctx));
}

// --- START ---
bot.start((ctx) => {
    // 1. Foydalanuvchini bazaga saqlash
    saveUser(ctx.from.id); 

    // 2. Til tanlash tugmalarini yuborish
    return ctx.reply("Tilni tanlang / Выберите язык:", 
        Markup.inlineKeyboard([
            [
                Markup.button.callback("🇺🇿 O'zbekcha", 'lang_uz'), 
                Markup.button.callback("🇷🇺 Русский", 'lang_ru')
            ]
        ])
    );
});

bot.action(/lang_(uz|ru)/, (ctx) => {
    saveUser(ctx.from.id);
    userLanguage[ctx.from.id] = ctx.match[1];
    ctx.answerCbQuery();
    const t = translations[ctx.match[1]];
    return ctx.reply(t.welcome, getMainMenu(ctx));
});

// --- MAHSULOTLAR ---
bot.hears([translations.uz.products, translations.ru.products], (ctx) => showProducts(ctx));

mahsulotlar.forEach(item => {
    bot.hears([item.nomi_uz, item.nomi_ru], async (ctx) => {
        const userId = ctx.from.id;
        const lang = userLanguage[userId] || 'uz';
        

        currentProduct[userId] = item;

        const caption = lang === 'ru'
            ? `<b>${item.nomi_ru}</b>\n\n${item.tarif_ru}\n\n<blockquote><b>💰 ${item.narxi.toLocaleString()} сум</b></blockquote>`
            : `<b>${item.nomi_uz}</b>\n\n${item.tarif_uz}\n\n<blockquote><b>💰 ${item.narxi.toLocaleString()} so'm</b></blockquote>`;

        // Agar rasmlar massivi bo'lsa (bir nechta rasm)
        const rasm = lang === 'ru' ? item.rasm_ru : item.rasm_uz;
        if (item.rasmlar) {
            const media = item.rasmlar.map((rasm, index) => ({
                type: 'photo',
                media: { source: rasm },
                caption: index === 0 ? caption : undefined,
                parse_mode: "HTML"
            }));

            await ctx.replyWithMediaGroup(media);
        } 
        // Agar bitta rasm bo'lsa
        if (rasm) {
            await ctx.replyWithPhoto(
                { source: rasm },
                    { caption: caption, parse_mode: "HTML" }
                );
            }

        return ctx.reply(
            getT(ctx).how_many,
            Markup.keyboard([['1','2','3'], ['4','5','6'], [getT(ctx).back]]).resize()
        );
    });
});

bot.hears(['1', '2', '3', '4', '5', '6'], (ctx) => {
    const userId = ctx.from.id;
    if (currentProduct[userId]) {
        if (!carts[userId]) carts[userId] = [];
        carts[userId].push({ ...currentProduct[userId], count: parseInt(ctx.message.text) });
        delete currentProduct[userId];
        ctx.reply("✅ " + getT(ctx).add_cart);
        return showProducts(ctx); // Mahsulotlar ro'yxatiga qaytish
    }
});

// --- SAVATCHA ---
bot.hears([translations.uz.cart, translations.ru.cart], async (ctx) => {
    const userId = ctx.from.id;
    const userCart = carts[userId] || [];
    const t = getT(ctx);
    if (userCart.length === 0) return ctx.reply(t.empty_cart);
    let total = 0;
    for (let i = 0; i < userCart.length; i++) {
        const item = userCart[i];
        total += item.narxi * item.count;
        await ctx.reply(`${item.nomi_uz} x ${item.count} = ${(item.narxi * item.count).toLocaleString()} so'm`,
            Markup.inlineKeyboard([[Markup.button.callback(t.remove, `del_${i}`)]]));
    }
    return ctx.reply(`${t.total}: ${total.toLocaleString()} so'm`, Markup.keyboard([[t.order], [t.back]]).resize());
});

bot.action(/del_(\d+)/, (ctx) => {
    const index = parseInt(ctx.match[1]);
    if (carts[ctx.from.id]) {
        carts[ctx.from.id].splice(index, 1);
        ctx.answerCbQuery();
        return ctx.deleteMessage();
    }
});

// Buyurtma zanjiri
bot.hears([translations.uz.order, translations.ru.order], (ctx) => {
    const userId = ctx.from.id;
    const t = getT(ctx);
    
    if (!carts[userId] || carts[userId].length === 0) return ctx.reply(t.empty_cart);

    // Karta va bog'lanish ma'lumotlarini chiqaramiz
    const orderInfo = userLanguage[userId] === 'ru' 
        ? `💳 <b>Номер карты:</b> ${CONTACT_INFO.card}\n📞 <b>Call Center:</b> ${CONTACT_INFO.phone}\n👤 <b>Владелец:</b> ${CONTACT_INFO.owner}\n\n${t.enter_full_name}`
        : `💳 <b>Karta raqami:</b> ${CONTACT_INFO.card}\n📞 <b>Call Center:</b> ${CONTACT_INFO.phone}\n👤 <b>Ega:</b> ${CONTACT_INFO.owner}\n\n${t.enter_full_name}`;

    userStates[userId] = 'STEP_FULL_NAME'; 
    return ctx.replyWithHTML(orderInfo, Markup.keyboard([[t.back]]).resize());
});
// --- Manzil ---
bot.hears([/Yangi manzil/i, /Новый адрес/i], (ctx) => {
    const t = getT(ctx);
    userStates[ctx.from.id] = 'STEP_STREET'; // To'g'ridan-to'g'ri ko'cha/uy bosqichiga o'tamiz
    return ctx.reply(t.enter_street, Markup.keyboard([[t.back]]).resize());
});

// --- PROFIL ---
bot.hears([translations.uz.profile, translations.ru.profile], (ctx) => {
    const userId = ctx.from.id;
    const t = getT(ctx);
    
    // fullName yoki name borligini tekshiramiz
    const nameToShow = userData[userId]?.fullName || userData[userId]?.name;
    const phoneToShow = userData[userId]?.phone;

    if (nameToShow) {
        const profileMsg = userLanguage[userId] === 'ru'
            ? `👤 Имя: ${nameToShow}\n📞 Тел: ${phoneToShow || 'Не указан'}`
            : `👤 Ism: ${nameToShow}\n📞 Tel: ${phoneToShow || 'Kiritilmagan'}`;
        return ctx.reply(profileMsg);
    }

    // Agar ma'lumot bo'lmasa, ism-familiya so'raymiz
    userStates[userId] = 'STEP_FULL_NAME'; 
    return ctx.reply(t.enter_full_name);
});

// --- FIKR QOLDIRISH ---
bot.hears([translations.uz.feedback, translations.ru.feedback], (ctx) => {
    const t = getT(ctx);
    const btns = t.stars.map(s => [Markup.button.callback(s.text, `star_${s.score}`)]);
    btns.push([Markup.button.callback(t.other_feedback, 'other_feedback')], [Markup.button.callback(t.back, 'cancel_feedback')]);
    return ctx.reply(t.feedback_how, Markup.inlineKeyboard(btns));
});

bot.action(/star_(\d+)/, (ctx) => {
    userStates[ctx.from.id] = 'WAITING_FEEDBACK_TEXT';
    ctx.answerCbQuery();
    return ctx.reply(getT(ctx).thanks_stars, Markup.keyboard([[getT(ctx).back]]).resize());
});

bot.action('cancel_feedback', async (ctx) => {
    ctx.answerCbQuery();
    await ctx.deleteMessage();
    return ctx.reply(getT(ctx).main_menu, getMainMenu(ctx));
});

bot.hears("Admin Panel 🛠", (ctx) => {
    if (!ADMINS.includes(ctx.from.id)) return;
    return ctx.reply("Admin menyusi:", Markup.keyboard([
        ["📊 Statistika", "📢 Reklama yuborish"],
        ["⬅️ Orqaga"]
    ]).resize());
});

bot.hears("📊 Statistika", (ctx) => {
    if (!ADMINS.includes(ctx.from.id)) return;
    const filePath = './users.json';
    let count = 0;
    if (fs.existsSync(filePath)) {
        try {
            const users = JSON.parse(fs.readFileSync(filePath, 'utf8'));
            count = users.length;
        } catch (e) { count = 0; }
    }
    ctx.reply(`📊 Bot a'zolari soni: ${count} ta`);
});

bot.hears("📢 Reklama yuborish", (ctx) => {
    const userId = ctx.from.id; // userId ni aniqlab olamiz

    // Admin ekanligini tekshiramiz
    if (!ADMINS.includes(userId)) return;

    // Foydalanuvchi holatini (state) reklama kutish rejimiga o'tkazamiz
    userStates[userId] = 'WAITING_ADS_TEXT';

    // Adminga ko'rsatma yuboramiz
    return ctx.reply(
        "📢 Reklama xabarini yuboring (Matn, rasm, video yoki boshqa turdagi xabar barchaga yuboriladi):", 
        Markup.keyboard([["⬅️ Orqaga"]]).resize()
    );
});

setupExtraHandlers(bot, userLanguage, translations);

bot.on('message', async (ctx, next) => {
    const userId = ctx.from.id;

    if (ADMINS.includes(userId) && userStates[userId] === 'WAITING_ADS_TEXT') {
        if (ctx.message.text === "⬅️ Orqaga") {
            delete userStates[userId];
            return ctx.reply("Reklama bekor qilindi.", getMainMenu(ctx));
        }

        const filePath = './users.json';
        if (!fs.existsSync(filePath)) return ctx.reply("Bazada foydalanuvchilar yo'q.");
        
        const users = JSON.parse(fs.readFileSync(filePath, 'utf8'));
        let success = 0;
        let fail = 0;

        ctx.reply("Xabar barcha foydalanuvchilarga yuborilmoqda...");

        for (const uId of users) {
            try {
                await ctx.telegram.copyMessage(uId, ctx.chat.id, ctx.message.message_id);
                success++;
            } catch (e) {
                fail++;
            }
        }

        delete userStates[userId];
        return ctx.reply(`✅ Natija:\n\nYetkazildi: ${success} ta\nBloklangan: ${fail} ta`, getMainMenu(ctx));
    }

    return next();
});

bot.on('text', async (ctx) => {
    const userId = ctx.from.id;
    const text = ctx.message.text;
    const t = getT(ctx);
    const lang = userLanguage[userId] || 'uz';

    // 1. ORQAGA TUGMASI
    if (text === t.back) { 
        delete userStates[userId]; 
        return ctx.reply(t.main_menu, getMainMenu(ctx)); 
    }

    if (userStates[userId] === 'STEP_FULL_NAME') {
    userData[userId] = { ...userData[userId], fullName: text };
    
    // Agar savatchada narsa bo'lsa, buyurtmani davom ettiramiz
    if (carts[userId] && carts[userId].length > 0) {
        userStates[userId] = 'STEP_STREET';
        const streetMsg = lang === 'ru' 
            ? "<b>1. Введите адрес доставки (Улица, дом):</b>" 
            : "<b>1. Yetkazib berish manzilini kiriting (Ko'cha, uy):</b>";
        return ctx.replyWithHTML(streetMsg, Markup.keyboard([[t.back]]).resize());
    } else {
        // Savatcha bo'sh bo'lsa, demak shunchaki profil to'ldirilgan
        delete userStates[userId];
        const successMsg = lang === 'ru' ? "✅ Профиль обновлен!" : "✅ Profil yangilandi!";
        return ctx.reply(successMsg, getMainMenu(ctx));
    }
    }

    // 3. FIKR QOLDIRISH
    if (userStates[userId] === 'WAITING_FEEDBACK_TEXT') {
    // Har bir adminga yuborish
    for (const adminId of ADMINS) {
        try {
            bot.telegram.sendMessage(adminId, `💬 FIKR: ${text}\nKimdan: ${ctx.from.first_name} (ID: ${userId})`);
        } catch (e) {}
    }
    delete userStates[userId];
    return ctx.reply(t.thanks_feedback, getMainMenu(ctx));
    }

    // 4. BUYURTMA: MANZILNI QABUL QILISH
    if (userStates[userId] === 'STEP_STREET') {
        userData[userId] = { ...userData[userId], address: text };
        userStates[userId] = 'STEP_LOCATION'; 
        return ctx.reply(t.send_location, Markup.keyboard([[Markup.button.locationRequest(t.btn_location)], [t.back]]).resize());
    }

    // 5. BUYURTMA: TELEFONNI QO'LDA YOZSA QABUL QILISH
    if (userStates[userId] === 'WAITING_PHONE_ORDER') {
    // Telefon raqamini tekshirish (Faqat raqamlar va + belgisi, kamida 9 ta belgi)
    const phoneRegex = /^\+?[\d\s]{9,15}$/; 

    if (phoneRegex.test(text)) {
        // Agar raqam to'g'ri bo'lsa
        userData[userId].phone = text;
        return finishOrder(ctx, userId, t);
    } else {
        // Agar matn yoki noto'g'ri raqam kiritilsa
        const errorMsg = userLanguage[userId] === 'ru' ? translations.ru.invalid_phone : translations.uz.invalid_phone;
        return ctx.reply(errorMsg, Markup.keyboard([[Markup.button.contactRequest(t.send_phone)], [t.back]]).resize());
    }
    }
});

// --- LOKATSIYA VA KONTAKT (YANGI TARTIB) ---

// 1. Lokatsiya kelganda telefon so'rashga o'tamiz
bot.on('location', async (ctx) => {
    const userId = ctx.from.id;
    const t = getT(ctx);
    if (userStates[userId] === 'STEP_LOCATION') {
        userData[userId].location = ctx.message.location; // Lokatsiyani saqlaymiz
        userStates[userId] = 'WAITING_PHONE_ORDER'; // Telefon bosqichiga o'tamiz
        
        return ctx.reply(t.phone_prompt, Markup.keyboard([
            [Markup.button.contactRequest(t.send_phone)], 
            [t.back]
        ]).resize());
    }
});

// 2. Kontakt tugmasi bosilganda buyurtmani yakunlaymiz
bot.on('contact', async (ctx) => {
    const userId = ctx.from.id;
    const t = getT(ctx);
    if (userStates[userId] === 'WAITING_PHONE_ORDER') {
        userData[userId].phone = ctx.message.contact.phone_number; // Raqamni saqlaymiz
        return finishOrder(ctx, userId, t); // Buyurtmani yopamiz
    }
});

bot.telegram.setMyCommands([
    { command: 'start', description: 'Botni qayta ishga tushirish' },
    { command: 'help', description: 'Yordam olish' }
]);

bot.launch();