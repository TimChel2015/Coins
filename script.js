// Language packs: Russian, Uzbek and English, plus 47 translated packs.
const phrases = [
  ["Изумрудный дождь","Zumrad yomg‘iri","Emerald rain"],
  ["Изумруды чаще · +20 за камень","Zumradlar ko‘proq · har biri +20","More emeralds · +20 each"],
  ["Алмазная бухта","Olmos ko‘rfazi","Diamond bay"],
  ["Алмазы чаще · +10 за алмаз","Olmoslar ko‘proq · har biri +10","More diamonds · +10 each"],
  ["Золотое лето","Oltin yoz","Golden summer"],
  ["Каждая монета даёт +3","Har bir tanga +3","Each coin gives +3"],
  ["Северное сияние","Shimol yog‘dusi","Northern lights"],
  ["Падение на 25% медленнее","Buyumlar 25% sekinroq tushadi","Items fall 25% slower"],
  ["Звёздная ночь","Yulduzli tun","Starry night"],
  ["Звёзды чаще · +20 за звезду","Yulduzlar ko‘proq · har biri +20","More stars · +20 each"],
  ["с","s","s"],
  ["События","Hodisalar","Events"],
  ["Через 25 секунд начнётся случайное событие.","25 soniyadan so‘ng tasodifiy hodisa boshlanadi.","A random event starts in 25 seconds."],
  ["Бонус действует 16 секунд для всех игроков.","Bonus barcha o‘yinchilarga 16 soniya amal qiladi.","The bonus lasts 16 seconds for everyone."],
  ["Между событиями — 25 секунд обычной игры.","Hodisalar orasida 25 soniya bor.","Events are 25 seconds apart."],
  ["Мой профиль","Profilim","My profile"],
  ["Аккаунт","Hisob","Account"],
  ["Настройки","Sozlamalar","Settings"],
  ["Для единого никнейма на всех устройствах войди через Google.","Barcha qurilmalarda bir xil taxallus uchun Google orqali kiring.","Sign in with Google to use one nickname on all devices."],
  ["Войти через Google","Google orqali kirish","Sign in with Google"],
  ["Выключить звук","Ovozni o‘chirish","Mute"],
  ["Включить звук","Ovozni yoqish","Unmute"],
  ["Имя в игре","O‘yindagi ism","In-game name"],
  ["Никнейм","Taxallus","Nickname"],
  ["Имя в Google","Google’dagi ism","Google name"],
  ["Аккаунт Google","Google hisobi","Google account"],
  ["Изменить имя","Ismni o‘zgartirish","Change name"],
  ["Выйти из аккаунта","Hisobdan chiqish","Sign out"],
  ["Не указано","Kiritilmagan","Not provided"],
  ["Не указана","Kiritilmagan","Not provided"],
  ["Загрузка профиля…","Profil yuklanmoqda…","Loading profile…"],
  ["Не удалось загрузить профиль. Проверь интернет.","Profil yuklanmadi. Internetni tekshiring.","Could not load profile. Check your connection."],
  ["Повторить","Qayta urinish","Retry"],
  ["Выйти","Chiqish","Sign out"],
  ["Далее","Keyingi","Next"],
  ["Сохранить","Saqlash","Save"],
  ["Сохраняем…","Saqlanmoqda…","Saving…"],
  ["Как вас называть?","Sizni nima deb chaqiraylik?","What should we call you?"],
  ["Ваше имя","Ismingiz","Your name"],
  ["Можно указать любое имя для игры.","Istalgan o‘yin ismini yozing.","Choose any name for the game."],
  ["Введите имя.","Ism kiriting.","Enter a name."],
  ["Не удалось изменить имя. Попробуйте ещё раз.","Ism o‘zgarmadi. Qayta urinib ko‘ring.","Could not change name. Try again."],
  ["Назад","Orqaga","Back"],
  ["Ваш никнейм","Taxallusingiz","Your nickname"],
  ["От 2 до 16 символов. Русские или английские буквы, цифры и _. Ник закрепится за аккаунтом.","2–16 ta belgi. Lotin yoki rus harflari, raqamlar va _. Taxallus hisobga biriktiriladi.","Use 2–16 English or Russian letters, digits or _. Your nickname stays with this account."],
  ["Нужно 2–16 букв, цифр или знаков _. Без пробелов.","2–16 ta harf, raqam yoki _. Bo‘sh joysiz.","Use 2–16 letters, digits or _. No spaces."],
  ["Такой никнейм уже занят. Выберите другой.","Bu taxallus band. Boshqasini tanlang.","Nickname taken. Pick another."],
  ["Не удалось сохранить ник. Проверьте интернет.","Taxallus saqlanmadi. Internetni tekshiring.","Could not save nickname. Check your connection."],
  ["Лучший счёт —","Eng yaxshi natija —","Best score —"],
  ["Мои рекорды","Rekordlarim","My records"],
  ["Обновить","Yangilash","Refresh"],
  ["Профиль на этом устройстве.","Profil shu qurilmada saqlanadi.","Profile on this device."],
  ["Google — один профиль на телефоне и компьютере.","Google orqali telefon va kompyuterda bitta profil ishlating.","Use one Google profile on your phone and computer."],
  ["Вход по PIN работает только в этом браузере.","PIN faqat shu brauzerda ishlaydi.","PIN works only in this browser."],
  ["Войти по PIN","PIN orqali kirish","Sign in with PIN"],
  ["Создать аккаунт","Hisob yaratish","Create account"],
  ["Подключение к Google…","Google’ga ulanmoqda…","Connecting to Google…"],
  ["Нет соединения","Aloqa yo‘q","Offline"],
  ["Проверь интернет и доступ к Google.","Internet va Google’ga ulanishni tekshiring.","Check your connection to Google."],
  ["Вход через Google","Google orqali kirish","Google sign-in"],
  ["Перенести ник и рекорды с этого устройства? Местная копия сохранится. PIN не передаётся.","Taxallus va rekordlar ko‘chirilsinmi? Mahalliy nusxa qoladi. PIN yuborilmaydi.","Copy nickname and records? Your local copy stays. Your PIN is never sent."],
  ["Перенести","Ko‘chirish","Copy"],
  ["Без переноса","Ko‘chirmaslik","Skip transfer"],
  ["Вход не завершён","Kirish tugallanmadi","Sign-in incomplete"],
  ["Разреши всплывающие окна для игры.","O‘yin uchun qalqib chiquvchi oynalarga ruxsat bering.","Allow pop-ups for this game."],
  ["Проверь подключение или выбери аккаунт ещё раз.","Internetni tekshiring yoki hisobni qayta tanlang.","Check your connection or select your account again."],
  ["Не удалось выйти. Повтори попытку.","Chiqib bo‘lmadi. Qayta urining.","Sign-out failed. Try again."],
  ["Игрок","O‘yinchi","Player"],
  ["Синхронизация…","Sinxronlanmoqda…","Syncing…"],
  ["Сохранено в Google-профиле","Google profilida saqlandi","Saved to your Google profile"],
  ["Нет синхронизации. Нажми «Обновить».","Sinxronlanmadi. «Yangilash»ni bosing.","Sync failed. Tap Refresh."],
  ["Войти","Kirish","Sign in"],
  ["PIN-код","PIN-kod","PIN"],
  ["Только для этой игры и этого браузера.","Faqat shu o‘yin va brauzer uchun.","Only for this game and browser."],
  ["Создать","Yaratish","Create"],
  ["Никнейм должен содержать от 2 до 16 символов.","Taxallus 2–16 belgidan iborat bo‘lsin.","Nickname must be 2–16 characters."],
  ["Введи от 4 до 8 цифр.","4–8 ta raqam kiriting.","Enter 4–8 digits."],
  ["Секунду…","Kuting…","One moment…"],
  ["Такой ник уже есть. Войди или выбери другой.","Taxallus band. Kiring yoki boshqasini tanlang.","Nickname taken. Sign in or pick another."],
  ["В этом браузере нет такого профиля.","Bu brauzerda bunday profil yo‘q.","Profile not found in this browser."],
  ["Неверный PIN-код.","PIN noto‘g‘ri.","Incorrect PIN."],
  ["Открой игру по HTTPS и разреши хранение данных сайта.","HTTPS orqali oching va sayt ma’lumotlarini saqlashga ruxsat bering.","Use HTTPS and allow site storage."],
  ["В меню","Menyuga","Main menu"],
  ["Играть заново","Yana o‘ynash","Play again"],
  ["🏆 Мои рекорды","🏆 Rekordlarim","🏆 My records"],
  ["Последняя игра","Oxirgi o‘yin","Last game"],
  ["игру","o‘yin","game"],
  ["игры","o‘yin","games"],
  ["игр","o‘yin","games"],
  ["назад","oldin","ago"],
  ["Сыграй, чтобы установить первый рекорд!","Birinchi rekord uchun o‘ynang!","Play to set your first record!"],
  ["Место","O‘rin","Rank"],
  ["Монеты","Tangalar","Coins"],
  ["Уровень","Bosqich","Level"],
  ["Когда","Qachon","When"],
  ["Уровней пройдено","O‘tilgan bosqichlar","Levels passed"],
  ["с тех пор","o‘shandan beri","since then"],
  ["Рекорды доступны до закрытия игры.","Rekordlar faqat o‘yin yopilguncha saqlanadi.","Records last until the game closes."],
  ["Обычная","Oddiy","Common"],
  ["🪙 Монета","🪙 Tanga","🪙 Coin"],
  ["+1 монета","+1 tanga","+1 coin"],
  ["Необычная","Noodatiy","Uncommon"],
  ["💣 Бомба","💣 Bomba","💣 Bomb"],
  ["−2 монеты, −1 жизнь","−2 tanga, −1 jon","−2 coins, −1 life"],
  ["Редкая","Noyob","Rare"],
  ["❄️ Ледяная монета","❄️ Muz tanga","❄️ Ice coin"],
  ["Замедление на 5 с","5 soniya sekinlashuv","Slow motion for 5 s"],
  ["Эпическая","Epik","Epic"],
  ["💰 Мешок золота","💰 Oltin xalta","💰 Gold bag"],
  ["+3 монеты","+3 tanga","+3 coins"],
  ["Легендарная","Afsonaviy","Legendary"],
  ["💎 Алмаз","💎 Olmos","💎 Diamond"],
  ["+5 монет","+5 tanga","+5 coins"],
  ["Мифическая","Asotiriy","Mythic"],
  ["❤️ Сердечко","❤️ Yurak","❤️ Heart"],
  ["+1 жизнь","+1 jon","+1 life"],
  ["Божественная","Ilohiy","Divine"],
  ["⭐ Звезда","⭐ Yulduz","⭐ Star"],
  ["+10 монет","+10 tanga","+10 coins"],
  ["Небесная","Samoviy","Celestial"],
  ["🟢 Изумруд","🟢 Zumrad","🟢 Emerald"],
  ["+15 монет","+15 tanga","+15 coins"],
  ["Ультраредкая","O‘ta noyob","Ultra rare"],
  ["💣 Мегабомба","💣 Megabomba","💣 Mega bomb"],
  ["−10 монет, −3 жизни","−10 tanga, −3 jon","−10 coins, −3 lives"],
  ["Коснись поля, веди пальцем или щёлкни мышью. Клавиши — ← → или A / D.","Barmoq, sichqoncha, ← → yoki A / D bilan boshqaring.","Tap, drag, click or use ← → or A / D."],
  ["Вдвоём управляйте каждый на своей половине.","Har kim o‘z tomonida o‘ynaydi.","Each player controls their own side."],
  ["Предмет","Buyum","Item"],
  ["Редкость","Noyoblik","Rarity"],
  ["Базовый шанс","Ehtimol","Chance"],
  ["Эффект","Ta’sir","Effect"],
  ["Предметы и корзины ускоряются каждую секунду.","Buyumlar va savatlar har soniya tezlashadi.","Items and baskets speed up every second."],
  ["Когда закончатся жизни, раунд завершится.","Jonlar tugasa, o‘yin tugaydi.","The round ends when lives run out."],
  ["Играть против ИИ","AI bilan","Play vs AI"],
  ["Выбери сложность от 1 до 5.","1 dan 5 gacha qiyinlikni tanlang.","Choose a difficulty from 1 to 5."],
  ["1 — легко, 5 — очень сложно.","1 — oson, 5 — juda qiyin.","1 — easy, 5 — very hard."],
  ["Ты слева • A / D, стрелки или касание.","Siz chapdasiz • A / D, strelkalar yoki barmoq.","You play on the left • A / D, arrows or touch."],
  ["ИИ • Сложность","AI • Qiyinlik","AI • Difficulty"],
  ["Время игры","O‘yin vaqti","Game time"],
  ["Без лимита секундомер идёт от нуля.","Cheksiz rejimda vaqt noldan boshlanadi.","Unlimited time counts up from zero."],
  ["С таймером раунд закончится на 00:00.","Taymer 00:00 ga yetganda o‘yin tugaydi.","Countdown ends the round at 00:00."],
  ["В обоих режимах следи за жизнями.","Ikkala rejimda ham jonlarni kuzating.","Watch your lives in both modes."],
  ["∞ Без лимита","∞ Cheksiz","∞ Unlimited"],
  ["Обратный отсчёт","Taymer","Countdown"],
  ["Минуты","Daqiqa","Minutes"],
  ["Секунды","Soniya","Seconds"],
  ["Дальше","Keyingi","Next"],
  ["Начать игру","Boshlash","Start game"],
  ["Минуты и секунды — от 0 до 59.","Daqiqa va soniyalar 0 dan 59 gacha.","Minutes and seconds must be 0–59."],
  ["Секунды — целое число от 0 до 59.","Soniyalar 0–59 oralig‘ida butun son bo‘lsin.","Seconds must be a whole number from 0 to 59."],
  ["Минуты — целое число от 0 до 59.","Daqiqalar 0–59 oralig‘ida butun son bo‘lsin.","Minutes must be a whole number from 0 to 59."],
  ["Тебе требуется 1 минута","Kamida 1 daqiqa kerak","At least 1 minute required"],
  ["Ты","Siz","You"],
  ["ИИ ·","AI ·","AI ·"],
  ["Игрок 1","1-o‘yinchi","Player 1"],
  ["Игрок 2","2-o‘yinchi","Player 2"],
  ["Красный","Qizil","Red"],
  ["Оранжевый","To‘q sariq","Orange"],
  ["Жёлтый","Sariq","Yellow"],
  ["Зелёный","Yashil","Green"],
  ["Голубой","Havorang","Sky blue"],
  ["Синий","Ko‘k","Blue"],
  ["Фиолетовый","Binafsha","Purple"],
  ["Розовый","Pushti","Pink"],
  ["Бирюзовый","Feruza","Turquoise"],
  ["Салатовый","Och yashil","Lime"],
  ["Малиновый","Malina","Crimson"],
  ["Золотой","Oltin","Gold"],
  ["Коричневый","Jigarrang","Brown"],
  ["Серый","Kulrang","Grey"],
  ["Белый","Oq","White"],
  ["Чёрный","Qora","Black"],
  ["Цвет игрока","O‘yinchi rangi","Player colour"],
  ["Свой цвет","Boshqa rang","Custom colour"],
  ["На двоих","Ikki kishi","Two players"],
  ["Введите имена или оставьте поля пустыми.","Ismlarni kiriting yoki bo‘sh qoldiring.","Enter names or leave the fields blank."],
  ["Слева · A / D","Chap · A / D","Left · A / D"],
  ["Справа · ← / →","O‘ng · ← / →","Right · ← / →"],
  ["Побеждает тот, кто собрал больше монет.","Eng ko‘p tanga yig‘gan g‘olib bo‘ladi.","Most coins wins."],
  ["Начать матч","Boshlash","Start match"],
  ["Пропустить","O‘tkazish","Skip"],
  ["Пауза","Tanaffus","Pause"],
  ["Собрано монет —","Yig‘ilgan tangalar —","Coins collected —"],
  ["Осталось","Qoldi","Time left"],
  ["Прошло","O‘tdi","Elapsed"],
  ["Продолжить","Davom etish","Resume"],
  ["Пауза (E)","Tanaffus (E)","Pause (E)"],
  ["Ур.","Bosqich","Lv."],
  ["❄ 5 с","❄ 5 s","❄ 5 s"],
  ["В игре","O‘yin vaqti","Time played"],
  ["Ничья!","Durang!","Draw!"],
  ["Время вышло! 00:00","Vaqt tugadi! 00:00","Time’s up! 00:00"],
  ["Реванш","Qayta o‘ynash","Rematch"],
  ["Игра окончена","O‘yin tugadi","Game over"],
  ["Монеты —","Tangalar —","Coins —"],
  ["•　Уровень","• Bosqich","• Level"],
  ["🏆 Лучшие результаты","🏆 Eng yaxshi natijalar","🏆 Best scores"],
  ["ЛОВИ","XAZINA","CATCH"],
  ["СОКРОВИЩА!","TUTING!","TREASURE!"],
  ["Приглашения недоступны. Обнови профиль.","Takliflar ishlamayapti. Profilni yangilang.","Invitations unavailable. Refresh your profile."],
  ["Приглашение","Taklif","Invitation"],
  ["зовёт тебя играть!","sizni o‘yinga taklif qildi!","invited you to play!"],
  ["Хочешь сыграть вместе?","Birga o‘ynaysizmi?","Play together?"],
  ["Твоя корзина справа.","Savatingiz o‘ngda.","Your basket is on the right."],
  ["Принять","Qabul qilish","Accept"],
  ["Отклонить","Rad etish","Decline"],
  ["Играть с друзьями","Do‘stlar bilan","With friends"],
  ["Для приглашений по никнейму оба игрока должны войти через Google и выбрать ник.","Ikkala o‘yinchi Google orqali kirib, taxallus tanlashi kerak.","Both players must sign in with Google and choose a nickname."],
  ["Как играть вдвоём","Ikki kishilik o‘yin","Two-player guide"],
  ["Твой ник —","Taxallusingiz —","Your nickname —"],
  ["Введи ник друга. Пусть он откроет главное меню.","Do‘stingiz taxallusini yozing. U bosh menyuni ochsin.","Enter your friend’s nickname. Ask them to open the main menu."],
  ["Пригласить","Taklif qilish","Invite"],
  ["Введите ник из 2–16 букв, цифр или знаков _.","2–16 ta harf, raqam yoki _ kiriting.","Use 2–16 letters, digits or underscores."],
  ["Это твой ник. Укажи ник друга.","Bu sizning taxallusingiz. Do‘stingiznikini kiriting.","That’s your nickname. Enter your friend’s instead."],
  ["Отправляем приглашение…","Taklif yuborilmoqda…","Sending invitation…"],
  ["Отменить","Bekor qilish","Cancel"],
  ["Не удалось отправить приглашение. Проверь интернет.","Taklif yuborilmadi. Internetni tekshiring.","Invitation failed. Check your connection."],
  ["Ждём ответа от @","Javob kutilmoqda — @","Waiting for @"],
  [". Приглашение действует 90 секунд.",". Taklif 90 soniya amal qiladi.",". Invitation expires in 90 seconds."],
  ["Приглашение отклонено","Taklif rad etildi","Invitation declined"],
  ["Друг не принял приглашение.","Do‘stingiz taklifni qabul qilmadi.","Your friend declined."],
  ["Позвать другого","Boshqasini taklif qilish","Invite someone else"],
  ["Время ожидания истекло. Попробуй ещё раз.","Vaqt tugadi. Qayta urining.","Timed out. Try again."],
  ["Проверь ник друга. Возможно, приглашение уже отправлено.","Taxallusni tekshiring. Taklif allaqachon yuborilgan bo‘lishi mumkin.","Check the nickname. An invitation may already be pending."],
  ["За одним компьютером","Bitta kompyuterda","On one computer"],
  ["Выберите «На двоих». Слева — A и D, справа — ← и →. На телефоне ведите пальцами по своим половинам.","«Ikki kishi»ni tanlang. Chapda A va D, o‘ngda ← va →. Telefonda har kim o‘z tomonida barmog‘ini yurgizadi.","Choose Two players. Left uses A and D, right uses ← and →. On a phone, drag on your own side."],
  ["На разных устройствах","Alohida qurilmalarda","On separate devices"],
  ["Войдите через Google. Нажми «Играть с друзьями», введи ник друга и нажми «Пригласить». Другу нужно принять вызов в главном меню. Ты слева, друг справа. Каждый может пользоваться стрелками, A и D или касанием.","Google orqali kiring. «Do‘stlar bilan»ni tanlang, do‘stingiz taxallusini yozib, «Taklif qilish»ni bosing. Do‘stingiz bosh menyuda taklifni qabul qiladi. Siz chapda, do‘stingiz o‘ngda. A va D, strelkalar yoki barmoq bilan o‘ynang.","Sign in with Google. Choose With friends, enter a nickname and tap Invite. Your friend accepts in the main menu. You play on the left, your friend on the right. Use arrows, A and D or touch."],
  ["Победа","G‘olib","Winner"],
  ["— у кого больше монет, когда закончатся жизни у одного игрока или истечёт таймер. Пауза — E.","— vaqt yoki bir o‘yinchining jonlari tugaganda ko‘proq tanga yig‘gan o‘yinchi. Tanaffus — E.","— whoever has the most coins when time or either player’s lives run out. Press E to pause."],
  ["Как играть","Qoidalar","How to play"],
  ["Лови сокровища и избегай бомб.","Xazinalarni tuting, bombalardan qoching.","Catch treasure and dodge bombs."],
  ["Управление — A и D, стрелки или касание.","A va D, strelkalar yoki barmoq bilan boshqaring.","Use A and D, arrows or touch."],
  ["Предметы и редкость","Buyumlar va noyoblik","Items and rarity"],
  ["Предметы","Buyumlar","Items"],
  ["Игра с друзьями","Do‘stlar bilan o‘yin","Play with friends"],
  ["Попробовать снова","Qayta urinish","Try again"],
  ["Подключаемся","Ulanish","Connecting"],
  ["Приглашаем друга","Do‘stga taklif","Inviting a friend"],
  ["Соединяемся через интернет…","Internet orqali ulanmoqda…","Connecting online…"],
  ["Комната недоступна. Проверь интернет и попроси друга оставить игру открытой.","Xona topilmadi. Internetni tekshiring. Do‘stingiz o‘yinni yopmasin.","Room unavailable. Check your connection and ask your friend to keep the game open."],
  ["Не удалось подключить PeerJS. Проверь доступ к интернету и открой игру в современном браузере.","PeerJS ishlamadi. Internetni tekshiring va zamonaviy brauzerdan foydalaning.","PeerJS unavailable. Check your connection and use a modern browser."],
  ["Друг отключился от игры.","Do‘stingiz o‘yindan chiqdi.","Your friend disconnected."],
  ["Соединение с другом потеряно. Отправьте новое приглашение.","Aloqa uzildi. Yangi taklif yuboring.","Connection lost. Send a new invitation."],
  ["Ждём друга…","Do‘stingiz kutilmoqda…","Waiting for friend…"],
  ["Полный экран","To‘liq ekran","Fullscreen"],
  ["На одного","Bir kishi","Solo"],
  ["Язык","Til","Language"],
  ["Случайный язык","Tasodifiy til","Random language"],
  ["Поиск","Qidirish","Search"],
  ["Веди пальцем","Barmoq bilan suring","Drag to move"],
  ["Игровое поле","O‘yin maydoni","Play field"],
  ["Пауза и звук","Tanaffus va ovoz","Pause and sound"],
  ["Звук","Ovoz","Sound"],
  ["Никнейм друга","Do‘stingiz taxallusi","Friend’s nickname"],
  ["Лови сокровища!","Xazina tuting!","Catch treasure!"],
  ["От 2 до 16 символов","2–16 belgi","2–16 characters"],
  ["От 4 до 8 цифр","4–8 raqam","4–8 digits"]
]
const menuPacks = [["uk","Українська"],["he","עברית"],["ar","العربية"],["fr","Français"],["de","Deutsch"],["es","Español"],["it","Italiano"],["pt","Português"],["tr","Türkçe"],["zh","中文"],["ja","日本語"],["ko","한국어"],["hi","हिन्दी"],["kk","Қазақша"],["ky","Кыргызча"],["tg","Тоҷикӣ"],["az","Azərbaycanca"],["hy","Հայերեն"],["ka","ქართული"],["be","Беларуская"],["pl","Polski"],["nl","Nederlands"],["sv","Svenska"],["no","Norsk"],["fi","Suomi"],["da","Dansk"],["el","Ελληνικά"],["cs","Čeština"],["sk","Slovenčina"],["hu","Magyar"],["ro","Română"],["bg","Български"],["sr","Српски"],["hr","Hrvatski"],["lt","Lietuvių"],["lv","Latviešu"],["et","Eesti"],["th","ไทย"],["vi","Tiếng Việt"],["id","Bahasa Indonesia"],["ms","Bahasa Melayu"],["fa","فارسی"],["ur","اردو"],["bn","বাংলা"],["sw","Kiswahili"],["mn","Монгол"],["is","Íslenska"]]
const languageList=[['ru','Русский'],['uz','O‘zbekcha'],['en','English'],...menuPacks.map(([code,name])=>[code,name])]
let localeCode='ru'
try {localeCode=localStorage.getItem('coinsLanguage')||'ru'}catch{}
if(!languageList.some(([key])=>key===localeCode))localeCode='ru'
const menuPack=menuPacks.find(row=>row[0]===localeCode)
const translatedPacks = {
"uk": ["Смарагдовий дощ","Більше смарагдів · +20 за кожен","Діамантова бухта","Більше діамантів · +10 за кожен","Золоте літо","Кожна монета дає +3","Північне сяйво","Предмети падають на 25% повільніше","Зоряна ніч","Більше зірок · +20 за кожну","с","Події","Випадкова подія розпочнеться через 25 секунд.","Бонус діє 16 секунд для всіх.","Інтервал між подіями — 25 секунд.","Мій профіль","Акаунт","Налаштування","Увійдіть через Google, щоб використовувати один нікнейм на всіх пристроях.","Увійти через Google","Вимкнути звук","Увімкнути звук","Ім'я в грі","Нікнейм","Ім'я в Google","Обліковий запис Google","Змінити ім'я","Вийти","Не вказано","Не вказано","Завантаження профілю…","Не вдалося завантажити профіль. Перевірте з'єднання.","Повторити","Вийти","Далі","Зберегти","Збереження…","Як вас називати?","Ваше ім'я","Виберіть будь-яке ім'я для гри.","Введіть ім'я.","Не вдалося змінити ім'я. Спробуйте ще раз.","Назад","Ваш нікнейм","Використовуйте 2–16 англійських або російських літер, цифр чи символів «_». Нікнейм прив'язаний до цього облікового запису.","Використовуйте 2–16 літер, цифр або символів «_». Без пробілів.","Нікнейм уже зайнятий. Виберіть інший.","Не вдалося зберегти нікнейм. Перевірте з'єднання.","Найкращий результат —","Мої рекорди","Оновити","Профіль на цьому пристрої.","Використовуйте один профіль Google на телефоні та комп'ютері.","PIN-код діє лише в цьому браузері.","Увійти за допомогою PIN-коду","Створити обліковий запис","Підключення до Google…","Офлайн","Перевірте з'єднання з Google.","Вхід через Google","Скопіювати нікнейм і рекорди? Локальна копія залишиться. Ваш PIN-код нікуди не надсилається.","Копіювати","Пропустити перенесення","Вхід не завершено","Дозвольте спливаючі вікна для цієї гри.","Перевірте з'єднання або виберіть обліковий запис ще раз.","Не вдалося вийти. Спробуйте ще раз.","Гравець","Синхронізація…","Збережено у вашому профілі Google","Помилка синхронізації. Натисніть «Оновити».","Увійти","PIN-код","Тільки для цієї гри та браузера.","Створити","Нікнейм має містити від 2 до 16 символів.","Введіть від 4 до 8 цифр.","Зачекайте…","Нікнейм уже зайнятий. Увійдіть або виберіть інший.","Профіль не знайдено в цьому браузері.","Неправильний PIN-код.","Використовуйте HTTPS і дозвольте сайту зберігати дані.","У меню","Грати знову","🏆 Мої рекорди","Остання гра","гра","ігри","ігор","тому","Зіграйте, щоб встановити свій перший рекорд!","Місце","Монети","Рівень","Коли","Пройдено рівнів","відтоді","Рекорди зберігаються до завершення гри.","Звичайний","🪙 Монета","+1 монета","Незвичайний","💣 Бомба","−2 монети, −1 життя","Рідкісний","❄️ Крижана монета","Уповільнення часу на 5 с","Епічний","💰 Мішок із золотом","+3 монети","Легендарний","💎 Діамант","+5 монет","Міфічний","❤️ Серце","+1 життя","Божественний","⭐ Зірка","+10 монет","Небесний","🟢 Смарагд","+15 монет","Ультрарідкісний","💣 Мегабомба","−10 монет, −3 життя","Торкніться, перетягніть, клацніть або використовуйте ← → чи клавіші A / D.","Кожен гравець керує своєю стороною.","Предмет","Рідкісність","Ймовірність","Ефект","Предмети та кошики прискорюються з кожною секундою.","Раунд завершується, коли закінчуються життя.","Проти ШІ","Виберіть складність від 1 до 5.","1 — легко, 5 — дуже складно.","Ви граєте ліворуч • A / D, стрілки або сенсорне керування.","Штучний інтелект • Складність","Час гри","Безлімітний час: відлік іде від нуля.","Зворотний відлік: раунд завершується на позначці 00:00.","Стежте за кількістю життів в обох режимах.","∞ Без ліміту","Таймер","Хвилини","Секунди","Далі","Почати","Хвилини та секунди мають бути в діапазоні 0–59.","Секунди мають бути цілим числом від 0 до 59.","Хвилини мають бути цілим числом від 0 до 59.","Потрібно щонайменше 1 хвилина","Ви","ШІ ·","Гравець 1","Гравець 2","Червоний","Помаранчевий","Жовтий","Зелений","Блакитний","Синій","Фіолетовий","Рожевий","Бірюзовий","Салатовий","Малиновий","Золотий","Коричневий","Сірий","Білий","Чорний","Колір гравця","Власний колір","Удвох","Введіть імена або залиште поля порожніми.","Ліворуч · A / D","Праворуч · ← / →","Перемагає той, хто зібрав більше монет.","Почати","Пропустити","Пауза","Зібрано монет —","Залишилося часу","Минуло часу","Продовжити","Пауза (E)","Рів.","❄ 5 с","Час гри","Нічия!","Час вийшов! 00:00","Зіграти ще раз","Гра закінчена","Монети —","• Рівень","🏆 Найкращі результати","ЛОВИ","СКАРБИ!","Запрошення недоступні. Оновіть свій профіль.","Запрошення","запрошує вас до гри!","Зіграємо разом?","Ваш кошик — праворуч.","Прийняти","Відхилити","З друзями","Обидва гравці мають увійти через Google і вибрати нікнейм.","Інструкція для двох гравців","Ваш нікнейм —","Введіть нікнейм друга. Попросіть його відкрити головне меню.","Запросити","Використовуйте від 2 до 16 літер, цифр або символів підкреслення.","Це ваш нікнейм. Введіть нікнейм друга.","Надсилання запрошення…","Скасувати","Не вдалося надіслати запрошення. Перевірте з’єднання.","Очікування на @",". Запрошення дійсне протягом 90 секунд.","Запрошення відхилено","Ваш друг відхилив запрошення.","Запросити когось іншого","Час вийшов. Спробуйте ще раз.","Перевірте нікнейм. Можливо, запрошення вже очікує на відповідь.","На одному комп’ютері","Виберіть режим для двох гравців. Гравець ліворуч використовує клавіші A та D, гравець праворуч — ← та →. На телефоні — перетягуйте елементи на своїй стороні екрана.","На різних пристроях","Увійдіть через Google. Виберіть «З друзями», введіть нікнейм і натисніть «Запросити». Друг має прийняти запрошення в головному меню. Ви граєте ліворуч, друг — праворуч. Використовуйте стрілки, клавіші A та D або сенсорне керування.","Переможець","— той, хто зібрав найбільше монет на момент закінчення часу або коли в одного з гравців закінчилися життя. Натисніть E, щоб поставити гру на паузу.","Як грати","Ловіть скарби й уникайте бомб.","Використовуйте клавіші A та D, стрілки або сенсорне керування.","Предмети та їхня рідкісність","Предмети","З друзями","Спробувати ще раз","Підключення","Запрошення друга","Підключення до мережі…","Кімната недоступна. Перевірте з’єднання та попросіть друга не закривати гру.","PeerJS недоступний. Перевірте з’єднання та скористайтеся сучасним браузером.","Ваш друг відключився.","З’єднання втрачено. Надішліть нове запрошення.","Очікування друга…","На весь екран","Один","Мова","Випадкова мова","Пошук","Перетягуйте для переміщення","Ігрове поле","Пауза / Звук","Звук","Нікнейм друга","ЛОВИ СКАРБИ!","2–16 символів","4–8 цифр"],
"he": ["גשם של אמרלדים","עוד אמרלדים · +20 לכל אחד","מפרץ היהלומים","עוד יהלומים · +10 לכל אחד","קיץ מוזהב","כל מטבע מעניק +3","זוהר צפוני","פריטים נופלים לאט יותר ב-25%","לילה זרוע כוכבים","עוד כוכבים · +20 לכל אחד","ש׳","אירועים","אירוע אקראי יתחיל בעוד 25 שניות.","הבונוס נמשך 16 שניות עבור כולם.","האירועים מתרחשים בהפרש של 25 שניות זה מזה.","הפרופיל שלי","חשבון","הגדרות","התחברו באמצעות Google כדי להשתמש בכינוי אחד בכל המכשירים.","התחברות באמצעות Google","השתקה","ביטול השתקה","שם במשחק","כינוי","שם ב-Google","חשבון Google","שינוי שם","יציאה","לא צוין","לא צוין","הפרופיל בטעינה…","לא ניתן היה לטעון את הפרופיל. בדקו את החיבור שלכם.","נסו שוב","יציאה","הבא","שמירה","שומר…","איך תרצו שנקרא לכם?","השם שלכם","בחרו שם כלשהו למשחק.","הזינו שם.","לא ניתן היה לשנות את השם. נסו שוב.","חזרה","הכינוי שלכם","השתמשו ב-2 עד 16 אותיות (באנגלית או ברוסית), ספרות או התו \"_\". הכינוי שלכם יישאר משויך לחשבון זה.","השתמשו ב-2 עד 16 אותיות, ספרות או התו \"_\". ללא רווחים.","הכינוי כבר תפוס. בחרו כינוי אחר.","לא ניתן היה לשמור את הכינוי. בדקו את החיבור שלכם.","התוצאה הטובה ביותר —","השיאים שלי","רענון","פרופיל במכשיר זה.","השתמשו באותו פרופיל Google בטלפון ובמחשב שלכם.","קוד ה-PIN פועל בדפדפן זה בלבד.","התחברות באמצעות קוד PIN","יצירת חשבון","מתחבר ל-Google…","לא מחובר","בדקו את החיבור שלכם ל-Google.","התחברות באמצעות Google","להעתיק את הכינוי ואת השיאים? העותק המקומי שלכם יישאר. קוד ה-PIN שלכם לעולם אינו נשלח.","העתקה","דילוג על ההעברה","ההתחברות לא הושלמה","אפשרו חלונות קופצים עבור משחק זה.","בדקו את החיבור שלכם או בחרו שוב את החשבון שלכם.","היציאה נכשלה. נסו שוב.","שחקן","מבצע סנכרון…","נשמר בפרופיל ה-Google שלכם","הסנכרון נכשל. הקישו על \"רענון\".","התחברות","קוד PIN","עבור משחק ודפדפן זה בלבד.","צור","על הכינוי להכיל 2–16 תווים.","הזן 4–8 ספרות.","רגע אחד…","הכינוי תפוס. התחבר או בחר כינוי אחר.","הפרופיל לא נמצא בדפדפן זה.","קוד PIN שגוי.","השתמש ב-HTTPS ואפשר אחסון נתונים על ידי האתר.","לתפריט","משחק חדש","🏆 השיאים שלי","משחק אחרון","משחק","משחקים","משחקים","לפני","שחק כדי לקבוע את השיא הראשון שלך!","דירוג","מטבעות","שלב","מתי","שלבים שהושלמו","מאז","השיאים נשמרים עד לסגירת המשחק.","נפוץ","🪙 מטבע","+1 מטבע","לא נפוץ","💣 פצצה","−2 מטבעות, −1 חיים","נדיר","❄️ מטבע קרח","הילוך איטי למשך 5 שניות","אפי","💰 שק זהב","+3 מטבעות","אגדי","💎 יהלום","+5 מטבעות","מיתי","❤️ לב","+1 חיים","אלוהי","⭐ כוכב","+10 מטבעות","שמימי","🟢 אזמרגד","+15 מטבעות","נדיר במיוחד","💣 פצצת ענק","−10 מטבעות, −3 חיים","הקש, גרור, לחץ, או השתמש ב-← → או ב-A / D.","כל שחקן שולט בצד שלו.","פריט","נדירות","סיכוי","השפעה","הפריטים והסלים מאיצים בכל שנייה.","הסיבוב מסתיים כשנגמרים החיים.","נגד המחשב","בחר רמת קושי מ-1 עד 5.","1 — קל, 5 — קשה מאוד.","אתה משחק בצד שמאל • A / D, חצים או מסך מגע.","בינה מלאכותית • רמת קושי","זמן משחק","במצב ללא הגבלת זמן, הזמן נספר החל מאפס.","במצב ספירה לאחור, הסיבוב מסתיים ב-00:00.","שים לב למספר החיים שלך בשני המצבים.","∞ ללא הגבלה","ספירה לאחור","דקות","שניות","הבא","התחלה","הדקות והשניות חייבות להיות בטווח 0–59.","השניות חייבות להיות מספר שלם בין 0 ל-59.","הדקות חייבות להיות מספר שלם בין 0 ל-59.","נדרשת דקה אחת לפחות","אתה","בינה מלאכותית ·","שחקן 1","שחקן 2","אדום","כתום","צהוב","ירוק","תכלת","כחול","סגול","ורוד","טורקיז","ירוק-ליים","ארגמן","זהב","חום","אפור","לבן","שחור","צבע השחקן","צבע מותאם אישית","זוג","הזינו שמות או השאירו את השדות ריקים.","שמאל · A / D","ימין · ← / →","המנצח הוא זה שאסף הכי הרבה מטבעות.","התחלה","דלג","השהיה","מטבעות שנאספו —","זמן שנותר","זמן שחלף","המשך","השהיה (E)","שלב","❄ 5 ש׳","זמן משחק","תיקו!","נגמר הזמן! 00:00","משחק חוזר","המשחק הסתיים","מטבעות —","• שלב","🏆 תוצאות שיא","תפסו","אוצרות!","הזמנות אינן זמינות כרגע. רעננו את הפרופיל שלכם.","הזמנה","הזמין/ה אותך לשחק!","רוצים לשחק יחד?","הסל שלכם נמצא בצד ימין.","קבל","דחה","עם חברים","על שני השחקנים להתחבר באמצעות Google ולבחור כינוי.","מדריך למשחק לשני שחקנים","הכינוי שלכם —","הזינו את הכינוי של החבר/ה שלכם. בקשו ממנו/ממנה לפתוח את התפריט הראשי.","הזמן","השתמשו ב-2 עד 16 אותיות, ספרות או קווים תחתונים.","זהו הכינוי שלכם. הזינו את הכינוי של החבר/ה במקום זאת.","שולח הזמנה…","ביטול","ההזמנה נכשלה. בדקו את החיבור שלכם.","ממתין ל-@",". ההזמנה תפוג בעוד 90 שניות.","ההזמנה נדחתה","החבר/ה שלכם דחה/דחתה את ההזמנה.","הזמינו מישהו אחר","הזמן אזל. נסו שוב.","בדקו את הכינוי. ייתכן שכבר קיימת הזמנה ממתינה.","במחשב אחד","בחרו באפשרות \"שני שחקנים\". השחקן בצד שמאל משתמש במקשים A ו-D, והשחקן בצד ימין משתמש בחצים ← ו-→. בטלפון, גררו בצד שלכם.","במכשירים נפרדים","התחברו באמצעות Google. בחרו באפשרות \"עם חברים\", הזינו כינוי ולחצו על \"הזמן\". החבר/ה שלכם יאשר/תאשר את ההזמנה בתפריט הראשי. אתם תשחקו בצד שמאל, והחבר/ה בצד ימין. השתמשו במקשי החצים, ב-A ו-D, או במסך המגע.","המנצח","— מי שאסף הכי הרבה מטבעות עד תום הזמן או עד שאזלו החיים של אחד השחקנים. לחצו על E כדי להשהות את המשחק.","איך משחקים","אספו אוצרות והימנעו מפצצות.","השתמשו במקשים A ו-D, בחצים או במסך מגע.","פריטים ורמת נדירות","פריטים","עם חברים","נסו שוב","מתחבר","הזמנת חבר","מתחבר לרשת…","החדר אינו זמין. בדקו את החיבור שלכם ובקשו מחברכם להשאיר את המשחק פתוח.","PeerJS אינו זמין. בדקו את החיבור שלכם והשתמשו בדפדפן מודרני.","החבר שלכם התנתק.","החיבור אבד. שלחו הזמנה חדשה.","ממתין לחבר…","מסך מלא","יחיד","שפה","שפה אקראית","חיפוש","גררו כדי להזיז","זירת המשחק","השהיה / צליל","צליל","כינוי החבר","תפסו אוצרות!","2–16 תווים","4–8 ספרות"],
"ar": ["مطر الزمرد","المزيد من الزمرد · +20 لكل منها","خليج الألماس","المزيد من الألماس · +10 لكل منها","صيف ذهبي","كل عملة تمنح +3","أضواء الشمال","تسقط العناصر ببطء أكبر بنسبة 25%","ليلة مرصعة بالنجوم","المزيد من النجوم · +20 لكل منها","ث","الفعاليات","سيبدأ حدث عشوائي خلال 25 ثانية.","تستمر المكافأة لمدة 16 ثانية للجميع.","الفارق الزمني بين الأحداث هو 25 ثانية.","ملفي الشخصي","الحساب","الإعدادات","سجّل الدخول باستخدام Google لاستخدام اسم مستخدم واحد على جميع أجهزتك.","تسجيل الدخول باستخدام Google","كتم الصوت","إلغاء كتم الصوت","الاسم داخل اللعبة","اسم المستخدم","اسم حساب Google","حساب Google","تغيير الاسم","تسجيل الخروج","غير محدد","غير محدد","جارٍ تحميل الملف الشخصي…","تعذر تحميل الملف الشخصي. يرجى التحقق من اتصالك.","إعادة المحاولة","تسجيل الخروج","التالي","حفظ","جارٍ الحفظ…","ما الاسم الذي تود استخدامه؟","اسمك","اختر أي اسم للعبة.","أدخل اسماً.","تعذر تغيير الاسم. حاول مجدداً.","رجوع","اسم المستخدم الخاص بك","استخدم من 2 إلى 16 حرفاً (بالإنجليزية أو الروسية) أو أرقاماً أو رمز \"_\". يرتبط اسم المستخدم هذا بحسابك.","استخدم من 2 إلى 16 حرفاً أو أرقاماً أو رمز \"_\". لا يُسمح بوجود مسافات.","اسم المستخدم هذا مستخدم بالفعل. اختر اسماً آخر.","تعذر حفظ اسم المستخدم. يرجى التحقق من اتصالك.","أفضل نتيجة —","أرقامي","تحديث","الملف الشخصي على هذا الجهاز.","استخدم ملف Google الشخصي نفسه على هاتفك وجهاز الكمبيوتر الخاص بك.","يعمل رمز التعريف الشخصي (PIN) في هذا المتصفح فقط.","تسجيل الدخول باستخدام رمز التعريف الشخصي (PIN)","إنشاء حساب","جارٍ الاتصال بـ Google…","غير متصل","تحقق من اتصالك بـ Google.","تسجيل الدخول عبر Google","هل تود نسخ اسم المستخدم والسجلات؟ ستبقى النسخة المحلية موجودة، ولن يتم إرسال رمز التعريف الشخصي (PIN) الخاص بك أبداً.","نسخ","تخطي النقل","لم تكتمل عملية تسجيل الدخول","اسمح بظهور النوافذ المنبثقة لهذه اللعبة.","تحقق من اتصالك أو اختر حسابك مجدداً.","فشل تسجيل الخروج. حاول مجدداً.","اللاعب","جارٍ المزامنة…","تم الحفظ في ملف Google الشخصي الخاص بك","فشلت المزامنة. اضغط على \"تحديث\".","تسجيل الدخول","رمز التعريف الشخصي (PIN)","خاص بهذه اللعبة وهذا المتصفح فقط.","إنشاء","يجب أن يتراوح طول الاسم المستعار بين 2 و16 حرفاً.","أدخل من 4 إلى 8 أرقام.","لحظة من فضلك…","الاسم المستعار مستخدم بالفعل. سجّل الدخول أو اختر اسماً آخر.","لم يتم العثور على ملف شخصي في هذا المتصفح.","رمز التعريف الشخصي (PIN) غير صحيح.","استخدم بروتوكول HTTPS واسمح للموقع بتخزين البيانات.","القائمة","العب مجددًا","🏆 أرقامي","آخر لعبة","لعبة","ألعاب","ألعاب","منذ","العب لتسجيل رقمك القياسي الأول!","الترتيب","العملات","المستوى","التوقيت","المستويات التي تم اجتيازها","منذ ذلك الحين","تظل الأرقام القياسية مسجلة حتى إغلاق اللعبة.","عادي","🪙 عملة","+1 عملة","غير شائع","💣 قنبلة","−2 عملة، −1 حياة","نادر","❄️ عملة جليدية","حركة بطيئة لمدة 5 ثوانٍ","ملحمي","💰 كيس ذهب","+3 عملات","أسطوري","💎 ماسة","+5 عملات","خرافي","❤️ قلب","+1 حياة","إلهي","⭐ نجمة","+10 عملات","سماوي","🟢 زمردة","+15 عملة","نادر جداً","💣 قنبلة ضخمة","−10 عملات، −3 أرواح","انقر، اسحب، اضغط، أو استخدم مفاتيح الأسهم ← → أو A / D.","يتحكم كل لاعب في جانبه الخاص.","العنصر","مستوى الندرة","الاحتمالية","التأثير","تزداد سرعة العناصر والسلال مع مرور كل ثانية.","تنتهي الجولة عند نفاد الأرواح.","ضد الحاسوب","اختر مستوى صعوبة من 1 إلى 5.","1 — سهل، 5 — صعب جداً.","أنت تلعب على الجانب الأيسر • استخدم A / D، أو مفاتيح الأسهم، أو اللمس.","الذكاء الاصطناعي • مستوى الصعوبة","وقت اللعبة","وقت غير محدود يبدأ العد تصاعدياً من الصفر.","العد التنازلي ينهي الجولة عند الوصول إلى 00:00.","راقب عدد أرواحك في كلا النمطين.","∞ بلا حدود","عد تنازلي","دقائق","ثوانٍ","التالي","ابدأ","يجب أن تتراوح الدقائق والثواني بين 0 و59.","يجب أن تكون الثواني عدداً صحيحاً بين 0 و59.","يجب أن تكون الدقائق عدداً صحيحاً بين 0 و59.","يجب تحديد دقيقة واحدة على الأقل","أنت","ذكاء اصطناعي ·","اللاعب 1","اللاعب 2","أحمر","برتقالي","أصفر","أخضر","أزرق سماوي","أزرق","أرجواني","وردي","فيروزي","أخضر ليموني","قرمزي","ذهبي","بني","رمادي","أبيض","أسود","لون اللاعب","لون مخصص","لاعبان","أدخل الأسماء أو اترك الحقول فارغة.","يسار · A / D","يمين · ← / →","الفوز لمن يجمع أكبر عدد من العملات.","ابدأ","تخطي","إيقاف مؤقت","العملات التي تم جمعها —","الوقت المتبقي","الوقت المنقضي","متابعة","إيقاف مؤقت (E)","المستوى","❄ 5 ث","مدة اللعب","تعادل!","انتهى الوقت! 00:00","إعادة المباراة","انتهت اللعبة","العملات —","• المستوى","🏆 أفضل النتائج","اجمع","الكنوز!","الدعوات غير متاحة حالياً. يرجى تحديث ملفك الشخصي.","دعوة","دعاك للعب!","هل نلعب معاً؟","سلتك موجودة على اليمين.","قبول","رفض","مع الأصدقاء","يجب على كلا اللاعبين تسجيل الدخول باستخدام حساب Google واختيار اسم مستعار.","دليل اللعب لشخصين","اسمك المستعار —","أدخل الاسم المستعار لصديقك. اطلب منه فتح القائمة الرئيسية.","دعوة","استخدم من 2 إلى 16 حرفاً أو رقماً أو علامة شرطة سفلية.","هذا هو اسمك المستعار. يرجى إدخال اسم صديقك بدلاً منه.","جاري إرسال الدعوة…","إلغاء","فشلت الدعوة. تحقق من اتصالك بالإنترنت.","بانتظار @",". تنتهي صلاحية الدعوة خلال 90 ثانية.","تم رفض الدعوة","رفض صديقك الدعوة.","دعوة شخص آخر","انتهى الوقت. حاول مجدداً.","تحقق من الاسم المستعار. قد تكون هناك دعوة معلقة بالفعل.","على جهاز واحد","اختر \"لاعبان\". يستخدم اللاعب على اليسار المفتاحين A وD، بينما يستخدم اللاعب على اليمين الأسهم ← و→. على الهاتف، اسحب بإصبعك في الجانب الخاص بك.","على أجهزة منفصلة","سجّل الدخول باستخدام حساب Google. اختر \"مع الأصدقاء\"، وأدخل اسماً مستعاراً، ثم اضغط على \"دعوة\". يقوم صديقك بقبول الدعوة من القائمة الرئيسية. ستلعب أنت على اليسار، وصديقك على اليمين. استخدم الأسهم، أو المفتاحين A وD، أو اللمس.","الفائز","— هو من يجمع أكبر عدد من العملات عند انتهاء الوقت أو نفاد أرواح أحد اللاعبين. اضغط على المفتاح E لإيقاف اللعبة مؤقتاً.","طريقة اللعب","التقط الكنوز وتجنب القنابل.","استخدم مفتاحي A وD، أو الأسهم، أو اللمس.","العناصر ودرجات ندرتها","العناصر","مع الأصدقاء","حاول مجدداً","جارٍ الاتصال","دعوة صديق","جارٍ الاتصال عبر الإنترنت…","الغرفة غير متاحة. تحقق من اتصالك واطلب من صديقك إبقاء اللعبة مفتوحة.","خدمة PeerJS غير متاحة. تحقق من اتصالك واستخدم متصفحاً حديثاً.","انقطع اتصال صديقك.","فُقد الاتصال. أرسل دعوة جديدة.","بانتظار الصديق…","ملء الشاشة","فردي","اللغة","لغة عشوائية","بحث","اسحب للتحريك","ساحة اللعب","إيقاف مؤقت / الصوت","الصوت","اسم الصديق المستعار","اجمع الكنوز!","2–16 رمزاً","4–8 أرقام"],
"fr": ["Pluie d'émeraudes","Plus d'émeraudes · +20 chacune","Baie des diamants","Plus de diamants · +10 chacun","Été doré","Chaque pièce rapporte +3","Aurores boréales","Les objets tombent 25 % moins vite","Nuit étoilée","Plus d'étoiles · +20 chacune","s","Événements","Un événement aléatoire débutera dans 25 secondes.","Le bonus dure 16 secondes pour tout le monde.","Les événements sont espacés de 25 secondes.","Mon profil","Compte","Réglages","Connectez-vous avec Google pour utiliser le même pseudonyme sur tous vos appareils.","Se connecter avec Google","Couper le son","Activer le son","Nom en jeu","Pseudonyme","Nom Google","Compte Google","Modifier le nom","Se déconnecter","Non renseigné","Non renseigné","Chargement du profil…","Impossible de charger le profil. Vérifiez votre connexion.","Réessayer","Se déconnecter","Suivant","Enregistrer","Enregistrement…","Comment souhaitez-vous être appelé(e) ?","Votre nom","Choisissez un nom pour le jeu.","Saisissez un nom.","Impossible de modifier le nom. Réessayez.","Retour","Votre pseudonyme","Utilisez entre 2 et 16 caractères (lettres latines ou cyrilliques, chiffres ou « _ »). Votre pseudonyme reste lié à ce compte.","Utilisez entre 2 et 16 caractères (lettres, chiffres ou « _ »). Aucun espace.","Pseudonyme déjà pris. Veuillez en choisir un autre.","Impossible d'enregistrer le pseudonyme. Vérifiez votre connexion.","Meilleur score —","Mes records","Actualiser","Profil sur cet appareil.","Utilisez un profil Google unique sur votre téléphone et votre ordinateur.","Le code PIN ne fonctionne que dans ce navigateur.","Se connecter avec un code PIN","Créer un compte","Connexion à Google…","Hors ligne","Vérifiez votre connexion à Google.","Connexion via Google","Copier le pseudonyme et les records ? Votre copie locale sera conservée. Votre code PIN n'est jamais transmis.","Copier","Ignorer le transfert","Connexion incomplète","Autorisez les fenêtres surgissantes (pop-ups) pour ce jeu.","Vérifiez votre connexion ou sélectionnez à nouveau votre compte.","Échec de la déconnexion. Réessayez.","Joueur","Synchronisation…","Enregistré sur votre profil Google","Échec de la synchronisation. Appuyez sur « Actualiser ».","Se connecter","Code PIN","Uniquement pour ce jeu et ce navigateur.","Créer","Le pseudonyme doit comporter entre 2 et 16 caractères.","Saisissez 4 à 8 chiffres.","Un instant…","Pseudonyme déjà utilisé. Connectez-vous ou choisissez-en un autre.","Profil introuvable dans ce navigateur.","Code PIN incorrect.","Utilisez HTTPS et autorisez le stockage des données du site.","Menu","Rejouer","🏆 Mes records","Dernière partie","partie","parties","parties","il y a","Jouez pour établir votre premier record !","Classement","Pièces","Niveau","Quand","Niveaux réussis","depuis","Les records sont conservés jusqu'à la fermeture du jeu.","Courant","🪙 Pièce","+1 pièce","Peu courant","💣 Bombe","−2 pièces, −1 vie","Rare","❄️ Pièce de glace","Ralenti pendant 5 s","Épique","💰 Sac d'or","+3 pièces","Légendaire","💎 Diamant","+5 pièces","Mythique","❤️ Cœur","+1 vie","Divin","⭐ Étoile","+10 pièces","Céleste","🟢 Émeraude","+15 pièces","Ultra rare","💣 Méga-bombe","−10 pièces, −3 vies","Appuyez, faites glisser, cliquez ou utilisez ← → ou A / D.","Chaque joueur contrôle son propre côté.","Objet","Rareté","Probabilité","Effet","Les objets et les paniers s'accélèrent à chaque seconde.","La partie se termine lorsqu'il ne reste plus de vies.","Contre l’IA","Choisissez un niveau de difficulté de 1 à 5.","1 — facile, 5 — très difficile.","Vous jouez à gauche • A / D, flèches ou écran tactile.","IA • Difficulté","Durée de la partie","Temps illimité : le compteur part de zéro.","Compte à rebours : la partie se termine à 00:00.","Surveillez vos vies dans les deux modes.","∞ Illimité","Minuteur","Minutes","Secondes","Suivant","Jouer","Les minutes et les secondes doivent être comprises entre 0 et 59.","Les secondes doivent être un nombre entier compris entre 0 et 59.","Les minutes doivent être un nombre entier compris entre 0 et 59.","Au moins 1 minute est requise","Vous","IA ·","Joueur 1","Joueur 2","Rouge","Orange","Jaune","Vert","Bleu ciel","Bleu","Violet","Rose","Turquoise","Vert citron","Cramoisi","Or","Marron","Gris","Blanc","Noir","Couleur du joueur","Couleur personnalisée","Duo","Saisissez les noms ou laissez les champs vides.","Gauche · A / D","Droite · ← / →","Le gagnant est celui qui a le plus de pièces.","Jouer","Passer","Pause","Pièces collectées —","Temps restant","Temps écoulé","Reprendre","Pause (E)","Niv.","❄ 5 s","Temps de jeu","Égalité !","Temps écoulé ! 00:00","Revanche","Fin de partie","Pièces —","• Niveau","🏆 Meilleurs scores","ATTRAPE","LES TRÉSORS !","Invitations indisponibles. Actualisez votre profil.","Invitation","vous a invité(e) à jouer !","Jouer ensemble ?","Votre panier se trouve à droite.","Accepter","Refuser","Entre amis","Les deux joueurs doivent se connecter avec Google et choisir un pseudonyme.","Guide pour deux joueurs","Votre pseudonyme —","Saisissez le pseudonyme de votre ami(e). Demandez-lui d'ouvrir le menu principal.","Inviter","Utilisez entre 2 et 16 lettres, chiffres ou traits de soulignement.","C'est votre pseudonyme. Saisissez plutôt celui de votre ami(e).","Envoi de l'invitation…","Annuler","Échec de l'invitation. Vérifiez votre connexion.","En attente de @",". L'invitation expire dans 90 secondes.","Invitation refusée","Votre ami(e) a refusé.","Inviter quelqu'un d'autre","Délai dépassé. Réessayez.","Vérifiez le pseudonyme. Une invitation est peut-être déjà en attente.","Sur un seul ordinateur","Choisissez « Deux joueurs ». Le joueur de gauche utilise A et D, celui de droite utilise ← et →. Sur un téléphone, faites glisser votre doigt de votre côté.","Sur des appareils différents","Connectez-vous avec Google. Choisissez « Avec des amis », saisissez un pseudonyme et appuyez sur « Inviter ». Votre ami(e) accepte l'invitation dans le menu principal. Vous jouez à gauche, votre ami(e) à droite. Utilisez les touches fléchées, A et D, ou l'écran tactile.","Gagnant(e)","— celui ou celle qui possède le plus de pièces lorsque le temps est écoulé ou que l'un des joueurs n'a plus de vies. Appuyez sur E pour mettre en pause.","Règles","Attrapez des trésors et évitez les bombes.","Utilisez les touches A et D, les flèches directionnelles ou l'écran tactile.","Objets et rareté","Objets","Entre amis","Réessayer","Connexion","Inviter un ami","Connexion en ligne…","Salle indisponible. Vérifiez votre connexion et demandez à votre ami de laisser le jeu ouvert.","PeerJS indisponible. Vérifiez votre connexion et utilisez un navigateur récent.","Votre ami s'est déconnecté.","Connexion perdue. Envoyez une nouvelle invitation.","En attente de votre ami…","Plein écran","Solo","Langue","Langue aléatoire","Rechercher","Faites glisser pour déplacer","Aire de jeu","Pause / Son","Son","Surnom de l'ami","ATTRAPE LES TRÉSORS !","2 à 16 caractères","4 à 8 chiffres"],
"de": ["Smaragdregen","Mehr Smaragde · +20 pro Stück","Diamantenbucht","Mehr Diamanten · +10 pro Stück","Goldener Sommer","Jede Münze bringt +3","Nordlichter","Gegenstände fallen 25 % langsamer","Sternennacht","Mehr Sterne · +20 pro Stück","s","Events","Ein zufälliges Ereignis beginnt in 25 Sekunden.","Der Bonus hält für alle 16 Sekunden an.","Die Ereignisse finden in einem Abstand von 25 Sekunden statt.","Mein Profil","Konto","Einstellungen","Melde dich mit Google an, um auf allen Geräten denselben Spitznamen zu verwenden.","Mit Google anmelden","Stummschalten","Stummschaltung aufheben","Name im Spiel","Spitzname","Google-Name","Google-Konto","Name ändern","Abmelden","Nicht angegeben","Nicht angegeben","Profil wird geladen…","Profil konnte nicht geladen werden. Überprüfe deine Verbindung.","Wiederholen","Abmelden","Weiter","Speichern","Wird gespeichert…","Wie sollen wir dich nennen?","Dein Name","Wähle einen beliebigen Namen für das Spiel.","Gib einen Namen ein.","Name konnte nicht geändert werden. Versuche es erneut.","Zurück","Dein Spitzname","Verwende 2–16 englische oder russische Buchstaben, Ziffern oder „_“. Dein Spitzname bleibt mit diesem Konto verknüpft.","Verwende 2–16 Buchstaben, Ziffern oder „_“. Keine Leerzeichen.","Spitzname bereits vergeben. Wähle einen anderen.","Spitzname konnte nicht gespeichert werden. Überprüfe deine Verbindung.","Bester Punktestand —","Rekorde","Aktualisieren","Profil auf diesem Gerät.","Verwende dasselbe Google-Profil auf deinem Smartphone und Computer.","Die PIN funktioniert nur in diesem Browser.","Mit PIN anmelden","Konto erstellen","Verbindung mit Google wird hergestellt…","Offline","Überprüfe deine Verbindung zu Google.","Google-Anmeldung","Spitznamen und Spielstände übertragen? Deine lokale Kopie bleibt erhalten. Deine PIN wird niemals übertragen.","Übertragen","Übertragung überspringen","Anmeldung unvollständig","Erlaube Pop-ups für dieses Spiel.","Überprüfe deine Verbindung oder wähle dein Konto erneut aus.","Abmeldung fehlgeschlagen. Versuche es erneut.","Spieler","Synchronisierung…","In deinem Google-Profil gespeichert","Synchronisierung fehlgeschlagen. Tippe auf „Aktualisieren“.","Anmelden","PIN","Nur für dieses Spiel und diesen Browser.","Erstellen","Der Spitzname muss 2–16 Zeichen lang sein.","Gib 4–8 Ziffern ein.","Einen Moment…","Spitzname bereits vergeben. Melde dich an oder wähle einen anderen.","Profil in diesem Browser nicht gefunden.","Falsche PIN.","Verwende HTTPS und erlaube die Speicherung von Websitedaten.","Menü","Nochmal","🏆 Rekorde","Letztes Spiel","Spiel","Spiele","Spiele","vorher","Spiele, um deinen ersten Rekord aufzustellen!","Rang","Münzen","Level","Wann","Abgeschlossene Level","seitdem","Rekorde bleiben bestehen, bis das Spiel beendet wird.","Gewöhnlich","🪙 Münze","+1 Münze","Ungewöhnlich","💣 Bombe","−2 Münzen, −1 Leben","Selten","❄️ Eismünze","Zeitlupe für 5 Sek.","Episch","💰 Goldbeutel","+3 Münzen","Legendär","💎 Diamant","+5 Münzen","Mythisch","❤️ Herz","+1 Leben","Göttlich","⭐ Stern","+10 Münzen","Himmlisch","🟢 Smaragd","+15 Münzen","Ultraselten","💣 Megabombe","−10 Münzen, −3 Leben","Tippen, ziehen, klicken oder ← → bzw. A / D verwenden.","Jeder Spieler steuert seine eigene Seite.","Gegenstand","Seltenheit","Wahrscheinlichkeit","Effekt","Gegenstände und Körbe werden jede Sekunde schneller.","Die Runde endet, wenn keine Leben mehr übrig sind.","Gegen KI","Wähle einen Schwierigkeitsgrad von 1 bis 5.","1 – einfach, 5 – sehr schwer.","Du spielst auf der linken Seite • A / D, Pfeiltasten oder Touch.","KI • Schwierigkeitsgrad","Spielzeit","Unbegrenzte Zeit – läuft ab null aufwärts.","Countdown – beendet die Runde bei 00:00.","Achte in beiden Modi auf deine Leben.","∞ Unbegrenzt","Countdown","Minuten","Sekunden","Weiter","Start","Minuten und Sekunden müssen zwischen 0 und 59 liegen.","Sekunden müssen eine ganze Zahl von 0 bis 59 sein.","Minuten müssen eine ganze Zahl von 0 bis 59 sein.","Mindestens 1 Minute erforderlich","Du","KI ·","Spieler 1","Spieler 2","Rot","Orange","Gelb","Grün","Himmelblau","Blau","Lila","Rosa","Türkis","Limettengrün","Karmesinrot","Gold","Braun","Grau","Weiß","Schwarz","Spielerfarbe","Eigene Farbe","Zu zweit","Namen eingeben oder Felder leer lassen.","Links · A / D","Rechts · ← / →","Wer die meisten Münzen sammelt, gewinnt.","Start","Überspringen","Pause","Gesammelte Münzen —","Verbleibende Zeit","Verstrichene Zeit","Weiter","Pause (E)","Level","❄ 5 s","Spielzeit","Unentschieden!","Zeit abgelaufen! 00:00","Revanche","Spiel vorbei","Münzen —","• Level","🏆 Bestleistungen","FANG","SCHÄTZE!","Einladungen nicht verfügbar. Bitte Profil aktualisieren.","Einladung","hat dich zum Spielen eingeladen!","Zusammen spielen?","Dein Korb befindet sich auf der rechten Seite.","Annehmen","Ablehnen","Mit Freunden","Beide Spieler müssen sich mit Google anmelden und einen Spitznamen wählen.","Anleitung für zwei Spieler","Dein Spitzname —","Gib den Spitznamen deines Freundes/deiner Freundin ein. Bitte die Person, das Hauptmenü zu öffnen.","Einladen","Verwende 2–16 Buchstaben, Ziffern oder Unterstriche.","Das ist dein eigener Spitzname. Gib stattdessen den Spitznamen deines Freundes/deiner Freundin ein.","Einladung wird gesendet…","Abbrechen","Einladung fehlgeschlagen. Überprüfe deine Verbindung.","Warten auf @",". Die Einladung läuft in 90 Sekunden ab.","Einladung abgelehnt","Dein Freund/deine Freundin hat abgelehnt.","Jemand anderen einladen","Zeit abgelaufen. Versuche es erneut.","Überprüfe den Spitznamen. Möglicherweise ist bereits eine Einladung ausstehend.","An einem Computer","Wähle „Zwei Spieler“. Die linke Person nutzt A und D, die rechte Person ← und →. Auf einem Smartphone: Auf der eigenen Seite wischen.","Auf verschiedenen Geräten","Melde dich mit Google an. Wähle „Mit Freunden“, gib einen Spitznamen ein und tippe auf „Einladen“. Dein Freund/deine Freundin nimmt die Einladung im Hauptmenü an. Du spielst auf der linken Seite, dein Freund/deine Freundin auf der rechten. Nutze die Pfeiltasten, A und D oder den Touchscreen.","Gewinner","— wer die meisten Münzen hat, wenn die Zeit abläuft oder die Leben eines Spielers aufgebraucht sind. Drücke E, um das Spiel zu pausieren.","Spielregeln","Sammle Schätze und weiche Bomben aus.","Verwende A und D, die Pfeiltasten oder den Touchscreen.","Gegenstände und Seltenheit","Gegenstände","Mit Freunden","Nochmal versuchen","Verbindungsaufbau","Freund einladen","Verbindung wird online hergestellt…","Raum nicht verfügbar. Überprüfe deine Verbindung und bitte deinen Freund, das Spiel geöffnet zu lassen.","PeerJS nicht verfügbar. Überprüfe deine Verbindung und verwende einen modernen Browser.","Dein Freund hat die Verbindung getrennt.","Verbindung verloren. Sende eine neue Einladung.","Warte auf Freund…","Vollbild","Solo","Sprache","Zufällige Sprache","Suche","Zum Bewegen ziehen","Spielfeld","Pause / Ton","Ton","Spitzname des Freundes","FANG SCHÄTZE!","2–16 Zeichen","4–8 Ziffern"],
"es": ["Lluvia de esmeraldas","Más esmeraldas · +20 cada una","Bahía de diamantes","Más diamantes · +10 cada uno","Verano dorado","Cada moneda otorga +3","Auroras boreales","Los objetos caen un 25 % más lento","Noche estrellada","Más estrellas · +20 cada una","s","Eventos","Un evento aleatorio comenzará en 25 segundos.","El bono dura 16 segundos para todos.","Los eventos ocurren con 25 segundos de diferencia.","Mi perfil","Cuenta","Ajustes","Inicia sesión con Google para usar el mismo apodo en todos tus dispositivos.","Iniciar sesión con Google","Silenciar","Activar sonido","Nombre en el juego","Apodo","Nombre de Google","Cuenta de Google","Cambiar nombre","Cerrar sesión","No especificado","No especificado","Cargando perfil…","No se pudo cargar el perfil. Comprueba tu conexión.","Reintentar","Cerrar sesión","Siguiente","Guardar","Guardando…","¿Cómo quieres que te llamemos?","Tu nombre","Elige cualquier nombre para el juego.","Introduce un nombre.","No se pudo cambiar el nombre. Inténtalo de nuevo.","Atrás","Tu apodo","Usa entre 2 y 16 caracteres (letras en inglés o ruso, dígitos o «_»). Tu apodo permanecerá vinculado a esta cuenta.","Usa entre 2 y 16 caracteres (letras, dígitos o «_»). Sin espacios.","Apodo ya en uso. Elige otro.","No se pudo guardar el apodo. Comprueba tu conexión.","Mejor puntuación —","Mis récords","Actualizar","Perfil en este dispositivo.","Usa el mismo perfil de Google en tu teléfono y en tu ordenador.","El PIN solo funciona en este navegador.","Iniciar sesión con PIN","Crear cuenta","Conectando con Google…","Sin conexión","Comprueba tu conexión con Google.","Inicio de sesión con Google","¿Quieres copiar tu apodo y tus récords? Tu copia local se mantendrá. El PIN nunca se envía.","Copiar","Omitir transferencia","Inicio de sesión incompleto","Permite las ventanas emergentes para este juego.","Comprueba tu conexión o selecciona tu cuenta de nuevo.","No se pudo cerrar la sesión. Inténtalo de nuevo.","Jugador","Sincronizando…","Guardado en tu perfil de Google","Error de sincronización. Pulsa «Actualizar».","Iniciar sesión","PIN","Solo para este juego y navegador.","Crear","El apodo debe tener entre 2 y 16 caracteres.","Introduce de 4 a 8 dígitos.","Un momento…","Apodo ya en uso. Inicia sesión o elige otro.","Perfil no encontrado en este navegador.","PIN incorrecto.","Usa HTTPS y permite el almacenamiento en el sitio.","Menú","Otra partida","🏆 Mis récords","Última partida","partida","partidas","partidas","hace","¡Juega para establecer tu primer récord!","Puesto","Monedas","Nivel","Cuándo","Niveles superados","desde entonces","Los récords se mantienen hasta que se cierra el juego.","Común","🪙 Moneda","+1 moneda","Poco común","💣 Bomba","−2 monedas, −1 vida","Raro","❄️ Moneda de hielo","Cámara lenta durante 5 s","Épico","💰 Bolsa de oro","+3 monedas","Legendario","💎 Diamante","+5 monedas","Mítico","❤️ Corazón","+1 vida","Divino","⭐ Estrella","+10 monedas","Celestial","🟢 Esmeralda","+15 monedas","Ultra raro","💣 Mega bomba","−10 monedas, −3 vidas","Toca, arrastra, haz clic o usa ← → o A / D.","Cada jugador controla su propio lado.","Objeto","Rareza","Probabilidad","Efecto","Los objetos y las cestas aumentan su velocidad cada segundo.","La ronda termina cuando se agotan las vidas.","Contra IA","Elige una dificultad del 1 al 5.","1: fácil, 5: muy difícil.","Juegas en el lado izquierdo • A / D, flechas o pantalla táctil.","IA • Dificultad","Tiempo de juego","Tiempo ilimitado: el cronómetro cuenta desde cero.","Cuenta atrás: la ronda termina al llegar a 00:00.","Vigila tus vidas en ambos modos.","∞ Sin límite","Cuenta atrás","Minutos","Segundos","Siguiente","Jugar","Los minutos y segundos deben estar entre 0 y 59.","Los segundos deben ser un número entero entre 0 y 59.","Los minutos deben ser un número entero entre 0 y 59.","Se requiere al menos 1 minuto","Tú","IA ·","Jugador 1","Jugador 2","Rojo","Naranja","Amarillo","Verde","Azul celeste","Azul","Morado","Rosa","Turquesa","Verde lima","Carmesí","Dorado","Marrón","Gris","Blanco","Negro","Color del jugador","Color personalizado","Dos jugadores","Introduce los nombres o deja los campos en blanco.","Izquierda · A / D","Derecha · ← / →","Gana quien consiga más monedas.","Jugar","Omitir","Pausa","Monedas recogidas —","Tiempo restante","Tiempo transcurrido","Continuar","Pausa (E)","Niv.","❄ 5 s","Tiempo de juego","¡Empate!","¡Se acabó el tiempo! 00:00","Revancha","Fin de la partida","Monedas —","• Nivel","🏆 Mejores puntuaciones","ATRAPA","TESOROS!","Invitaciones no disponibles. Actualiza tu perfil.","Invitación","¡te ha invitado a jugar!","¿Jugamos juntos?","Tu cesta está a la derecha.","Aceptar","Rechazar","Con amigos","Ambos jugadores deben iniciar sesión con Google y elegir un apodo.","Guía para dos jugadores","Tu apodo —","Introduce el apodo de tu amigo. Pídele que abra el menú principal.","Invitar","Usa entre 2 y 16 letras, dígitos o guiones bajos.","Ese es tu apodo. Introduce el de tu amigo.","Enviando invitación…","Cancelar","Error al enviar la invitación. Comprueba tu conexión.","Esperando a @",". La invitación caduca en 90 segundos.","Invitación rechazada","Tu amigo ha rechazado la invitación.","Invitar a otra persona","Se ha agotado el tiempo. Inténtalo de nuevo.","Comprueba el apodo. Es posible que ya haya una invitación pendiente.","En un mismo dispositivo","Selecciona «Dos jugadores». El jugador de la izquierda usa A y D; el de la derecha, ← y →. En un teléfono, arrastra en tu lado de la pantalla.","En dispositivos distintos","Inicia sesión con Google. Selecciona «Con amigos», introduce un apodo y pulsa «Invitar». Tu amigo deberá aceptar la invitación en el menú principal. Tú jugarás a la izquierda y tu amigo a la derecha. Podéis usar las flechas, las teclas A y D, o la pantalla táctil.","Ganador","— quien tenga más monedas cuando se agote el tiempo o se terminen las vidas de cualquiera de los jugadores. Pulsa E para pausar.","Cómo jugar","Atrapa tesoros y esquiva bombas.","Usa A y D, las flechas o la pantalla táctil.","Objetos y rareza","Objetos","Con amigos","Intentar de nuevo","Conectando","Invitando a un amigo","Conectando en línea…","Sala no disponible. Comprueba tu conexión y pídele a tu amigo que mantenga el juego abierto.","PeerJS no disponible. Comprueba tu conexión y utiliza un navegador moderno.","Tu amigo se ha desconectado.","Conexión perdida. Envía una nueva invitación.","Esperando a un amigo…","Pantalla completa","Solo","Idioma","Idioma aleatorio","Buscar","Arrastra para mover","Área de juego","Pausa / Sonido","Sonido","Apodo del amigo","ATRAPA TESOROS!","2–16 caracteres","4–8 dígitos"],
"it": ["Pioggia di smeraldi","Più smeraldi · +20 ciascuno","Baia dei diamanti","Più diamanti · +10 ciascuno","Estate dorata","Ogni moneta vale +3","Aurora boreale","Gli oggetti cadono il 25% più lentamente","Notte stellata","Più stelle · +20 ciascuna","s","Eventi","Un evento casuale inizierà tra 25 secondi.","Il bonus dura 16 secondi per tutti.","Gli eventi si susseguono a intervalli di 25 secondi.","Il mio profilo","Account","Impostazioni","Accedi con Google per usare lo stesso nickname su tutti i tuoi dispositivi.","Accedi con Google","Disattiva audio","Attiva audio","Nome nel gioco","Nickname","Nome Google","Account Google","Cambia nome","Esci","Non specificato","Non specificato","Caricamento profilo…","Impossibile caricare il profilo. Controlla la connessione.","Riprova","Esci","Avanti","Salva","Salvataggio…","Come vuoi farti chiamare?","Il tuo nome","Scegli un nome per il gioco.","Inserisci un nome.","Impossibile cambiare nome. Riprova.","Indietro","Il tuo nickname","Usa da 2 a 16 caratteri (lettere inglesi o russe, cifre o _). Il nickname rimarrà associato a questo account.","Usa da 2 a 16 caratteri (lettere, cifre o _). Niente spazi.","Nickname già in uso. Scegline un altro.","Impossibile salvare il nickname. Controlla la connessione.","Miglior punteggio —","Record","Aggiorna","Profilo su questo dispositivo.","Usa lo stesso profilo Google su telefono e computer.","Il PIN funziona solo in questo browser.","Accedi con PIN","Crea account","Connessione a Google…","Offline","Controlla la connessione a Google.","Accesso con Google","Vuoi copiare il nickname e i record? La copia locale rimarrà intatta. Il PIN non viene mai inviato.","Copia","Salta trasferimento","Accesso incompleto","Consenti i pop-up per questo gioco.","Controlla la connessione o seleziona nuovamente il tuo account.","Uscita non riuscita. Riprova.","Giocatore","Sincronizzazione…","Salvato nel tuo profilo Google","Sincronizzazione non riuscita. Tocca \"Aggiorna\".","Accedi","PIN","Solo per questo gioco e browser.","Crea","Il nickname deve avere da 2 a 16 caratteri.","Inserisci da 4 a 8 cifre.","Un momento…","Nickname già in uso. Accedi o scegline un altro.","Profilo non trovato in questo browser.","PIN errato.","Utilizza HTTPS e consenti l'archiviazione dei dati del sito.","Menu","Rigioca","🏆 Record","Ultima partita","partita","partite","partite","fa","Gioca per stabilire il tuo primo record!","Classifica","Monete","Livello","Quando","Livelli superati","da allora","I record rimangono validi fino alla chiusura del gioco.","Comune","🪙 Moneta","+1 moneta","Non comune","💣 Bomba","−2 monete, −1 vita","Raro","❄️ Moneta di ghiaccio","Rallentamento per 5 s","Epico","💰 Sacco d'oro","+3 monete","Leggendario","💎 Diamante","+5 monete","Mitico","❤️ Cuore","+1 vita","Divino","⭐ Stella","+10 monete","Celestiale","🟢 Smeraldo","+15 monete","Ultra raro","💣 Mega bomba","−10 monete, −3 vite","Tocca, trascina, clicca o usa ← → oppure A / D.","Ogni giocatore controlla il proprio lato.","Oggetto","Rarità","Probabilità","Effetto","Gli oggetti e i cestini accelerano ogni secondo.","Il round termina quando le vite finiscono.","Contro IA","Scegli una difficoltà da 1 a 5.","1 — facile, 5 — molto difficile.","Giochi sul lato sinistro • A / D, frecce o touch.","IA • Difficoltà","Durata della partita","Tempo illimitato: il conteggio parte da zero.","Conto alla rovescia: il round termina a 00:00.","Tieni d'occhio le tue vite in entrambe le modalità.","∞ Illimitato","Conto alla rovescia","Minuti","Secondi","Avanti","Inizia","Minuti e secondi devono essere compresi tra 0 e 59.","I secondi devono essere un numero intero da 0 a 59.","I minuti devono essere un numero intero da 0 a 59.","È richiesto almeno 1 minuto","Tu","IA ·","Giocatore 1","Giocatore 2","Rosso","Arancione","Giallo","Verde","Azzurro","Blu","Viola","Rosa","Turchese","Verde lime","Cremisi","Oro","Marrone","Grigio","Bianco","Nero","Colore giocatore","Colore personalizzato","In due","Inserisci i nomi o lascia i campi vuoti.","Sinistra · A / D","Destra · ← / →","Vince chi raccoglie più monete.","Inizia","Salta","Pausa","Monete raccolte —","Tempo rimanente","Tempo trascorso","Continua","Pausa (E)","Liv.","❄ 5 s","Tempo di gioco","Pareggio!","Tempo scaduto! 00:00","Rivincita","Fine partita","Monete —","• Livello","🏆 Migliori punteggi","PRENDI","I TESORI!","Inviti non disponibili. Aggiorna il tuo profilo.","Invito","ti ha invitato a giocare!","Giocare insieme?","Il tuo cestino si trova a destra.","Accetta","Rifiuta","Con amici","Entrambi i giocatori devono accedere con Google e scegliere un nickname.","Guida per due giocatori","Il tuo nickname —","Inserisci il nickname del tuo amico. Chiedigli di aprire il menu principale.","Invita","Usa da 2 a 16 lettere, cifre o trattini bassi.","Questo è il tuo nickname. Inserisci quello del tuo amico.","Invio dell'invito…","Annulla","Invito non riuscito. Controlla la connessione.","In attesa di @",". L'invito scade tra 90 secondi.","Invito rifiutato","Il tuo amico ha rifiutato.","Invita qualcun altro","Tempo scaduto. Riprova.","Controlla il nickname. Potrebbe esserci già un invito in sospeso.","Su un solo computer","Seleziona \"Due giocatori\". Il giocatore a sinistra usa A e D, quello a destra usa ← e →. Su smartphone, trascina sul tuo lato dello schermo.","Su dispositivi separati","Accedi con Google. Seleziona \"Con amici\", inserisci un nickname e tocca \"Invita\". Il tuo amico accetterà dal menu principale. Tu giocherai a sinistra, il tuo amico a destra. Usa le frecce, i tasti A e D, oppure il touchscreen.","Vincitore","— vince chi ha raccolto più monete allo scadere del tempo o quando uno dei due giocatori esaurisce le vite. Premi E per mettere in pausa.","Come giocare","Afferra i tesori ed evita le bombe.","Usa A e D, le frecce o il touch.","Oggetti e rarità","Oggetti","Con amici","Riprova","Connessione in corso","Invita un amico","Connessione online in corso…","Stanza non disponibile. Controlla la tua connessione e chiedi al tuo amico di mantenere il gioco aperto.","PeerJS non disponibile. Controlla la tua connessione e utilizza un browser moderno.","Il tuo amico si è disconnesso.","Connessione persa. Invia un nuovo invito.","In attesa dell'amico…","Schermo intero","Singolo","Lingua","Lingua casuale","Cerca","Trascina per muoverti","Area di gioco","Pausa / Audio","Audio","Nickname dell'amico","PRENDI I TESORI!","2–16 caratteri","4–8 cifre"],
"pt": ["Chuva de esmeraldas","Mais esmeraldas · +20 cada","Baía dos diamantes","Mais diamantes · +10 cada","Verão dourado","Cada moeda concede +3","Aurora boreal","Os itens caem 25% mais devagar","Noite estrelada","Mais estrelas · +20 cada","s","Eventos","Um evento aleatório começará em 25 segundos.","O bônus dura 16 segundos para todos.","Os eventos ocorrem com um intervalo de 25 segundos.","Meu perfil","Conta","Configurações","Faça login com o Google para usar o mesmo apelido em todos os dispositivos.","Fazer login com o Google","Silenciar","Ativar som","Nome no jogo","Apelido","Nome no Google","Conta do Google","Alterar nome","Sair","Não informado","Não informado","Carregando perfil…","Não foi possível carregar o perfil. Verifique sua conexão.","Tentar novamente","Sair","Próximo","Salvar","Salvando…","Como devemos chamar você?","Seu nome","Escolha qualquer nome para o jogo.","Insira um nome.","Não foi possível alterar o nome. Tente novamente.","Voltar","Seu apelido","Use de 2 a 16 caracteres (letras em inglês ou russo, dígitos ou _). Seu apelido ficará vinculado a esta conta.","Use de 2 a 16 caracteres (letras, dígitos ou _). Sem espaços.","Apelido já em uso. Escolha outro.","Não foi possível salvar o apelido. Verifique sua conexão.","Melhor pontuação —","Recordes","Atualizar","Perfil neste dispositivo.","Use o mesmo perfil do Google no seu celular e no computador.","O PIN funciona apenas neste navegador.","Entrar com PIN","Criar conta","Conectando ao Google…","Offline","Verifique sua conexão com o Google.","Login com o Google","Copiar apelido e recordes? Sua cópia local será mantida. Seu PIN nunca é enviado.","Copiar","Ignorar transferência","Login incompleto","Permita pop-ups para este jogo.","Verifique sua conexão ou selecione sua conta novamente.","Falha ao sair. Tente novamente.","Jogador","Sincronizando…","Salvo no seu perfil do Google","Falha na sincronização. Toque em Atualizar.","Entrar","PIN","Apenas para este jogo e navegador.","Criar","O apelido deve ter de 2 a 16 caracteres.","Insira de 4 a 8 dígitos.","Um momento…","Apelido já em uso. Entre ou escolha outro.","Perfil não encontrado neste navegador.","PIN incorreto.","Use HTTPS e permita o armazenamento de dados pelo site.","Menu","Jogar de novo","🏆 Recordes","Última partida","partida","partidas","partidas","atrás","Jogue para estabelecer seu primeiro recorde!","Classificação","Moedas","Nível","Quando","Níveis concluídos","desde então","Os recordes duram até o encerramento do jogo.","Comum","🪙 Moeda","+1 moeda","Incomum","💣 Bomba","−2 moedas, −1 vida","Raro","❄️ Moeda de gelo","Câmera lenta por 5 s","Épico","💰 Saco de ouro","+3 moedas","Lendário","💎 Diamante","+5 moedas","Mítico","❤️ Coração","+1 vida","Divino","⭐ Estrela","+10 moedas","Celestial","🟢 Esmeralda","+15 moedas","Ultrarraro","💣 Mega bomba","−10 moedas, −3 vidas","Toque, arraste, clique ou use ← → ou A / D.","Cada jogador controla o seu próprio lado.","Item","Raridade","Chance","Efeito","Os itens e as cestas aceleram a cada segundo.","A rodada termina quando as vidas acabam.","Contra IA","Escolha uma dificuldade de 1 a 5.","1 — fácil, 5 — muito difícil.","Você joga no lado esquerdo • A / D, setas ou toque.","IA • Dificuldade","Tempo de jogo","Tempo ilimitado: a contagem começa do zero.","Contagem regressiva: a rodada termina em 00:00.","Fique de olho nas suas vidas em ambos os modos.","∞ Sem limite","Contagem regressiva","Minutos","Segundos","Próximo","Jogar","Minutos e segundos devem estar entre 0 e 59.","Os segundos devem ser um número inteiro de 0 a 59.","Os minutos devem ser um número inteiro de 0 a 59.","É necessário pelo menos 1 minuto","Você","IA ·","Jogador 1","Jogador 2","Vermelho","Laranja","Amarelo","Verde","Azul-celeste","Azul","Roxo","Rosa","Turquesa","Verde-limão","Carmesim","Dourado","Marrom","Cinza","Branco","Preto","Cor do jogador","Cor personalizada","Em dupla","Insira os nomes ou deixe os campos em branco.","Esquerda · A / D","Direita · ← / →","Vence quem tiver mais moedas.","Jogar","Pular","Pausa","Moedas coletadas —","Tempo restante","Tempo decorrido","Continuar","Pausa (E)","Nív.","❄ 5 s","Tempo de jogo","Empate!","Acabou o tempo! 00:00","Jogar novamente","Fim de jogo","Moedas —","• Nível","🏆 Melhores pontuações","PEGUE","TESOUROS!","Convites indisponíveis. Atualize seu perfil.","Convite","convidou você para jogar!","Jogar juntos?","Sua cesta está à direita.","Aceitar","Recusar","Com amigos","Ambos os jogadores precisam fazer login com o Google e escolher um apelido.","Guia para dois jogadores","Seu apelido —","Insira o apelido do seu amigo. Peça para ele abrir o menu principal.","Convidar","Use de 2 a 16 letras, números ou sublinhados.","Esse é o seu apelido. Insira o apelido do seu amigo.","Enviando convite…","Cancelar","Falha no convite. Verifique sua conexão.","Aguardando @",". O convite expira em 90 segundos.","Convite recusado","Seu amigo recusou.","Convidar outra pessoa","Tempo esgotado. Tente novamente.","Verifique o apelido. Pode já haver um convite pendente.","No mesmo computador","Escolha \"Dois jogadores\". O jogador da esquerda usa as teclas A e D; o da direita, ← e →. Em um celular, arraste do seu lado da tela.","Em dispositivos diferentes","Faça login com o Google. Escolha \"Com amigos\", insira um apelido e toque em \"Convidar\". Seu amigo aceita o convite no menu principal. Você joga à esquerda e seu amigo à direita. Use as setas, as teclas A e D, ou a tela sensível ao toque.","Vencedor","— vence quem tiver mais moedas quando o tempo acabar ou quando as vidas de um dos jogadores terminarem. Pressione E para pausar.","Como jogar","Colete tesouros e desvie de bombas.","Use as teclas A e D, as setas ou a tela sensível ao toque.","Itens e raridade","Itens","Com amigos","Tentar novamente","Conectando","Convidando um amigo","Conectando online…","Sala indisponível. Verifique sua conexão e peça ao seu amigo para manter o jogo aberto.","PeerJS indisponível. Verifique sua conexão e use um navegador moderno.","Seu amigo se desconectou.","Conexão perdida. Envie um novo convite.","Aguardando um amigo…","Tela cheia","Solo","Idioma","Idioma aleatório","Pesquisar","Arraste para mover","Área de jogo","Pausa / Som","Som","Apelido do amigo","PEGUE TESOUROS!","2 a 16 caracteres","4 a 8 dígitos"],
"tr": ["Zümrüt yağmuru","Daha fazla zümrüt · her biri +20","Elmas koyu","Daha fazla elmas · her biri +10","Altın yaz","Her bir altın +3 puan kazandırır","Kuzey ışıkları","Öğeler %25 daha yavaş düşer","Yıldızlı gece","Daha fazla yıldız · her biri +20","sn","Etkinlikler","Rastgele bir etkinlik 25 saniye içinde başlayacak.","Bonus herkes için 16 saniye sürer.","Etkinlikler arasında 25 saniye vardır.","Profilim","Hesap","Ayarlar","Tüm cihazlarda aynı kullanıcı adını kullanmak için Google ile giriş yapın.","Google ile giriş yap","Sesi kapat","Sesi aç","Oyun içi isim","Kullanıcı adı","Google ismi","Google hesabı","İsmi değiştir","Çıkış yap","Belirtilmemiş","Belirtilmemiş","Profil yükleniyor…","Profil yüklenemedi. Bağlantınızı kontrol edin.","Yeniden dene","Çıkış yap","İleri","Kaydet","Kaydediliyor…","Size nasıl hitap edelim?","İsminiz","Oyun için dilediğiniz bir ismi seçin.","Bir isim girin.","İsim değiştirilemedi. Tekrar deneyin.","Geri","Kullanıcı adınız","2–16 karakter uzunluğunda; İngilizce veya Rusça harfler, rakamlar ya da \"_\" kullanın. Kullanıcı adınız bu hesaba bağlı kalır.","2–16 karakter; harfler, rakamlar veya \"_\" kullanın. Boşluk bırakmayın.","Kullanıcı adı zaten alınmış. Başka bir tane seçin.","Kullanıcı adı kaydedilemedi. Bağlantınızı kontrol edin.","En iyi skor —","Rekorlarım","Yenele","Bu cihazdaki profil.","Telefonunuzda ve bilgisayarınızda aynı Google profilini kullanın.","PIN sadece bu tarayıcıda geçerlidir.","PIN ile giriş yap","Hesap oluştur","Google'a bağlanılıyor…","Çevrimdışı","Google bağlantınızı kontrol edin.","Google ile giriş","Kullanıcı adı ve kayıtlar kopyalansın mı? Yerel kopyanız silinmez. PIN kodunuz hiçbir yere gönderilmez.","Kopyala","Aktarımı atla","Giriş tamamlanamadı","Bu oyun için açılır pencerelere (pop-up) izin verin.","Bağlantınızı kontrol edin veya hesabınızı tekrar seçin.","Çıkış yapılamadı. Tekrar deneyin.","Oyuncu","Senkronize ediliyor…","Google profilinize kaydedildi","Senkronizasyon başarısız. \"Yenile\"ye dokunun.","Giriş yap","PIN","Yalnızca bu oyun ve tarayıcı için geçerlidir.","Oluştur","Takma ad 2–16 karakter uzunluğunda olmalıdır.","4–8 haneli bir sayı girin.","Bir saniye…","Takma ad zaten alınmış. Giriş yapın veya başka bir tane seçin.","Bu tarayıcıda profil bulunamadı.","Hatalı PIN.","HTTPS kullanın ve site depolama alanına izin verin.","Menü","Tekrar oyna","🏆 Rekorlarım","Son oyun","oyun","oyunlar","oyunlar","önce","İlk rekorunu kırmak için oyna!","Sıralama","Altın","Seviye","Zaman","Geçilen seviyeler","o zamandan beri","Rekorlar, oyun kapanana kadar geçerlidir.","Yaygın","🪙 Altın","+1 altın","Sıradışı","💣 Bomba","−2 altın, −1 can","Nadir","❄️ Buz altını","5 saniyeliğine yavaş çekim","Destansı","💰 Altın kesesi","+3 altın","Efsanevi","💎 Elmas","+5 altın","Mistik","❤️ Kalp","+1 can","İlahi","⭐ Yıldız","+10 altın","Göksel","🟢 Zümrüt","+15 altın","Ultra nadir","💣 Mega bomba","−10 altın, −3 can","Dokun, sürükle, tıkla veya ← → ya da A / D tuşlarını kullan.","Her oyuncu kendi tarafını kontrol eder.","Öğe","Nadirik","Olasılık","Etki","Öğeler ve sepetler her saniye hızlanır.","Canlar tükendiğinde tur sona erer.","Yapay zekâ","1 ile 5 arasında bir zorluk seviyesi seçin.","1 — kolay, 5 — çok zor.","Sol tarafta oynuyorsun • A / D, ok tuşları veya dokunmatik ekran.","Yapay Zeka • Zorluk","Oyun süresi","Sınırsız süre, sıfırdan yukarı doğru sayar.","Geri sayım, 00:00'da turu bitirir.","Her iki modda da canlarına dikkat et.","∞ Sınırsız","Geri sayım","Dakika","Saniye","İleri","Başla","Dakika ve saniye 0–59 arasında olmalıdır.","Saniye, 0 ile 59 arasında bir tam sayı olmalıdır.","Dakika, 0 ile 59 arasında bir tam sayı olmalıdır.","En az 1 dakika gereklidir","Sen","Yapay Zeka ·","Oyuncu 1","Oyuncu 2","Kırmızı","Turuncu","Sarı","Yeşil","Gök mavisi","Mavi","Mor","Pembe","Turkuaz","Fıstık yeşili","Koyu kırmızı","Altın rengi","Kahverengi","Gri","Beyaz","Siyah","Oyuncu rengi","Özel renk","İki kişi","İsimleri girin veya alanları boş bırakın.","Sol · A / D","Sağ · ← / →","En çok altını toplayan kazanır.","Başla","Atla","Duraklat","Toplanan altınlar —","Kalan süre","Geçen süre","Devam","Duraklat (E)","Seviye","❄ 5 sn","Oynama süresi","Berabere!","Süre doldu! 00:00","Yeniden oyna","Oyun bitti","Altınlar —","• Seviye","🏆 En iyi skorlar","HAZİNE","YAKALA!","Davetler şu an kullanılamıyor. Profilinizi yenileyin.","Davet","sizi oynamaya davet etti!","Birlikte oynayalım mı?","Sepetiniz sağ tarafta.","Kabul et","Reddet","Arkadaşlarla","Her iki oyuncunun da Google ile giriş yapması ve bir takma ad seçmesi gerekir.","İki oyunculu mod rehberi","Takma adınız —","Arkadaşınızın takma adını girin. Ondan ana menüyü açmasını isteyin.","Davet et","2–16 arası harf, rakam veya alt çizgi kullanın.","Bu sizin takma adınız. Arkadaşınızınkini girin.","Davet gönderiliyor…","İptal","Davet gönderilemedi. Bağlantınızı kontrol edin.","@ bekleniyor",". Davet 90 saniye içinde sona erecek.","Davet reddedildi","Arkadaşınız daveti reddetti.","Başkasını davet et","Zaman aşımı. Tekrar deneyin.","Takma adı kontrol edin. Zaten bekleyen bir davet olabilir.","Aynı bilgisayarda","\"İki oyuncu\" seçeneğini belirleyin. Sol taraftaki oyuncu A ve D tuşlarını, sağ taraftaki oyuncu ise ← ve → ok tuşlarını kullanır. Telefonda ise kendi tarafınızda parmağınızı sürükleyin.","Farklı cihazlarda","Google ile giriş yapın. \"Arkadaşlar ile\" seçeneğini seçin, bir takma ad girin ve \"Davet et\"e dokunun. Arkadaşınız ana menüden daveti kabul eder. Siz sol tarafta, arkadaşınız ise sağ tarafta oynarsınız. Ok tuşlarını, A ve D tuşlarını veya dokunmatik kontrolleri kullanabilirsiniz.","Kazanan","— süre dolduğunda veya oyunculardan birinin canı bittiğinde en çok altına sahip olan kişi kazanır. Oyunu duraklatmak için E tuşuna basın.","Nasıl oynanır","Hazineleri yakala, bombalardan kaçın.","A ve D tuşlarını, ok tuşlarını veya dokunmatik kontrolleri kullan.","Eşyalar ve nadirlik","Eşyalar","Arkadaşlarla","Tekrar dene","Bağlanılıyor","Arkadaşını davet et","Çevrimiçi bağlantı kuruluyor…","Oda mevcut değil. Bağlantını kontrol et ve arkadaşından oyunu açık tutmasını iste.","PeerJS kullanılamıyor. Bağlantını kontrol et ve güncel bir tarayıcı kullan.","Arkadaşının bağlantısı kesildi.","Bağlantı koptu. Yeni bir davet gönder.","Arkadaş bekleniyor…","Tam ekran","Tek kişi","Dil","Rastgele dil","Ara","Hareket ettirmek için sürükle","Oyun alanı","Duraklat / Ses","Ses","Arkadaşının takma adı","HAZİNE YAKALA!","2–16 karakter","4–8 basamak"],
"zh": ["翡翠之雨","更多翡翠 · 每个 +20","钻石海湾","更多钻石 · 每个 +10","金色之夏","每枚金币 +3","北极光","物品下落速度减慢 25%","星夜","更多星星 · 每个 +20","秒","活动","随机事件将在 25 秒后开始。","奖励效果持续 16 秒（对所有玩家生效）。","事件间隔为 25 秒。","我的个人资料","账号","设置","通过 Google 登录，即可在所有设备上使用同一个昵称。","使用 Google 登录","静音","取消静音","游戏内名称","昵称","Google 账户名称","Google 账户","更改名称","退出登录","未提供","未提供","正在加载个人资料……","无法加载个人资料。请检查您的网络连接。","重试","退出登录","下一步","保存","正在保存……","我们该如何称呼您？","您的名称","为游戏设置一个名称。","请输入名称。","无法更改名称。请重试。","返回","您的昵称","可使用 2–16 个英文字母、俄文字母、数字或下划线（_）。昵称将与此账户绑定。","可使用 2–16 个字母、数字或下划线（_）。不能包含空格。","昵称已被占用。请换一个。","无法保存昵称。请检查您的网络连接。","最高分 —","我的纪录","刷新","此设备上的个人资料。","在手机和电脑上使用同一个 Google 个人资料。","PIN 码仅在此浏览器中有效。","使用 PIN 码登录","创建账户","正在连接至 Google……","离线","请检查您与 Google 的连接。","Google 登录","是否复制昵称和记录？本地数据将保留。PIN 码不会被发送。","复制","跳过迁移","登录未完成","请允许此游戏弹出窗口。","请检查网络连接，或重新选择您的账户。","退出登录失败。请重试。","玩家","正在同步……","已保存至您的 Google 个人资料","同步失败。请点击“刷新”。","登录","PIN 码","仅限本游戏及当前浏览器。","创建","昵称长度需为 2–16 个字符。","请输入 4–8 位数字。","请稍候……","昵称已被占用。请登录或选择其他昵称。","在此浏览器中未找到个人资料。","PIN 码错误。","请使用 HTTPS 协议并允许网站存储数据。","主菜单","再玩一次","🏆 我的纪录","上一局","局","局","局","前","开始游戏，创下你的首个纪录！","排名","金币","等级","时间","已通关等级","自那时起","纪录仅在游戏结束前有效。","普通","🪙 金币","+1 金币","罕见","💣 炸弹","−2 金币，−1 生命","稀有","❄️ 冰冻金币","减速 5 秒","史诗","💰 金袋","+3 金币","传说","💎 钻石","+5 金币","神话","❤️ 爱心","+1 生命","神圣","⭐ 星星","+10 金币","天界","🟢 翡翠","+15 金币","超稀有","💣 超级炸弹","−10 金币，−3 生命","点击、拖拽、单击，或使用 ← → 键 / A 键与 D 键。","每位玩家控制各自的一侧。","道具","稀有度","概率","效果","道具和篮子的移动速度会随时间不断加快。","生命耗尽时，本局游戏结束。","挑战电脑","选择难度（1 至 5 级）。","1 级为简单，5 级为极难。","你在左侧游玩 • 使用 A / D 键、方向键或触摸操作。","AI • 难度","游戏时长","不限时长（从零开始计时）。","倒计时模式下，时间归零（00:00）即游戏结束。","无论哪种模式，请留意你的生命值。","∞ 不限时","倒计时","分钟","秒","下一步","开始","分钟和秒数必须在 0–59 之间。","秒数必须是 0 到 59 之间的整数。","分钟数必须是 0 到 59 之间的整数。","至少需要 1 分钟。","你","AI ·","玩家 1","玩家 2","红色","橙色","黄色","绿色","天蓝色","蓝色","紫色","粉色","青绿色","亮绿色","深红色","金色","棕色","灰色","白色","黑色","玩家颜色","自定义颜色","双人","输入名称，或留空。","左侧 · A / D","右侧 · ← / →","收集金币最多者获胜。","开始","跳过","暂停","已收集金币 —","剩余时间","已用时间","继续","暂停 (E)","关卡","❄ 5 秒","游戏时长","平局！","时间到！ 00:00","再来一局","游戏结束","金币 —","• 等级","🏆 最高分","接住","宝藏！","无法发送邀请。请刷新您的个人资料。","邀请","邀请您一起玩！","一起玩吗？","您的篮子在右侧。","接受","拒绝","和朋友玩","两位玩家都必须使用 Google 账号登录，并设置昵称。","双人游戏指南","您的昵称 —","输入好友的昵称。请让对方打开主菜单。","邀请","可使用 2–16 个字母、数字或下划线。","这是您自己的昵称。请输入好友的昵称。","正在发送邀请……","取消","邀请失败。请检查您的网络连接。","等待 @",". 邀请将在 90 秒后失效。","邀请被拒绝","您的好友拒绝了邀请。","邀请其他人","超时。请重试。","请检查昵称。可能已有待处理的邀请。","在同一台电脑上","选择“双人模式”。左侧玩家使用 A 和 D 键，右侧玩家使用 ← 和 → 键。在手机上，请在各自的一侧进行拖动操作。","在不同设备上","使用 Google 账号登录。选择“与好友一起玩”，输入昵称并点击“邀请”。好友可在主菜单中接受邀请。您在左侧游玩，好友在右侧游玩。可使用方向键、A 和 D 键，或通过触摸操作。","获胜者","— 当时间耗尽或任一玩家的生命用完时，收集金币最多者获胜。按 E 键可暂停游戏。","玩法","收集宝藏，躲避炸弹。","使用 A 和 D 键、方向键或触摸操作。","物品与稀有度","物品","和朋友玩","重试","正在连接","邀请好友","正在建立在线连接……","房间不可用。请检查您的网络连接，并请好友保持游戏开启状态。","PeerJS 不可用。请检查您的网络连接，并使用现代浏览器。","好友已断开连接。","连接中断。请发送新的邀请。","等待好友……","全屏","单人","语言","随机语言","搜索","拖动以移动","游戏区域","暂停 / 声音","声音","好友昵称","接住 宝藏！","2–16 个字符","4–8 位数字"],
"ja": ["エメラルドの雨","エメラルドが増加 · 1個につき+20","ダイヤモンドの入り江","ダイヤモンドが増加 · 1個につき+10","黄金の夏","コイン1枚につき+3","オーロラ","アイテムの落下速度が25%低下","星降る夜","星が増加 · 1個につき+20","秒","イベント","25秒後にランダムイベントが発生します。","ボーナスは全員に16秒間適用されます。","イベントは25秒間隔で発生します。","プロフィール","アカウント","設定","Googleでサインインすると、すべてのデバイスで同じニックネームを使用できます。","Googleでサインイン","ミュート","ミュート解除","ゲーム内名","ニックネーム","Google上の名前","Googleアカウント","名前を変更","サインアウト","未設定","未設定","プロフィールを読み込み中…","プロフィールを読み込めませんでした。接続状況を確認してください。","再試行","サインアウト","次へ","保存","保存中…","お名前は何にしますか？","名前","ゲームで使用する名前を入力してください。","名前を入力してください。","名前を変更できませんでした。もう一度お試しください。","戻る","ニックネーム","2〜16文字の英数字または「_」を使用してください。ニックネームはこのアカウントに紐付けられます。","2〜16文字の英数字または「_」を使用してください。スペースは使用できません。","そのニックネームは既に使用されています。別の名前を選んでください。","ニックネームを保存できませんでした。接続状況を確認してください。","最高スコア —","記録","更新","このデバイス上のプロフィール","スマートフォンとパソコンで、同じGoogleプロフィールを使用できます。","PINはこのブラウザでのみ有効です。","PINでサインイン","アカウントを作成","Googleに接続中…","オフライン","Googleへの接続状況を確認してください。","Googleサインイン","ニックネームと記録をコピーしますか？ローカルデータはそのまま残ります。PINが送信されることはありません。","コピー","引き継ぎをスキップ","サインイン未完了","このゲームでポップアップを許可してください。","接続状況を確認するか、アカウントを再度選択してください。","サインアウトに失敗しました。もう一度お試しください。","プレイヤー","同期中…","Googleプロフィールに保存されました","同期に失敗しました。「更新」をタップしてください。","サインイン","PIN","このゲームおよびブラウザ限定。","作成","ニックネームは2〜16文字で入力してください。","4〜8桁の数字を入力してください。","少々お待ちください…","そのニックネームは既に使用されています。サインインするか、別の名前を選んでください。","このブラウザにはプロフィールが見つかりません。","PINが正しくありません。","HTTPSを使用し、サイトのストレージ利用を許可してください。","メニュー","もう一度","🏆 記録","前回のゲーム","ゲーム","ゲーム","ゲーム","前","プレイして最初の記録を作ろう！","順位","コイン","レベル","日時","クリアしたレベル","それ以降","記録はゲーム終了時にリセットされます。","コモン","🪙 コイン","コイン+1","アンコモン","💣 爆弾","コイン−2、ライフ−1","レア","❄️ アイスコイン","5秒間スローモーション","エピック","💰 金の袋","コイン+3","レジェンダリー","💎 ダイヤモンド","コイン+5","ミシック","❤️ ハート","ライフ+1","ディバイン","⭐ スター","コイン+10","セレスティアル","🟢 エメラルド","コイン+15","ウルトラレア","💣 メガ爆弾","コイン−10、ライフ−3","タップ、ドラッグ、クリック、または ← → キーや A / D キーを使用してください。","各プレイヤーは自分の側を操作します。","アイテム","レアリティ","出現率","効果","アイテムとバスケットは1秒ごとにスピードアップします。","ライフがなくなるとラウンド終了です。","AI対戦","難易度を1〜5から選んでください。","1 — 簡単、5 — 非常に難しい。","左側を操作します • A / D キー、矢印キー、またはタッチ操作。","AI • 難易度","ゲーム時間","無制限（0からカウントアップします）。","カウントダウン（00:00になるとラウンド終了）。","どちらのモードでも、ライフの残りに注意してください。","∞ 無制限","タイマー","分","秒","次へ","開始","分と秒は0〜59の範囲で入力してください。","秒は0〜59の整数で入力してください。","分は0〜59の整数で入力してください。","少なくとも1分必要です。","あなた","AI ·","プレイヤー1","プレイヤー2","赤","オレンジ","黄","緑","水色","青","紫","ピンク","ターコイズ","ライム","クリムゾン","ゴールド","茶","グレー","白","黒","プレイヤーカラー","カスタムカラー","ふたり","名前を入力するか、空欄のままにしてください。","左側 · A / D","右側 · ← / →","コインを多く集めた方が勝ちです。","開始","スキップ","一時停止","集めたコイン —","残り時間","経過時間","再開","一時停止 (E)","Lv.","❄ 5 秒","プレイ時間","引き分け！","時間切れ！ 00:00","再戦","ゲームオーバー","コイン —","• レベル","🏆 ベストスコア","お宝を","キャッチ！","招待機能が利用できません。プロフィールを更新してください。","招待","があなたを招待しました！","一緒に遊びますか？","あなたのバスケットは右側にあります。","承諾","拒否","友達と遊ぶ","両プレイヤーともGoogleアカウントでログインし、ニックネームを設定する必要があります。","2人プレイガイド","あなたのニックネーム —","友達のニックネームを入力してください。友達にメインメニューを開いてもらう必要があります。","招待","2〜16文字の英数字またはアンダースコア（_）を使用してください。","それはあなた自身のニックネームです。友達のニックネームを入力してください。","招待を送信中…","キャンセル","招待に失敗しました。接続状況を確認してください。","@を待機中…","招待の有効期限は90秒です。","招待が拒否されました","友達が招待を拒否しました。","他の人を招待する","タイムアウトしました。もう一度試してください。","ニックネームを確認してください。すでに招待が保留中である可能性があります。","同じコンピュータでプレイ","「2人プレイ」を選択してください。左側のプレイヤーはAとDキー、右側のプレイヤーは←と→キーを使用します。スマートフォンの場合は、自分の側の画面をドラッグして操作します。","別のデバイスでプレイ","Googleアカウントでログインし、「友達とプレイ」を選択してニックネームを入力し、「招待」をタップします。友達がメインメニューから招待を承諾すると開始されます。あなたが左側、友達が右側を担当します。矢印キー、A・Dキー、またはタッチ操作でプレイできます。","勝者","制限時間が終了したとき、またはどちらかのプレイヤーのライフがなくなったときに、より多くのコインを持っている方が勝者となります。Eキーを押すと一時停止できます。","遊び方","宝物をキャッチして、爆弾を避けよう。","A・Dキー、矢印キー、またはタッチ操作でプレイ。","アイテムとレアリティ","アイテム","友達と遊ぶ","もう一度プレイ","接続中","友達を招待","オンライン接続中…","ルームが見つかりません。接続状況を確認し、友達にゲーム画面を開いたままにしてもらうよう伝えてください。","PeerJSを利用できません。接続状況を確認し、最新のブラウザを使用してください。","友達が切断されました。","接続が切れました。新しく招待を送ってください。","友達を待機中…","全画面表示","ひとり","言語","言語をランダムに選択","検索","ドラッグして移動","プレイエリア","一時停止 / サウンド","サウンド","友達のニックネーム","お宝を キャッチ！","2〜16文字","4〜8桁"],
"ko": ["에메랄드 비","에메랄드 증가 · 개당 +20","다이아몬드 만","다이아몬드 증가 · 개당 +10","황금빛 여름","동전 하나당 +3","오로라","아이템 낙하 속도 25% 감소","별이 빛나는 밤","별 증가 · 개당 +20","초","이벤트","25초 후에 무작위 이벤트가 시작됩니다.","보너스는 모든 플레이어에게 16초 동안 지속됩니다.","이벤트는 25초 간격으로 발생합니다.","내 프로필","계정","설정","Google 계정으로 로그인하여 모든 기기에서 하나의 닉네임을 사용하세요.","Google로 로그인","음소거","음소거 해제","게임 내 이름","닉네임","Google 계정 이름","Google 계정","이름 변경","로그아웃","제공되지 않음","제공되지 않음","프로필 불러오는 중…","프로필을 불러올 수 없습니다. 연결 상태를 확인하세요.","재시도","로그아웃","다음","저장","저장 중…","어떤 이름으로 불러드릴까요?","이름","게임에서 사용할 이름을 정해주세요.","이름을 입력하세요.","이름을 변경할 수 없습니다. 다시 시도하세요.","뒤로","닉네임","영문 또는 러시아어 문자, 숫자, '_'를 사용하여 2~16자로 입력하세요. 닉네임은 계정에 계속 유지됩니다.","문자, 숫자, '_'를 사용하여 2~16자로 입력하세요. 공백은 사용할 수 없습니다.","이미 사용 중인 닉네임입니다. 다른 이름을 선택하세요.","닉네임을 저장할 수 없습니다. 연결 상태를 확인하세요.","최고 점수 —","내 기록","새로고침","이 기기의 프로필","휴대전화와 컴퓨터에서 동일한 Google 프로필을 사용하세요.","PIN은 현재 브라우저에서만 유효합니다.","PIN으로 로그인","계정 생성","Google에 연결 중…","오프라인","Google 연결 상태를 확인하세요.","Google 로그인","닉네임과 기록을 복사하시겠습니까? 기존 로컬 데이터는 그대로 유지됩니다. PIN은 전송되지 않습니다.","복사","전송 건너뛰기","로그인 완료되지 않음","이 게임에 대한 팝업을 허용하세요.","연결 상태를 확인하거나 계정을 다시 선택하세요.","로그아웃 실패. 다시 시도하세요.","플레이어","동기화 중…","Google 프로필에 저장됨","동기화 실패. '새로고침'을 누르세요.","로그인","PIN","이 게임 및 브라우저에서만 유효합니다.","생성","닉네임은 2~16자여야 합니다.","4~8자리 숫자를 입력하세요.","잠시만 기다려 주세요…","이미 사용 중인 닉네임입니다. 로그인하거나 다른 닉네임을 선택하세요.","이 브라우저에서 프로필을 찾을 수 없습니다.","PIN이 올바르지 않습니다.","HTTPS를 사용하고 사이트 저장소를 허용하세요.","메뉴","다시 하기","🏆 내 기록","마지막 게임","게임","게임","게임","전","플레이하여 첫 기록을 세워보세요!","순위","코인","레벨","일시","통과한 레벨","그 이후","기록은 게임이 종료될 때까지 유지됩니다.","일반","🪙 코인","코인 +1","흔치 않음","💣 폭탄","코인 -2, 생명 -1","희귀","❄️ 얼음 코인","5초 동안 슬로우 모션","에픽","💰 금 주머니","코인 +3","전설","💎 다이아몬드","코인 +5","신화","❤️ 하트","생명 +1","신성","⭐ 별","코인 +10","천상","🟢 에메랄드","코인 +15","매우 희귀","💣 메가 폭탄","코인 -10, 생명 -3","탭, 드래그, 클릭하거나 ← → 키 또는 A / D 키를 사용하세요.","각 플레이어는 자신의 구역을 조종합니다.","아이템","희귀도","확률","효과","아이템과 바구니는 매초 속도가 빨라집니다.","생명이 모두 소진되면 라운드가 종료됩니다.","AI 대전","1에서 5까지 난이도를 선택하세요.","1 — 쉬움, 5 — 매우 어려움.","왼쪽 구역을 플레이합니다 • A / D 키, 화살표 키 또는 터치 사용.","AI • 난이도","게임 시간","제한 시간 없음(0부터 시간이 올라갑니다).","카운트다운 모드에서는 00:00이 되면 라운드가 종료됩니다.","두 모드 모두 생명 수에 주의하세요.","∞ 무제한","카운트다운","분","초","다음","시작","분과 초는 0~59 사이여야 합니다.","초는 0~59 사이의 정수여야 합니다.","분은 0~59 사이의 정수여야 합니다.","최소 1분 이상 설정해야 합니다.","나","AI ·","플레이어 1","플레이어 2","빨간색","주황색","노란색","초록색","하늘색","파란색","보라색","분홍색","청록색","연두색","진홍색","금색","갈색","회색","흰색","검은색","플레이어 색상","사용자 지정 색상","둘이서","이름을 입력하거나 빈칸으로 두세요.","왼쪽 · A / D","오른쪽 · ← / →","더 많은 코인을 모은 사람이 승리합니다.","시작","건너뛰기","일시 정지","획득한 코인 —","남은 시간","경과 시간","계속","일시 정지 (E)","레벨","❄ 5 초","플레이 시간","무승부!","시간 종료! 00:00","재대결","게임 종료","코인 —","• 레벨","🏆 최고 기록","보물을","잡아라!","초대 기능을 사용할 수 없습니다. 프로필을 새로고침하세요.","초대","님이 게임에 초대했습니다!","함께 플레이할까요?","당신의 바구니는 오른쪽에 있습니다.","수락","거절","친구와 함께","두 플레이어 모두 Google 계정으로 로그인하고 닉네임을 설정해야 합니다.","2인 플레이 가이드","내 닉네임 —","친구의 닉네임을 입력하세요. 친구에게 메인 메뉴를 열어달라고 하세요.","초대","2~16자의 문자, 숫자, 또는 밑줄(_)을 사용하세요.","본인의 닉네임입니다. 친구의 닉네임을 입력하세요.","초대 보내는 중…","취소","초대 실패. 연결 상태를 확인하세요.","@ 님을 기다리는 중…",". 초대는 90초 후에 만료됩니다.","초대 거절됨","친구가 초대를 거절했습니다.","다른 사람 초대하기","시간 초과. 다시 시도하세요.","닉네임을 확인하세요. 이미 초대가 진행 중일 수 있습니다.","같은 기기에서 플레이","'2인 플레이'를 선택하세요. 왼쪽 플레이어는 A와 D 키를, 오른쪽 플레이어는 ←와 → 키를 사용합니다. 스마트폰에서는 각자의 영역을 드래그하세요.","서로 다른 기기에서 플레이","Google 계정으로 로그인하세요. '친구와 함께하기'를 선택하고 닉네임을 입력한 뒤 '초대'를 누르세요. 친구가 메인 메뉴에서 초대를 수락하면 게임이 시작됩니다. 본인은 왼쪽, 친구는 오른쪽에서 플레이하게 됩니다. 화살표 키, A/D 키 또는 터치를 사용하세요.","승자","— 제한 시간이 끝나거나 어느 한쪽의 생명이 모두 소진되었을 때, 더 많은 코인을 모은 사람이 승리합니다. E 키를 누르면 일시 정지할 수 있습니다.","게임 방법","보물을 획득하고 폭탄을 피하세요.","A와 D 키, 화살표 키, 또는 터치를 사용하세요.","아이템과 희귀도","아이템","친구와 함께","다시 시도","연결 중","친구 초대하기","온라인 연결 중…","방을 이용할 수 없습니다. 연결 상태를 확인하고, 친구에게 게임 화면을 계속 띄워달라고 요청하세요.","PeerJS를 사용할 수 없습니다. 연결 상태를 확인하고 최신 브라우저를 사용하세요.","친구가 연결을 끊었습니다.","연결이 끊겼습니다. 다시 초대장을 보내세요.","친구를 기다리는 중…","전체 화면","혼자","언어","언어 무작위 선택","검색","드래그하여 이동","플레이 영역","일시 정지 / 사운드","사운드","친구의 닉네임","보물을 잡아라!","2~16자","4~8자리 숫자"],
"hi": ["पन्ना (एमराल्ड) की बारिश","और पन्ने · हर एक पर +20","हीरे की खाड़ी","और हीरे · हर एक पर +10","सुनहरी गर्मियां","हर सिक्के से +3 मिलते हैं","उत्तरी रोशनी (नॉर्दर्न लाइट्स)","चीजें 25% धीमी गति से गिरती हैं","तारों भरी रात","और तारे · हर एक पर +20","से","इवेंट","25 सेकंड में एक रैंडम इवेंट शुरू होगा।","यह बोनस सभी के लिए 16 सेकंड तक रहता है।","इवेंट्स के बीच 25 सेकंड का अंतर होता है।","मेरी प्रोफ़ाइल","खाता","सेटिंग्स","सभी डिवाइस पर एक ही निकनेम इस्तेमाल करने के लिए Google से साइन इन करें।","Google से साइन इन करें","म्यूट","अनम्यूट","इन-गेम नाम","निकनेम","Google नाम","Google अकाउंट","नाम बदलें","साइन आउट","उपलब्ध नहीं","उपलब्ध नहीं","प्रोफ़ाइल लोड हो रही है…","प्रोफ़ाइल लोड नहीं हो सकी। अपना कनेक्शन चेक करें।","फिर से कोशिश करें","साइन आउट","अगला","सेव करें","सेव हो रहा है…","हम आपको किस नाम से बुलाएं?","आपका नाम","गेम के लिए कोई भी नाम चुनें।","एक नाम डालें।","नाम नहीं बदला जा सका। फिर से कोशिश करें।","वापस","आपका निकनेम","2–16 अंग्रेज़ी या रूसी अक्षर, अंक या _ का इस्तेमाल करें। आपका निकनेम इस अकाउंट के साथ रहेगा।","2–16 अक्षर, अंक या _ का इस्तेमाल करें। कोई स्पेस न दें।","यह निकनेम पहले से लिया जा चुका है। कोई दूसरा चुनें।","निकनेम सेव नहीं हो सका। अपना कनेक्शन चेक करें।","बेस्ट स्कोर —","मेरे रिकॉर्ड","रीफ़्रेश","इस डिवाइस पर प्रोफ़ाइल।","अपने फ़ोन और कंप्यूटर पर एक ही Google प्रोफ़ाइल का इस्तेमाल करें।","PIN सिर्फ़ इसी ब्राउज़र में काम करता है।","PIN से साइन इन करें","अकाउंट बनाएं","Google से कनेक्ट हो रहा है…","ऑफ़लाइन","Google से अपना कनेक्शन चेक करें।","Google साइन-इन","क्या निकनेम और रिकॉर्ड कॉपी करें? आपकी लोकल कॉपी बनी रहेगी। आपका PIN कभी नहीं भेजा जाता।","कॉपी करें","ट्रांसफ़र छोड़ें","साइन-इन पूरा नहीं हुआ","इस गेम के लिए पॉप-अप की अनुमति दें।","अपना कनेक्शन चेक करें या अपना अकाउंट फिर से चुनें।","साइन-आउट नहीं हो सका। फिर से कोशिश करें।","खिलाड़ी","सिंक हो रहा है…","आपकी Google प्रोफ़ाइल में सेव हो गया","सिंक नहीं हो सका। 'रीफ़्रेश' पर टैप करें।","साइन इन करें","PIN","सिर्फ इस गेम और ब्राउज़र के लिए।","बनाएं","निकनेम 2–16 कैरेक्टर का होना चाहिए।","4–8 अंक डालें।","ज़रा रुकें…","यह निकनेम पहले से लिया जा चुका है। साइन इन करें या कोई दूसरा चुनें।","इस ब्राउज़र में प्रोफ़ाइल नहीं मिली।","गलत पिन।","HTTPS का उपयोग करें और साइट स्टोरेज की अनुमति दें।","मेनू","फिर खेलें","🏆 मेरे रिकॉर्ड","पिछला गेम","गेम","गेम","गेम","पहले","अपना पहला रिकॉर्ड बनाने के लिए खेलें!","रैंक","सिक्के","लेवल","कब","पूरे किए गए लेवल","तब से","गेम बंद होने तक ही रिकॉर्ड रहते हैं।","सामान्य","🪙 सिक्का","+1 सिक्का","असामान्य","💣 बम","−2 सिक्के, −1 जान","दुर्लभ","❄️ आइस कॉइन (बर्फ का सिक्का)","5 सेकंड के लिए स्लो मोशन","एपिक","💰 सोने की थैली","+3 सिक्के","लेजेंडरी","💎 हीरा","+5 सिक्के","मिथिक","❤️ दिल","+1 जान","डिवाइन","⭐ तारा","+10 सिक्के","सेलेस्टियल","🟢 पन्ना","+15 सिक्के","अल्ट्रा रेयर","💣 मेगा बम","−10 सिक्के, −3 जान","टैप करें, ड्रैग करें, क्लिक करें या ← → या A / D का उपयोग करें।","हर खिलाड़ी अपनी तरफ को कंट्रोल करता है।","आइटम","दुर्लभता","संभावना","प्रभाव","आइटम और बास्केट की गति हर सेकंड बढ़ती जाती है।","जान खत्म होने पर राउंड समाप्त हो जाता है।","AI से खेलें","1 से 5 के बीच कठिनाई स्तर चुनें।","1 — आसान, 5 — बहुत कठिन।","आप बाईं ओर खेलते हैं • A / D, तीर के निशान या टच का उपयोग करें।","AI • कठिनाई","गेम का समय","अनलिमिटेड समय शून्य से आगे बढ़ता है।","काउंटडाउन 00:00 पर राउंड को खत्म कर देता है।","दोनों मोड में अपनी जान (लाइव्स) का ध्यान रखें।","∞ असीमित","उलटी गिनती","मिनट","सेकंड","अगला","शुरू करें","मिनट और सेकंड 0–59 के बीच होने चाहिए।","सेकंड 0 से 59 के बीच कोई पूर्णांक (whole number) होना चाहिए।","मिनट 0 से 59 के बीच कोई पूर्णांक (whole number) होना चाहिए।","कम से कम 1 मिनट ज़रूरी है","आप","AI ·","खिलाड़ी 1","खिलाड़ी 2","लाल","नारंगी","पीला","हरा","आसमानी नीला","नीला","बैंगनी","गुलाबी","फिरोज़ी","नींबू जैसा हरा","गहरा लाल","सुनहरा","भूरा","स्लेटी","सफेद","काला","खिलाड़ी का रंग","कस्टम रंग","दो खिलाड़ी","नाम डालें या खाली छोड़ दें।","बाएँ · A / D","दाएँ · ← / →","सबसे ज़्यादा सिक्के पाने वाला जीतता है।","शुरू करें","छोड़ें","विराम","इकट्ठा किए गए सिक्के —","बचा हुआ समय","बीता हुआ समय","जारी रखें","विराम (E)","लेवल","❄ 5 से","खेला गया समय","ड्रॉ!","समय खत्म! 00:00","फिर से खेलें","गेम खत्म","सिक्के —","• लेवल","🏆 बेहतरीन स्कोर","खज़ाना","पकड़ो!","आमंत्रण उपलब्ध नहीं हैं। अपनी प्रोफ़ाइल रीफ़्रेश करें।","आमंत्रण","ने आपको खेलने के लिए आमंत्रित किया है!","साथ खेलें?","आपकी टोकरी दाईं ओर है।","स्वीकार करें","अस्वीकार करें","दोस्तों के साथ","दोनों खिलाड़ियों को Google से साइन इन करना होगा और एक निकनेम चुनना होगा।","दो-खिलाड़ी गाइड","आपका निकनेम —","अपने दोस्त का निकनेम डालें। उनसे मुख्य मेनू खोलने के लिए कहें।","आमंत्रित करें","2–16 अक्षर, अंक या अंडरस्कोर का उपयोग करें।","यह आपका निकनेम है। अपने दोस्त का निकनेम डालें।","आमंत्रण भेजा जा रहा है…","रद्द करें","आमंत्रण नहीं भेजा जा सका। अपना कनेक्शन जाँचें।","@ का इंतज़ार है",". आमंत्रण 90 सेकंड में एक्सपायर हो जाएगा।","आमंत्रण अस्वीकार कर दिया गया","आपके दोस्त ने अस्वीकार कर दिया।","किसी और को आमंत्रित करें","समय समाप्त। फिर से कोशिश करें।","निकनेम जाँचें। हो सकता है कि कोई आमंत्रण पहले से ही पेंडिंग हो।","एक ही कंप्यूटर पर","'दो खिलाड़ी' चुनें। बाएँ खिलाड़ी के लिए A और D, और दाएँ खिलाड़ी के लिए ← और → का उपयोग करें। फ़ोन पर, अपनी तरफ स्क्रीन को ड्रैग करें।","अलग-अलग डिवाइस पर","Google से साइन इन करें। 'दोस्तों के साथ' चुनें, एक निकनेम डालें और 'आमंत्रित करें' पर टैप करें। आपका दोस्त मुख्य मेनू में आमंत्रण स्वीकार कर सकता है। आप बाईं ओर खेलेंगे, और आपका दोस्त दाईं ओर। तीर के निशानों, A और D, या टच का उपयोग करें।","विजेता","— समय खत्म होने पर या किसी भी खिलाड़ी की जान (lives) खत्म होने पर, जिसके पास सबसे ज़्यादा सिक्के होंगे, वह जीतेगा। गेम रोकने (pause) के लिए E दबाएँ।","कैसे खेलें","खजाना पकड़ें और बमों से बचें।","A और D, तीर के निशानों (arrows) या टच का इस्तेमाल करें।","आइटम और उनकी दुर्लभता","आइटम","दोस्तों के साथ","फिर से कोशिश करें","कनेक्ट हो रहा है","किसी दोस्त को आमंत्रित करें","ऑनलाइन कनेक्ट हो रहा है…","रूम उपलब्ध नहीं है। अपना कनेक्शन चेक करें और अपने दोस्त से गेम खुला रखने के लिए कहें।","PeerJS उपलब्ध नहीं है। अपना कनेक्शन चेक करें और किसी आधुनिक ब्राउज़र का इस्तेमाल करें।","आपका दोस्त डिस्कनेक्ट हो गया है।","कनेक्शन टूट गया है। एक नया आमंत्रण भेजें।","दोस्त का इंतज़ार किया जा रहा है…","फुलस्क्रीन","अकेले","भाषा","कोई भी भाषा","खोजें","हिलाने के लिए ड्रैग करें","खेलने की जगह","विराम / साउंड","साउंड","दोस्त का निकनेम","खज़ाना पकड़ो!","2–16 कैरेक्टर","4–8 अंक"],
"kk": ["Зымырат жаңбыры","Көбірек зымыраттар · әрқайсысы +20","Гауһар шығанағы","Көбірек гауһарлар · әрқайсысы +10","Алтын жаз","Әр монета +3 береді","Солтүстік шұғыласы","Заттар 25%-ға баяу түседі","Жұлдызды түн","Көбірек жұлдыздар · әрқайсысы +20","с","Оқиғалар","Кездейсоқ оқиға 25 секундтан кейін басталады.","Бонус барлығы үшін 16 секундқа созылады.","Оқиғалар арасындағы уақыт — 25 секунд.","Менің профилім","Тіркелгі","Баптаулар","Барлық құрылғыда бір лақап атты пайдалану үшін Google арқылы кіріңіз.","Google арқылы кіру","Дыбысты өшіру","Дыбысты қосу","Ойындағы атау","Лақап ат","Google-дағы атау","Google тіркелгісі","Атауды өзгерту","Шығу","Көрсетілмеген","Көрсетілмеген","Профиль жүктелуде…","Профильді жүктеу мүмкін болмады. Байланысты тексеріңіз.","Қайталау","Шығу","Келесі","Сақтау","Сақталуда…","Сізге қалай қарата айтқанымыз жөн?","Атыңыз","Ойын үшін кез келген атауды таңдаңыз.","Атауды енгізіңіз.","Атауды өзгерту мүмкін болмады. Қайталап көріңіз.","Артқа","Лақап атыңыз","Ағылшын немесе орыс әріптерін, сандарды немесе «_» белгісін қолданыңыз (ұзындығы 2–16 таңба). Лақап ат осы тіркелгіге бекітіледі.","2–16 таңба (әріптер, сандар немесе «_») қолданыңыз. Бос орындар болмауы керек.","Бұл лақап ат бос емес. Басқасын таңдаңыз.","Лақап атты сақтау мүмкін болмады. Байланысты тексеріңіз.","Ең жоғары нәтиже —","Рекордтар","Жаңарту","Осы құрылғыдағы профиль.","Телефон мен компьютерде бір Google профилін пайдаланыңыз.","PIN-код тек осы браузерде жұмыс істейді.","PIN-код арқылы кіру","Тіркелгі жасау","Google-ға қосылуда…","Желіден тыс","Google-мен байланысты тексеріңіз.","Google арқылы кіру","Лақап ат пен нәтижелерді көшіру керек пе? Жергілікті деректеріңіз сақталады. PIN-кодыңыз ешқайда жіберілмейді.","Көшіру","Тасымалдауды өткізіп жіберу","Кіру аяқталмады","Бұл ойын үшін қалқымалы терезелерге рұқсат беріңіз.","Байланысты тексеріңіз немесе тіркелгіңізді қайта таңдаңыз.","Шығу сәтсіз аяқталды. Қайталап көріңіз.","ойыншы","Синхрондалуда…","Google профиліңізге сақталды","Синхрондау сәтсіз аяқталды. «Жаңарту» түймесін басыңыз.","Кіру","PIN-код","Тек осы ойын мен браузер үшін.","Жасау","Лақап ат 2–16 таңбадан тұруы керек.","4–8 цифр енгізіңіз.","Бір сәт…","Лақап ат бос емес. Кіріңіз немесе басқасын таңдаңыз.","Бұл браузерден профиль табылмады.","PIN-код қате.","HTTPS протоколын пайдаланыңыз және сайтқа деректерді сақтауға рұқсат беріңіз.","Мәзір","Қайта ойнау","🏆 Рекордтар","Соңғы ойын","ойын","ойындар","ойындар","бұрын","Алғашқы рекордыңызды орнату үшін ойнаңыз!","Орын","Монеталар","Деңгей","Қашан","Өтілген деңгейлер","содан бері","Рекордтар ойын жабылғанға дейін сақталады.","Қарапайым","🪙 Монета","+1 монета","Сирек емес","💣 Бомба","−2 монета, −1 өмір","Сирек","❄️ Мұзды монета","5 секундқа баяу қозғалыс","Эпикалық","💰 Алтын дорба","+3 монета","Аңызға айналған","💎 Алмаз","+5 монета","Мифтік","❤️ Жүрек","+1 өмір","Құдайлық","⭐ Жұлдыз","+10 монета","Аспандық","🟢 Зүрәш (Изумруд)","+15 монета","Өте сирек","💣 Мега бомба","−10 монета, −3 өмір","Басыңыз, сүйреңіз, шертіңіз немесе ← → немесе A / D пернелерін қолданыңыз.","Әр ойыншы өз жағын басқарады.","Зат","Сиректігі","Ықтималдығы","Әсері","Заттар мен себеттер әр секунд сайын жылдамдай түседі.","Өмірлер таусылғанда раунд аяқталады.","ЖИ-мен","1-ден 5-ке дейінгі қиындық деңгейін таңдаңыз.","1 — оңай, 5 — өте қиын.","Сіз сол жақта ойнайсыз • A / D, көрсеткілер немесе сенсорлық басқару.","ЖИ (Жасанды интеллект) • Қиындық","Ойын уақыты","Шектеусіз уақыт нөлден бастап есептеледі.","Кері санақ 00:00-ге жеткенде раунд аяқталады.","Екі режимде де өмірлеріңізді қадағалаңыз.","∞ Шектеусіз","Кері санау","Минуттар","Секундтар","Келесі","Бастау","Минуттар мен секундтар 0–59 аралығында болуы керек.","Секундтар 0 мен 59 аралығындағы бүтін сан болуы тиіс.","Минуттар 0 мен 59 аралығындағы бүтін сан болуы тиіс.","Кем дегенде 1 минут қажет","Сіз","ЖИ ·","1-ойыншы","2-ойыншы","Қызыл","Қызғылт сары","Сары","Жасыл","Ашық көк","Көк","Күлгін","Қызғылт","Көгілдір","Ашық жасыл","Қою қызыл","Алтын түстес","Қоңыр","Сұр","Ақ","Қара","Ойыншы түсі","Өз түсіңізді таңдаңыз","Екеу","Есімдерді енгізіңіз немесе жолдарды бос қалдырыңыз.","Сол жақ · A / D","Оң жақ · ← / →","Ең көп тиын жинаған жеңеді.","Бастау","Өткізіп жіберу","Үзіліс","Жиналған тиындар —","Қалған уақыт","Өткен уақыт","Жалғастыру","Үзіліс (E)","Деңгей","❄ 5 с","Ойналған уақыт","Тең ойын!","Уақыт бітті! 00:00","Қайта ойнау","Ойын аяқталды","Тиындар —","• Деңгей","🏆 Үздік нәтижелер","ҚАЗЫНА","ЖИНА!","Шақырулар қолжетімсіз. Профиліңізді жаңартыңыз.","Шақыру","сізді ойынға шақырды!","Бірге ойнаймыз ба?","Сіздің себетіңіз оң жақта.","Қабылдау","Бас тарту","Достармен","Екі ойыншы да Google арқылы кіріп, лақап ат таңдауы керек.","Екі ойыншыға арналған нұсқаулық","Сіздің лақап атыңыз —","Досыңыздың лақап атын енгізіңіз. Одан бас мәзірді ашуын сұраңыз.","Шақыру","2–16 әріп, сан немесе астын сызу таңбасын қолданыңыз.","Бұл — сіздің лақап атыңыз. Досыңыздың атын енгізіңіз.","Шақыру жіберілуде…","Болдырмау","Шақыру жіберілмеді. Байланысты тексеріңіз.","@ ойыншысын күтуде",". Шақыру 90 секундтан кейін жарамсыз болады.","Шақыру қабылданбады","Досыңыз бас тартты.","Басқа біреуді шақырыңыз","Уақыт бітті. Қайталап көріңіз.","Лақап атты тексеріңіз. Шақыру әлдеқашан жіберілген болуы мүмкін.","Бір компьютерде","«Екі ойыншы» режимін таңдаңыз. Сол жақтағы ойыншы A және D пернелерін, ал оң жақтағы ойыншы ← және → пернелерін қолданады. Телефонда өз жағыңызда саусағыңызбен жылжытыңыз.","Әртүрлі құрылғыларда","Google арқылы кіріңіз. «Достармен» опциясын таңдап, лақап ат енгізіңіз де, «Шақыру» түймесін басыңыз. Досыңыз бас мәзір арқылы шақыруды қабылдайды. Сіз сол жақта, ал досыңыз оң жақта ойнайды. Бағыт көрсеткіштерін, A және D пернелерін немесе сенсорлық басқаруды қолданыңыз.","Жеңімпаз","— уақыт біткенде немесе ойыншылардың бірінің өмірі таусылғанда, ең көп тиын жинаған адам жеңеді. Ойынды кідірту үшін E пернесін басыңыз.","Ереже","Қазынаны аулап, бомбалардан қашыңыз.","A және D пернелерін, көрсеткілерді немесе сенсорлық басқаруды қолданыңыз.","Заттар және сиректік деңгейі","Заттар","Достармен","Қайта көріңіз","Қосылуда","Досты шақыру","Онлайн қосылуда…","Бөлме қолжетімсіз. Интернет байланысын тексеріп, досыңыздан ойынды ашық күйде қалдыруын сұраңыз.","PeerJS қолжетімсіз. Интернет байланысын тексеріп, заманауи браузерді қолданыңыз.","Досыңыз желіден шығып кетті.","Байланыс үзілді. Жаңа шақыру жіберіңіз.","Досты күтуде…","Толық экран","Жалғыз","Тіл","Кездейсоқ тіл","Іздеу","Жылжыту үшін сүйреңіз","Ойын алаңы","Үзіліс / Дыбыс","Дыбыс","Досыңыздың лақап аты","ҚАЗЫНА ЖИНА!","2–16 таңба","4–8 сан"],
"ky": ["Изумруд жамгыры","Көбүрөөк изумруддар · ар бири +20","Алмаз булуңу","Көбүрөөк алмаздар · ар бири +10","Алтын жай","Ар бир тыйын +3 берет","Түндүк жаркырагы","Буюмдар 25% жайыраак түшөт","Жылдыздуу түн","Көбүрөөк жылдыздар · ар бири +20","с","Окуялар","Кокустук окуя 25 секунддан кийин башталат.","Бонус баары үчүн 16 секундга созулат.","Окуялардын ортосундагы аралык — 25 секунд.","Менин профилим","Аккаунт","Жөндөөлөр","Бардык түзмөктөрдө бир лакап атты колдонуу үчүн Google аркылуу кириңиз.","Google аркылуу кирүү","Үнсүздөө","Үнүн чыгаруу","Оюндагы атыңыз","Лакап ат","Google'дагы атыңыз","Google аккаунту","Атын өзгөртүү","Чыгуу","Көрсөтүлгөн эмес","Көрсөтүлгөн эмес","Профиль жүктөлүүдө…","Профилди жүктөө мүмкүн болгон жок. Интернет байланышыңызды текшериңиз.","Кайра аракет кылуу","Чыгуу","Кийинки","Сактоо","Сакталууда…","Сизге кандай кайрылалы?","Атыңыз","Оюн үчүн каалаган атты тандаңыз.","Ат киргизиңиз.","Атын өзгөртүү мүмкүн болгон жок. Кайра аракет кылыңыз.","Артка","Лакап атыңыз","2–16 англис же орус тамгаларын, сандарды же \"_\" белгисин колдонуңуз. Лакап атыңыз ушул аккаунтка бекитилет.","2–16 тамга, сан же \"_\" белгисин колдонуңуз. Боштуктар болбошу керек.","Бул лакап ат ээленип калган. Башкасын тандаңыз.","Лакап атты сактоо мүмкүн болгон жок. Интернет байланышыңызды текшериңиз.","Эң мыкты жыйынтык —","Рекорддор","Жаңыртуу","Бул түзмөктөгү профиль.","Телефонуңузда жана компьютериңизде бир эле Google профилин колдонуңуз.","PIN-код ушул браузерде гана иштейт.","PIN-код менен кирүү","Аккаунт түзүү","Google менен байланышуу…","Оффлайн","Google менен байланышыңызды текшериңиз.","Google аркылуу кирүү","Лакап атты жана жетишкендиктерди көчүрүп алуу керекпи? Түзмөгүңүздөгү маалыматтар сакталып калат. PIN-кодуңуз эч качан жөнөтүлбөйт.","Көчүрүү","Өткөрүп жиберүү","Кирүү аяктаган жок","Бул оюн үчүн калкыма терезелерге (pop-ups) уруксат бериңиз.","Интернет байланышыңызды текшериңиз же аккаунтуңузду кайра тандаңыз.","Чыгуу ишке ашкан жок. Кайра аракет кылыңыз.","оюнчу","Шайкештештирүүдө…","Google профилиңизге сакталды","Шайкештештирүү ишке ашкан жок. \"Жаңыртуу\" баскычын басыңыз.","Кирүү","PIN-код","Бул оюн жана браузер үчүн гана.","Түзүү","Лакап ат 2–16 белгиден турушу керек.","4–8 цифра киргизиңиз.","Бир аз күтө туруңуз…","Бул лакап ат ээленип калган. Кириңиз же башкасын тандаңыз.","Бул браузерден профиль табылган жок.","PIN-код туура эмес.","HTTPS колдонуңуз жана сайттын маалымат сактоосуна уруксат бериңиз.","Меню","Кайра ойноо","🏆 Рекорддор","Акыркы оюн","оюн","оюндар","оюндар","мурун","Биринчи рекордуңузду коюу үчүн ойноңуз!","Орун","Тыйындар","Деңгээл","Убактысы","Өтүлгөн деңгээлдер","ошондон бери","Рекорддор оюн жабылганга чейин сакталат.","Жөнөкөй","🪙 Тыйын","+1 тыйын","Сейрек эмес","💣 Бомба","−2 тыйын, −1 өмүр","Сейрек","❄️ Муз тыйын","5 секундга жай кыймыл","Эпикалык","💰 Алтын баштык","+3 тыйын","Легендарлуу","💎 Бриллиант","+5 тыйын","Мификалык","❤️ Жүрөк","+1 өмүр","Кудайлык","⭐ Жылдыз","+10 тыйын","Асмандык","🟢 Изумруд","+15 тыйын","Өтө сейрек","💣 Мега бомба","−10 тыйын, −3 өмүр","Басыңыз, сүйрөңүз, чыкылдатыңыз же ← → же A / D баскычтарын колдонуңуз.","Ар бир оюнчу өз тарабын башкарат.","Буюм","Сейректиги","Ыктымалдыгы","Таасири","Буюмдар жана себеттер ар бир секунд сайын ылдамдайт.","Өмүрлөр түгөнгөндө раунд аяктайт.","ЖИ менен","1ден 5ке чейинки кыйынчылык деңгээлин тандаңыз.","1 — жеңил, 5 — өтө кыйын.","Сиз сол тарапта ойнойсуз • A / D, жебелер же сенсордук башкаруу.","Жасалма интеллект • Кыйынчылык","Оюн убактысы","Чектелбеген убакыт нөлдөн баштап эсептелет.","Керри эсептөө (таймер) 00:00 болгондо раундду аяктайт.","Эки режимде тең өмүрлөрүңүзгө көз салыңыз.","∞ Чексиз","Артка саноо","Мүнөттөр","Секунддар","Кийинки","Баштоо","Мүнөттөр жана секунддар 0–59 аралыгында болушу керек.","Секунддар 0дөн 59га чейинки бүтүн сан болушу керек.","Мүнөттөр 0дөн 59га чейинки бүтүн сан болушу керек.","Кеминде 1 мүнөт талап кылынат","Сиз","AI ·","1-оюнчу","2-оюнчу","Кызыл","Кызгылт сары","Сары","Жашыл","Ачык көк","Көк","Кызгылт көк","Кызгылт","Бирюза","Ачык жашыл","Кочкул кызыл","Алтын түс","Күрөң","Боз","Ак","Кара","Оюнчунун түсү","Өз түсүңүздү тандаңыз","Экөө","Аттарды киргизиңиз же талааларды бош калтырыңыз.","Сол тарап · A / D","Оң тарап · ← / →","Эң көп тыйын чогулткан адам жеңет.","Баштоо","Өткөрүп жиберүү","Тыным","Чогултулган тыйындар —","Калган убакыт","Өткөн убакыт","Улантуу","Тыным (E)","Деңг.","❄ 5 с","Ойнолгон убакыт","Тең чыгуу!","Убакыт бүттү! 00:00","Кайра ойноо","Оюн бүттү","Тыйындар —","• Деңгээл","🏆 Мыкты жыйынтыктар","КАЗЫНА","ТОПТО!","Чакыруулар жеткиликсиз. Профилиңизди жаңыртыңыз.","Чакыруу","сизди оюнга чакырды!","Бирге ойнойлубу?","Сиздин себет оң тарапта.","Кабыл алуу","Баш тартуу","Достор менен","Эки оюнчу тең Google аркылуу кирип, лакап ат (никнейм) тандашы керек.","Эки оюнчу үчүн нускама","Сиздин лакап атыңыз —","Досуңуздун лакап атын киргизиңиз. Андан башкы менюну ачуусун сураныңыз.","Чакыруу","2ден 16га чейин тамга, сан же астын сызуу белгисин колдонуңуз.","Бул сиздин лакап атыңыз. Анын ордуна досуңуздукун киргизиңиз.","Чакыруу жөнөтүлүүдө…","Жокко чыгаруу","Чакыруу жөнөтүлбөй калды. Байланышыңызды текшериңиз.","@ колдонуучусун күтүүдө",". Чакыруу 90 секунддан кийин жараксыз болуп калат.","Чакыруу четке кагылды","Досуңуз баш тартты.","Башка бирөөнү чакырыңыз","Убакыт бүттү. Кайра аракет кылып көрүңүз.","Лакап атты текшериңиз. Балким, чакыруу мурунтан эле жөнөтүлгөн болушу мүмкүн.","Бир компьютерде","\"Эки оюнчу\" режимин тандаңыз. Сол тараптагы оюнчу A жана D баскычтарын, оң тараптагысы ← жана → баскычтарын колдонот. Телефондо болсо, өз тарабыңыздагы экранды сүрүңүз.","Ар башка түзмөктөрдө","Google аркылуу кириңиз. \"Достор менен\" опциясын тандап, лакап ат киргизиңиз жана \"Чакыруу\" баскычын басыңыз. Досуңуз башкы менюдан чакырууну кабыл алышы керек. Сиз сол тарапта, досуңуз оң тарапта ойнойсуз. Жебелерди, A жана D баскычтарын колдонуңуз же экранга тийип ойноңуз.","Жеңүүчү","— убакыт бүткөндө же оюнчулардын биринин өмүрлөрү түгөнгөндө, кимде эң көп тыйын болсо, ошол жеңет. Оюнду токтотуп туруу (пауза) үчүн E баскычын басыңыз.","Эреже","Казыналарды кармап, бомбалардан кач.","A жана D баскычтарын, жебелерди же сенсордук башкарууну колдон.","Буюмдар жана сейректик","Буюмдар","Достор менен","Кайра аракет кылуу","Туташуу","Досту чакыруу","Онлайн туташуу жүрүүдө…","Бөлмө жеткиликсиз. Интернет байланышыңызды текшерип, досуңуздан оюнду ачык бойдон калтыруусун сураныңыз.","PeerJS иштебей жатат. Интернет байланышыңызды текшерип, заманбап браузер колдонуңуз.","Досуңуз байланыштан чыгып кетти.","Байланыш үзүлдү. Жаңы чакыруу жөнөтүңүз.","Досту күтүүдө…","Толук экран","Жалгыз","Тил","Туш келди тил","Издөө","Жылдыруу үчүн сүйрөңүз","Оюн талаасы","Тыным / Үн","Үн","Достун лакап аты","КАЗЫНА ТОПТО!","2–16 белги","4–8 сан"],
"tg": ["Борони зумуррадӣ","Зумуррадҳои бештар · +20 барои ҳар кадом","Халиҷи алмосӣ","Алмосҳои бештар · +10 барои ҳар кадом","Тобистони тиллоӣ","Ҳар як танга +3 медиҳад","Шуоъҳои шимолӣ","Ашёҳо 25% сусттар меафтанд","Шаби пурситора","Ситораҳои бештар · +20 барои ҳар кадом","с","Рӯйдодҳо","Як ҳодисаи тасодуфӣ пас аз 25 сония оғоз мешавад.","Бонус барои ҳама 16 сония давом мекунад.","Байни ҳодисаҳо 25 сония фосила аст.","Профили ман","Ҳисоб","Танзимот","Барои истифодаи як лақаб дар ҳама дастгоҳҳо, тавассути Google ворид шавед.","Ворид шудан бо Google","Хомӯш кардани садо","Фаъол кардани садо","Ном дар бозӣ","Лақаб","Ном дар Google","Ҳисоби Google","Тағйири ном","Баромадан","Муайян нашудааст","Муайян нашудааст","Боргирии профил…","Профил боргирӣ нашуд. Пайвасти худро санҷед.","Боз кӯшиш кунед","Баромадан","Баъдӣ","Захира кардан","Захира шуда истодааст…","Шуморо чӣ гуна ном барем?","Номи шумо","Барои бозӣ ягон ном интихоб кунед.","Ном ворид кунед.","Номро тағйир додан имконнопазир буд. Боз кӯшиш кунед.","Бозгашт","Лақаби шумо","Аз 2 то 16 ҳарфи англисӣ ё русӣ, рақам ё аломати \"_\" истифода баред. Лақаби шумо бо ин ҳисоб боқӣ мемонад.","Аз 2 то 16 ҳарф, рақам ё аломати \"_\" истифода баред. Фосила (пробел) истифода набаред.","Ин лақаб аллакай гирифта шудааст. Дигареро интихоб кунед.","Лақабро захира кардан имконнопазир буд. Пайвасти худро санҷед.","Беҳтарин натиҷа —","Рекордҳо","Навсозӣ","Профил дар ин дастгоҳ.","Дар телефон ва компютери худ аз як профили Google истифода баред.","PIN танҳо дар ҳамин браузер кор мекунад.","Ворид шудан бо PIN","Эҷоди ҳисоб","Пайвастшавӣ ба Google…","Офлайн","Пайвасти худро ба Google санҷед.","Воридшавӣ тавассути Google","Оё лақаб ва сабтҳо нусхабардорӣ шаванд? Нусхаи маҳаллии шумо боқӣ мемонад. Рамзи PIN-и шумо ҳеҷ гоҳ фиристода намешавад.","Нусхабардорӣ","Гузариш аз интиқол","Воридшавӣ пурра нашуд","Барои ин бозӣ иҷозати кушодани равзанаҳои поп-ап (pop-up)-ро диҳед.","Пайвасти худро санҷед ё ҳисоби худро дубора интихоб кунед.","Баромадан муяссар нашуд. Боз кӯшиш кунед.","Бозигари","Ҳамоҳангсозӣ…","Дар профили Google-и шумо захира шуд","Ҳамоҳангсозӣ ноком шуд. Тугмаи \"Навсозӣ\"-ро пахш кунед.","Ворид шудан","PIN","Танҳо барои ҳамин бозӣ ва браузер.","Эҷод","Лақаб бояд аз 2 то 16 аломат дошта бошад.","Аз 4 то 8 рақам ворид кунед.","Як лаҳза сабр кунед…","Ин лақаб аллакай гирифта шудааст. Ворид шавед ё дигареро интихоб кунед.","Профил дар ин браузер ёфт нашуд.","PIN-код нодуруст аст.","Аз HTTPS истифода баред ва ба сайт иҷозат диҳед, ки маълумотро захира кунад.","Меню","Боз бозӣ кун","🏆 Рекордҳо","Бозии охирин","бозӣ","бозиҳо","бозиҳо","пеш","Бозӣ кунед, то аввалин рекорди худро гузоред!","Мақом","Тангаҳо","Сатҳ","Кай","Сатҳҳои гузашта","аз он вақт инҷониб","Рекордҳо то баста шудани бозӣ нигоҳ дошта мешаванд.","Оддӣ","🪙 Танга","+1 танга","Камёфт","💣 Бомба","−2 танга, −1 ҷон","Нодир","❄️ Тангаи яхӣ","Ҳаракати суст барои 5 сония","Эпикӣ","💰 Халтаи тилло","+3 танга","Афсонавӣ","💎 Алмос","+5 танга","Мификӣ","❤️ Дил","+1 ҷон","Илоҳӣ","⭐ Ситора","+10 танга","Осмонӣ","🟢 Зумуррад","+15 танга","Хеле нодир","💣 Мега-бомба","−10 танга, −3 ҷон","Ламс кунед, кашед, клик кунед ё аз тугмаҳои ← → ё A / D истифода баред.","Ҳар як бозигар тарафи худро идора мекунад.","Ашё","Нодирӣ","Эҳтимол","Таъсир","Ашёҳо ва сабадҳо ҳар сония тезтар мешаванд.","Вақте ки ҷонҳо тамом мешаванд, давр ба охир мерасад.","Бо компютер","Сатҳи душвориро аз 1 то 5 интихоб кунед.","1 — осон, 5 — хеле душвор.","Шумо дар тарафи чап бозӣ мекунед • A / D, тирчаҳо ё ламс.","Зеҳни сунъӣ (AI) • Душворӣ","Вақти бозӣ","Вақти номаҳдуд — ҳисоб аз сифр оғоз мешавад.","Ҳисоби баръакс — давр дар вақти 00:00 ба охир мерасад.","Дар ҳарду реҷа ҷонҳои худро назорат кунед.","∞ Бемаҳдуд","Ҳисоби баръакс","Дақиқаҳо","Сонияҳо","Баъдӣ","Оғоз","Дақиқаҳо ва сонияҳо бояд дар ҳудуди 0–59 бошанд.","Сонияҳо бояд адади бутун аз 0 то 59 бошанд.","Дақиқаҳо бояд адади бутун аз 0 то 59 бошанд.","Ҳадди ақал 1 дақиқа лозим аст","Шумо","AI ·","Бозигари 1","Бозигари 2","Сурх","Норанҷӣ","Зард","Сабз","Осмонӣ","Кабуд","Бунафш","Гулобӣ","Фирӯзагӣ","Сабзи равшан","Сурхи торик","Тиллоӣ","Қаҳваранг","Хокистарӣ","Сафед","Сиёҳ","Ранги бозигар","Ранги дилхоҳ","Дунафарӣ","Номҳоро ворид кунед ё майдонҳоро холӣ гузоред.","Чап · A / D","Рост · ← / →","Ҳар касе, ки тангаҳои бештар ҷамъ кунад, ғолиб мешавад.","Оғоз","Гузаштан","Таваққуф","Тангаҳои ҷамъшуда —","Вақти боқимонда","Вақти гузашта","Идома","Таваққуф (E)","Сатҳ","❄ 5 с","Вақти бозӣ","Мусовӣ!","Вақт тамом шуд! 00:00","Бозии такрорӣ","Бозӣ ба охир расид","Тангаҳо —","• Сатҳ","🏆 Беҳтарин натиҷаҳо","ГАНҶ","ҶАМЪ КУН!","Даъватномаҳо дастрас нестанд. Профили худро навсозӣ кунед.","Даъватнома","шуморо ба бозӣ даъват кард!","Якҷоя бозӣ мекунем?","Сабади шумо дар тарафи рост аст.","Қабул кардан","Рад кардан","Бо дӯстон","Ҳарду бозигар бояд тавассути Google ворид шаванд ва лақаб (ном)-и худро интихоб кунанд.","Дастур барои ду бозигар","Лақаби шумо —","Лақаби дӯстатонро ворид кунед. Аз ӯ хоҳиш кунед, ки менюи асосиро кушояд.","Даъват кардан","Аз 2 то 16 ҳарф, рақам ё хати поёнӣ (underscore) истифода баред.","Ин лақаби худи шумост. Лақаби дӯстатонро ворид кунед.","Фиристодани даъватнома…","Бекор кардан","Фиристодани даъватнома ноком шуд. Пайвасти интернети худро санҷед.","Интизори @",". Мӯҳлати даъватнома пас аз 90 сония ба охир мерасад.","Даъватнома рад карда шуд","Дӯстатон рад кард.","Шахси дигареро даъват кунед","Вақт тамом шуд. Дубора кӯшиш кунед.","Лақабро санҷед. Шояд аллакай даъватномае фиристода шуда бошад.","Дар як компютер","\"Ду бозигар\"-ро интихоб кунед. Бозигари тарафи чап аз тугмаҳои A ва D, ва бозигари тарафи рост аз ← ва → истифода мебаранд. Дар телефон, дар тарафи худ ангуштатонро ҳаракат диҳед.","Дар дастгоҳҳои алоҳида","Бо Google ворид шавед. \"Бо дӯстон\"-ро интихоб кунед, лақаб ворид намоед ва тугмаи \"Даъват кардан\"-ро пахш кунед. Дӯстатон бояд даъватномаро дар менюи асосӣ қабул кунад. Шумо дар тарафи чап ва дӯстатон дар тарафи рост бозӣ мекунед. Аз тирчаҳо, тугмаҳои A ва D ё экрани ламсӣ истифода баред.","Ғолиб","— касе, ки ҳангоми тамом шудани вақт ё ҷони яке аз бозигарон, тангаҳои бештар дошта бошад. Барои таваққуф (пауза) тугмаи E-ро пахш кунед.","Қоидаҳо","Ганҷҳоро ҷамъ кунед ва аз бомбаҳо канор ҷӯед.","Аз тугмаҳои A ва D, тирчаҳо ё экрани ламсӣ истифода баред.","Ашёҳо ва нодирии онҳо","Ашёҳо","Бо дӯстон","Боз кӯшиш кунед","Пайвастшавӣ","Даъват кардани дӯст","Пайвастшавӣ ба шабака…","Ҳуҷра дастрас нест. Пайвасти худро санҷед ва аз дӯстатон хоҳиш кунед, ки бозиро кушода нигоҳ дорад.","PeerJS дастрас нест. Пайвасти худро санҷед ва аз браузери муосир истифода баред.","Дӯсти шумо аз бозӣ хориҷ шуд.","Пайвастшавӣ қатъ гардид. Даъватномаи нав фиристед.","Интизори дӯст…","Экрани пурра","Танҳо","Забон","Забони тасодуфӣ","Ҷустуҷӯ","Барои ҳаракат додан кашед","Майдони бозӣ","Таваққуф / Садо","Садо","Лақаби дӯст","ГАНҶ ҶАМЪ КУН!","2–16 аломат","4–8 рақам"],
"az": ["Zümrüd yağışı","Daha çox zümrüd · hər biri +20","Almaz körfəzi","Daha çox almaz · hər biri +10","Qızıl yay","Hər sikkə +3 verir","Şimal parıltısı","Əşyalar 25% daha yavaş düşür","Ulduzlu gecə","Daha çox ulduz · hər biri +20","s","Hadisələr","Təsadüfi hadisə 25 saniyədən sonra başlayır.","Bonus hər kəs üçün 16 saniyə davam edir.","Hadisələr arasında 25 saniyə fasilə var.","Profilim","Hesab","Ayarlar","Bütün cihazlarda eyni ləqəbdən istifadə etmək üçün Google ilə daxil olun.","Google ilə daxil olun","Səsi bağla","Səsi aç","Oyundaxili ad","Ləqəb","Google-dakı ad","Google hesabı","Adı dəyiş","Çıxış et","Göstərilməyib","Göstərilməyib","Profil yüklənir…","Profil yüklənmədi. Bağlantınızı yoxlayın.","Yenidən cəhd et","Çıxış et","Növbəti","Yadda saxla","Yadda saxlanılır…","Sizə necə müraciət edək?","Adınız","Oyun üçün istənilən ad seçin.","Ad daxil edin.","Adı dəyişmək mümkün olmadı. Yenidən cəhd edin.","Geri","Ləqəbiniz","2–16 arası ingilis və ya rus hərflərindən, rəqəmlərdən və ya \"_\" işarəsindən istifadə edin. Ləqəbiniz bu hesaba bağlı qalacaq.","2–16 arası hərf, rəqəm və ya \"_\" istifadə edin. Boşluqlar olmaz.","Ləqəb artıq götürülüb. Başqasını seçin.","Ləqəbi yadda saxlamaq mümkün olmadı. Bağlantınızı yoxlayın.","Ən yaxşı nəticə —","Rekordlarım","Yenilə","Bu cihazdakı profil.","Telefonunuzda və kompüterinizdə eyni Google profilindən istifadə edin.","PIN yalnız bu brauzerdə işləyir.","PIN ilə daxil olun","Hesab yarat","Google-a qoşulur…","Oflayn","Google bağlantınızı yoxlayın.","Google ilə giriş","Ləqəb və nəticələr köçürülsün? Yerli nüsxəniz qalacaq. PIN kodunuz heç yerə göndərilmir.","Köçür","Köçürməni ötür","Giriş tamamlanmadı","Bu oyun üçün açılan pəncərələrə (pop-up) icazə verin.","Bağlantınızı yoxlayın və ya hesabınızı yenidən seçin.","Çıxış etmək mümkün olmadı. Yenidən cəhd edin.","Oyunçu","Sinxronizasiya edilir…","Google profilinizdə yadda saxlanıldı","Sinxronizasiya alınmadı. \"Yenilə\" düyməsinə toxunun.","Daxil ol","PIN","Yalnız bu oyun və brauzer üçün.","Yarat","Ləqəb 2–16 simvoldan ibarət olmalıdır.","4–8 rəqəm daxil edin.","Bir anlıq gözləyin…","Ləqəb artıq götürülüb. Daxil olun və ya başqa birini seçin.","Bu brauzerdə profil tapılmadı.","Yanlış PIN.","HTTPS istifadə edin və sayt yaddaşına (site storage) icazə verin.","Menyu","Yenidən oyna","🏆 Rekordlarım","Son oyun","oyun","oyunlar","oyunlar","əvvəl","İlk rekordunuzu qoymaq üçün oynayın!","Yer","Sikkələr","Səviyyə","Vaxt","Keçilmiş səviyyələr","o vaxtdan bəri","Rekordlar oyun bağlanana qədər qalır.","Adi","🪙 Sikkə","+1 sikkə","Nadir","💣 Bomba","−2 sikkə, −1 can","Çox nadir","❄️ Buz sikkəsi","5 saniyəlik yavaş hərəkət","Epik","💰 Qızıl torbası","+3 sikkə","Əfsanəvi","💎 Almaz","+5 sikkə","Mifik","❤️ Ürək","+1 can","İlahi","⭐ Ulduz","+10 sikkə","Səmavi","🟢 Zümrüd","+15 sikkə","Ultra nadir","💣 Meqa bomba","−10 sikkə, −3 can","Toxunun, sürüşdürün, klikləyin və ya ← →, yaxud A / D düymələrindən istifadə edin.","Hər oyunçu öz tərəfini idarə edir.","Əşya","Nadirliyi","Ehtimal","Effekt","Əşyalar və səbətlər hər saniyə sürətlənir.","Canlar bitdikdə raund başa çatır.","Süni zəka","1-dən 5-ə qədər çətinlik dərəcəsi seçin.","1 — asan, 5 — çox çətin.","Siz solda oynayırsınız • A / D, ox düymələri və ya toxunuşla.","Süni İntellekt (AI) • Çətinlik","Oyun vaxtı","Limitsiz vaxt sıfırdan başlayaraq artır.","Geri sayım 00:00-da raundu bitirir.","Hər iki rejimdə canlarınıza diqqət yetirin.","∞ Limitsiz","Geri sayım","Dəqiqələr","Saniyələr","Növbəti","Başla","Dəqiqələr və saniyələr 0–59 arasında olmalıdır.","Saniyələr 0 ilə 59 arasında tam ədəd olmalıdır.","Dəqiqələr 0 ilə 59 arasında tam ədəd olmalıdır.","Ən azı 1 dəqiqə tələb olunur","Siz","AI ·","Oyunçu 1","Oyunçu 2","Qırmızı","Narıncı","Sarı","Yaşıl","Mavi","Göy","Bənövşəyi","Çəhrayı","Firuzəyi","Açıq yaşıl","Al-qırmızı","Qızılı","Qəhvəyi","Boz","Ağ","Qara","Oyunçu rəngi","Xüsusi rəng","İki nəfər","Adları daxil edin və ya xanaları boş saxlayın.","Sol · A / D","Sağ · ← / →","Ən çox sikkə toplayan qalib gəlir.","Başla","Keç","Fasilə","Toplanan sikkələr —","Qalan vaxt","Keçən vaxt","Davam","Fasilə (E)","Səv.","❄ 5 s","Oynanılan vaxt","Heç-heçə!","Vaxt bitdi! 00:00","Yenidən oyna","Oyun bitdi","Sikkələr —","• Səviyyə","🏆 Ən yaxşı nəticələr","XƏZİNƏ","TOPLA!","Dəvətlər mövcud deyil. Profilinizi yeniləyin.","Dəvət","sizi oynamağa dəvət etdi!","Birlikdə oynayaq?","Səbətiniz sağ tərəfdədir.","Qəbul et","Rədd et","Dostlarla","Hər iki oyunçu Google vasitəsilə daxil olmalı və ləqəb seçməlidir.","İki oyunçulu rejim üçün təlimat","Ləqəbiniz —","Dostunuzun ləqəbini daxil edin. Ondan əsas menyunu açmasını xahiş edin.","Dəvət et","2–16 hərf, rəqəm və ya alt xətt işarəsindən istifadə edin.","Bu sizin ləqəbinizdir. Bunun əvəzinə dostunuzun ləqəbini daxil edin.","Dəvət göndərilir…","Ləğv et","Dəvət göndərilə bilmədi. İnternet bağlantınızı yoxlayın.","@ istifadəçisi gözlənilir",". Dəvət 90 saniyə ərzində qüvvədədir.","Dəvət rədd edildi","Dostunuz dəvəti rədd etdi.","Başqasını dəvət et","Vaxt bitdi. Yenidən cəhd edin.","Ləqəbi yoxlayın. Ola bilsin ki, artıq gözləmədə olan bir dəvət var.","Eyni kompüterdə","\"İki oyunçu\" rejimini seçin. Soldakı oyunçu A və D düymələrindən, sağdakı isə ← və → oxlarından istifadə edir. Telefonda oynayarkən, öz tərəfinizdə barmağınızı sürüşdürün.","Fərqli cihazlarda","Google vasitəsilə daxil olun. \"Dostlarla\" seçimini edin, ləqəb daxil edin və \"Dəvət et\" düyməsinə basın. Dostunuz əsas menyuda dəvəti qəbul etməlidir. Siz solda, dostunuz isə sağda oynayırsınız. Ox düymələrindən, A və D düymələrindən və ya toxunma ekranından istifadə edə bilərsiniz.","Qalib","— vaxt bitdikdə və ya oyunçulardan birinin canları tükəndikdə ən çox sikkəyə sahib olan tərəf qalib gəlir. Oyunu dayandırmaq (pauza) üçün E düyməsini basın.","Qaydalar","Xəzinələri tutun, bombalardan yayının.","A və D düymələrindən, oxlardan və ya toxunma idarəetməsindən istifadə edin.","Əşyalar və nadirlik","Əşyalar","Dostlarla","Yenidən cəhd edin","Əlaqə qurulur","Dostu dəvət etmək","Onlayn əlaqə qurulur…","Otaq mövcud deyil. İnternet bağlantınızı yoxlayın və dostunuzdan oyunu açıq saxlamasını xahiş edin.","PeerJS mövcud deyil. İnternet bağlantınızı yoxlayın və müasir brauzerdən istifadə edin.","Dostunuzla əlaqə kəsildi.","Əlaqə itdi. Yeni dəvət göndərin.","Dostunuz gözlənilir…","Tam ekran","Tək","Dil","Təsadüfi dil","Axtarış","Hərəkət etdirmək üçün sürüşdürün","Oyun sahəsi","Fasilə / Səs","Səs","Dostun ləqəbi","XƏZİNƏ TOPLA!","2–16 simvol","4–8 rəqəm"],
"hy": ["Զմրուխտե անձրև","Ավելի շատ զմրուխտներ · յուրաքանչյուրը՝ +20","Ադամանդե ծովախորշ","Ավելի շատ ադամանդներ · յուրաքանչյուրը՝ +10","Ոսկե ամառ","Յուրաքանչյուր մետաղադրամ տալիս է +3","Հյուսիսափայլ","Իրերն ընկնում են 25%-ով ավելի դանդաղ","Աստղալից գիշեր","Ավելի շատ աստղեր · յուրաքանչյուրը՝ +20","s","Իրադարձություններ","Պատահական իրադարձությունը կսկսվի 25 վայրկյանից։","Բոնուսը տևում է 16 վայրկյան՝ բոլորի համար։","Իրադարձությունների միջև ընկած ժամանակահատվածը 25 վայրկյան է։","Իմ պրոֆիլը","Հաշիվ","Կարգավորումներ","Մուտք գործեք Google-ի միջոցով՝ բոլոր սարքերում նույն մականունն օգտագործելու համար։","Մուտք գործել Google-ով","Անջ ․ ձայնը","Միաց ․ ձայնը","Խաղային անուն","Մականուն","Google-ի անուն","Google հաշիվ","Փոխել անունը","Դուրս գալ","Նշված չէ","Նշված չէ","Պրոֆիլը բեռնվում է…","Հնարավոր չէր բեռնել պրոֆիլը։ Ստուգեք ձեր կապը։","Կրկին փորձել","Դուրս գալ","Հաջորդը","Պահպանել","Պահպանվում է…","Ինչպե՞ս կարող ենք ձեզ դիմել։","Ձեր անունը","Ընտրեք ցանկացած անուն խաղի համար։","Մուտքագրեք անուն։","Անունը փոխել չհաջողվեց։ Փորձեք կրկին։","Հետ","Ձեր մականունը","Օգտագործեք 2–16 անգլերեն կամ ռուսերեն տառեր, թվանշաններ կամ «_» նշանը։ Մականունը կմնա կցված այս հաշվին։","Օգտագործեք 2–16 տառ, թվանշան կամ «_» նշանը։ Բացատներ չեն թույլատրվում։","Մականունն արդեն զբաղված է։ Ընտրեք մեկ ուրիշը։","Մականունը պահպանել չհաջողվեց։ Ստուգեք ձեր կապը։","Լավագույն արդյունքը՝","Ռեկորդներ","Թարմացնել","Պրոֆիլն այս սարքում։","Օգտագործեք Google-ի մեկ պրոֆիլ և՛ հեռախոսում, և՛ համակարգչում։","PIN-ը գործում է միայն այս զննարկիչում։","Մուտք գործել PIN-ով","Ստեղծել հաշիվ","Միացում Google-ին…","Առանց ինտերնետ կապի","Ստուգեք Google-ի հետ կապը։","Մուտք Google-ով","Պատճենե՞լ մականունն ու արդյունքները։ Տեղական պատճենը կմնա։ Ձեր PIN-ը երբեք չի ուղարկվում։","Պատճենել","Բաց թողնել փոխանցումը","Մուտքն ավարտված չէ","Թույլատրեք բացվող պատուհանները (pop-ups) այս խաղի համար։","Ստուգեք կապը կամ կրկին ընտրեք ձեր հաշիվը։","Դուրս գալը ձախողվեց։ Փորձեք կրկին։","Խաղացող","Համաժամեցում…","Պահպանված է ձեր Google պրոֆիլում","Համաժամեցումը ձախողվեց։ Սեղմեք «Թարմացնել»։","Մուտք գործել","PIN","Միայն այս խաղի և զննարկիչի համար։","Ստեղծել","Մականունը պետք է լինի 2–16 նիշ երկարությամբ։","Մուտքագրեք 4–8 թվանշան։","Մի պահ…","Մականունն արդեն զբաղված է։ Մուտք գործեք կամ ընտրեք մեկ ուրիշը։","Այս զննարկիչում պրոֆիլ չի գտնվել։","Սխալ PIN։","Օգտագործեք HTTPS և թույլատրեք տվյալների պահպանումը կայքի կողմից։","Մենյու","Կրկին խաղալ","🏆 Ռեկորդներ","Վերջին խաղը","խաղ","խաղեր","խաղեր","առաջ","Խաղացեք՝ ձեր առաջին ռեկորդը սահմանելու համար։","Վարկանիշ","Մետաղադրամներ","Մակարդակ","Երբ","Անցած մակարդակներ","այդ ժամանակից ի վեր","Արդյունքները պահպանվում են մինչև խաղի փակվելը։","Սովորական","🪙 Մետաղադրամ","+1 մետաղադրամ","Ոչ սովորական","💣 Ռումբ","−2 մետաղադրամ, −1 կյանք","Հազվագյուտ","❄️ Սառցե մետաղադրամ","Դանդաղեցված ընթացք՝ 5 վայրկյանով","Էպիկական","💰 Ոսկու պարկ","+3 մետաղադրամ","Լեգենդար","💎 Ադամանդ","+5 մետաղադրամ","Առասպելական","❤️ Սիրտ","+1 կյանք","Աստվածային","⭐ Աստղ","+10 մետաղադրամ","Երկնային","🟢 Զմրուխտ","+15 մետաղադրամ","Գերհազվագյուտ","💣 Մեգա ռումբ","−10 մետաղադրամ, −3 կյանք","Հպեք, քաշեք, սեղմեք կամ օգտագործեք ← → կամ A / D ստեղները։","Յուրաքանչյուր խաղացող կառավարում է իր կողմը։","Իր","Հազվադեպություն","Հավանականություն","Ազդեցություն","Իրերի և զամբյուղների արագությունն աճում է ամեն վայրկյան։","Ռաունդն ավարտվում է, երբ կյանքերը սպառվում են։","ԱԲ-ի դեմ","Ընտրեք դժվարության մակարդակը՝ 1-ից 5-ը։","1՝ հեշտ, 5՝ շատ դժվար։","Դուք խաղում եք ձախ կողմում • A / D, սլաքներ կամ հպում։","Արհեստական ​​բանականություն (AI) • Դժվարություն","Խաղի տևողություն","Անսահմանափակ ժամանակ՝ հաշվարկը սկսվում է զրոյից։","Հետհաշվարկի դեպքում ռաունդն ավարտվում է 00:00-ին։","Երկու ռեժիմներում էլ հետևեք ձեր կյանքերի քանակին։","∞ Անսահման","Հետհաշվարկ","Րոպեներ","Վայրկյաններ","Հաջորդը","Սկսել","Րոպեները և վայրկյանները պետք է լինեն 0–59 միջակայքում։","Վայրկյանները պետք է լինեն 0-ից 59 միջակայքում գտնվող ամբողջ թվեր։","Րոպեները պետք է լինեն 0-ից 59 միջակայքում գտնվող ամբողջ թվեր։","Անհրաժեշտ է առնվազն 1 րոպե։","Դուք","AI ·","Խաղացող 1","Խաղացող 2","Կարմիր","Նարնջագույն","Դեղին","Կանաչ","Երկնագույն","Կապույտ","Մանուշակագույն","Վարդագույն","Փիրուզագույն","Բաց կանաչ","Մուգ կարմիր","Ոսկեգույն","Շագանակագույն","Մոխրագույն","Սպիտակ","Սև","Խաղացողի գույնը","Ընտրովի գույն","Երկուսով","Մուտքագրեք անունները կամ դատարկ թողեք դաշտերը։","Ձախ · A / D","Աջ · ← / →","Հաղթում է նա, ով ավելի շատ մետաղադրամ է հավաքում։","Սկսել","Բաց թողնել","Դադար","Հավաքված մետաղադրամներ՝","Մնացած ժամանակը","Անցած ժամանակը","Շարունակել","Դադար (E)","Մակ.","❄ 5 s","Խաղի տևողությունը","Ոչ-ոքի։","Ժամանակն ավարտվեց։ 00:00","Կրկին խաղալ","Խաղն ավարտված է","Մետաղադրամներ՝","• Մակարդակ","🏆 Լավագույն արդյունքներ","ԲՌՆԻՐ","ԳԱՆՁԵՐԸ","Հրավերները հասանելի չեն։ Թարմացրեք ձեր պրոֆիլը։","Հրավեր","ձեզ հրավիրում է խաղալու։","Խաղա՞նք միասին։","Ձեր զամբյուղը աջ կողմում է։","Ընդունել","​​Մերժել","Ընկերներով","Երկու խաղացողներն էլ պետք է մուտք գործեն Google-ի միջոցով և ընտրեն մականուն։","Ուղեցույց երկու խաղացողի համար","Ձեր մականունը՝","Մուտքագրեք ձեր ընկերոջ մականունը։ Խնդրեք նրան բացել գլխավոր ընտրացանկը։","Հրավիրել","Օգտագործեք 2–16 տառ, թվանշան կամ ընդգծման նշան։","Սա ձեր մականունն է։ Փոխարենը մուտքագրեք ձեր ընկերոջ մականունը։","Հրավերն ուղարկվում է…","Չեղարկել","Հրավերը չհաջողվեց ուղարկել։ Ստուգեք ձեր կապը։","Սպասում ենք @-ին","։ Հրավերի գործողության ժամկետը կլրանա 90 վայրկյանից։","Հրավերը մերժվել է","Ձեր ընկերը մերժել է հրավերը։","Հրավիրեք մեկ ուրիշին","Ժամանակը սպառվել է։ Փորձեք կրկին։","Ստուգեք մականունը։ Հնարավոր է՝ արդեն կա սպասող հրավեր։","Մեկ համակարգչի վրա","Ընտրեք «Երկու խաղացող» տարբերակը։ Ձախ կողմում գտնվողը օգտագործում է A և D ստեղները, իսկ աջ կողմում գտնվողը՝ ← և → սլաքները։ Հեռախոսի դեպքում՝ սահեցրեք ձեր կողմում։","Առանձին սարքերի վրա","Մուտք գործեք Google-ի միջոցով։ Ընտրեք «Ընկերների հետ» տարբերակը, մուտքագրեք մականուն և սեղմեք «Հրավիրել»։ Ձեր ընկերը պետք է ընդունի հրավերը գլխավոր ընտրացանկում։ Դուք խաղում եք ձախ կողմում, իսկ ձեր ընկերը՝ աջ կողմում։ Օգտագործեք սլաքները, A և D ստեղները կամ հպումը։","Հաղթող","— նա, ով ունի ամենաշատ մետաղադրամները, երբ ժամանակը սպառվում է կամ խաղացողներից մեկի կյանքերը վերջանում են։ Խաղը դադարեցնելու համար սեղմեք E ստեղնը։","Կանոններ","Հավաքեք գանձերը և խուսափեք ռումբերից։","Օգտագործեք A և D ստեղները, սլաքները կամ հպումը։","Իրեր և հազվադեպություն","Իրեր","Ընկերներով","Փորձել կրկին","Միացում","Ընկերոջ հրավիրում","Միացում առցանց…","Սենյակը հասանելի չէ։ Ստուգեք ձեր կապը և խնդրեք ընկերոջը բաց պահել խաղը։","PeerJS-ը հասանելի չէ։ Ստուգեք ձեր կապը և օգտագործեք ժամանակակից զննարկիչ։","Ձեր ընկերը խզել է կապը։","Կապը կորել է։ Ուղարկեք նոր հրավեր։","Սպասում ենք ընկերոջը…","Ամբողջ էկրանով","Մենակ","Լեզու","Պատահական լեզու","Որոնում","Քաշեք՝ տեղափոխելու համար","Խաղադաշտ","Դադար / Ձայն","Ձայն","Ընկերոջ մականունը","ԲՌՆԻՐ ԳԱՆՁԵՐԸ","2–16 նիշ","4–8 թվանշան"],
"ka": ["ზურმუხტის წვიმა","მეტი ზურმუხტი · თითოეული +20-ს იძლევა","ალმასების ყურე","მეტი ალმასი · თითოეული +10-ს იძლევა","ოქროს ზაფხული","თითოეული მონეტა +3-ს იძლევა","ჩრდილოეთის ციალი","საგნები 25%-ით უფრო ნელა ცვივა","ვარსკვლავიანი ღამე","მეტი ვარსკვლავი · თითოეული +20-ს იძლევა","s","მოვლენები","შემთხვევითი მოვლენა დაიწყება 25 წამში.","ბონუსი ყველასთვის 16 წამს გრძელდება.","მოვლენებს შორის ინტერვალი 25 წამია.","ჩემი პროფილი","ანგარიში","პარამეტრები","შედით Google-ით, რათა ყველა მოწყობილობაზე ერთი და იგივე მეტსახელი გამოიყენოთ.","შესვლა Google-ით","ხმის გამორთვა","ხმის ჩართვა","სახელი თამაშში","მეტსახელი","სახელი Google-ში","Google-ანგარიში","სახელის შეცვლა","გასვლა","არ არის მითითებული","არ არის მითითებული","პროფილის ჩატვირთვა…","პროფილის ჩატვირთვა ვერ მოხერხდა. შეამოწმეთ ინტერნეტკავშირი.","თავიდან ცდა","გასვლა","შემდეგი","შენახვა","ინახება…","როგორ მოგმართოთ?","თქვენი სახელი","აირჩიეთ ნებისმიერი სახელი თამაშისთვის.","შეიყვანეთ სახელი.","სახელის შეცვლა ვერ მოხერხდა. სცადეთ თავიდან.","უკან","თქვენი მეტსახელი","გამოიყენეთ 2–16 ინგლისური ან რუსული ასო, ციფრი ან სიმბოლო „_“. მეტსახელი მიბმული იქნება ამ ანგარიშზე.","გამოიყენეთ 2–16 ასო, ციფრი ან სიმბოლო „_“. ინტერვალების გარეშე.","მეტსახელი უკვე დაკავებულია. აირჩიეთ სხვა.","მეტსახელის შენახვა ვერ მოხერხდა. შეამოწმეთ ინტერნეტკავშირი.","საუკეთესო შედეგი —","რეკორდები","განახლება","პროფილი ამ მოწყობილობაზე.","გამოიყენეთ ერთი და იგივე Google-პროფილი ტელეფონსა და კომპიუტერზე.","PIN-კოდი მოქმედებს მხოლოდ ამ ბრაუზერში.","შესვლა PIN-კოდით","ანგარიშის შექმნა","Google-თან დაკავშირება…","ოფლაინ რეჟიმი","შეამოწმეთ Google-თან კავშირი.","შესვლა Google-ით","გსურთ მეტსახელისა და შედეგების გადატანა? თქვენი ადგილობრივი მონაცემები შენარჩუნდება. PIN-კოდი არ იგზავნება.","გადატანა","გადატანის გამოტოვება","შესვლა არ დასრულებულა","ნება დართეთ ამ თამაშს, გახსნას ამომხტარი ფანჯრები.","შეამოწმეთ ინტერნეტკავშირი ან ხელახლა აირჩიეთ ანგარიში.","გასვლა ვერ მოხერხდა. სცადეთ თავიდან.","მოთამაშე","სინქრონიზაცია…","შენახულია თქვენს Google-პროფილში","სინქრონიზაცია ვერ მოხერხდა. დააჭირეთ „განახლებას“.","შესვლა","PIN-კოდი","მხოლოდ ამ თამაშისა და ბრაუზერისთვის.","შექმნა","მეტსახელი უნდა შედგებოდეს 2–16 სიმბოლოსგან.","შეიყვანეთ 4–8 ციფრი.","ერთი წამით…","მეტსახელი დაკავებულია. შედით სისტემაში ან აირჩიეთ სხვა.","ამ ბრაუზერში პროფილი ვერ მოიძებნა.","არასწორი PIN-კოდი.","გამოიყენეთ HTTPS და დაუშვით საიტის მონაცემთა შენახვა.","მენიუ","თავიდან","🏆 რეკორდები","ბოლო თამაში","თამაში","თამაშები","თამაშები","წინ","ითამაშეთ და დაამყარეთ თქვენი პირველი რეკორდი!","ადგილი","მონეტები","დონე","დრო","გავლილი დონეები","მას შემდეგ","რეკორდები ინახება თამაშის დასრულებამდე.","ჩვეულებრივი","🪙 მონეტა","+1 მონეტა","იშვიათი","💣 ბომბი","−2 მონეტა, −1 სიცოცხლე","ძალიან იშვიათი","❄️ ყინულის მონეტა","5 წამით ანელებს მოძრაობას","ეპიკური","💰 ოქროს ტომარა","+3 მონეტა","ლეგენდარული","💎 ალმასი","+5 მონეტა","მითიური","❤️ გული","+1 სიცოცხლე","ღვთაებრივი","⭐ ვარსკვლავი","+10 მონეტა","ზეციური","🟢 ზურმუხტი","+15 მონეტა","ულტრა იშვიათი","💣 მეგა ბომბი","−10 მონეტა, −3 სიცოცხლე","დააჭირეთ, გადაათრიეთ, დააწკაპუნეთ ან გამოიყენეთ ← → ან A / D.","თითოეული მოთამაშე აკონტროლებს თავის მხარეს.","ნივთი","იშვიათობა","შანსი","ეფექტი","ნივთებისა და კალათების მოძრაობის სიჩქარე ყოველ წამს იზრდება.","რაუნდი მთავრდება, როდესაც სიცოცხლეები ამოიწურება.","AI-სთან","აირჩიეთ სირთულის დონე 1-დან 5-მდე.","1 — მარტივი, 5 — ძალიან რთული.","თქვენ თამაშობთ მარცხენა მხარეს • A / D, ისრები ან სენსორული მართვა.","ხელოვნური ინტელექტი • სირთულე","თამაშის დრო","შეუზღუდავი დრო — ათვლა იწყება ნულიდან.","უკუთვლა — რაუნდი მთავრდება 00:00-ზე.","ორივე რეჟიმში ყურადღება მიაქციეთ დარჩენილ სიცოცხლეებს.","∞ ულიმიტო","უკუთვლა","წუთები","წამები","შემდეგი","დაწყება","წუთები და წამები უნდა იყოს 0–59-ის ფარგლებში.","წამები უნდა იყოს მთელი რიცხვი 0-დან 59-მდე.","წუთები უნდა იყოს მთელი რიცხვი 0-დან 59-მდე.","საჭიროა მინიმუმ 1 წუთი","თქვენ","AI ·","მოთამაშე 1","მოთამაშე 2","წითელი","ნარინჯისფერი","ყვითელი","მწვანე","ცისფერი","ლურჯი","იისფერი","ვარდისფერი","ფირუზისფერი","ღია მწვანე","ალისფერი","ოქროსფერი","ყავისფერი","ნაცრისფერი","თეთრი","შავი","მოთამაშის ფერი","საკუთარი ფერი","ორი","შეიყვანეთ სახელები ან დატოვეთ ველები ცარიელი.","მარცხნივ · A / D","მარჯვნივ · ← / →","იმარჯვებს ის, ვისაც ყველაზე მეტი მონეტა აქვს.","დაწყება","გამოტოვება","პაუზა","შეგროვებული მონეტები —","დარჩენილი დრო","გასული დრო","გაგრძელება","პაუზა (E)","დონე","❄ 5 s","თამაშში გატარებული დრო","ფრე!","დრო ამოიწურა! 00:00","ხელახალი თამაში","თამაში დასრულდა","მონეტები —","• დონე","🏆 საუკეთესო შედეგები","დაიჭირე","განძი!","მოწვევები მიუწვდომელია. განაახლეთ თქვენი პროფილი.","მოწვევა","გეპატიჟებათ სათამაშოდ!","ვითამაშოთ ერთად?","თქვენი კალათა მარჯვნივ არის.","მიღება","უარყოფა","მეგობრებთან","ორივე მოთამაშე უნდა შევიდეს Google-ით და აირჩიოს მეტსახელი.","ინსტრუქცია ორი მოთამაშისთვის","თქვენი მეტსახელი —","შეიყვანეთ მეგობრის მეტსახელი. სთხოვეთ მას, გახსნას მთავარი მენიუ.","მოწვევა","გამოიყენეთ 2–16 სიმბოლო: ასოები, ციფრები ან ქვედა ხაზები.","ეს თქვენი მეტსახელია. შეიყვანეთ თქვენი მეგობრის მეტსახელი.","მოწვევის გაგზავნა…","გაუქმება","მოწვევის გაგზავნა ვერ მოხერხდა. შეამოწმეთ კავშირი.","ველოდები მომხმარებელს: @",". მოწვევის ვადა იწურება 90 წამში.","მოწვევა უარყოფილია","თქვენმა მეგობარმა უარი თქვა.","მოიწვიეთ სხვა","დრო ამოიწურა. სცადეთ თავიდან.","შეამოწმეთ მეტსახელი. შესაძლოა, მოწვევა უკვე გაგზავნილია და ელოდება პასუხს.","ერთ კომპიუტერზე","აირჩიეთ „ორი მოთამაშე“. მარცხენა მოთამაშე იყენებს A და D ღილაკებს, მარჯვენა — ← და → ისრებს. ტელეფონზე — გადაათრიეთ თითი თქვენს მხარეს.","სხვადასხვა მოწყობილობაზე","შედით Google-ით. აირჩიეთ „მეგობრებთან ერთად“, შეიყვანეთ მეტსახელი და დააჭირეთ „მოწვევას“. თქვენი მეგობარი იღებს მოწვევას მთავარ მენიუში. თქვენ თამაშობთ მარცხნივ, მეგობარი — მარჯვნივ. გამოიყენეთ ისრები, A და D ღილაკები ან სენსორული მართვა.","გამარჯვებული","— ის, ვისაც ყველაზე მეტი მონეტა აქვს, როდესაც დრო ამოიწურება ან რომელიმე მოთამაშეს სიცოცხლეები გაუთავდება. თამაშის დასაპაუზებლად დააჭირეთ E-ს.","წესები","დაიჭირე განძი და აარიდე თავი ბომბებს.","გამოიყენე A და D, ისრები ან სენსორული მართვა.","ნივთები და იშვიათობა","ნივთები","მეგობრებთან","სცადე თავიდან","დაკავშირება","მეგობრის მოწვევა","ონლაინ დაკავშირება…","ოთახი მიუწვდომელია. შეამოწმე კავშირი და სთხოვე მეგობარს, თამაში ღია დატოვოს.","PeerJS მიუწვდომელია. შეამოწმე კავშირი და გამოიყენე თანამედროვე ბრაუზერი.","შენი მეგობარი გაითიშა.","კავშირი გაწყდა. გააგზავნე ახალი მოწვევა.","მეგობარს ველოდები…","მთლიანი ეკრანი","ერთი","ენა","შემთხვევითი ენა","ძიება","გადასაადგილებლად გადაათრიე","სათამაშო მოედანი","პაუზა / ხმა","ხმა","მეგობრის მეტსახელი","დაიჭირე განძი!","2–16 სიმბოლო","4–8 ციფრი"],
"be": ["Смарагдавы дождж","Больш смарагдаў · +20 за кожны","Дыяментавая бухта","Больш дыяментаў · +10 за кожны","Залатое лета","Кожная манета дае +3","Паўночнае ззянне","Прадметы падаюць на 25% павольней","Зорная ноч","Больш зорак · +20 за кожную","с","Падзеі","Выпадковая падзея пачнецца праз 25 секунд.","Бонус дзейнічае 16 секунд для ўсіх.","Падзеі адбываюцца з інтэрвалам у 25 секунд.","Мой профіль","Акаўнт","Налады","Увайдзіце праз Google, каб выкарыстоўваць адзін нікнейм на ўсіх прыладах.","Увайсці праз Google","Выключыць гук","Уключыць гук","Імя ў гульні","Нікнейм","Імя ў Google","Акаўнт Google","Змяніць імя","Выйсці","Не пазначана","Не пазначана","Загрузка профілю…","Не ўдалося загрузіць профіль. Праверце падключэнне.","Паўтарыць","Выйсці","Далей","Захаваць","Захаванне…","Як да вас звяртацца?","Ваша імя","Выберыце любое імя для гульні.","Увядзіце імя.","Не ўдалося змяніць імя. Паспрабуйце яшчэ раз.","Назад","Ваш нікнейм","Выкарыстоўвайце 2–16 англійскіх ці рускіх літар, лічбаў або сімвал «_». Ваш нікнейм застаецца прывязаным да гэтага акаўнта.","Выкарыстоўвайце 2–16 літар, лічбаў або сімвал «_». Без прабелаў.","Нікнейм заняты. Выберыце іншы.","Не ўдалося захаваць нікнейм. Праверце падключэнне.","Лепшы вынік —","Рэкорды","Абнавіць","Профіль на гэтай прыладзе.","Выкарыстоўвайце адзін профіль Google на тэлефоне і камп'ютары.","PIN-код працуе толькі ў гэтым браўзеры.","Увайсці па PIN-кодзе","Стварыць акаўнт","Падключэнне да Google…","Аўтаномны рэжым","Праверце падключэнне да Google.","Уваход праз Google","Скапіраваць нікнейм і дасягненні? Ваша лакальная копія захаваецца. Ваш PIN-код нікуды не адпраўляецца.","Скапіраваць","Прапусціць перанос","Уваход не завершаны","Дазвольце ўсплывальныя вокны для гэтай гульні.","Праверце падключэнне або выберыце акаўнт яшчэ раз.","Не ўдалося выйсці з акаўнта. Паспрабуйце яшчэ раз.","Гулец","Сінхранізацыя…","Захавана ў вашым профілі Google","Памылка сінхранізацыі. Націсніце «Абнавіць».","Увайсці","PIN-код","Толькі для гэтай гульні і браўзера.","Стварыць","Нікнейм павінен складацца з 2–16 сімвалаў.","Увядзіце 4–8 лічбаў.","Пачакайце…","Нікнейм ужо заняты. Увайдзіце або абярыце іншы.","Профіль не знойдзены ў гэтым браўзеры.","Няправільны PIN-код.","Выкарыстоўвайце HTTPS і дазвольце сайту захоўваць даныя.","Меню","Гуляць зноў","🏆 Рэкорды","Апошняя гульня","гульня","гульні","гульняў","таму","Згуляйце, каб устанавіць свой першы рэкорд!","Месца","Манеты","Узровень","Калі","Пройдзеныя ўзроўні","з таго часу","Рэкорды захоўваюцца толькі да завяршэння гульні.","Звычайны","🪙 Манета","+1 манета","Незвычайны","💣 Бомба","−2 манеты, −1 жыццё","Рэдкі","❄️ Ледзяная манета","Запаволены рух на 5 с","Эпічны","💰 Мяшок золата","+3 манеты","Легендарны","💎 Алмаз","+5 манет","Міфічны","❤️ Сэрца","+1 жыццё","Боскі","⭐ Зорка","+10 манет","Нябесны","🟢 Ізумруд","+15 манет","Ультрарэдкі","💣 Мегабомба","−10 манет, −3 жыцці","Націскайце, перацягвайце, клікайце або выкарыстоўвайце клавішы ← → ці A / D.","Кожны гулец кіруе сваім бокам.","Прадмет","Рэдкасць","Верагоднасць","Эфект","Прадметы і кошыкі паскараюцца з кожнай секундай.","Раўнд завяршаецца, калі заканчваюцца жыцці.","Супраць ШІ","Абярыце ўзровень складанасці ад 1 да 5.","1 — лёгка, 5 — вельмі складана.","Вы гуляеце злева • A / D, стрэлкі або сэнсарны экран.","ШІ • Складанасць","Час гульні","Неабмежаваны час: адлік ідзе ад нуля.","Зваротны адлік: раўнд завяршаецца на 00:00.","Сачыце за колькасцю жыццяў у абодвух рэжымах.","∞ Без ліміту","Адлік","Хвіліны","Секунды","Далей","Пачаць","Хвіліны і секунды павінны быць у дыяпазоне 0–59.","Секунды павінны быць цэлым лікам ад 0 да 59.","Хвіліны павінны быць цэлым лікам ад 0 да 59.","Патрабуецца як мінімум 1 хвіліна","Вы","Штучны інтэлект ·","Гулец 1","Гулец 2","Чырвоны","Аранжавы","Жоўты","Зялёны","Блакітны","Сіні","Фіялетавы","Ружовы","Бірузовы","Салатавы","Малінавы","Залаты","Карычневы","Шэры","Белы","Чорны","Колер гульца","Свой колер","Удваіх","Увядзіце імёны або пакіньце палі пустымі.","Злева · A / D","Справа · ← / →","Перамагае той, хто сабраў больш манет.","Пачаць","Прапусціць","Паўза","Сабрана манет —","Засталося часу","Прайшло часу","Працягнуць","Паўза (E)","Узр.","❄ 5 с","Час гульні","Нічыя!","Час скончыўся! 00:00","Згуляць яшчэ раз","Гульня скончана","Манеты —","• Узровень","🏆 Лепшыя вынікі","ЛАВІ","СКАРБЫ!","Запрашэнні недаступныя. Абнавіце свой профіль.","Запрашэнне","запрашае вас згуляць!","Згуляем разам?","Ваш кошык знаходзіцца справа.","Прыняць","Адхіліць","З сябрамі","Абодва гульцы павінны ўвайсці праз Google і выбраць нікнейм.","Гульня ўдваіх: інструкцыя","Ваш нікнейм —","Увядзіце нікнейм сябра. Папрасіце яго адкрыць галоўнае меню.","Запрасіць","Выкарыстоўвайце ад 2 да 16 літар, лічбаў або сімвалаў падкрэслівання.","Гэта ваш нікнейм. Увядзіце нікнейм сябра.","Адпраўка запрашэння…","Адмена","Не ўдалося адправіць запрашэнне. Праверце падключэнне.","Чаканне @",". Запрашэнне дзейнічае 90 секунд.","Запрашэнне адхілена","Ваш сябар адхіліў запрашэнне.","Запрасіць кагосьці іншага","Час выйшаў. Паспрабуйце яшчэ раз.","Праверце нікнейм. Магчыма, запрашэнне ўжо адпраўлена і чакае прыняцця.","На адным камп'ютары","Выберыце рэжым для двух гульцоў. Гулец злева выкарыстоўвае клавішы A і D, гулец справа — ← і →. На тэлефоне — перацягвайце пальцам на сваім баку экрана.","На розных прыладах","Увайдзіце праз Google. Выберыце «З сябрамі», увядзіце нікнейм і націсніце «Запрасіць». Ваш сябар павінен прыняць запрашэнне ў галоўным меню. Вы гуляеце злева, ваш сябар — справа. Выкарыстоўвайце стрэлкі, клавішы A і D або сэнсарнае кіраванне.","Пераможца","— той, у каго больш манет, калі скончыцца час або жыцці ў аднаго з гульцоў. Націсніце E, каб паставіць гульню на паўзу.","Як гуляць","Лавіце скарбы і ўхіляйцеся ад бомбаў.","Выкарыстоўвайце клавішы A і D, стрэлкі або сэнсарнае кіраванне.","Прадметы і рэдкасць","Прадметы","З сябрамі","Паспрабаваць яшчэ раз","Падключэнне","Запрашэнне сябра","Падключэнне анлайн…","Пакой недаступны. Праверце злучэнне і папрасіце сябра не закрываць гульню.","PeerJS недаступны. Праверце злучэнне і выкарыстоўвайце сучасны браўзер.","Ваш сябар адключыўся.","Злучэнне страчана. Адпраўце новае запрашэнне.","Чаканне сябра…","Поўнаэкранны рэжым","Адзін","Мова","Выпадковая мова","Пошук","Перацягвайце для перамяшчэння","Гульнявое поле","Паўза / Гук","Гук","Нікнейм сябра","ЛАВІ СКАРБЫ!","2–16 сімвалаў","4–8 лічбаў"],
"pl": ["Szmaragdowy deszcz","Więcej szmaragdów · +20 za każdy","Diamentowa zatoka","Więcej diamentów · +10 za każdy","Złote lato","Każda moneta daje +3","Zorza polarna","Elementy spadają o 25% wolniej","Gwieździsta noc","Więcej gwiazd · +20 za każdą","s","Wydarzenia","Losowe wydarzenie rozpocznie się za 25 sekund.","Bonus trwa 16 sekund dla wszystkich.","Wydarzenia występują w odstępach 25-sekundowych.","Mój profil","Konto","Ustawienia","Zaloguj się przez Google, aby używać jednego pseudonimu na wszystkich urządzeniach.","Zaloguj się przez Google","Wycisz","Włącz dźwięk","Nazwa w grze","Pseudonim","Nazwa z Google","Konto Google","Zmień nazwę","Wyloguj się","Nie podano","Nie podano","Wczytywanie profilu…","Nie udało się wczytać profilu. Sprawdź połączenie.","Ponów próbę","Wyloguj się","Dalej","Zapisz","Zapisywanie…","Jak mamy się do Ciebie zwracać?","Twoje imię","Wybierz dowolną nazwę do gry.","Wpisz nazwę.","Nie udało się zmienić nazwy. Spróbuj ponownie.","Wstecz","Twój pseudonim","Użyj 2–16 znaków: liter (angielskich lub rosyjskich), cyfr lub znaku „_”. Pseudonim jest przypisany do tego konta.","Użyj 2–16 znaków: liter, cyfr lub znaku „_”. Bez spacji.","Pseudonim jest już zajęty. Wybierz inny.","Nie udało się zapisać pseudonimu. Sprawdź połączenie.","Najlepszy wynik —","Rekordy","Odśwież","Profil na tym urządzeniu.","Używaj jednego profilu Google na telefonie i komputerze.","Kod PIN działa tylko w tej przeglądarce.","Zaloguj się za pomocą kodu PIN","Utwórz konto","Łączenie z Google…","Offline","Sprawdź połączenie z Google.","Logowanie przez Google","Skopiować pseudonim i rekordy? Lokalna kopia pozostanie na urządzeniu. Kod PIN nigdy nie jest przesyłany.","Kopiuj","Pomiń przenoszenie","Logowanie nieukończone","Zezwól na wyskakujące okienka w tej grze.","Sprawdź połączenie lub wybierz ponownie swoje konto.","Wylogowanie nie powiodło się. Spróbuj ponownie.","Gracz","Synchronizacja…","Zapisano w profilu Google","Synchronizacja nie powiodła się. Stuknij „Odśwież”.","Zaloguj się","Kod PIN","Tylko dla tej gry i przeglądarki.","Utwórz","Pseudonim musi mieć od 2 do 16 znaków.","Wprowadź 4–8 cyfr.","Chwileczkę…","Pseudonim jest już zajęty. Zaloguj się lub wybierz inny.","Nie znaleziono profilu w tej przeglądarce.","Niepoprawny kod PIN.","Użyj HTTPS i zezwól na przechowywanie danych przez witrynę.","Menu","Zagraj ponownie","🏆 Rekordy","Ostatnia gra","gra","gry","gry","temu","Zagraj, aby ustanowić swój pierwszy rekord!","Ranking","Monety","Poziom","Kiedy","Ukończone poziomy","od tego czasu","Rekordy są zapisywane tylko do momentu zamknięcia gry.","Powszechny","🪙 Moneta","+1 moneta","Nietypowy","💣 Bomba","−2 monety, −1 życie","Rzadki","❄️ Lodowa moneta","Spowolnienie ruchu na 5 s","Epicki","💰 Worek złota","+3 monety","Legendarny","💎 Diament","+5 monet","Mityczny","❤️ Serce","+1 życie","Boski","⭐ Gwiazda","+10 monet","Niebiański","🟢 Szmaragd","+15 monet","Ultra rzadki","💣 Mega bomba","−10 monet, −3 życia","Dotknij, przeciągnij, kliknij lub użyj klawiszy ← → albo A / D.","Każdy gracz steruje swoją stroną.","Przedmiot","Rzadkość","Szansa","Efekt","Przedmioty i koszyki przyspieszają z każdą sekundą.","Runda kończy się, gdy skończą się życia.","Przeciw AI","Wybierz poziom trudności od 1 do 5.","1 — łatwy, 5 — bardzo trudny.","Grasz po lewej stronie • A / D, strzałki lub ekran dotykowy.","AI • Poziom trudności","Czas gry","Czas nieograniczony – licznik rośnie od zera.","Odliczanie kończy rundę w momencie osiągnięcia 00:00.","W obu trybach uważaj na liczbę żyć.","∞ Bez limitu","Odliczanie","Minuty","Sekundy","Dalej","Start","Minuty i sekundy muszą mieścić się w zakresie 0–59.","Sekundy muszą być liczbą całkowitą z przedziału 0–59.","Minuty muszą być liczbą całkowitą z przedziału 0–59.","Wymagana jest co najmniej 1 minuta","Ty","AI ·","Gracz 1","Gracz 2","Czerwony","Pomarańczowy","Żółty","Zielony","Błękitny","Niebieski","Fioletowy","Różowy","Turkusowy","Limonkowy","Karmazynowy","Złoty","Brązowy","Szary","Biały","Czarny","Kolor gracza","Własny kolor","We dwoje","Wpisz imiona lub pozostaw pola puste.","Lewa strona · A / D","Prawa strona · ← / →","Wygrywa osoba z największą liczbą monet.","Start","Pomiń","Pauza","Zebrane monety —","Pozostały czas","Czas gry","Wznów","Pauza (E)","Poziom","❄ 5 s","Czas rozgrywki","Remis!","Koniec czasu! 00:00","Rewanż","Koniec gry","Monety —","• Poziom","🏆 Najlepsze wyniki","ŁAP","SKARBY!","Zaproszenia niedostępne. Odśwież swój profil.","Zaproszenie","zaprasza cię do gry!","Grasz ze mną?","Twój koszyk znajduje się po prawej stronie.","Akceptuj","Odrzuć","Ze znajomymi","Obaj gracze muszą zalogować się przez Google i wybrać swój pseudonim.","Instrukcja dla dwóch graczy","Twój pseudonim —","Wpisz pseudonim znajomego. Poproś go o otwarcie menu głównego.","Zaproś","Użyj od 2 do 16 znaków: liter, cyfr lub podkreślników.","To twój pseudonim. Wpisz pseudonim znajomego.","Wysyłanie zaproszenia…","Anuluj","Wysłanie zaproszenia nie powiodło się. Sprawdź połączenie.","Oczekiwanie na @",". Zaproszenie wygasa za 90 sekund.","Zaproszenie odrzucone","Znajomy odrzucił zaproszenie.","Zaproś kogoś innego","Upłynął czas. Spróbuj ponownie.","Sprawdź pseudonim. Być może zaproszenie jest już w toku.","Na jednym komputerze","Wybierz tryb dla dwóch graczy. Gracz po lewej używa klawiszy A i D, a gracz po prawej – strzałek ← i →. Na telefonie przesuwaj palcem po swojej stronie ekranu.","Na osobnych urządzeniach","Zaloguj się przez Google. Wybierz opcję gry ze znajomymi, wpisz pseudonim i naciśnij „Zaproś”. Znajomy akceptuje zaproszenie w menu głównym. Ty grasz po lewej stronie, znajomy – po prawej. Używaj strzałek, klawiszy A i D lub ekranu dotykowego.","Zwycięzca","— osoba, która zdobędzie najwięcej monet, zanim skończy się czas lub wyczerpią się życia jednego z graczy. Naciśnij E, aby wstrzymać grę.","Jak grać","Łap skarby i unikaj bomb.","Używaj klawiszy A i D, strzałek lub ekranu dotykowego.","Przedmioty i ich rzadkość","Przedmioty","Ze znajomymi","Spróbuj ponownie","Łączenie","Zapraszanie znajomego","Łączenie online…","Pokój niedostępny. Sprawdź połączenie i poproś znajomego, aby nie zamykał gry.","Usługa PeerJS niedostępna. Sprawdź połączenie i użyj nowoczesnej przeglądarki.","Znajomy rozłączył się.","Połączenie przerwane. Wyślij nowe zaproszenie.","Oczekiwanie na znajomego…","Pełny ekran","Solo","Język","Losowy język","Szukaj","Przeciągnij, aby przesunąć","Pole gry","Pauza / Dźwięk","Dźwięk","Pseudonim znajomego","ŁAP SKARBY!","2–16 znaków","4–8 cyfr"],
"nl": ["Smaragdregen","Meer smaragden · +20 per stuk","Diamantbaai","Meer diamanten · +10 per stuk","Gouden zomer","Elke munt levert +3 op","Noorderlicht","Items vallen 25% langzamer","Sterrennacht","Meer sterren · +20 per stuk","s","Evenementen","Een willekeurig evenement begint over 25 seconden.","De bonus duurt 16 seconden voor iedereen.","Er zit 25 seconden tussen evenementen.","Mijn profiel","Account","Instellingen","Log in met Google om op alle apparaten dezelfde bijnaam te gebruiken.","Inloggen met Google","Dempen","Geluid aan","Naam in het spel","Bijnaam","Google-naam","Google-account","Naam wijzigen","Uitloggen","Niet opgegeven","Niet opgegeven","Profiel laden…","Kon profiel niet laden. Controleer je verbinding.","Opnieuw proberen","Uitloggen","Volgende","Opslaan","Bezig met opslaan…","Hoe mogen we je noemen?","Jouw naam","Kies een naam voor het spel.","Voer een naam in.","Kon naam niet wijzigen. Probeer het opnieuw.","Terug","Jouw bijnaam","Gebruik 2–16 Engelse of Russische letters, cijfers of _. Je bijnaam blijft gekoppeld aan dit account.","Gebruik 2–16 letters, cijfers of _. Geen spaties.","Bijnaam is al in gebruik. Kies een andere.","Kon bijnaam niet opslaan. Controleer je verbinding.","Beste score —","Records","Vernieuwen","Profiel op dit apparaat.","Gebruik hetzelfde Google-profiel op je telefoon en computer.","De pincode werkt alleen in deze browser.","Inloggen met pincode","Account aanmaken","Verbinden met Google…","Offline","Controleer je verbinding met Google.","Inloggen via Google","Bijnaam en records kopiëren? Je lokale kopie blijft behouden. Je pincode wordt nooit verstuurd.","Kopiëren","Overdracht overslaan","Inloggen niet voltooid","Sta pop-ups toe voor dit spel.","Controleer je verbinding of selecteer opnieuw je account.","Uitloggen mislukt. Probeer het opnieuw.","Speler","Synchroniseren…","Opgeslagen in je Google-profiel","Synchronisatie mislukt. Tik op Vernieuwen.","Inloggen","Pincode","Alleen voor dit spel en deze browser.","Aanmaken","Bijnaam moet 2–16 tekens lang zijn.","Voer 4–8 cijfers in.","Even geduld…","Bijnaam is al in gebruik. Log in of kies een andere.","Profiel niet gevonden in deze browser.","Onjuiste pincode.","Gebruik HTTPS en sta opslag door de site toe.","Menu","Opnieuw","🏆 Records","Laatste spel","spel","spellen","spellen","geleden","Speel om je eerste record te vestigen!","Rang","Munten","Level","Wanneer","Levels voltooid","sindsdien","Records blijven staan ​​tot het spel wordt afgesloten.","Algemeen","🪙 Munt","+1 munt","Ongebruikelijk","💣 Bom","−2 munten, −1 leven","Zeldzaam","❄️ IJsmunt","Vertraging (slow motion) gedurende 5 sec.","Episch","💰 Zak met goud","+3 munten","Legendarisch","💎 Diamant","+5 munten","Mythisch","❤️ Hart","+1 leven","Goddelijk","⭐ Ster","+10 munten","Hemels","🟢 Smaragd","+15 munten","Ultra-zeldzaam","💣 Mega-bom","−10 munten, −3 levens","Tik, sleep, klik of gebruik ← → of A / D.","Elke speler bestuurt zijn eigen kant.","Item","Zeldzaamheid","Kans","Effect","Items en manden gaan elke seconde sneller.","De ronde eindigt wanneer je geen levens meer hebt.","Tegen AI","Kies een moeilijkheidsgraad van 1 tot 5.","1 — makkelijk, 5 — erg moeilijk.","Jij speelt aan de linkerkant • A / D, pijltjestoetsen of aanraakscherm.","AI • Moeilijkheidsgraad","Speeltijd","Onbeperkte tijd: de teller loopt op vanaf nul.","Aftellen: de ronde eindigt bij 00:00.","Let op je levens in beide spelmodi.","∞ Onbeperkt","Aftellen","Minuten","Seconden","Volgende","Start","Minuten en seconden moeten tussen 0–59 liggen.","Seconden moeten een geheel getal van 0 tot 59 zijn.","Minuten moeten een geheel getal van 0 tot 59 zijn.","Minimaal 1 minuut vereist","Jij","AI ·","Speler 1","Speler 2","Rood","Oranje","Geel","Groen","Hemelsblauw","Blauw","Paars","Roze","Turkoois","Limoengroen","Karmozijnrood","Goud","Bruin","Grijs","Wit","Zwart","Spelerskleur","Aangepaste kleur","Samen","Voer namen in of laat de velden leeg.","Links · A / D","Rechts · ← / →","De meeste munten winnen.","Start","Overslaan","Pauze","Verzamelde munten —","Resterende tijd","Verstreken tijd","Verder","Pauze (E)","Level","❄ 5 s","Speeltijd","Gelijkspel!","Tijd om! 00:00","Opnieuw spelen","Game over","Munten —","• Level","🏆 Beste scores","VANG","SCHATTEN!","Uitnodigingen niet beschikbaar. Vernieuw je profiel.","Uitnodiging","nodigt je uit om te spelen!","Samen spelen?","Jouw mandje staat aan de rechterkant.","Accepteren","Afwijzen","Met vrienden","Beide spelers moeten inloggen met Google en een bijnaam kiezen.","Gids voor twee spelers","Jouw bijnaam —","Voer de bijnaam van je vriend(in) in. Vraag hem of haar om het hoofdmenu te openen.","Uitnodigen","Gebruik 2–16 letters, cijfers of underscores.","Dat is jouw eigen bijnaam. Voer de bijnaam van je vriend(in) in.","Uitnodiging versturen…","Annuleren","Uitnodiging mislukt. Controleer je verbinding.","Wachten op @",". Uitnodiging verloopt over 90 seconden.","Uitnodiging afgewezen","Je vriend(in) heeft de uitnodiging afgewezen.","Iemand anders uitnodigen","Time-out. Probeer het opnieuw.","Controleer de bijnaam. Mogelijk is er al een uitnodiging in afwachting.","Op één computer","Kies 'Twee spelers'. De speler links gebruikt A en D, de speler rechts gebruikt ← en →. Op een telefoon sleep je aan je eigen kant.","Op verschillende apparaten","Log in met Google. Kies 'Met vrienden', voer een bijnaam in en tik op 'Uitnodigen'. Je vriend(in) accepteert de uitnodiging in het hoofdmenu. Jij speelt aan de linkerkant, je vriend(in) aan de rechterkant. Gebruik de pijltjestoetsen, A en D, of het touchscreen.","Winnaar","— degene met de meeste munten wanneer de tijd om is of wanneer de levens van een van de spelers op zijn. Druk op E om te pauzeren.","Spelregels","Vang schatten en ontwijk bommen.","Gebruik A en D, de pijltjestoetsen of het touchscreen.","Voorwerpen en zeldzaamheid","Voorwerpen","Met vrienden","Opnieuw proberen","Verbinden","Een vriend uitnodigen","Online verbinden…","Ruimte niet beschikbaar. Controleer je verbinding en vraag je vriend om het spel open te laten staan.","PeerJS niet beschikbaar. Controleer je verbinding en gebruik een moderne browser.","Je vriend heeft de verbinding verbroken.","Verbinding verbroken. Verstuur een nieuwe uitnodiging.","Wachten op vriend…","Volledig scherm","Solo","Taal","Willekeurige taal","Zoeken","Verslepen om te verplaatsen","Speelveld","Pauze / Geluid","Geluid","Bijnaam van vriend","VANG SCHATTEN!","2–16 tekens","4–8 cijfers"],
"sv": ["Smaragdregn","Fler smaragder · +20 styck","Diamantbukt","Fler diamanter · +10 styck","Gyllene sommar","Varje mynt ger +3","Norrsken","Föremål faller 25 % långsammare","Stjärnklar natt","Fler stjärnor · +20 styck","s","Händelser","En slumpmässig händelse startar om 25 sekunder.","Bonusen varar i 16 sekunder för alla.","Det är 25 sekunder mellan händelserna.","Min profil","Konto","Inställningar","Logga in med Google för att använda samma smeknamn på alla enheter.","Logga in med Google","Ljud av","Ljud på","Namn i spelet","Smeknamn","Google-namn","Google-konto","Ändra namn","Logga ut","Ej angivet","Ej angivet","Laddar profil…","Kunde inte ladda profilen. Kontrollera din anslutning.","Försök igen","Logga ut","Nästa","Spara","Sparar…","Vad ska vi kalla dig?","Ditt namn","Välj valfritt namn för spelet.","Ange ett namn.","Kunde inte ändra namn. Försök igen.","Tillbaka","Ditt smeknamn","Använd 2–16 engelska eller ryska bokstäver, siffror eller _. Ditt smeknamn är kopplat till detta konto.","Använd 2–16 bokstäver, siffror eller _. Inga mellanslag.","Smeknamnet är upptaget. Välj ett annat.","Kunde inte spara smeknamnet. Kontrollera din anslutning.","Bästa resultat —","Rekord","Uppdatera","Profil på denna enhet.","Använd samma Google-profil på både telefon och dator.","PIN-koden fungerar endast i denna webbläsare.","Logga in med PIN-kod","Skapa konto","Ansluter till Google…","Offline","Kontrollera din anslutning till Google.","Inloggning med Google","Vill du kopiera smeknamn och statistik? Din lokala kopia finns kvar. Din PIN-kod skickas aldrig.","Kopiera","Hoppa över överföring","Inloggningen slutfördes inte","Tillåt popup-fönster för detta spel.","Kontrollera din anslutning eller välj ditt konto igen.","Utloggningen misslyckades. Försök igen.","Spelare","Synkroniserar…","Sparat i din Google-profil","Synkroniseringen misslyckades. Tryck på Uppdatera.","Logga in","PIN-kod","Endast för detta spel och denna webbläsare.","Skapa","Smeknamnet måste vara 2–16 tecken långt.","Ange 4–8 siffror.","Ett ögonblick…","Smeknamnet är upptaget. Logga in eller välj ett annat.","Profilen hittades inte i denna webbläsare.","Felaktig PIN-kod.","Använd HTTPS och tillåt lagring för webbplatsen.","Meny","Spela igen","🏆 Rekord","Senaste spelet","spel","spel","spel","sedan","Spela för att sätta ditt första rekord!","Placering","Mynt","Nivå","När","Klarade nivåer","sedan dess","Rekord gäller tills spelet avslutas.","Vanlig","🪙 Mynt","+1 mynt","Ovanlig","💣 Bomb","−2 mynt, −1 liv","Sällsynt","❄️ Ismynt","Slowmotion i 5 s","Episk","💰 Guldsäck","+3 mynt","Legendarisk","💎 Diamant","+5 mynt","Mytisk","❤️ Hjärta","+1 liv","Gudomlig","⭐ Stjärna","+10 mynt","Himmelsk","🟢 Smaragd","+15 mynt","Ultrasällsynt","💣 Megabomb","−10 mynt, −3 liv","Tryck, dra, klicka eller använd ← → eller A / D.","Varje spelare styr sin egen sida.","Föremål","Sällsynthet","Sannolikhet","Effekt","Föremål och korgar rör sig snabbare för varje sekund.","Omgången avslutas när liven tar slut.","Mot AI","Välj svårighetsgrad från 1 till 5.","1 — lätt, 5 — mycket svår.","Du spelar på vänster sida • A / D, piltangenter eller pekskärm.","AI • Svårighetsgrad","Speltid","Obegränsad tid räknas uppåt från noll.","Nedräkning avslutar omgången vid 00:00.","Håll koll på dina liv i båda lägena.","∞ Obegränsat","Nedräkning","Minuter","Sekunder","Nästa","Starta","Minuter och sekunder måste vara 0–59.","Sekunder måste vara ett heltal från 0 till 59.","Minuter måste vara ett heltal från 0 till 59.","Minst 1 minut krävs","Du","AI ·","Spelare 1","Spelare 2","Röd","Orange","Gul","Grön","Himmelsblå","Blå","Lila","Rosa","Turkos","Limegrön","Karmosinröd","Guld","Brun","Grå","Vit","Svart","Spelarfärg","Anpassad färg","Två spelare","Ange namn eller lämna fälten tomma.","Vänster · A / D","Höger · ← / →","Den med flest mynt vinner.","Starta","Hoppa över","Paus","Insamlade mynt —","Återstående tid","Förfluten tid","Fortsätt","Paus (E)","Nivå","❄ 5 s","Speltid","Oavgjort!","Tiden är ute! 00:00","Spela igen","Spelet är slut","Mynt —","• Nivå","🏆 Bästa resultat","FÅNGA","SKATTER!","Inbjudningar är inte tillgängliga. Uppdatera din profil.","Inbjudan","har bjudit in dig att spela!","Spela tillsammans?","Din korg finns till höger.","Acceptera","Avböj","Med vänner","Båda spelarna måste logga in med Google och välja ett smeknamn.","Guide för två spelare","Ditt smeknamn —","Ange din väns smeknamn. Be vännen att öppna huvudmenyn.","Bjud in","Använd 2–16 bokstäver, siffror eller understreck.","Det där är ditt smeknamn. Ange din väns smeknamn istället.","Skickar inbjudan…","Avbryt","Inbjudan misslyckades. Kontrollera din anslutning.","Väntar på @",". Inbjudan går ut om 90 sekunder.","Inbjudan avböjd","Din vän avböjde.","Bjud in någon annan","Tiden gick ut. Försök igen.","Kontrollera smeknamnet. Det kan redan finnas en väntande inbjudan.","På en dator","Välj \"Två spelare\". Den till vänster använder A och D, den till höger använder ← och →. På en telefon drar du på din egen sida.","På olika enheter","Logga in med Google. Välj \"Med vänner\", ange ett smeknamn och tryck på \"Bjud in\". Din vän accepterar inbjudan i huvudmenyn. Du spelar till vänster, din vän till höger. Använd piltangenterna, A och D, eller pekskärmen.","Vinnare","— den som har flest mynt när tiden tar slut eller när någon av spelarnas liv tar slut. Tryck på E för att pausa.","Spelregler","Fånga skatter och undvik bomber.","Använd A och D, piltangenterna eller pekskärm.","Föremål och sällsynthet","Föremål","Med vänner","Försök igen","Ansluter","Bjud in en vän","Ansluter online…","Rummet är inte tillgängligt. Kontrollera din anslutning och be din vän att hålla spelet öppet.","PeerJS är inte tillgängligt. Kontrollera din anslutning och använd en modern webbläsare.","Din vän har kopplat från.","Anslutningen bröts. Skicka en ny inbjudan.","Väntar på vän…","Helskärm","En spelare","Språk","Slumpmässigt språk","Sök","Dra för att flytta","Spelyta","Paus / Ljud","Ljud","Vännens smeknamn","FÅNGA SKATTER!","2–16 tecken","4–8 siffror"],
"no": ["Smaragdregn","Flere smaragder · +20 hver","Diamantbukt","Flere diamanter · +10 hver","Gyllen sommer","Hver mynt gir +3","Nordlys","Gjenstander faller 25 % langsommere","Stjerneklar natt","Flere stjerner · +20 hver","s","Hendelser","En tilfeldig hendelse starter om 25 sekunder.","Bonusen varer i 16 sekunder for alle.","Det er 25 sekunder mellom hver hendelse.","Min profil","Konto","Innstillinger","Logg på med Google for å bruke samme kallenavn på alle enheter.","Logg på med Google","Demp","Slå på lyd","Navn i spillet","Kallenavn","Google-navn","Google-konto","Endre navn","Logg ut","Ikke oppgitt","Ikke oppgitt","Laster inn profil…","Kunne ikke laste inn profil. Sjekk tilkoblingen din.","Prøv igjen","Logg ut","Neste","Lagre","Lagrer…","Hva skal vi kalle deg?","Navnet ditt","Velg et navn til spillet.","Skriv inn et navn.","Kunne ikke endre navn. Prøv igjen.","Tilbake","Kallenavnet ditt","Bruk 2–16 engelske eller russiske bokstaver, tall eller _. Kallenavnet ditt følger denne kontoen.","Bruk 2–16 bokstaver, tall eller _. Ingen mellomrom.","Kallenavnet er opptatt. Velg et annet.","Kunne ikke lagre kallenavn. Sjekk tilkoblingen din.","Beste poengsum —","Rekorder","Oppdater","Profil på denne enheten.","Bruk samme Google-profil på telefonen og datamaskinen din.","PIN-koden fungerer bare i denne nettleseren.","Logg på med PIN-kode","Opprett konto","Kobler til Google…","Frakoblet","Sjekk tilkoblingen din til Google.","Google-pålogging","Vil du kopiere kallenavn og rekorder? Den lokale kopien din blir værende. PIN-koden din blir aldri sendt.","Kopier","Hopp over overføring","Påloggingen ble ikke fullført","Tillat popopp-vinduer for dette spillet.","Sjekk tilkoblingen din, eller velg kontoen din på nytt.","Kunne ikke logge ut. Prøv igjen.","Spiller","Synkroniserer…","Lagret i Google-profilen din","Synkronisering mislyktes. Trykk på Oppdater.","Logg på","PIN-kode","Kun for dette spillet og denne nettleseren.","Opprett","Kallenavnet må være på 2–16 tegn.","Skriv inn 4–8 siffer.","Et øyeblikk…","Kallenavnet er opptatt. Logg inn eller velg et annet.","Fant ingen profil i denne nettleseren.","Feil PIN-kode.","Bruk HTTPS og tillat lagring av nettstedsdata.","Meny","Spill igjen","🏆 Rekorder","Siste spill","spill","spill","spill","siden","Spill for å sette din første rekord!","Rangering","Mynter","Nivå","Når","Nivåer fullført","siden den gang","Rekorder varer frem til spillet avsluttes.","Vanlig","🪙 Mynt","+1 mynt","Uvanlig","💣 Bombe","−2 mynter, −1 liv","Sjelden","❄️ Ismynt","Sakte film i 5 sek.","Episk","💰 Gullsekk","+3 mynter","Legendarisk","💎 Diamant","+5 mynter","Mytisk","❤️ Hjerte","+1 liv","Guddommelig","⭐ Stjerne","+10 mynter","Himmelsk","🟢 Smaragd","+15 mynter","Ultrasjelden","💣 Megabombe","−10 mynter, −3 liv","Trykk, dra, klikk eller bruk ← → eller A / D.","Hver spiller styrer sin egen side.","Gjenstand","Sjeldenhet","Sjanse","Effekt","Gjenstander og kurver øker farten hvert sekund.","Runden avsluttes når du går tom for liv.","Mot KI","Velg vanskelighetsgrad fra 1 til 5.","1 – lett, 5 – svært vanskelig.","Du spiller på venstre side • A / D, piltaster eller berøring.","AI • Vanskelighetsgrad","Spilletid","Ubegrenset tid – teller oppover fra null.","Nedtelling – runden avsluttes ved 00:00.","Hold øye med antall liv i begge moduser.","∞ Ubegrenset","Nedtelling","Minutter","Sekunder","Neste","Start","Minutter og sekunder må være mellom 0 og 59.","Sekunder må være et heltall fra 0 til 59.","Minutter må være et heltall fra 0 til 59.","Må være minst 1 minutt","Du","AI ·","Spiller 1","Spiller 2","Rød","Oransje","Gul","Grønn","Lyseblå","Blå","Lilla","Rosa","Turkis","Limegrønn","Karmosinrød","Gull","Brun","Grå","Hvit","Svart","Spillerfarge","Egendefinert farge","To spillere","Skriv inn navn, eller la feltene stå tomme.","Venstre · A / D","Høyre · ← / →","Flest mynter vinner.","Start","Hopp over","Pause","Innsamlede mynter —","Gjenstående tid","Medgått tid","Fortsett","Pause (E)","Nivå","❄ 5 s","Spilletid","Uavgjort!","Tiden er ute! 00:00","Spill på nytt","Spillet er slutt","Mynter —","• Nivå","🏆 Beste resultater","FANG","SKATTER!","Invitasjoner er ikke tilgjengelige. Oppdater profilen din.","Invitasjon","inviterte deg til å spille!","Spille sammen?","Kurven din er til høyre.","Godta","Avslå","Med venner","Begge spillere må logge inn med Google og velge et kallenavn.","Guide for to spillere","Ditt kallenavn —","Skriv inn vennens kallenavn. Be vennen din om å åpne hovedmenyen.","Inviter","Bruk 2–16 bokstaver, tall eller understreker.","Dette er ditt kallenavn. Skriv inn vennens kallenavn i stedet.","Sender invitasjon…","Avbryt","Kunne ikke sende invitasjon. Sjekk tilkoblingen din.","Venter på @",". Invitasjonen utløper om 90 sekunder.","Invitasjon avslått","Vennen din takket nei.","Inviter noen andre","Tiden gikk ut. Prøv igjen.","Sjekk kallenavnet. Det kan hende det allerede finnes en ventende invitasjon.","På én datamaskin","Velg «To spillere». Spilleren til venstre bruker A og D, spilleren til høyre bruker ← og →. På en telefon: dra på din side av skjermen.","På hver sin enhet","Logg inn med Google. Velg «Med venner», skriv inn et kallenavn og trykk på «Inviter». Vennen din godtar invitasjonen i hovedmenyen. Du spiller til venstre, vennen din til høyre. Bruk piltastene, A og D, eller berøringsskjermen.","Vinner","— den som har flest mynter når tiden er ute, eller når en av spillerne går tom for liv. Trykk på E for å sette spillet på pause.","Spilleregler","Fang skatter og unngå bomber.","Bruk A og D, piltastene eller berøring.","Gjenstander og sjeldenhet","Gjenstander","Med venner","Prøv igjen","Kobler til","Inviter en venn","Kobler til på nettet …","Rommet er utilgjengelig. Sjekk forbindelsen din, og be vennen din om å holde spillet åpent.","PeerJS er utilgjengelig. Sjekk forbindelsen din, og bruk en moderne nettleser.","Vennen din koblet fra.","Forbindelsen brutt. Send en ny invitasjon.","Venter på venn …","Fullskjerm","Alene","Språk","Tilfeldig språk","Søk","Dra for å flytte","Spillefelt","Pause / Lyd","Lyd","Vennens kallenavn","FANG SKATTER!","2–16 tegn","4–8 siffer"],
"fi": ["Smaragdisade","Lisää smaragdeja · +20 kpl","Timanttilahti","Lisää timantteja · +10 kpl","Kultainen kesä","Jokainen kolikko antaa +3","Revontulet","Esineet putoavat 25 % hitaammin","Tähtikirkas yö","Lisää tähtiä · +20 kpl","s","Tapahtumat","Satunnainen tapahtuma alkaa 25 sekunnin kuluttua.","Bonus kestää kaikilla 16 sekuntia.","Tapahtumien väli on 25 sekuntia.","Oma profiili","Tili","Asetukset","Kirjaudu sisään Googlella, niin voit käyttää samaa nimimerkkiä kaikilla laitteilla.","Kirjaudu sisään Googlella","Mykistä","Poista mykistys","Nimi pelissä","Nimimerkki","Google-nimi","Google-tili","Vaihda nimi","Kirjaudu ulos","Ei määritetty","Ei määritetty","Ladataan profiilia…","Profiilia ei voitu ladata. Tarkista verkkoyhteytesi.","Yritä uudelleen","Kirjaudu ulos","Seuraava","Tallenna","Tallennetaan…","Mikä nimesi on?","Nimesi","Valitse peliin mikä tahansa nimi.","Syötä nimi.","Nimen vaihtaminen epäonnistui. Yritä uudelleen.","Takaisin","Nimimerkkisi","Käytä 2–16 merkkiä (englanninkielisiä tai venäläisiä kirjaimia, numeroita tai alaviivoja). Nimimerkki on sidottu tähän tiliin.","Käytä 2–16 merkkiä (kirjaimia, numeroita tai alaviivoja). Ei välilyöntejä.","Nimimerkki on jo käytössä. Valitse toinen.","Nimimerkin tallentaminen epäonnistui. Tarkista verkkoyhteytesi.","Paras tulos —","Ennätykset","Päivitä","Profiili tällä laitteella.","Käytä samaa Google-profiilia puhelimellasi ja tietokoneellasi.","PIN-koodi toimii vain tässä selaimessa.","Kirjaudu sisään PIN-koodilla","Luo tili","Yhdistetään Googleen…","Ei yhteyttä","Tarkista yhteys Googleen.","Kirjautuminen Googlella","Kopioidaanko nimimerkki ja ennätykset? Paikallinen kopio säilyy. PIN-koodiasi ei koskaan lähetetä.","Kopioi","Ohita siirto","Kirjautuminen kesken","Salli ponnahdusikkunat tätä peliä varten.","Tarkista verkkoyhteytesi tai valitse tilisi uudelleen.","Uloskirjautuminen epäonnistui. Yritä uudelleen.","Pelaaja","Synkronoidaan…","Tallennettu Google-profiiliisi","Synkronointi epäonnistui. Napauta Päivitä.","Kirjaudu sisään","PIN-koodi","Vain tätä peliä ja selainta varten.","Luo","Nimimerkin on oltava 2–16 merkkiä pitkä.","Syötä 4–8 numeroa.","Hetkinen…","Nimimerkki on jo käytössä. Kirjaudu sisään tai valitse toinen.","Profiilia ei löytynyt tästä selaimesta.","Virheellinen PIN-koodi.","Käytä HTTPS-yhteyttä ja salli sivuston tallennustila.","Valikko","Uudestaan","🏆 Ennätykset","Viimeisin peli","peli","peliä","peliä","sitten","Pelaa ja tee ensimmäinen ennätyksesi!","Sijoitus","Kolikot","Taso","Milloin","Läpäistyt tasot","sen jälkeen","Ennätykset säilyvät, kunnes peli suljetaan.","Yleinen","🪙 Kolikko","+1 kolikko","Epätavallinen","💣 Pommi","−2 kolikkoa, −1 elämä","Harvinainen","❄️ Jääkolikko","Hidastus 5 sekunnin ajaksi","Eeppinen","💰 Kultapussi","+3 kolikkoa","Legendaarinen","💎 Timantti","+5 kolikkoa","Myyttinen","❤️ Sydän","+1 elämä","Jumalainen","⭐ Tähti","+10 kolikkoa","Taivaallinen","🟢 Smaragdi","+15 kolikkoa","Erittäin harvinainen","💣 Megapommi","−10 kolikkoa, −3 elämää","Napauta, vedä, klikkaa tai käytä ← → -näppäimiä tai A / D-näppäimiä.","Kumpikin pelaaja hallitsee omaa puoltaan.","Esine","Harvinaisuus","Todennäköisyys","Vaikutus","Esineet ja korit nopeutuvat joka sekunti.","Kierros päättyy, kun elämät loppuvat.","Tekoäly","Valitse vaikeustaso väliltä 1–5.","1 — helppo, 5 — erittäin vaikea.","Pelaat vasemmalla puolella • A / D, nuolinäppäimet tai kosketusnäyttö.","Tekoäly • Vaikeustaso","Peliaika","Rajoittamaton aika laskee nollasta ylöspäin.","Ajastin päättää kierroksen kohdassa 00:00.","Pidä silmällä elämiäsi molemmissa pelimuodoissa.","∞ Rajaton","Ajastin","Minuutit","Sekunnit","Seuraava","Aloita","Minuuttien ja sekuntien on oltava välillä 0–59.","Sekuntien on oltava kokonaisluku väliltä 0–59.","Minuuttien on oltava kokonaisluku väliltä 0–59.","Vaaditaan vähintään 1 minuutti","Sinä","Tekoäly ·","Pelaaja 1","Pelaaja 2","Punainen","Oranssi","Keltainen","Vihreä","Taivaansininen","Sininen","Violetti","Vaaleanpunainen","Turkoosi","Limenvihreä","Karmiininpunainen","Kultainen","Ruskea","Harmaa","Valkoinen","Musta","Pelaajan väri","Mukautettu väri","Kaksin","Syötä nimet tai jätä kentät tyhjiksi.","Vasemmalla · A / D","Oikealla · ← / →","Eniten kolikoita kerännyt voittaa.","Aloita","Ohita","Tauko","Kerätyt kolikot —","Aikaa jäljellä","Kulunut aika","Jatka","Tauko (E)","Taso","❄ 5 s","Peliaika","Tasapeli!","Aika loppui! 00:00","Uusintaottelu","Peli päättyi","Kolikot —","• Taso","🏆 Parhaat tulokset","NAPPAA","AARTEET!","Kutsut eivät ole käytettävissä. Päivitä profiilisi.","Kutsu","kutsui sinut pelaamaan!","Pelataanko yhdessä?","Korisi on oikealla puolella.","Hyväksy","Hylkää","Kavereiden kanssa","Molempien pelaajien on kirjauduttava sisään Google-tilillä ja valittava nimimerkki.","Ohjeet kahden pelaajan peliin","Nimimerkkisi —","Syötä ystäväsi nimimerkki. Pyydä häntä avaamaan päävalikko.","Kutsu","Käytä 2–16 kirjainta, numeroa tai alaviivaa.","Tuo on oma nimimerkkisi. Syötä sen sijaan ystäväsi nimimerkki.","Lähetetään kutsua…","Peruuta","Kutsun lähettäminen epäonnistui. Tarkista verkkoyhteytesi.","Odotetaan käyttäjää @",". Kutsu vanhenee 90 sekunnissa.","Kutsu hylätty","Ystäväsi hylkäsi kutsun.","Kutsu joku muu","Aika loppui. Yritä uudelleen.","Tarkista nimimerkki. Kutsu saattaa olla jo vireillä.","Samalla tietokoneella","Valitse ”Kaksi pelaajaa”. Vasemmalla puolella käytetään näppäimiä A ja D, oikealla puolella nuolinäppäimiä ← ja →. Puhelimella voit ohjata vetämällä sormella omalla puolellasi.","Eri laitteilla","Kirjaudu sisään Google-tilillä. Valitse ”Ystävien kanssa”, syötä nimimerkki ja napauta ”Kutsu”. Ystäväsi hyväksyy kutsun päävalikosta. Sinä pelaat vasemmalla ja ystäväsi oikealla. Käytä nuolinäppäimiä, A- ja D-näppäimiä tai kosketusnäyttöä.","Voittaja","— se, jolla on eniten kolikoita, kun aika loppuu tai jommaltakummalta pelaajalta loppuvat elämät. Paina E-näppäintä keskeyttääksesi pelin.","Ohjeet","Kerää aarteita ja väistele pommeja.","Käytä A- ja D-näppäimiä, nuolinäppäimiä tai kosketusnäyttöä.","Esineet ja harvinaisuus","Esineet","Kavereiden kanssa","Yritä uudelleen","Yhdistetään","Kutsutaan kaveria","Yhdistetään verkkoon…","Huone ei ole käytettävissä. Tarkista yhteytesi ja pyydä kaveriasi pitämään peli auki.","PeerJS ei ole käytettävissä. Tarkista yhteytesi ja käytä nykyaikaista selainta.","Yhteys kaveriin katkesi.","Yhteys katkesi. Lähetä uusi kutsu.","Odotetaan kaveria…","Koko näyttö","Yksin","Kieli","Satunnainen kieli","Haku","Liikuta vetämällä","Pelikenttä","Tauko / Ääni","Ääni","Kaverin nimimerkki","NAPPAA AARTEET!","2–16 merkkiä","4–8 numeroa"],
"da": ["Smaragdregn","Flere smaragder · +20 hver","Diamantbugt","Flere diamanter · +10 hver","Gylden sommer","Hver mønt giver +3","Nordlys","Genstande falder 25 % langsommere","Stjerneklar nat","Flere stjerner · +20 hver","s","Begivenheder","En tilfældig begivenhed starter om 25 sekunder.","Bonussen varer i 16 sekunder for alle.","Der er 25 sekunder mellem begivenhederne.","Min profil","Konto","Indstillinger","Log ind med Google for at bruge det samme kaldenavn på alle enheder.","Log ind med Google","Slå lyd fra","Slå lyd til","Navn i spillet","Kaldenavn","Google-navn","Google-konto","Skift navn","Log ud","Ikke angivet","Ikke angivet","Indlæser profil…","Kunne ikke indlæse profil. Tjek din forbindelse.","Prøv igen","Log ud","Næste","Gem","Gemmer…","Hvad skal vi kalde dig?","Dit navn","Vælg et navn til spillet.","Indtast et navn.","Kunne ikke ændre navn. Prøv igen.","Tilbage","Dit kaldenavn","Brug 2–16 engelske eller russiske bogstaver, tal eller _. Dit kaldenavn er knyttet til denne konto.","Brug 2–16 bogstaver, tal eller _. Ingen mellemrum.","Kaldenavnet er optaget. Vælg et andet.","Kunne ikke gemme kaldenavn. Tjek din forbindelse.","Bedste resultat —","Rekorder","Opdater","Profil på denne enhed.","Brug den samme Google-profil på din telefon og computer.","PIN-koden virker kun i denne browser.","Log ind med PIN-kode","Opret konto","Opretter forbindelse til Google…","Offline","Tjek din forbindelse til Google.","Google-login","Vil du kopiere kaldenavn og rekorder? Din lokale kopi bliver bevaret. Din PIN-kode bliver aldrig sendt.","Kopiér","Spring over overførsel","Login ikke fuldført","Tillad pop op-vinduer for dette spil.","Tjek din forbindelse, eller vælg din konto igen.","Kunne ikke logge ud. Prøv igen.","Spiller","Synkroniserer…","Gemt på din Google-profil","Synkronisering mislykkedes. Tryk på Opdater.","Log ind","PIN-kode","Kun til dette spil og denne browser.","Opret","Kaldenavnet skal være på 2–16 tegn.","Indtast 4–8 cifre.","Et øjeblik…","Kaldenavnet er optaget. Log ind, eller vælg et andet.","Profilen blev ikke fundet i denne browser.","Forkert PIN-kode.","Brug HTTPS, og tillad lagring af data fra siden.","Menu","Spil igen","🏆 Rekorder","Seneste spil","spil","spil","spil","siden","Spil for at sætte din første rekord!","Rang","Mønter","Niveau","Hvornår","Niveauer gennemført","siden da","Rekorder gælder, indtil spillet lukkes.","Almindelig","🪙 Mønt","+1 mønt","Ualmindelig","💣 Bombe","−2 mønter, −1 liv","Sjælden","❄️ Ismønt","Slowmotion i 5 sek.","Episk","💰 Guldsæk","+3 mønter","Legendarisk","💎 Diamant","+5 mønter","Mytisk","❤️ Hjerte","+1 liv","Guddommelig","⭐ Stjerne","+10 mønter","Himmelsk","🟢 Smaragd","+15 mønter","Ultrasjælden","💣 Megabombe","−10 mønter, −3 liv","Tryk, træk, klik eller brug ← → eller A / D.","Hver spiller styrer sin egen side.","Genstand","Sjældenhed","Sandsynlighed","Effekt","Genstande og kurve bevæger sig hurtigere for hvert sekund.","Runden slutter, når der ikke er flere liv tilbage.","Mod AI","Vælg en sværhedsgrad fra 1 til 5.","1 — let, 5 — meget svær.","Du spiller til venstre • A / D, piletaster eller touch.","AI • Sværhedsgrad","Spilletid","Ubegrænset tid tæller op fra nul.","Nedtælling afslutter runden ved 00:00.","Hold øje med dine liv i begge spiltilstande.","∞ Ubegrænset","Nedtælling","Minutter","Sekunder","Næste","Start","Minutter og sekunder skal være mellem 0 og 59.","Sekunder skal være et heltal fra 0 til 59.","Minutter skal være et heltal fra 0 til 59.","Kræver mindst 1 minut","Dig","AI ·","Spiller 1","Spiller 2","Rød","Orange","Gul","Grøn","Lyseblå","Blå","Lilla","Lyserød","Turkis","Limegrøn","Karmesinrød","Guld","Brun","Grå","Hvid","Sort","Spillerfarve","Brugerdefineret farve","To spillere","Indtast navne, eller lad felterne stå tomme.","Venstre · A / D","Højre · ← / →","Flest mønter vinder.","Start","Spring over","Pause","Indsamlede mønter —","Tid tilbage","Forløbet tid","Fortsæt","Pause (E)","Niv.","❄ 5 s","Spilletid","Uafgjort!","Tiden er gået! 00:00","Spil igen","Spillet er slut","Mønter —","• Niveau","🏆 Bedste resultater","FANG","SKATTE!","Invitationer er ikke tilgængelige. Opdater din profil.","Invitation","har inviteret dig til at spille!","Vil I spille sammen?","Din kurv er til højre.","Acceptér","Afvis","Med venner","Begge spillere skal logge ind med Google og vælge et kaldenavn.","Guide til to spillere","Dit kaldenavn —","Indtast din vens kaldenavn. Bed vennen om at åbne hovedmenuen.","Invitér","Brug 2–16 bogstaver, tal eller understregninger.","Det er dit eget kaldenavn. Indtast i stedet din vens kaldenavn.","Sender invitation…","Annullér","Invitationen mislykkedes. Tjek din forbindelse.","Venter på @",". Invitationen udløber om 90 sekunder.","Invitation afvist","Din ven afviste invitationen.","Invitér en anden","Tiden løb ud. Prøv igen.","Tjek kaldenavnet. Der kan allerede være en afventende invitation.","På én computer","Vælg \"To spillere\". Spilleren til venstre bruger A og D, spilleren til højre bruger ← og →. På en telefon trækker du på din egen side.","På hver sin enhed","Log ind med Google. Vælg \"Med venner\", indtast et kaldenavn, og tryk på \"Invitér\". Din ven accepterer invitationen i hovedmenuen. Du spiller til venstre, din ven til højre. Brug piletasterne, A og D, eller touchskærmen.","Vinder","— den, der har flest mønter, når tiden løber ud, eller når en af ​​spillerne løber tør for liv. Tryk på E for at sætte spillet på pause.","Sådan spiller du","Fang skatte, og undvig bomber.","Brug A og D, piletasterne eller touch.","Genstande og sjældenhed","Genstande","Med venner","Prøv igen","Opretter forbindelse","Inviter en ven","Opretter forbindelse online…","Rummet er ikke tilgængeligt. Tjek din forbindelse, og bed din ven om at holde spillet åbent.","PeerJS er ikke tilgængeligt. Tjek din forbindelse, og brug en moderne browser.","Din ven har afbrudt forbindelsen.","Forbindelsen er afbrudt. Send en ny invitation.","Venter på ven…","Fuldskærm","Alene","Sprog","Tilfældigt sprog","Søg","Træk for at flytte","Spillefelt","Pause / Lyd","Lyd","Vennens kaldenavn","FANG SKATTE!","2–16 tegn","4–8 cifre"],
"el": ["Σμαραγδένια βροχή","Περισσότερα σμαράγδια · +20 το καθένα","Κόλπος με διαμάντια","Περισσότερα διαμάντια · +10 το καθένα","Χρυσό καλοκαίρι","Κάθε νόμισμα δίνει +3","Βόρειο Σέλας","Τα αντικείμενα πέφτουν 25% πιο αργά","Έναστρη νύχτα","Περισσότερα αστέρια · +20 το καθένα","s","Εκδηλώσεις","Ένα τυχαίο γεγονός ξεκινά σε 25 δευτερόλεπτα.","Το μπόνους διαρκεί 16 δευτερόλεπτα για όλους.","Τα γεγονότα απέχουν μεταξύ τους 25 δευτερόλεπτα.","Το προφίλ μου","Λογαριασμός","Ρυθμίσεις","Συνδεθείτε με Google για να χρησιμοποιείτε το ίδιο ψευδώνυμο σε όλες τις συσκευές.","Σύνδεση με Google","Σίγαση","Κατάργηση σίγασης","Όνομα στο παιχνίδι","Ψευδώνυμο","Όνομα Google","Λογαριασμός Google","Αλλαγή ονόματος","Αποσύνδεση","Δεν παρέχεται","Δεν παρέχεται","Φόρτωση προφίλ…","Δεν ήταν δυνατή η φόρτωση του προφίλ. Ελέγξτε τη σύνδεσή σας.","Επανάληψη","Αποσύνδεση","Επόμενο","Αποθήκευση","Αποθήκευση…","Πώς να σας αποκαλούμε;","Το όνομά σας","Επιλέξτε όποιο όνομα θέλετε για το παιχνίδι.","Εισαγάγετε ένα όνομα.","Δεν ήταν δυνατή η αλλαγή ονόματος. Προσπαθήστε ξανά.","Πίσω","Το ψευδώνυμό σας","Χρησιμοποιήστε 2–16 λατινικούς ή ρωσικούς χαρακτήρες, ψηφία ή _. Το ψευδώνυμό σας παραμένει συνδεδεμένο με αυτόν τον λογαριασμό.","Χρησιμοποιήστε 2–16 χαρακτήρες, ψηφία ή _. Χωρίς κενά.","Το ψευδώνυμο χρησιμοποιείται ήδη. Επιλέξτε άλλο.","Δεν ήταν δυνατή η αποθήκευση του ψευδωνύμου. Ελέγξτε τη σύνδεσή σας.","Καλύτερη επίδοση —","Ρεκόρ","Ανανέωση","Προφίλ σε αυτήν τη συσκευή.","Χρησιμοποιήστε το ίδιο προφίλ Google στο τηλέφωνο και τον υπολογιστή σας.","Το PIN λειτουργεί μόνο σε αυτό το πρόγραμμα περιήγησης.","Σύνδεση με PIN","Δημιουργία λογαριασμού","Σύνδεση με Google…","Εκτός σύνδεσης","Ελέγξτε τη σύνδεσή σας με το Google.","Σύνδεση με Google","Αντιγραφή ψευδωνύμου και επιδόσεων; Το τοπικό σας αντίγραφο παραμένει. Το PIN σας δεν αποστέλλεται ποτέ.","Αντιγραφή","Παράλειψη μεταφοράς","Η σύνδεση δεν ολοκληρώθηκε","Επιτρέψτε τα αναδυόμενα παράθυρα για αυτό το παιχνίδι.","Ελέγξτε τη σύνδεσή σας ή επιλέξτε ξανά τον λογαριασμό σας.","Η αποσύνδεση απέτυχε. Προσπαθήστε ξανά.","Παίκτης","Συγχρονισμός…","Αποθηκεύτηκε στο προφίλ Google σας","Ο συγχρονισμός απέτυχε. Πατήστε «Ανανέωση».","Σύνδεση","PIN","Μόνο για αυτό το παιχνίδι και το πρόγραμμα περιήγησης.","Δημιουργία","Το ψευδώνυμο πρέπει να έχει 2–16 χαρακτήρες.","Εισαγάγετε 4–8 ψηφία.","Μια στιγμή…","Το ψευδώνυμο χρησιμοποιείται ήδη. Συνδεθείτε ή επιλέξτε άλλο.","Το προφίλ δεν βρέθηκε σε αυτό το πρόγραμμα περιήγησης.","Λανθασμένο PIN.","Χρησιμοποιήστε HTTPS και επιτρέψτε την αποθήκευση δεδομένων από τον ιστότοπο.","Μενού","Ξανά","🏆 Ρεκόρ","Τελευταίο παιχνίδι","παιχνίδι","παιχνίδια","παιχνίδια","πριν","Παίξτε για να θέσετε το πρώτο σας ρεκόρ!","Κατάταξη","Νομίσματα","Επίπεδο","Πότε","Επίπεδα που ολοκληρώθηκαν","από τότε","Τα ρεκόρ διατηρούνται μέχρι να κλείσει το παιχνίδι.","Κοινό","🪙 Νόμισμα","+1 νόμισμα","Ασυνήθιστο","💣 Βόμβα","−2 νομίσματα, −1 ζωή","Σπάνιο","❄️ Παγωμένο νόμισμα","Αργή κίνηση για 5 δευτ.","Επικό","💰 Σάκος με χρυσό","+3 νομίσματα","Θρυλικό","💎 Διαμάντι","+5 νομίσματα","Μυθικό","❤️ Καρδιά","+1 ζωή","Θεϊκό","⭐ Αστέρι","+10 νομίσματα","Ουράνιο","🟢 Σμαράγδι","+15 νομίσματα","Εξαιρετικά σπάνιο","💣 Μεγα-βόμβα","−10 νομίσματα, −3 ζωές","Πατήστε, σύρετε, κάντε κλικ ή χρησιμοποιήστε τα βέλη ← → ή τα πλήκτρα A / D.","Κάθε παίκτης ελέγχει τη δική του πλευρά.","Αντικείμενο","Σπανιότητα","Πιθανότητα","Επίδραση","Τα αντικείμενα και τα καλάθια επιταχύνονται κάθε δευτερόλεπτο.","Ο γύρος τελειώνει όταν εξαντληθούν οι ζωές.","Με AI","Επιλέξτε επίπεδο δυσκολίας από το 1 έως το 5.","1 — εύκολο, 5 — πολύ δύσκολο.","Παίζετε στην αριστερή πλευρά • A / D, βέλη ή αφή.","Τεχνητή Νοημοσύνη (AI) • Δυσκολία","Διάρκεια παιχνιδιού","Απεριόριστος χρόνος: ο χρόνος μετράει από το μηδέν και πάνω.","Αντίστροφη μέτρηση: ο γύρος τελειώνει στο 00:00.","Προσέχετε τις ζωές σας και στις δύο λειτουργίες.","∞ Χωρίς όριο","Αντίστροφη μέτρηση","Λεπτά","Δευτερόλεπτα","Επόμενο","Έναρξη","Τα λεπτά και τα δευτερόλεπτα πρέπει να είναι από 0 έως 59.","Τα δευτερόλεπτα πρέπει να είναι ακέραιος αριθμός από 0 έως 59.","Τα λεπτά πρέπει να είναι ακέραιος αριθμός από 0 έως 59.","Απαιτείται τουλάχιστον 1 λεπτό","Εσείς","AI ·","Παίκτης 1","Παίκτης 2","Κόκκινο","Πορτοκαλί","Κίτρινο","Πράσινο","Γαλάζιο","Μπλε","Μοβ","Ροζ","Τυρκουάζ","Λαχανί","Βυσσινί","Χρυσαφί","Καφέ","Γκρι","Λευκό","Μαύρο","Χρώμα παίκτη","Προσαρμοσμένο χρώμα","Δύο παίκτες","Εισαγάγετε ονόματα ή αφήστε τα πεδία κενά.","Αριστερά · A / D","Δεξιά · ← / →","Νικητής είναι όποιος συγκεντρώσει τα περισσότερα νομίσματα.","Έναρξη","Παράλειψη","Παύση","Συλλεχθέντα νομίσματα —","Χρόνος που απομένει","Χρόνος που πέρασε","Συνέχεια","Παύση (E)","Επίπ.","❄ 5 s","Χρόνος παιχνιδιού","Ισοπαλία!","Ο χρόνος έληξε! 00:00","Επαναληπτικός","Τέλος παιχνιδιού","Νομίσματα —","• Επίπεδο","🏆 Καλύτερες επιδόσεις","ΠΙΑΣΕ","ΘΗΣΑΥΡΟΥΣ!","Οι προσκλήσεις δεν είναι διαθέσιμες. Ανανεώστε το προφίλ σας.","Πρόσκληση","σας προσκάλεσε να παίξετε!","Θέλετε να παίξετε μαζί;","Το καλάθι σας βρίσκεται στα δεξιά.","Αποδοχή","Απόρριψη","Με φίλους","Και οι δύο παίκτες πρέπει να συνδεθούν μέσω Google και να επιλέξουν ένα ψευδώνυμο.","Οδηγός για δύο παίκτες","Το ψευδώνυμό σας —","Εισαγάγετε το ψευδώνυμο του φίλου σας. Ζητήστε του να ανοίξει το κεντρικό μενού.","Πρόσκληση","Χρησιμοποιήστε 2–16 γράμματα, ψηφία ή κάτω παύλες.","Αυτό είναι το δικό σας ψευδώνυμο. Εισαγάγετε το ψευδώνυμο του φίλου σας.","Αποστολή πρόσκλησης…","Ακύρωση","Η αποστολή της πρόσκλησης απέτυχε. Ελέγξτε τη σύνδεσή σας.","Αναμονή για τον/την @",". Η πρόσκληση λήγει σε 90 δευτερόλεπτα.","Η πρόσκληση απορρίφθηκε","Ο φίλος σας απέρριψε την πρόσκληση.","Προσκαλέστε κάποιον άλλον","Έληξε ο χρόνος. Προσπαθήστε ξανά.","Ελέγξτε το ψευδώνυμο. Ίσως υπάρχει ήδη μια εκκρεμής πρόσκληση.","Σε έναν υπολογιστή","Επιλέξτε «Δύο παίκτες». Ο παίκτης στα αριστερά χρησιμοποιεί τα πλήκτρα A και D, ενώ ο παίκτης στα δεξιά τα βέλη ← και →. Σε κινητό, σύρετε στην πλευρά σας.","Σε διαφορετικές συσκευές","Συνδεθείτε μέσω Google. Επιλέξτε «Με φίλους», εισαγάγετε ένα ψευδώνυμο και πατήστε «Πρόσκληση». Ο φίλος σας αποδέχεται την πρόσκληση από το κεντρικό μενού. Εσείς παίζετε στα αριστερά και ο φίλος σας στα δεξιά. Χρησιμοποιήστε τα βέλη, τα πλήκτρα A και D ή την αφή.","Νικητής","— όποιος έχει τα περισσότερα νομίσματα όταν τελειώσει ο χρόνος ή όταν εξαντληθούν οι ζωές κάποιου παίκτη. Πατήστε E για παύση.","Οδηγίες","Μάζεψε θησαυρούς και απόφυγε τις βόμβες.","Χρησιμοποίησε τα πλήκτρα A και D, τα βέλη ή την αφή.","Αντικείμενα και σπανιότητα","Αντικείμενα","Με φίλους","Προσπάθησε ξανά","Σύνδεση","Πρόσκληση φίλου","Σύνδεση στο διαδίκτυο…","Το δωμάτιο δεν είναι διαθέσιμο. Έλεγξε τη σύνδεσή σου και ζήτα από τον φίλο σου να κρατήσει το παιχνίδι ανοιχτό.","Το PeerJS δεν είναι διαθέσιμο. Έλεγξε τη σύνδεσή σου και χρησιμοποίησε ένα σύγχρονο πρόγραμμα περιήγησης.","Ο φίλος σου αποσυνδέθηκε.","Η σύνδεση χάθηκε. Στείλε νέα πρόσκληση.","Αναμονή για τον φίλο…","Πλήρης οθόνη","Μόνος","Γλώσσα","Τυχαία γλώσσα","Αναζήτηση","Σύρε για μετακίνηση","Πεδίο παιχνιδιού","Παύση / Ήχος","Ήχος","Ψευδώνυμο φίλου","ΠΙΑΣΕ ΘΗΣΑΥΡΟΥΣ!","2–16 χαρακτήρες","4–8 ψηφία"],
"cs": ["Smaragdový déšť","Více smaragdů · +20 za každý","Diamantová zátoka","Více diamantů · +10 za každý","Zlaté léto","Každá mince přidá +3","Polární záře","Předměty padají o 25 % pomaleji","Hvězdná noc","Více hvězd · +20 za každou","s","Události","Náhodná událost začne za 25 sekund.","Bonus trvá pro všechny 16 sekund.","Mezi událostmi je prodleva 25 sekund.","Můj profil","Účet","Nastavení","Přihlaste se přes Google a používejte stejnou přezdívku na všech zařízeních.","Přihlásit se přes Google","Ztlumit","Zrušit ztlumení","Jméno ve hře","Přezdívka","Jméno na Google","Účet Google","Změnit jméno","Odhlásit se","Neuvedeno","Neuvedeno","Načítání profilu…","Profil se nepodařilo načíst. Zkontrolujte připojení.","Zkusit znovu","Odhlásit se","Další","Uložit","Ukládání…","Jak vám máme říkat?","Vaše jméno","Zvolte si pro hru libovolné jméno.","Zadejte jméno.","Jméno se nepodařilo změnit. Zkuste to znovu.","Zpět","Vaše přezdívka","Použijte 2–16 znaků (anglická nebo ruská písmena, číslice nebo podtržítko). Přezdívka zůstane přiřazena k tomuto účtu.","Použijte 2–16 znaků (písmena, číslice nebo podtržítko). Bez mezer.","Přezdívka je již obsazená. Zvolte jinou.","Přezdívku se nepodařilo uložit. Zkontrolujte připojení.","Nejlepší skóre —","Rekordy","Obnovit","Profil na tomto zařízení.","Používejte jeden profil Google v telefonu i v počítači.","PIN funguje pouze v tomto prohlížeči.","Přihlásit se pomocí PINu","Vytvořit účet","Připojování ke službě Google…","Offline","Zkontrolujte připojení ke službě Google.","Přihlášení přes Google","Zkopírovat přezdívku a záznamy? Vaše místní kopie zůstane zachována. PIN se nikam neodesílá.","Kopírovat","Přeskočit přenos","Přihlášení nedokončeno","Povolte pro tuto hru vyskakovací okna.","Zkontrolujte připojení nebo znovu vyberte svůj účet.","Odhlášení se nezdařilo. Zkuste to znovu.","Hráč","Synchronizace…","Uloženo do vašeho profilu Google","Synchronizace selhala. Klepněte na Obnovit.","Přihlásit se","PIN","Pouze pro tuto hru a prohlížeč.","Vytvořit","Přezdívka musí mít 2–16 znaků.","Zadejte 4–8 číslic.","Okamžik…","Přezdívka je již obsazená. Přihlaste se, nebo zvolte jinou.","Profil v tomto prohlížeči nebyl nalezen.","Nesprávný PIN.","Použijte HTTPS a povolte ukládání dat webem.","Menu","Hrát znovu","🏆 Rekordy","Poslední hra","hra","hry","her","před","Zahrajte si a stanovte svůj první rekord!","Pořadí","Mince","Úroveň","Kdy","Prošlé úrovně","od té doby","Rekordy platí pouze do ukončení hry.","Běžný","🪙 Mince","+1 mince","Neobvyklý","💣 Bomba","−2 mince, −1 život","Vzácný","❄️ Ledová mince","Zpomalený pohyb na 5 s","Epický","💰 Vak se zlatem","+3 mince","Legendární","💎 Diamant","+5 mincí","Mýtický","❤️ Srdce","+1 život","Božský","⭐ Hvězda","+10 mincí","Nebeský","🟢 Smaragd","+15 mincí","Ultra vzácný","💣 Mega bomba","−10 mincí, −3 životy","Klepněte, přetáhněte, klikněte nebo použijte ← → či A / D.","Každý hráč ovládá svou vlastní stranu.","Předmět","Vzácnost","Šance","Účinek","Předměty a koše zrychlují každou sekundu.","Kolo končí, když dojdou životy.","Proti AI","Zvolte obtížnost od 1 do 5.","1 — snadná, 5 — velmi těžká.","Hrajete na levé straně • A / D, šipky nebo dotyk.","AI • Obtížnost","Herní čas","Neomezený čas – počítá se od nuly.","Odpočítávání – kolo končí v čase 00:00.","V obou režimech si hlídejte životy.","∞ Bez limitu","Odpočet","Minuty","Sekundy","Další","Start","Minuty a sekundy musí být v rozmezí 0–59.","Sekundy musí být celé číslo od 0 do 59.","Minuty musí být celé číslo od 0 do 59.","Je vyžadována alespoň 1 minuta","Vy","AI ·","Hráč 1","Hráč 2","Červená","Oranžová","Žlutá","Zelená","Světle modrá","Modrá","Fialová","Růžová","Tyrkysová","Limetková","Karmínová","Zlatá","Hnědá","Šedá","Bílá","Černá","Barva hráče","Vlastní barva","Ve dvou","Zadejte jména, nebo nechte pole prázdná.","Vlevo · A / D","Vpravo · ← / →","Vyhrává ten, kdo nasbírá nejvíce mincí.","Start","Přeskočit","Pauza","Nasbírané mince —","Zbývající čas","Uplynulý čas","Pokračovat","Pauza (E)","Úr.","❄ 5 s","Doba hraní","Remíza!","Čas vypršel! 00:00","Odvetná hra","Konec hry","Mince —","• Úroveň","🏆 Nejlepší skóre","CHYTEJ","POKLADY!","Pozvánky nejsou k dispozici. Obnovte svůj profil.","Pozvánka","vás zve ke hře!","Zahrajete si spolu?","Váš košík je vpravo.","Přijmout","Odmítnout","S přáteli","Oba hráči se musí přihlásit přes Google a zvolit si přezdívku.","Návod pro dva hráče","Vaše přezdívka —","Zadejte přezdívku svého kamaráda. Požádejte ho, aby otevřel hlavní menu.","Pozvat","Použijte 2–16 písmen, číslic nebo podtržítek.","To je vaše přezdívka. Zadejte přezdívku svého kamaráda.","Odesílání pozvánky…","Zrušit","Pozvánku se nepodařilo odeslat. Zkontrolujte připojení.","Čekání na @",". Platnost pozvánky vyprší za 90 sekund.","Pozvánka odmítnuta","Váš kamarád pozvánku odmítl.","Pozvat někoho jiného","Čas vypršel. Zkuste to znovu.","Zkontrolujte přezdívku. Možná už čeká jiná pozvánka.","Na jednom počítači","Zvolte režim pro dva hráče. Hráč vlevo používá klávesy A a D, hráč vpravo šipky ← a →. Na telefonu přejíždějte prstem na své straně obrazovky.","Na různých zařízeních","Přihlaste se přes Google. Zvolte možnost „S přáteli“, zadejte přezdívku a klepněte na „Pozvat“. Váš kamarád pozvánku přijme v hlavním menu. Vy hrajete vlevo, kamarád vpravo. Použijte šipky, klávesy A a D nebo dotykové ovládání.","Vítěz","— ten, kdo má nejvíce mincí v okamžiku, kdy vyprší čas nebo jednomu z hráčů dojdou životy. Stisknutím klávesy E hru pozastavíte.","Jak hrát","Chytej poklady a vyhýbej se bombám.","Použij klávesy A a D, šipky nebo dotykové ovládání.","Předměty a vzácnost","Předměty","S přáteli","Zkusit znovu","Připojování","Pozvání přítele","Připojování online…","Místnost není k dispozici. Zkontroluj své připojení a požádej přítele, aby nechal hru otevřenou.","Služba PeerJS není dostupná. Zkontroluj své připojení a použij moderní prohlížeč.","Tvůj přítel se odpojil.","Spojení ztraceno. Odešli novou pozvánku.","Čekání na přítele…","Celá obrazovka","Sám","Jazyk","Náhodný jazyk","Hledat","Přetažením přesuň","Herní plocha","Pauza / Zvuk","Zvuk","Přezdívka přítele","CHYTEJ POKLADY!","2–16 znaků","4–8 číslic"],
"sk": ["Smaragdový dážď","Viac smaragdov · +20 za každý","Diamantová zátoka","Viac diamantov · +10 za každý","Zlaté leto","Každá minca pridá +3","Polárna žiara","Predmety padajú o 25 % pomalšie","Hviezdna noc","Viac hviezd · +20 za každú","s","Udalosti","Náhodná udalosť začne o 25 sekúnd.","Bonus trvá 16 sekúnd pre všetkých.","Udalosti sa opakujú každých 25 sekúnd.","Môj profil","Účet","Nastavenia","Prihláste sa cez Google a používajte rovnakú prezývku na všetkých zariadeniach.","Prihlásiť sa cez Google","Stlmiť","Zrušiť stlmenie","Meno v hre","Prezývka","Meno na Google","Účet Google","Zmeniť meno","Odhlásiť sa","Neuvedené","Neuvedené","Načítavanie profilu…","Profil sa nepodarilo načítať. Skontrolujte pripojenie.","Skúsiť znova","Odhlásiť sa","Ďalej","Uložiť","Ukladanie…","Ako vás máme oslovovať?","Vaše meno","Zvoľte si ľubovoľné meno do hry.","Zadajte meno.","Meno sa nepodarilo zmeniť. Skúste to znova.","Späť","Vaša prezývka","Použite 2 – 16 znakov (anglické alebo ruské písmená, číslice alebo podčiarkovník _). Prezývka zostane priradená k tomuto účtu.","Použite 2 – 16 znakov (písmená, číslice alebo podčiarkovník _). Bez medzier.","Prezývka je už obsadená. Zvoľte inú.","Prezývku sa nepodarilo uložiť. Skontrolujte pripojenie.","Najlepšie skóre —","Rekordy","Obnoviť","Profil na tomto zariadení.","Používajte jeden profil Google v telefóne aj v počítači.","PIN funguje iba v tomto prehliadači.","Prihlásiť sa pomocou PIN kódu","Vytvoriť účet","Pripájanie ku Google…","Offline","Skontrolujte pripojenie ku Google.","Prihlásenie cez Google","Kopírovať prezývku a záznamy? Lokálna kópia zostane zachovaná. Váš PIN sa nikdy neodosiela.","Kopírovať","Preskočiť prenos","Prihlásenie nebolo dokončené","Povoľte vyskakovacie okná pre túto hru.","Skontrolujte pripojenie alebo znova vyberte svoj účet.","Odhlásenie zlyhalo. Skúste to znova.","Hráč","Synchronizácia…","Uložené vo vašom profile Google","Synchronizácia zlyhala. Klepnite na Obnoviť.","Prihlásiť sa","PIN","Len pre túto hru a prehliadač.","Vytvoriť","Prezývka musí mať 2 – 16 znakov.","Zadajte 4 – 8 číslic.","Moment…","Prezývka je už obsadená. Prihláste sa alebo si vyberte inú.","Profil sa v tomto prehliadači nenašiel.","Nesprávny PIN.","Použite HTTPS a povoľte ukladanie dát stránkou.","Menu","Hrať znova","🏆 Rekordy","Posledná hra","hra","hry","hier","predtým","Zahrajte si a stanovte svoj prvý rekord!","Poradie","Mince","Úroveň","Kedy","Prejdené úrovne","odvtedy","Rekordy platia len do ukončenia hry.","Bežný","🪙 Minca","+1 minca","Menej častý","💣 Bomba","−2 mince, −1 život","Vzácny","❄️ Ľadová minca","Spomalený pohyb na 5 s","Epický","💰 Vrece zlata","+3 mince","Legendárny","💎 Diamant","+5 mincí","Mýtický","❤️ Srdce","+1 život","Božský","⭐ Hviezda","+10 mincí","Nebeský","🟢 Smaragd","+15 mincí","Ultra vzácny","💣 Mega bomba","−10 mincí, −3 životy","Ťuknite, potiahnite, kliknite alebo použite ← → či A / D.","Každý hráč ovláda svoju stranu.","Predmet","Vzácnosť","Šanca","Účinok","Predmety a košíky sa každú sekundu pohybujú rýchlejšie.","Kolo sa končí, keď sa minú životy.","Proti AI","Vyberte si náročnosť od 1 do 5.","1 — ľahká, 5 — veľmi ťažká.","Hráte na ľavej strane • A / D, šípky alebo dotyk.","AI • Náročnosť","Čas hry","Neobmedzený čas – počíta sa od nuly nahor.","Odpočítavanie – kolo sa končí pri 00:00.","V oboch režimoch si strážte životy.","∞ Bez limitu","Odpočet","Minúty","Sekundy","Ďalej","Štart","Minúty a sekundy musia byť v rozmedzí 0 – 59.","Sekundy musia byť celé číslo od 0 do 59.","Minúty musia byť celé číslo od 0 do 59.","Vyžaduje sa aspoň 1 minúta","Vy","AI ·","Hráč 1","Hráč 2","Červená","Oranžová","Žltá","Zelená","Nebesky modrá","Modrá","Fialová","Ružová","Tyrkysová","Limetková","Karmínová","Zlatá","Hnedá","Sivá","Biela","Čierna","Farba hráča","Vlastná farba","Dvaja","Zadajte mená alebo nechajte polia prázdne.","Vľavo · A / D","Vpravo · ← / →","Vyhráva ten, kto nazbiera najviac mincí.","Štart","Preskočiť","Pauza","Nazbierané mince —","Zostávajúci čas","Uplynulý čas","Pokračovať","Pauza (E)","Úr.","❄ 5 s","Čas hrania","Remíza!","Čas vypršal! 00:00","Odveta","Koniec hry","Mince —","• Úroveň","🏆 Najlepšie skóre","CHYTAJ","POKLADY!","Pozvánky nie sú k dispozícii. Obnovte svoj profil.","Pozvánka","vás pozýva do hry!","Zahráte si spolu?","Váš košík je vpravo.","Prijať","Odmietnuť","S priateľmi","Obaja hráči sa musia prihlásiť cez Google a zvoliť si prezývku.","Návod pre dvoch hráčov","Vaša prezývka —","Zadajte prezývku svojho priateľa. Požiadajte ho, aby otvoril hlavné menu.","Pozvať","Použite 2 – 16 písmen, číslic alebo podčiarkovníkov.","Toto je vaša prezývka. Zadajte prezývku svojho priateľa.","Odosielanie pozvánky…","Zrušiť","Pozvánku sa nepodarilo odoslať. Skontrolujte pripojenie.","Čaká sa na @",". Platnosť pozvánky vyprší o 90 sekúnd.","Pozvánka odmietnutá","Váš priateľ pozvánku odmietol.","Pozvite niekoho iného","Čas vypršal. Skúste to znova.","Skontrolujte prezývku. Možno už čaká iná pozvánka.","Na jednom počítači","Zvoľte možnosť pre dvoch hráčov. Hráč vľavo používa klávesy A a D, hráč vpravo šípky ← a →. Na telefóne ovládajte hru ťahaním prsta na svojej strane.","Na rôznych zariadeniach","Prihláste sa cez Google. Zvoľte možnosť „S priateľmi“, zadajte prezývku a klepnite na „Pozvať“. Váš priateľ pozvánku prijme v hlavnom menu. Vy hráte vľavo, váš priateľ vpravo. Použite šípky, klávesy A a D alebo dotykové ovládanie.","Víťaz","— ten, kto má najviac mincí v momente, keď vyprší čas alebo sa jednému z hráčov minú životy. Stlačením klávesu E hru pozastavíte.","Ako hrať","Chyťte poklad a vyhýbajte sa bombám.","Použite A a D, šípky alebo dotyk.","Predmety a vzácnosť","Predmety","S priateľmi","Skúste to znova","Pripájanie","Pozývam priateľa","Pripájam sa online…","Miestnosť nie je dostupná. Skontrolujte si pripojenie a požiadajte priateľa, aby hru nechal otvorenú.","PeerJS nie je dostupná. Skontrolujte si pripojenie a použite moderný prehliadač.","Váš priateľ sa odpojil.","Pripojenie stratené. Pošlite novú pozvánku.","Čaká sa na priateľa…","Celá obrazovka","Sám","Jazyk","Náhodný jazyk","Hľadať","Presunúť potiahnutím","Hracie pole","Pauza / Zvuk","Zvuk","Prezývka priateľa","CHYTAJ POKLADY!","2–16 znakov","4–8 číslic"],
"hu": ["Smaragdeső","Több smaragd · egyenként +20","Gyémántöböl","Több gyémánt · egyenként +10","Arany nyár","Minden érme +3-at ér","Északi fény","A tárgyak 25%-kal lassabban esnek","Csillagos éjszaka","Több csillag · egyenként +20","s","Események","Egy véletlenszerű esemény kezdődik 25 másodperc múlva.","A bónusz mindenki számára 16 másodpercig tart.","Az események között 25 másodperc telik el.","Profilom","Fiók","Beállítások","Jelentkezz be Google-fiókkal, hogy ugyanazt a becenevet használhasd minden eszközödön!","Bejelentkezés Google-fiókkal","Némítás","Hang bekapcsolása","Játékon belüli név","Becenév","Google-név","Google-fiók","Név módosítása","Kijelentkezés","Nincs megadva","Nincs megadva","Profil betöltése…","A profil nem tölthető be. Ellenőrizd az internetkapcsolatodat!","Újra","Kijelentkezés","Tovább","Mentés","Mentés folyamatban…","Hogyan szólítsunk?","Neved","Válassz egy nevet a játékhoz!","Adj meg egy nevet!","A név módosítása sikertelen. Próbáld újra!","Vissza","Beceneved","Használj 2–16 angol vagy orosz betűt, számjegyet vagy alulvonást (_). A becenév ehhez a fiókhoz tartozik.","Használj 2–16 betűt, számjegyet vagy alulvonást (_). Szóköz nem használható.","A becenév már foglalt. Válassz másikat!","A becenév mentése sikertelen. Ellenőrizd az internetkapcsolatodat!","Legjobb eredmény —","Rekordok","Frissítés","Profil ezen az eszközön.","Használd ugyanazt a Google-profilt telefonodon és számítógépeden!","A PIN-kód csak ebben a böngészőben működik.","Bejelentkezés PIN-kóddal","Fiók létrehozása","Kapcsolódás a Google-hoz…","Offline","Ellenőrizd a Google-kapcsolatodat!","Bejelentkezés Google-fiókkal","Átmásolod a becenevet és az eredményeket? A helyi adatok megmaradnak. A PIN-kódod nem kerül továbbításra.","Másolás","Átvitel kihagyása","A bejelentkezés nem fejeződött be","Engedélyezd az előugró ablakokat ehhez a játékhoz!","Ellenőrizd a kapcsolatot, vagy válaszd ki újra a fiókodat!","A kijelentkezés sikertelen. Próbáld újra!","játékos","Szinkronizálás…","Mentve a Google-profilba","A szinkronizálás sikertelen. Koppints a Frissítés gombra!","Bejelentkezés","PIN-kód","Csak ehhez a játékhoz és böngészőhöz.","Létrehozás","A becenév 2–16 karakter hosszú lehet.","Adj meg 4–8 számjegyet.","Egy pillanat…","A becenév már foglalt. Jelentkezz be, vagy válassz másikat.","Nem található profil ebben a böngészőben.","Hibás PIN-kód.","Használj HTTPS-t, és engedélyezd a webhelytárhely használatát.","Menü","Újra","🏆 Rekordok","Utolsó játék","játék","játék","játék","ezelőtt","Játssz, és állítsd be az első rekordodat!","Helyezés","Érmék","Szint","Mikor","Teljesített szintek","azóta","A rekordok a játék bezárásáig érvényesek.","Gyakori","🪙 Érme","+1 érme","Nem gyakori","💣 Bomba","−2 érme, −1 élet","Ritka","❄️ Jégérme","Lassított mozgás 5 másodpercig","Epikus","💰 Aranyzsák","+3 érme","Legendás","💎 Gyémánt","+5 érme","Mitikus","❤️ Szív","+1 élet","Isteni","⭐ Csillag","+10 érme","Égi","🟢 Smaragd","+15 érme","Ultra ritka","💣 Mega bomba","−10 érme, −3 élet","Koppints, húzd, kattints, vagy használd a ← → nyilakat, illetve az A / D billentyűket.","Minden játékos a saját oldalát irányítja.","Tárgy","Ritkaság","Valószínűség","Hatás","A tárgyak és a kosarak minden másodpercben gyorsulnak.","A kör akkor ér véget, ha elfogynak az életek.","MI ellen","Válassz nehézségi szintet 1-től 5-ig.","1 — könnyű, 5 — nagyon nehéz.","Te a bal oldalon játszol • A / D, nyilak vagy érintőképernyő.","MI • Nehézség","Játékidő","Korlátlan idő: nulláról indulva számol felfelé.","Visszaszámlálás: 00:00-nál véget ér a kör.","Mindkét módban figyelj az életeidre.","∞ Korlátlan","Visszaszámlálás","Perc","Másodperc","Tovább","Indítás","A percek és másodpercek értéke 0–59 lehet.","A másodperceknek 0 és 59 közötti egész számnak kell lenniük.","A perceknek 0 és 59 közötti egész számnak kell lenniük.","Legalább 1 perc szükséges","Te","MI ·","1. játékos","2. játékos","Piros","Narancs","Sárga","Zöld","Égszínkék","Kék","Lila","Rózsaszín","Türkiz","Lime","Kármin","Arany","Barna","Szürke","Fehér","Fekete","Játékos színe","Egyéni szín","Ketten","Írd be a neveket, vagy hagyd üresen a mezőket.","Bal oldal · A / D","Jobb oldal · ← / →","A legtöbb érmét gyűjtő játékos nyer.","Indítás","Kihagyás","Szünet","Gyűjtött érmék —","Hátralévő idő","Eltelt idő","Folytatás","Szünet (E)","Szint","❄ 5 s","Játékidő","Döntetlen!","Lejárt az idő! 00:00","Visszavágó","Játék vége","Érmék —","• Szint","🏆 Legjobb eredmények","KAPD EL","A KINCSET!","A meghívások jelenleg nem elérhetők. Frissítsd a profilodat.","Meghívás","meghívott egy játékra!","Játszotok együtt?","A kosarad a jobb oldalon van.","Elfogadás","Elutasítás","Barátokkal","Mindkét játékosnak be kell jelentkeznie Google-fiókkal, és választania kell egy becenevet.","Útmutató két játékoshoz","A te beceneved —","Írd be a barátod becenevét. Kérd meg, hogy nyissa meg a főmenüt.","Meghívás","Használj 2–16 betűt, számjegyet vagy alulvonást.","Ez a te beceneved. Inkább a barátodét írd be.","Meghívás küldése…","Mégse","A meghívás sikertelen. Ellenőrizd az internetkapcsolatodat.","Várakozás: @",". A meghívás 90 másodperc múlva lejár.","Meghívás elutasítva","A barátod elutasította a meghívást.","Hívj meg mást","Lejárt az idő. Próbáld újra.","Ellenőrizd a becenevet. Lehet, hogy már van egy függőben lévő meghívás.","Egy számítógépen","Válaszd a „Két játékos” módot. A bal oldali játékos az A és D billentyűket, a jobb oldali a ← és → nyilakat használja. Telefonon húzd az ujjad a saját oldaladon.","Külön eszközökön","Jelentkezz be Google-fiókkal. Válaszd a „Barátokkal” lehetőséget, adj meg egy becenevet, és koppints a „Meghívás” gombra. A barátod a főmenüben fogadhatja el a meghívást. Te a bal oldalon, a barátod a jobb oldalon játszik. Használjátok a nyilakat, az A és D billentyűket, vagy az érintőképernyőt.","Győztes","— az nyer, akinek a legtöbb érméje van, amikor lejár az idő, vagy elfogynak valamelyik játékos életei. Az E billentyűvel szüneteltetheted a játékot.","Szabályok","Gyűjts kincseket, és kerüld el a bombákat!","Használd az A és D billentyűket, a nyilakat vagy az érintőképernyőt!","Tárgyak és ritkaság","Tárgyak","Barátokkal","Újrapróbálkozás","Csatlakozás","Barát meghívása","Csatlakozás az internethez…","A szoba nem érhető el. Ellenőrizd a kapcsolatodat, és kérd meg a barátodat, hogy hagyja nyitva a játékot!","A PeerJS nem érhető el. Ellenőrizd a kapcsolatodat, és használj modern böngészőt!","A barátod lecsatlakozott.","Megszakadt a kapcsolat. Küldj új meghívót!","Várakozás a barátra…","Teljes képernyő","Egyedül","Nyelv","Véletlenszerű nyelv","Keresés","Húzd a mozgatáshoz","Játéktér","Szünet / Hang","Hang","A barát beceneve","KAPD EL A KINCSET!","2–16 karakter","4–8 számjegy"],
"ro": ["Ploaie de smaralde","Mai multe smaralde · +20 fiecare","Golf cu diamante","Mai multe diamante · +10 fiecare","Vară aurie","Fiecare monedă oferă +3","Aurora boreală","Obiectele cad cu 25% mai încet","Noapte înstelată","Mai multe stele · +20 fiecare","s","Evenimente","Un eveniment aleatoriu începe în 25 de secunde.","Bonusul durează 16 secunde pentru toată lumea.","Evenimentele au loc la un interval de 25 de secunde.","Profilul meu","Cont","Setări","Conectează-te cu Google pentru a folosi același pseudonim pe toate dispozitivele.","Conectează-te cu Google","Dezactivează sunetul","Activează sunetul","Nume în joc","Pseudonim","Nume Google","Cont Google","Schimbă numele","Deconectează-te","Necompletat","Necompletat","Se încarcă profilul…","Profilul nu a putut fi încărcat. Verifică-ți conexiunea.","Reîncearcă","Deconectează-te","Următorul","Salvează","Se salvează…","Cum să-ți spunem?","Numele tău","Alege orice nume pentru joc.","Introdu un nume.","Numele nu a putut fi schimbat. Încearcă din nou.","Înapoi","Pseudonimul tău","Folosește 2–16 litere (englezești sau rusești), cifre sau caracterul „_”. Pseudonimul rămâne asociat acestui cont.","Folosește 2–16 litere, cifre sau „_”. Fără spații.","Pseudonimul este deja luat. Alege altul.","Pseudonimul nu a putut fi salvat. Verifică-ți conexiunea.","Cel mai bun scor —","Recorduri","Reîmprospătează","Profil pe acest dispozitiv.","Folosește același profil Google pe telefon și pe calculator.","Codul PIN funcționează doar în acest browser.","Conectează-te cu un cod PIN","Creează un cont","Se conectează la Google…","Offline","Verifică-ți conexiunea la Google.","Conectare cu Google","Copiezi pseudonimul și recordurile? Copia locală va rămâne. Codul PIN nu este trimis niciodată.","Copiază","Omite transferul","Conectare incompletă","Permite ferestrele pop-up pentru acest joc.","Verifică-ți conexiunea sau selectează din nou contul.","Deconectarea a eșuat. Încearcă din nou.","Jucătorul","Se sincronizează…","Salvat în profilul tău Google","Sincronizarea a eșuat. Apasă pe „Reîmprospătează”.","Conectează-te","Cod PIN","Doar pentru acest joc și browser.","Creează","Porecla trebuie să aibă între 2 și 16 caractere.","Introdu 4–8 cifre.","Un moment…","Poreclă deja folosită. Conectează-te sau alege alta.","Profilul nu a fost găsit în acest browser.","Cod PIN incorect.","Folosește HTTPS și permite stocarea datelor de către site.","Meniu","Joacă iar","🏆 Recorduri","Ultimul joc","joc","jocuri","jocuri","în urmă","Joacă pentru a stabili primul tău record!","Loc","Monede","Nivel","Când","Niveluri parcurse","de atunci","Recordurile se păstrează până la închiderea jocului.","Comun","🪙 Monedă","+1 monedă","Mai puțin comun","💣 Bombă","−2 monede, −1 viață","Rar","❄️ Monedă de gheață","Încetinire (slow motion) timp de 5 s","Epic","💰 Sac cu aur","+3 monede","Legendar","💎 Diamant","+5 monede","Mitic","❤️ Inimă","+1 viață","Divin","⭐ Stea","+10 monede","Celestial","🟢 Smarald","+15 monede","Ultra rar","💣 Mega bombă","−10 monede, −3 vieți","Atinge, trage, dă clic sau folosește ← → ori A / D.","Fiecare jucător își controlează propria parte.","Obiect","Raritate","Șansă","Efect","Obiectele și coșurile prind viteză în fiecare secundă.","Runda se încheie când se termină viețile.","Contra AI","Alege un nivel de dificultate de la 1 la 5.","1 — ușor, 5 — foarte greu.","Joci în partea stângă • A / D, săgeți sau ecran tactil.","IA • Dificultate","Durata jocului","Timp nelimitat – cronometrul pornește de la zero.","Numărătoarea inversă încheie runda la 00:00.","Ai grijă la vieți în ambele moduri.","∞ Fără limită","Cronometru","Minute","Secunde","Următorul","Start","Minutele și secundele trebuie să fie între 0 și 59.","Secundele trebuie să fie un număr întreg de la 0 la 59.","Minutele trebuie să fie un număr întreg de la 0 la 59.","Este necesar cel puțin 1 minut","Tu","AI ·","Jucătorul 1","Jucătorul 2","Roșu","Portocaliu","Galben","Verde","Albastru-deschis","Albastru","Violet","Roz","Turcoaz","Verde-lime","Roșu-închis","Auriu","Maro","Gri","Alb","Negru","Culoarea jucătorului","Culoare personalizată","În doi","Introdu numele sau lasă câmpurile goale.","Stânga · A / D","Dreapta · ← / →","Câștigă cel care adună cele mai multe monede.","Start","Omite","Pauză","Monede colectate —","Timp rămas","Timp scurs","Continuă","Pauză (E)","Nivel","❄ 5 s","Timp de joc","Egalitate!","Timpul a expirat! 00:00","Revanșă","Joc terminat","Monede —","• Nivel","🏆 Cele mai bune scoruri","PRINDE","COMORI!","Invitațiile nu sunt disponibile. Reîncarcă-ți profilul.","Invitație","te-a invitat să joci!","Jucați împreună?","Coșul tău este în partea dreaptă.","Acceptă","Refuză","Cu prieteni","Ambii jucători trebuie să se conecteze cu Google și să-și aleagă o poreclă.","Ghid pentru doi jucători","Porecla ta —","Introdu porecla prietenului tău. Roagă-l să deschidă meniul principal.","Invită","Folosește 2–16 litere, cifre sau caractere de subliniere.","Aceasta este porecla ta. Introdu, în schimb, porecla prietenului tău.","Se trimite invitația…","Anulează","Trimiterea invitației a eșuat. Verifică-ți conexiunea.","Se așteaptă după @",". Invitația expiră în 90 de secunde.","Invitație refuzată","Prietenul tău a refuzat.","Invită pe altcineva","Timpul a expirat. Încearcă din nou.","Verifică porecla. Este posibil să existe deja o invitație în așteptare.","Pe același calculator","Alege „Doi jucători”. Jucătorul din stânga folosește tastele A și D, cel din dreapta folosește ← și →. Pe telefon, glisează în partea ta.","Pe dispozitive diferite","Conectează-te cu Google. Alege „Cu prieteni”, introdu o poreclă și apasă pe „Invită”. Prietenul tău acceptă invitația din meniul principal. Tu joci în stânga, prietenul tău în dreapta. Folosește săgețile, tastele A și D sau ecranul tactil.","Câștigător","— cel care are cele mai multe monede atunci când expiră timpul sau când se termină viețile unuia dintre jucători. Apasă E pentru a pune pauză.","Reguli","Prinde comori și ferește-te de bombe.","Folosește tastele A și D, săgețile sau ecranul tactil.","Obiecte și raritate","Obiecte","Cu prieteni","Încearcă din nou","Se conectează","Invită un prieten","Se conectează online…","Camera nu este disponibilă. Verifică-ți conexiunea și roagă-ți prietenul să lase jocul deschis.","PeerJS nu este disponibil. Verifică-ți conexiunea și folosește un browser modern.","Prietenul tău s-a deconectat.","Conexiune pierdută. Trimite o nouă invitație.","Se așteaptă prietenul…","Ecran complet","Solo","Limbă","Limbă aleatorie","Caută","Trage pentru a muta","Zona de joc","Pauză / Sunet","Sunet","Porecla prietenului","PRINDE COMORI!","2–16 caractere","4–8 cifre"],
"bg": ["Изумруден дъжд","Още изумруди · +20 за всеки","Диамантен залив","Още диаманти · +10 за всеки","Златно лято","Всяка монета дава +3","Северно сияние","Предметите падат с 25% по-бавно","Звездна нощ","Още звезди · +20 за всяка","с","Събития","Случайно събитие започва след 25 секунди.","Бонусът продължава 16 секунди за всички.","Събитията се случват през интервал от 25 секунди.","Моят профил","Профил","Настройки","Влезте с Google, за да използвате един и същ псевдоним на всички устройства.","Влизане с Google","Изключване на звука","Включване на звука","Име в играта","Псевдоним","Име в Google","Google акаунт","Промяна на името","Излизане","Не е посочено","Не е посочено","Зареждане на профила…","Профилът не може да бъде зареден. Проверете връзката си.","Опитай отново","Излизане","Напред","Запазване","Запазване…","Как да се обръщаме към Вас?","Вашето име","Изберете име за играта.","Въведете име.","Името не може да бъде променено. Опитайте отново.","Назад","Вашият псевдоним","Използвайте 2–16 латински или руски букви, цифри или долна черта (_). Псевдонимът остава свързан с този акаунт.","Използвайте 2–16 букви, цифри или долна черта (_). Без интервали.","Псевдонимът вече е зает. Изберете друг.","Псевдонимът не може да бъде запазен. Проверете връзката си.","Най-добър резултат —","Рекорди","Обновяване","Профил на това устройство.","Използвайте един и същ Google профил на телефона и компютъра си.","ПИН кодът работи само в този браузър.","Влизане с ПИН код","Създаване на акаунт","Свързване с Google…","Офлайн","Проверете връзката си с Google.","Влизане с Google","Да се ​​копират ли псевдонимът и постиженията? Локалното Ви копие се запазва. ПИН кодът Ви никога не се изпраща.","Копиране","Пропускане на прехвърлянето","Влизането не е завършено","Разрешете изскачащите прозорци за тази игра.","Проверете връзката си или изберете акаунта си отново.","Излизането не бе успешно. Опитайте отново.","Играч","Синхронизиране…","Запазено във Вашия Google профил","Синхронизирането не бе успешно. Докоснете „Обновяване“.","Влизане","ПИН код","Само за тази игра и браузър.","Създаване","Псевдонимът трябва да е с дължина 2–16 знака.","Въведете 4–8 цифри.","Момент…","Псевдонимът е зает. Влезте в профила си или изберете друг.","Профилът не е намерен в този браузър.","Грешен ПИН.","Използвайте HTTPS и разрешете съхранението на данни от сайта.","Меню","Играй пак","🏆 Рекорди","Последна игра","игра","игри","игри","преди","Играйте, за да поставите първия си рекорд!","Ранг","Монети","Ниво","Кога","Преминати нива","оттогава","Рекордите се пазят до затваряне на играта.","Обикновен","🪙 Монета","+1 монета","Необичаен","💣 Бомба","−2 монети, −1 живот","Рядък","❄️ Ледена монета","Забавен ход за 5 сек.","Епичен","💰 Торба със злато","+3 монети","Легендарен","💎 Диамант","+5 монети","Митичен","❤️ Сърце","+1 живот","Божествен","⭐ Звезда","+10 монети","Небесен","🟢 Изумруд","+15 монети","Ултра рядък","💣 Мега бомба","−10 монети, −3 живота","Докоснете, плъзнете, кликнете или използвайте ← → или A / D.","Всеки играч управлява своята страна.","Предмет","Рядкост","Шанс","Ефект","Предметите и кошниците ускоряват движението си всяка секунда.","Рундът приключва, когато животите свършат.","Срещу ИИ","Изберете трудност от 1 до 5.","1 — лесно, 5 — много трудно.","Играете отляво • A / D, стрелки или чрез докосване.","ИИ • Трудност","Времетраене","Без ограничение във времето (броене от нула).","Обратно броене – рундът приключва при 00:00.","Следете броя на животите си и в двата режима.","∞ Без лимит","Обратно броене","Минути","Секунди","Напред","Старт","Минутите и секундите трябва да са в интервала 0–59.","Секундите трябва да са цяло число от 0 до 59.","Минутите трябва да са цяло число от 0 до 59.","Необходима е поне 1 минута","Вие","AI ·","Играч 1","Играч 2","Червен","Оранжев","Жълт","Зелен","Небесносин","Син","Лилав","Розов","Тюркоазен","Лимоненозелен","Пурпурен","Златист","Кафяв","Сив","Бял","Черен","Цвят на играча","Персонализиран цвят","За двама","Въведете имена или оставете полетата празни.","Вляво · A / D","Вдясно · ← / →","Печели този с най-много монети.","Старт","Пропусни","Пауза","Събрани монети —","Оставащо време","Изминало време","Продължи","Пауза (E)","Ниво","❄ 5 с","Време на игра","Равенство!","Времето изтече! 00:00","Реванш","Край на играта","Монети —","• Ниво","🏆 Най-добри резултати","ЛОВИ","СЪКРОВИЩА!","Поканите са недостъпни. Обновете профила си.","Покана","ви покани да играете!","Ще играете ли заедно?","Вашата кошница е отдясно.","Приеми","Откажи","С приятели","И двамата играчи трябва да влязат чрез Google и да изберат псевдоним.","Ръководство за двама играчи","Вашият псевдоним —","Въведете псевдонима на приятеля си. Помолете го да отвори главното меню.","Покани","Използвайте 2–16 букви, цифри или долни черти.","Това е вашият псевдоним. Въведете псевдонима на приятеля си.","Изпращане на покана…","Откажи","Изпращането на поканата е неуспешно. Проверете връзката си.","Изчакване на @",". Поканата изтича след 90 секунди.","Поканата е отказана","Приятелят ви отказа.","Поканете някой друг","Времето изтече. Опитайте отново.","Проверете псевдонима. Възможно е вече да има чакаща покана.","На един компютър","Изберете „Двама играчи“. Играчът отляво използва A и D, а този отдясно – ← и →. На телефон плъзгайте пръст от вашата страна на екрана.","На отделни устройства","Влезте чрез Google. Изберете „С приятели“, въведете псевдоним и натиснете „Покани“. Приятелят ви приема поканата от главното меню. Вие играете отляво, а приятелят ви – отдясно. Използвайте стрелките, клавишите A и D или сензорното управление.","Победител","— този, който има най-много монети, когато времето изтече или когато животите на някой от играчите свършат. Натиснете E за пауза.","Как се играе","Улавяй съкровища и избягвай бомбите.","Използвай A и D, стрелките или сензорен екран.","Предмети и рядкост","Предмети","С приятели","Опитай пак","Свързване","Покана към приятел","Свързване онлайн…","Стаята не е достъпна. Провери връзката си и помоли приятеля си да остави играта отворена.","PeerJS не е достъпен. Провери връзката си и използвай съвременен браузър.","Приятелят ти се изключи.","Връзката е прекъсната. Изпрати нова покана.","Изчакване на приятел…","Цял екран","Сам","Език","Случаен език","Търсене","Плъзни, за да преместиш","Игрално поле","Пауза / Звук","Звук","Псевдоним на приятел","ЛОВИ СЪКРОВИЩА!","2–16 знака","4–8 цифри"],
"sr": ["Смарагдна киша","Више смарагдића · +20 за сваки","Дијамантски залив","Више дијаманата · +10 за сваки","Златно лето","Сваки новчић доноси +3","Поларна светлост","Предмети падају 25% спорије","Звездана ноћ","Више звездица · +20 за сваку","с","Догађаји","Насумични догађај почиње за 25 секунди.","Бонус траје 16 секунди за све.","Догађаји се смењују на сваких 25 секунди.","Мој профил","Налог","Подешавања","Пријавите се преко Google-а да бисте користили исти надимак на свим уређајима.","Пријавите се преко Google-а","Искључи звук","Укључи звук","Име у игри","Надимак","Google име","Google налог","Промени име","Одјави се","Није наведено","Није наведено","Учитавање профила…","Профил се не може учитати. Проверите везу.","Покушај поново","Одјави се","Даље","Сачувај","Чување…","Како да те зовемо?","Твоје име","Изабери било које име за игру.","Унеси име.","Име се не може променити. Покушај поново.","Назад","Твој надимак","Користи 2–16 слова (енглеских или руских), цифара или знакова „_“. Надимак остаје везан за овај налог.","Користи 2–16 слова, цифара или знакова „_“. Без размака.","Надимак је заузет. Изабери други.","Надимак се не може сачувати. Проверите везу.","Најбољи резултат —","Рекорди","Освежи","Профил на овом уређају.","Користи исти Google профил на телефону и рачунару.","PIN важи само у овом прегледачу.","Пријави се помоћу PIN-а","Направи налог","Повезивање са Google-ом…","Ниси повезан на мрежу","Провери везу са Google-ом.","Пријава преко Google-а","Желиш ли да копираш надимак и резултате? Локална копија остаје сачувана. PIN се никада не шаље.","Копирај","Прескочи пренос","Пријава није завршена","Дозволи искачуће прозоре за ову игру.","Провери везу или поново изабери налог.","Одјава није успела. Покушај поново.","Играч","Синхронизација…","Сачувано на Google профилу","Синхронизација није успела. Додирни „Освежи“.","Пријави се","PIN","Само за ову игру и прегледач.","Креирај","Надимак мора имати 2–16 знакова.","Унеси 4–8 цифара.","Само тренутак…","Надимак је заузет. Пријави се или изабери други.","Профил није пронађен у овом прегледачу.","Погрешан ПИН.","Користи HTTPS и дозволи складиштење података на сајту.","Мени","Играј поново","🏆 Рекорди","Последња игра","игра","игре","игара","пре","Играј да би поставио свој први рекорд!","Ранг","Новчићи","Ниво","Када","Пређени нивои","од тада","Рекорди трају док се игра не затвори.","Уобичајено","🪙 Новчић","+1 новчић","Неуобичајено","💣 Бомба","−2 новчића, −1 живот","Ретко","❄️ Ледени новчић","Успорено кретање током 5 с","Епско","💰 Врећа злата","+3 новчића","Легендарно","💎 Дијамант","+5 новчића","Митско","❤️ Срце","+1 живот","Божанско","⭐ Звезда","+10 новчића","Небеско","🟢 Смарагд","+15 новчића","Ултра ретко","💣 Мега бомба","−10 новчића, −3 живота","Додирни, превуци, кликни или користи ← →, односно тастере A / D.","Сваки играч контролише своју страну.","Предмет","Реткост","Вероватноћа","Ефекат","Предмети и корпе убрзавају сваке секунде.","Рунда се завршава када се потроше сви животи.","Против ВИ","Изабери тежину од 1 до 5.","1 — лако, 5 — веома тешко.","Играш на левој страни • A / D, стрелице или додир.","Вештачка интелигенција • Тежина","Време игре","Неограничено време – бројање од нуле навише.","Одбројавање – рунда се завршава на 00:00.","Пази на своје животе у оба режима.","∞ Без лимита","Одбројавање","Минути","Секунде","Даље","Почни","Минути и секунде морају бити у опсегу 0–59.","Секунде морају бити цео број од 0 до 59.","Минути морају бити цео број од 0 до 59.","Потребан је најмање 1 минут","Ти","AI ·","Играч 1","Играч 2","Црвена","Наранџаста","Жута","Зелена","Светлоплава","Плава","Љубичаста","Розе","Тиркизна","Лиметнозелена","Гримизна","Златна","Смеђа","Сива","Бела","Црна","Боја играча","Прилагођена боја","У двоје","Унесите имена или оставите поља празна.","Лево · A / D","Десно · ← / →","Побеђује онај ко сакупи највише новчића.","Почни","Прескочи","Пауза","Сакупљени новчићи —","Преостало време","Протекло време","Настави","Пауза (E)","Ниво","❄ 5 с","Време играња","Нерешено!","Време је истекло! 00:00","Поновна партија","Крај игре","Новчићи —","• Ниво","🏆 Најбољи резултати","ХВАТАЈ","БЛАГО!","Позивнице нису доступне. Освежите свој профил.","Позивница","вас је позвао/ла да играте!","Играте ли заједно?","Ваша корпа је са десне стране.","Прихвати","Одбиј","С пријатељима","Оба играча морају да се пријаве путем Google налога и изаберу надимак.","Упутство за два играча","Ваш надимак —","Унесите надимак свог пријатеља. Замолите га да отвори главни мени.","Позови","Користите 2–16 слова, цифара или доњих црта.","То је ваш надимак. Унесите надимак свог пријатеља.","Слање позивнице…","Откажи","Слање позивнице није успело. Проверите интернет везу.","Чекање на @",". Позивница истиче за 90 секунди.","Позивница одбијена","Ваш пријатељ је одбио позив.","Позовите неког другог","Време је истекло. Покушајте поново.","Проверите надимак. Можда већ постоји позивница на чекању.","На једном рачунару","Изаберите опцију за два играча. Играч лево користи тастере A и D, а играч десно стрелице ← и →. На телефону, превлачите прстом по својој страни екрана.","На различитим уређајима","Пријавите се путем Google налога. Изаберите „Са пријатељима”, унесите надимак и додирните „Позови”. Ваш пријатељ прихвата позив у главном менију. Ви играте на левој страни, а ваш пријатељ на десној. Користите стрелице, тастере A и D или екран осетљив на додир.","Победник","— онај ко има највише новчића када истекне време или када неком од играча понестане живота. Притисните E за паузу.","Упутство","Ухвати благо и избегни бомбе.","Користи тастере A и D, стрелице или екран осетљив на додир.","Предмети и реткост","Предмети","С пријатељима","Покушај поново","Повезивање","Позивање пријатеља","Повезивање на мрежу…","Соба није доступна. Провери своју везу и замоли пријатеља да остави игру отвореном.","PeerJS није доступан. Провери своју везу и користи савремени веб-прегледач.","Пријатељ се искључио.","Веза је изгубљена. Пошаљи нови позив.","Чекање на пријатеља…","Цео екран","Сам","Језик","Насумични језик","Претрага","Превуци за померање","Поље за игру","Пауза / Звук","Звук","Надимак пријатеља","ХВАТАЈ БЛАГО!","2–16 знакова","4–8 цифара"],
"hr": ["Smaragdna kiša","Više smaragda · +20 za svaki","Dijamantni zaljev","Više dijamanata · +10 za svaki","Zlatno ljeto","Svaki novčić donosi +3","Polarna svjetlost","Predmeti padaju 25 % sporije","Zvjezdana noć","Više zvijezda · +20 za svaku","s","Događaji","Nasumični događaj počinje za 25 sekundi.","Bonus traje 16 sekundi za sve.","Događaji se odvijaju u razmacima od 25 sekundi.","Moj profil","Račun","Postavke","Prijavite se putem Googlea kako biste koristili isti nadimak na svim uređajima.","Prijava putem Googlea","Isključi zvuk","Uključi zvuk","Ime u igri","Nadimak","Google ime","Google račun","Promijeni ime","Odjava","Nije navedeno","Nije navedeno","Učitavanje profila…","Profil se nije mogao učitati. Provjerite vezu.","Pokušaj ponovo","Odjava","Dalje","Spremi","Spremanje…","Kako vas možemo zvati?","Vaše ime","Odaberite bilo koje ime za igru.","Unesite ime.","Ime se nije moglo promijeniti. Pokušajte ponovo.","Natrag","Vaš nadimak","Koristite 2–16 engleskih ili ruskih slova, znamenki ili znaka _. Nadimak ostaje vezan uz ovaj račun.","Koristite 2–16 slova, znamenki ili znaka _. Bez razmaka.","Nadimak je već zauzet. Odaberite drugi.","Nadimak se nije mogao spremiti. Provjerite vezu.","Najbolji rezultat —","Rekordi","Osvježi","Profil na ovom uređaju.","Koristite isti Google profil na telefonu i računalu.","PIN vrijedi samo u ovom pregledniku.","Prijava putem PIN-a","Izradi račun","Povezivanje s Googleom…","Izvanmrežno","Provjerite vezu s Googleom.","Prijava putem Googlea","Želite li kopirati nadimak i rezultate? Lokalna kopija ostaje. PIN se nikada ne šalje.","Kopiraj","Preskoči prijenos","Prijava nije dovršena","Omogućite skočne prozore za ovu igru.","Provjerite vezu ili ponovno odaberite račun.","Odjava nije uspjela. Pokušajte ponovo.","Igrač","Sinkronizacija…","Spremljeno na vaš Google profil","Sinkronizacija nije uspjela. Dodirnite „Osvježi”.","Prijava","PIN","Samo za ovu igru ​​i preglednik.","Izradi","Nadimak mora imati 2–16 znakova.","Unesite 4–8 znamenki.","Trenutak…","Nadimak je zauzet. Prijavite se ili odaberite drugi.","Profil nije pronađen u ovom pregledniku.","Pogrešan PIN.","Koristite HTTPS i omogućite pohranu podataka za ovu stranicu.","Izbornik","Igraj opet","🏆 Rekordi","Zadnja igra","igra","igre","igara","prije","Igrajte i postavite svoj prvi rekord!","Rang","Novčići","Razina","Kada","Prijeđene razine","od tada","Rekordi vrijede do zatvaranja igre.","Uobičajeno","🪙 Novčić","+1 novčić","Neuobičajeno","💣 Bomba","−2 novčića, −1 život","Rijetko","❄️ Ledeni novčić","Usporeno kretanje na 5 s","Epsko","💰 Vreća zlata","+3 novčića","Legendarno","💎 Dijamant","+5 novčića","Mitsko","❤️ Srce","+1 život","Božansko","⭐ Zvijezda","+10 novčića","Nebesko","🟢 Smaragd","+15 novčića","Ultra rijetko","💣 Mega bomba","−10 novčića, −3 života","Dodirnite, povucite, kliknite ili koristite ← → ili A / D.","Svaki igrač upravlja svojom stranom.","Predmet","Rijetkost","Vjerojatnost","Učinak","Predmeti i košare ubrzavaju svake sekunde.","Runda završava kada nestane života.","Protiv AI","Odaberite težinu od 1 do 5.","1 — lako, 5 — vrlo teško.","Igrate na lijevoj strani • A / D, strelice ili dodir.","AI • Težina","Trajanje igre","Neograničeno vrijeme – broji se od nule.","Odbrojavanje – runda završava na 00:00.","Pazite na broj života u oba načina igre.","∞ Bez limita","Odbrojavanje","Minute","Sekunde","Dalje","Počni","Minute i sekunde moraju biti u rasponu 0–59.","Sekunde moraju biti cijeli broj od 0 do 59.","Minute moraju biti cijeli broj od 0 do 59.","Potrebna je barem 1 minuta","Vi","AI ·","Igrač 1","Igrač 2","Crvena","Narančasta","Žuta","Zelena","Svjetloplava","Plava","Ljubičasta","Ružičasta","Tirkizna","Limeta-zelena","Grimizna","Zlatna","Smeđa","Siva","Bijela","Crna","Boja igrača","Prilagođena boja","U dvoje","Unesite imena ili ostavite polja praznima.","Lijevo · A / D","Desno · ← / →","Pobjeđuje onaj tko skupi najviše novčića.","Počni","Preskoči","Pauza","Skupljeni novčići —","Preostalo vrijeme","Proteko vrijeme","Nastavi","Pauza (E)","Raz.","❄ 5 s","Vrijeme igranja","Neriješeno!","Isteklo vrijeme! 00:00","Ponovi igru","Kraj igre","Novčići —","• Razina","🏆 Najbolji rezultati","HVATAJ","BLAGO!","Pozivnice nisu dostupne. Osvježite svoj profil.","Pozivnica","pozvao vas je na igru!","Igrate li zajedno?","Vaša košara je s desne strane.","Prihvati","Odbij","S prijateljima","Oba igrača moraju se prijaviti putem Googlea i odabrati nadimak.","Upute za dva igrača","Vaš nadimak —","Unesite nadimak svog prijatelja. Zamolite ga da otvori glavni izbornik.","Pozovi","Koristite 2–16 slova, znamenki ili donjih crta.","To je vaš nadimak. Unesite nadimak svog prijatelja.","Slanje pozivnice…","Odustani","Slanje pozivnice nije uspjelo. Provjerite vezu.","Čekanje na @",". Pozivnica istječe za 90 sekundi.","Pozivnica odbijena","Vaš prijatelj je odbio poziv.","Pozovite nekog drugog","Vrijeme je isteklo. Pokušajte ponovno.","Provjerite nadimak. Možda već postoji aktivna pozivnica.","Na jednom računalu","Odaberite „Dva igrača”. Lijevi igrač koristi tipke A i D, a desni ← i →. Na telefonu povlačite prstom po svojoj strani.","Na zasebnim uređajima","Prijavite se putem Googlea. Odaberite „S prijateljima”, unesite nadimak i dodirnite „Pozovi”. Vaš prijatelj prihvaća poziv u glavnom izborniku. Vi igrate na lijevoj strani, a prijatelj na desnoj. Koristite strelice, tipke A i D ili dodirni zaslon.","Pobjednik","— onaj tko ima najviše novčića kada istekne vrijeme ili kada jednom od igrača ponestane života. Pritisnite E za pauzu.","Pravila","Hvataj blago i izbjegavaj bombe.","Koristi tipke A i D, strelice ili dodir.","Predmeti i rijetkost","Predmeti","S prijateljima","Pokušaj ponovno","Povezivanje","Pozivanje prijatelja","Povezivanje na internet…","Soba nije dostupna. Provjeri svoju vezu i zamoli prijatelja da ostavi igru ​​otvorenom.","PeerJS nije dostupan. Provjeri svoju vezu i koristi suvremeni internetski preglednik.","Prijatelj se odspojio.","Veza je izgubljena. Pošalji novi poziv.","Čekanje na prijatelja…","Cijeli zaslon","Sam","Jezik","Nasumični jezik","Pretraživanje","Povuci za pomicanje","Područje igre","Pauza / Zvuk","Zvuk","Nadimak prijatelja","HVATAJ BLAGO!","2–16 znakova","4–8 znamenki"],
"lt": ["Smaragdų lietus","Daugiau smaragdų · +20 už kiekvieną","Deimantų įlanka","Daugiau deimantų · +10 už kiekvieną","Auksinė vasara","Kiekviena moneta suteikia +3","Šiaurės pašvaistė","Objektai krenta 25 % lėčiau","Žvaigždėta naktis","Daugiau žvaigždžių · +20 už kiekvieną","s","Įvykiai","Atsitiktinis įvykis prasidės po 25 sekundžių.","Premija visiems galioja 16 sekundžių.","Tarp įvykių – 25 sekundžių pertrauka.","Mano profilis","Paskyra","Nustatymai","Prisijunkite naudodami „Google“, kad visuose įrenginiuose galėtumėte naudoti tą patį slapyvardį.","Prisijungti naudojant „Google“","Nutildyti","Įjungti garsą","Vardas žaidime","Slapyvardis","„Google“ vardas","„Google“ paskyra","Keisti vardą","Atsijungti","Nenurodyta","Nenurodyta","Įkeliamas profilis…","Nepavyko įkelti profilio. Patikrinkite ryšį.","Bandyti dar kartą","Atsijungti","Toliau","Išsaugoti","Išsaugoma…","Kaip į jus kreiptis?","Jūsų vardas","Pasirinkite bet kokį vardą žaidimui.","Įveskite vardą.","Nepavyko pakeisti vardo. Bandykite dar kartą.","Atgal","Jūsų slapyvardis","Naudokite 2–16 angliškų arba rusiškų raidžių, skaitmenų ar simbolį „_“. Slapyvardis lieka susietas su šia paskyra.","Naudokite 2–16 raidžių, skaitmenų arba simbolį „_“. Be tarpų.","Slapyvardis jau užimtas. Pasirinkite kitą.","Nepavyko išsaugoti slapyvardžio. Patikrinkite ryšį.","Geriausias rezultatas —","Rekordai","Atnaujinti","Profilis šiame įrenginyje.","Naudokite tą patį „Google“ profilį telefone ir kompiuteryje.","PIN kodas veikia tik šioje naršyklėje.","Prisijungti naudojant PIN kodą","Sukurti paskyrą","Jungiamasi prie „Google“…","Neprisijungęs","Patikrinkite ryšį su „Google“ paslauga.","Prisijungimas per „Google“","Kopijuoti slapyvardį ir pasiekimus? Vietinė kopija išliks. PIN kodas niekada nėra siunčiamas.","Kopijuoti","Praleisti perkėlimą","Prisijungimas nebaigtas","Leiskite šiame žaidime rodyti iššokančiuosius langus.","Patikrinkite ryšį arba iš naujo pasirinkite paskyrą.","Nepavyko atsijungti. Bandykite dar kartą.","žaidėjas","Sinchronizuojama…","Išsaugota „Google“ profilyje","Sinchronizuoti nepavyko. Bakstelėkite „Atnaujinti“","Prisijungti","PIN kodas","Tik šiam žaidimui ir naršyklei.","Sukurti","Slapyvardį turi sudaryti 2–16 simbolių.","Įveskite 4–8 skaitmenis.","Palaukite…","Slapyvardis jau užimtas. Prisijunkite arba pasirinkite kitą.","Šioje naršyklėje profilis nerastas.","Neteisingas PIN kodas.","Naudokite HTTPS ir leiskite svetainei saugoti duomenis.","Meniu","Žaisti vėl","🏆 Rekordai","Paskutinis žaidimas","žaidimas","žaidimai","žaidimų","prieš","Žaiskite ir pasiekite savo pirmąjį rekordą!","Vieta","Monetos","Lygis","Kada","Įveikti lygiai","nuo to laiko","Rekordai galioja, kol žaidimas neuždarytas.","Įprastas","🪙 Moneta","+1 moneta","Retas","💣 Bomba","−2 monetos, −1 gyvybė","Labai retas","❄️ Ledinė moneta","Sulėtintas veiksmas 5 sek.","Epinis","💰 Aukso maišas","+3 monetos","Legendinis","💎 Deimantas","+5 monetos","Mitinis","❤️ Širdelė","+1 gyvybė","Dieviškas","⭐ Žvaigždė","+10 monetų","Dangaus","🟢 Smaragdas","+15 monetų","Ypatingai retas","💣 Mega bomba","−10 monetų, −3 gyvybės","Bakstelėkite, tempkite, spustelėkite arba naudokite ← → ar A / D.","Kiekvienas žaidėjas valdo savo pusę.","Objektas","Retumas","Tikimybė","Poveikis","Objektai ir krepšeliai greitėja kas sekundę.","Raundas baigiasi, kai baigiasi gyvybės.","Prieš DI","Pasirinkite sudėtingumo lygį nuo 1 iki 5.","1 — lengvas, 5 — labai sunkus.","Žaidžiate kairėje pusėje • A / D, rodyklės arba lietimas.","DI • Sudėtingumas","Žaidimo trukmė","Neribotas laikas – skaičiuojama nuo nulio.","Atgalinis skaičiavimas – raundas baigiasi ties 00:00.","Abiejuose režimuose stebėkite savo gyvybes.","∞ Be ribų","Laikmatis","Minutės","Sekundės","Toliau","Pradėti","Minutės ir sekundės turi būti nuo 0 iki 59.","Sekundės turi būti sveikasis skaičius nuo 0 iki 59.","Minutės turi būti sveikasis skaičius nuo 0 iki 59.","Reikia bent 1 minutės","Jūs","DI ·","1 žaidėjas","2 žaidėjas","Raudona","Oranžinė","Geltona","Žalia","Žydra","Mėlyna","Violetinė","Rožinė","Turkio","Šviesiai žalia","Tamsiai raudona","Auksinė","Ruda","Pilka","Balta","Juoda","Žaidėjo spalva","Pasirinktinė spalva","Dviese","Įveskite vardus arba palikite laukelius tuščius.","Kairėje · A / D","Dešinėje · ← / →","Laimi tas, kas surenka daugiausia monetų.","Pradėti","Praleisti","Pauzė","Surinktos monetos —","Liko laiko","Praėjo laiko","Tęsti","Pauzė (E)","Lygis","❄ 5 s","Žaista laiko","Lygiosios!","Laikas baigėsi! 00:00","Žaisti dar kartą","Žaidimas baigtas","Monetos —","• Lygis","🏆 Geriausi rezultatai","GAUDYK","LOBIUS!","Kvietimai negalimi. Atnaujinkite savo profilį.","Kvietimas","pakvietė jus žaisti!","Žaisime kartu?","Jūsų krepšelis yra dešinėje.","Priimti","Atmesti","Su draugais","Abu žaidėjai turi prisijungti naudodami „Google“ ir pasirinkti slapyvardį.","Žaidimo dviese instrukcija","Jūsų slapyvardis —","Įveskite draugo slapyvardį. Paprašykite jo atidaryti pagrindinį meniu.","Pakviesti","Naudokite 2–16 raidžių, skaitmenų arba apatinių brūkšnių.","Tai jūsų slapyvardis. Įveskite draugo slapyvardį.","Siunčiamas kvietimas…","Atšaukti","Nepavyko išsiųsti kvietimo. Patikrinkite ryšį.","Laukiama @",". Kvietimas galioja 90 sekundžių.","Kvietimas atmestas","Jūsų draugas atmetė kvietimą.","Pakviesti ką nors kitą","Baigėsi laikas. Bandykite dar kartą.","Patikrinkite slapyvardį. Gali būti, kad kvietimas jau laukia patvirtinimo.","Viename kompiuteryje","Pasirinkite režimą „Du žaidėjai“. Kairėje pusėje esantis žaidėjas naudoja klavišus A ir D, o dešinėje – ← ir →. Telefone – braukite savo pusėje.","Skirtinguose įrenginiuose","Prisijunkite naudodami „Google“. Pasirinkite „Su draugais“, įveskite slapyvardį ir paspauskite „Pakviesti“. Draugas turi priimti kvietimą pagrindiniame meniu. Jūs žaidžiate kairėje, draugas – dešinėje. Naudokite rodykles, klavišus A ir D arba lietimą.","Laimėtojas","— tas, kuris surenka daugiausia monetų, kai baigiasi laikas arba vieno iš žaidėjų gyvybės. Paspauskite E, kad pristabdytumėte žaidimą.","Taisyklės","Gaudyk lobius ir venk bombų.","Naudok A ir D, rodykles arba lietimą.","Daiktai ir retumas","Daiktai","Su draugais","Bandyti dar kartą","Jungiamasi","Draugo kvietimas","Jungiamasi internetu…","Kambarys nepasiekiamas. Patikrink ryšį ir paprašyk draugo palikti žaidimą atidarytą.","„PeerJS“ nepasiekiamas. Patikrink ryšį ir naudok šiuolaikinę naršyklę.","Draugas atsijungė.","Ryšys nutrūko. Išsiųsk naują kvietimą.","Laukiama draugo…","Visas ekranas","Vienas","Kalba","Atsitiktinė kalba","Paieška","Tempk, kad judėtum","Žaidimo laukas","Pauzė / Garsas","Garsas","Draugo slapyvardis","GAUDYK LOBIUS!","2–16 simbolių","4–8 skaitmenys"],
"lv": ["Smaragdu lietus","Vairāk smaragdu · +20 par katru","Dimantu līcis","Vairāk dimantu · +10 par katru","Zelta vasara","Katra monēta dod +3","Ziemeļblāzma","Priekšmeti krīt par 25% lēnāk","Zvaigžņota nakts","Vairāk zvaigžņu · +20 par katru","s","Notikumi","Nejaušs notikums sāksies pēc 25 sekundēm.","Bonuss ilgst 16 sekundes visiem.","Notikumi notiek ik pēc 25 sekundēm.","Mans profils","Konts","Iestatījumi","Pierakstieties ar Google, lai izmantotu vienu segvārdu visās ierīcēs.","Pierakstīties ar Google","Izslēgt skaņu","Ieslēgt skaņu","Vārds spēlē","Segvārds","Google vārds","Google konts","Mainīt vārdu","Izrakstīties","Nav norādīts","Nav norādīts","Ielādē profilu…","Neizdevās ielādēt profilu. Pārbaudiet savu savienojumu.","Mēģināt vēlreiz","Izrakstīties","Tālāk","Saglabāt","Saglabā…","Kā mēs varam jūs saukt?","Jūsu vārds","Izvēlieties jebkādu vārdu spēlei.","Ievadiet vārdu.","Neizdevās mainīt vārdu. Mēģiniet vēlreiz.","Atpakaļ","Jūsu segvārds","Izmantojiet 2–16 angļu vai krievu burtus, ciparus vai simbolu _. Jūsu segvārds paliek piesaistīts šim kontam.","Izmantojiet 2–16 burtus, ciparus vai simbolu _. Bez atstarpēm.","Segvārds jau aizņemts. Izvēlieties citu.","Neizdevās saglabāt segvārdu. Pārbaudiet savu savienojumu.","Labākais rezultāts —","Rekordi","Atjaunināt","Profils šajā ierīcē.","Izmantojiet vienu Google profilu gan tālrunī, gan datorā.","PIN kods darbojas tikai šajā pārlūkprogrammā.","Pierakstīties ar PIN kodu","Izveidot kontu","Notiek savienojums ar Google…","Bezsaistē","Pārbaudiet savienojumu ar Google.","Pierakstīšanās ar Google","Vai kopēt segvārdu un rekordus? Jūsu lokālā kopija tiks saglabāta. Jūsu PIN kods nekad netiek nosūtīts.","Kopēt","Izlaist pārsūtīšanu","Pierakstīšanās nav pabeigta","Atļaujiet uznirstošos logus šai spēlei.","Pārbaudiet savienojumu vai vēlreiz atlasiet savu kontu.","Neizdevās izrakstīties. Mēģiniet vēlreiz.","spēlētājs","Sinhronizē…","Saglabāts jūsu Google profilā","Sinhronizācija neizdevās. Pieskarieties \"Atjaunināt\".","Pierakstīties","PIN kods","Tikai šai spēlei un pārlūkprogrammai.","Izveidot","Segvārdam jābūt 2–16 rakstzīmēm garam.","Ievadiet 4–8 ciparus.","Mirklīti…","Segvārds jau aizņemts. Piesakieties vai izvēlieties citu.","Profils šajā pārlūkprogrammā nav atrasts.","Nepareizs PIN.","Izmantojiet HTTPS un atļaujiet vietnei saglabāt datus.","Izvēlne","Spēlēt vēl","🏆 Rekordi","Pēdējā spēle","spēle","spēles","spēles","pirms","Spēlējiet, lai uzstādītu savu pirmo rekordu!","Vieta","Monētas","Līmenis","Kad","Izietie līmeņi","kopš tā laika","Rekordi saglabājas līdz spēles beigām.","Parasts","🪙 Monēta","+1 monēta","Neparasts","💣 Bumba","−2 monētas, −1 dzīvība","Rets","❄️ Ledus monēta","Palēnināta kustība uz 5 s","Episks","💰 Zelta maiss","+3 monētas","Leģendārs","💎 Dimants","+5 monētas","Mītisks","❤️ Sirds","+1 dzīvība","Dievišķs","⭐ Zvaigzne","+10 monētas","Debišķīgs","🟢 Smaragds","+15 monētas","Īpaši rets","💣 Mega bumba","−10 monētas, −3 dzīvības","Pieskarieties, velciet, klikšķiniet vai izmantojiet ← → vai A / D.","Katrs spēlētājs kontrolē savu pusi.","Priekšmets","Retums","Varbūtība","Efekts","Priekšmeti un grozi ar katru sekundi kļūst ātrāki.","Raunds beidzas, kad beidzas dzīvības.","Pret MI","Izvēlieties grūtības pakāpi no 1 līdz 5.","1 — viegli, 5 — ļoti grūti.","Jūs spēlējat kreisajā pusē • A / D, bultiņas vai skārienekrāns.","AI • Grūtības pakāpe","Spēles laiks","Neierobežots laiks — skaitīšana sākas no nulles.","Atpakaļskaitīšana — raunds beidzas pie 00:00.","Abos režīmos sekojiet līdzi savām dzīvībām.","∞ Bez limita","Taimeris","Minūtes","Sekundes","Tālāk","Sākt","Minūtēm un sekundēm jābūt robežās no 0 līdz 59.","Sekundēm jābūt veselam skaitlim no 0 līdz 59.","Minūtēm jābūt veselam skaitlim no 0 līdz 59.","Nepieciešama vismaz 1 minūte","Jūs","AI ·","1. spēlētājs","2. spēlētājs","Sarkana","Oranža","Dzeltena","Zaļa","Gaiši zila","Zila","Violeta","Rozā","Tirkīza","Laima zaļa","Tumši sarkana","Zelta","Brūna","Pelēka","Balta","Melna","Spēlētāja krāsa","Izvēlēta krāsa","Divatā","Ievadiet vārdus vai atstājiet laukus tukšus.","Pa kreisi · A / D","Pa labi · ← / →","Uzvar tas, kuram ir visvairāk monētu.","Sākt","Izlaist","Pauze","Savāktās monētas —","Atlikušais laiks","Pagājušais laiks","Turpināt","Pauze (E)","Līm.","❄ 5 s","Spēlēšanas ilgums","Neizšķirts!","Laiks beidzies! 00:00","Spēlēt vēlreiz","Spēle beigusies","Monētas —","• Līmenis","🏆 Labākie rezultāti","ĶER","DĀRGUMUS!","Ielūgumi nav pieejami. Atjauniniet savu profilu.","Ielūgums","uzaicināja jūs spēlēt!","Spēlēsim kopā?","Jūsu grozs atrodas labajā pusē.","Pieņemt","Noraidīt","Ar draugiem","Abiem spēlētājiem jāpieslēdzas ar Google kontu un jāizvēlas segvārds.","Norādījumi diviem spēlētājiem","Jūsu segvārds —","Ievadiet drauga segvārdu. Palūdziet viņam atvērt galveno izvēlni.","Uzaicināt","Izmantojiet 2–16 burtus, ciparus vai pasvītrojuma zīmes.","Tas ir jūsu segvārds. Ievadiet drauga segvārdu.","Tiek sūtīts ielūgums…","Atcelt","Neizdevās nosūtīt ielūgumu. Pārbaudiet savienojumu.","Gaida @",". Ielūgums būs derīgs vēl 90 sekundes.","Ielūgums noraidīts","Jūsu draugs noraidīja ielūgumu.","Uzaicināt kādu citu","Laiks beidzies. Mēģiniet vēlreiz.","Pārbaudiet segvārdu. Iespējams, ielūgums jau ir nosūtīts.","Uz viena datora","Izvēlieties režīmu diviem spēlētājiem. Kreisajā pusē izmanto taustiņus A un D, ​​labajā — ← un →. Telefonā velciet savā pusē.","Uz dažādām ierīcēm","Pieslēdzieties ar Google kontu. Izvēlieties \"Ar draugiem\", ievadiet segvārdu un nospiediet \"Uzaicināt\". Draugs pieņem ielūgumu galvenajā izvēlnē. Jūs spēlējat kreisajā pusē, draugs — labajā. Izmantojiet bultiņas, taustiņus A un D vai skārienekrānu.","Uzvarētājs","— tas, kuram ir visvairāk monētu brīdī, kad beidzas laiks vai kādam no spēlētājiem beidzas dzīvības. Nospiediet E, lai apturētu spēli.","Noteikumi","Ķer dārgumus un izvairies no bumbām.","Izmanto taustiņus A un D, ​​bultiņas vai skārienekrānu.","Priekšmeti un retums","Priekšmeti","Ar draugiem","Mēģināt vēlreiz","Notiek savienojuma izveide","Drauga uzaicināšana","Notiek savienojuma izveide tiešsaistē…","Telpa nav pieejama. Pārbaudi savu savienojumu un palūdz draugam neatvērt citu lapu.","PeerJS nav pieejams. Pārbaudi savu savienojumu un izmanto mūsdienīgu pārlūkprogrammu.","Draugs ir atvienojies.","Savienojums zudis. Nosūti jaunu uzaicinājumu.","Gaida draugu…","Pilnekrāna režīms","Viens","Valoda","Nejauša valoda","Meklēt","Velc, lai pārvietotu","Spēles laukums","Pauze / Skaņa","Skaņa","Drauga segvārds","ĶER DĀRGUMUS!","2–16 rakstzīmes","4–8 cipari"],
"et": ["Smaragdivihm","Rohkem smaragde · +20 igaüks","Teemantilaht","Rohkem teemante · +10 igaüks","Kuldne suvi","Iga münt annab +3","Virmalised","Esemed langevad 25% aeglasemalt","Tähine öö","Rohkem tähti · +20 igaüks","s","Sündmused","Juhuslik sündmus algab 25 sekundi pärast.","Boonus kestab kõigil 16 sekundit.","Sündmuste vahe on 25 sekundit.","Minu profiil","Konto","Seaded","Logi sisse Google'iga, et kasutada ühte hüüdnime kõigis seadmetes.","Logi sisse Google'iga","Vaigista","Tühista vaigistus","Nimi mängus","Hüüdnimi","Google'i nimi","Google'i konto","Muuda nime","Logi välja","Pole määratud","Pole määratud","Laadin profiili…","Profiili ei õnnestunud laadida. Kontrolli ühendust.","Proovi uuesti","Logi välja","Edasi","Salvesta","Salvestan…","Kuidas sind kutsuda?","Sinu nimi","Vali mänguks endale nimi.","Sisesta nimi.","Nime ei õnnestunud muuta. Proovi uuesti.","Tagasi","Sinu hüüdnimi","Kasuta 2–16 inglise või vene tähte, numbrit või märki _. Hüüdnimi jääb seotuks selle kontoga.","Kasuta 2–16 tähte, numbrit või märki _. Tühikud pole lubatud.","Hüüdnimi on juba kasutusel. Vali teine.","Hüüdnime ei õnnestunud salvestada. Kontrolli ühendust.","Parim tulemus —","Rekordid","Värskenda","Profiil selles seadmes.","Kasuta ühte Google'i profiili nii telefonis kui ka arvutis.","PIN-kood toimib ainult selles brauseris.","Logi sisse PIN-koodiga","Loo konto","Ühendan Google'iga…","Ühendus puudub","Kontrolli ühendust Google'iga.","Google'iga sisselogimine","Kas kopeerida hüüdnimi ja rekordid? Kohalik koopia jääb alles. PIN-koodi ei saadeta kunagi.","Kopeeri","Jäta ülekandmine vahele","Sisselogimine ebaõnnestus","Luba selle mängu puhul hüpikaknad.","Kontrolli ühendust või vali konto uuesti.","Väljalogimine ebaõnnestus. Proovi uuesti.","mängija","Sünkroonin…","Salvestatud Google'i profiili","Sünkroonimine ebaõnnestus. Puuduta \"Värskenda\".","Logi sisse","PIN-kood","Ainult selle mängu ja brauseri jaoks.","Loo","Hüüdnimi peab olema 2–16 märki pikk.","Sisesta 4–8 numbrit.","Üks hetk…","Hüüdnimi on juba kasutusel. Logi sisse või vali teine.","Profiili ei leitud sellest brauserist.","Vale PIN-kood.","Kasuta HTTPS-i ja luba saidil andmeid salvestada.","Menüü","Mängi uuesti","🏆 Rekordid","Viimane mäng","mäng","mängu","mängu","tagasi","Mängi, et püstitada oma esimene rekord!","Koht","Mündid","Tase","Millal","Läbitud tasemed","sellest ajast peale","Rekordid kehtivad kuni mängu sulgemiseni.","Tavaline","🪙 Münt","+1 münt","Ebatavaline","💣 Pomm","−2 münti, −1 elu","Haruldane","❄️ Jäämünt","Aegluup 5 sekundiks","Eepiline","💰 Kullakott","+3 münti","Legendaarne","💎 Teemant","+5 münti","Müütiline","❤️ Süda","+1 elu","Jumalalik","⭐ Täht","+10 münti","Taevalik","🟢 Smaragd","+15 münti","Üliharuldane","💣 Megapomm","−10 münti, −3 elu","Puuduta, lohista, klõpsa või kasuta nooli ← → või klahve A / D.","Iga mängija juhib oma poolt.","Ese","Haruldus","Tõenäosus","Mõju","Esemed ja korvid kiirenevad iga sekundiga.","Voor lõpeb, kui elud saavad otsa.","AI vastu","Vali raskusaste 1–5.","1 — lihtne, 5 — väga raske.","Mängid vasakul poolel • A / D, nooled või puuteekraan.","AI • Raskusaste","Mänguaeg","Piiramatu aeg – loendur jookseb nullist ülespoole.","Tagasiloendus lõpetab vooru, kui kell jõuab 00:00-ni.","Jälgi oma elusid mõlemas režiimis.","∞ Piiramatu","Taimer","Minutid","Sekundid","Edasi","Alusta","Minutid ja sekundid peavad olema vahemikus 0–59.","Sekundid peavad olema täisarv vahemikus 0–59.","Minutid peavad olema täisarv vahemikus 0–59.","Vaja on vähemalt 1 minut","Sina","AI ·","1. mängija","2. mängija","Punane","Oranž","Kollane","Roheline","Helesinine","Sinine","Lilla","Roosa","Türkiissinine","Laimiroheline","Karmiinpunane","Kuldne","Pruun","Hall","Valge","Must","Mängija värv","Kohandatud värv","Kahekesi","Sisesta nimed või jäta väljad tühjaks.","Vasakul · A / D","Paremal · ← / →","Võidab see, kellel on kõige rohkem münte.","Alusta","Jäta vahele","Paus","Kogutud mündid —","Jäänud aega","Kulunud aeg","Jätka","Paus (E)","Tase","❄ 5 s","Mänguaeg","Viik!","Aeg läbi! 00:00","Kordusmäng","Mäng läbi","Mündid —","• Tase","🏆 Parimad tulemused","PÜÜA","AARDEID!","Kutsed pole saadaval. Värskenda oma profiili.","Kutse","kutsus sind mängima!","Mängime koos?","Sinu korv on paremal.","Nõustu","Keeldu","Sõpradega","Mõlemad mängijad peavad Google'iga sisse logima ja valima hüüdnime.","Juhend kahele mängijale","Sinu hüüdnimi —","Sisesta sõbra hüüdnimi. Palu tal avada peamenüü.","Kutsu","Kasuta 2–16 tähte, numbrit või alakriipsu.","See on sinu hüüdnimi. Sisesta hoopis sõbra oma.","Kutse saatmine…","Tühista","Kutse saatmine ebaõnnestus. Kontrolli ühendust.","Ootan kasutajat @",". Kutse aegub 90 sekundi pärast.","Kutsest keelduti","Sinu sõber keeldus.","Kutsu keegi teine","Aeg sai täis. Proovi uuesti.","Kontrolli hüüdnime. Võib-olla on kutse juba ootel.","Ühes arvutis","Vali „Kaks mängijat“. Vasakpoolne mängija kasutab klahve A ja D, parempoolne nooleklahve ← ja →. Telefonis lohista oma poolel.","Erinevates seadmetes","Logi sisse Google'iga. Vali „Sõpradega“, sisesta hüüdnimi ja vajuta „Kutsu“. Sinu sõber nõustub kutsega peamenüüs. Sina mängid vasakul, sõber paremal. Kasuta nooleklahve, A-d ja D-d või puuteekraani.","Võitja","— see, kellel on kõige rohkem münte, kui aeg saab täis või ühel mängijal saavad elud otsa. Mängu peatamiseks vajuta E.","Reeglid","Püüa aardeid ja väldi pomme.","Kasuta klahve A ja D, nooleklahve või puuteekraani.","Esemed ja haruldus","Esemed","Sõpradega","Proovi uuesti","Ühendamine","Sõbra kutsumine","Ühendamine veebis…","Tuba pole saadaval. Kontrolli oma ühendust ja palu sõbral mäng lahti hoida.","PeerJS pole saadaval. Kontrolli oma ühendust ja kasuta kaasaegset veebilehitsejat.","Sõber katkestas ühenduse.","Ühendus katkes. Saada uus kutse.","Ootan sõpra…","Täisekraan","Üksi","Keel","Juhuslik keel","Otsi","Liigutamiseks lohista","Mänguväli","Paus / Heli","Heli","Sõbra hüüdnimi","PÜÜA AARDEID!","2–16 märki","4–8 numbrit"],
"th": ["สายฝนมรกต","เพิ่มมรกต · ชิ้นละ +20","อ่าวเพชร","เพิ่มเพชร · ชิ้นละ +10","ฤดูร้อนสีทอง","เหรียญแต่ละเหรียญให้ +3","แสงเหนือ","ไอเทมตกลงมาช้าลง 25%","คืนที่เต็มไปด้วยดวงดาว","เพิ่มดวงดาว · ชิ้นละ +20","วิ","กิจกรรม","เหตุการณ์สุ่มจะเริ่มในอีก 25 วินาที","โบนัสมีผล 16 วินาทีสำหรับทุกคน","เหตุการณ์แต่ละเหตุการณ์ห่างกัน 25 วินาที","โปรไฟล์ของฉัน","บัญชี","ตั้งค่า","ลงชื่อเข้าใช้ด้วย Google เพื่อใช้ชื่อเล่นเดียวกันบนทุกอุปกรณ์","ลงชื่อเข้าใช้ด้วย Google","ปิดเสียง","เปิดเสียง","ชื่อในเกม","ชื่อเล่น","ชื่อจาก Google","บัญชี Google","เปลี่ยนชื่อ","ออกจากระบบ","ไม่ได้ระบุ","ไม่ได้ระบุ","กำลังโหลดโปรไฟล์…","ไม่สามารถโหลดโปรไฟล์ได้ โปรดตรวจสอบการเชื่อมต่อของคุณ","ลองใหม่","ออกจากระบบ","ถัดไป","บันทึก","กำลังบันทึก…","เราควรเรียกคุณว่าอะไรดี?","ชื่อของคุณ","เลือกชื่อสำหรับใช้ในเกม","กรุณาป้อนชื่อ","ไม่สามารถเปลี่ยนชื่อได้ โปรดลองใหม่อีกครั้ง","กลับ","ชื่อเล่นของคุณ","ใช้ตัวอักษรภาษาอังกฤษหรือรัสเซีย ตัวเลข หรือเครื่องหมาย _ ความยาว 2–16 ตัวอักษร ชื่อเล่นนี้จะผูกติดกับบัญชีของคุณ","ใช้ตัวอักษร ตัวเลข หรือเครื่องหมาย _ ความยาว 2–16 ตัวอักษร ห้ามเว้นวรรค","ชื่อเล่นนี้มีผู้ใช้แล้ว โปรดเลือกชื่ออื่น","ไม่สามารถบันทึกชื่อเล่นได้ โปรดตรวจสอบการเชื่อมต่อของคุณ","คะแนนสูงสุด —","สถิติ","รีเฟรช","โปรไฟล์บนอุปกรณ์นี้","ใช้โปรไฟล์ Google เดียวกันทั้งบนโทรศัพท์และคอมพิวเตอร์ของคุณ","PIN ใช้ได้เฉพาะในเบราว์เซอร์นี้เท่านั้น","ลงชื่อเข้าใช้ด้วย PIN","สร้างบัญชี","กำลังเชื่อมต่อกับ Google…","ออฟไลน์","โปรดตรวจสอบการเชื่อมต่อกับ Google","ลงชื่อเข้าใช้ด้วย Google","คัดลอกชื่อเล่นและสถิติหรือไม่? ข้อมูลเดิมในอุปกรณ์ของคุณจะยังคงอยู่ และ PIN ของคุณจะไม่ถูกส่งไปที่ใดทั้งสิ้น","คัดลอก","ข้ามการโอนย้าย","การลงชื่อเข้าใช้ไม่สมบูรณ์","โปรดอนุญาตให้แสดงป๊อปอัปสำหรับเกมนี้","โปรดตรวจสอบการเชื่อมต่อหรือเลือกบัญชีของคุณอีกครั้ง","ออกจากระบบไม่สำเร็จ โปรดลองใหม่อีกครั้ง","ผู้เล่น","กำลังซิงค์…","บันทึกไปยังโปรไฟล์ Google ของคุณแล้ว","การซิงค์ล้มเหลว แตะ \"รีเฟรช\"","ลงชื่อเข้าใช้","PIN","สำหรับเกมและเบราว์เซอร์นี้เท่านั้น","สร้าง","ชื่อเล่นต้องมีความยาว 2–16 ตัวอักษร","กรอกตัวเลข 4–8 หลัก","โปรดรอสักครู่…","ชื่อเล่นนี้มีผู้ใช้แล้ว โปรดลงชื่อเข้าใช้หรือเลือกชื่ออื่น","ไม่พบโปรไฟล์ในเบราว์เซอร์นี้","รหัส PIN ไม่ถูกต้อง","โปรดใช้ HTTPS และอนุญาตให้เว็บไซต์จัดเก็บข้อมูลได้","เมนู","เล่นอีกครั้ง","🏆 สถิติ","เกมล่าสุด","เกม","เกม","เกม","ที่ผ่านมา","เล่นเพื่อสร้างสถิติแรกของคุณ!","อันดับ","เหรียญ","เลเวล","เวลา","เลเวลที่ผ่าน","นับตั้งแต่นั้น","สถิติจะคงอยู่จนกว่าจะปิดเกม","ทั่วไป","🪙 เหรียญ","+1 เหรียญ","ไม่ค่อยพบ","💣 ระเบิด","−2 เหรียญ, −1 ชีวิต","หายาก","❄️ เหรียญน้ำแข็ง","เคลื่อนที่ช้าลง 5 วินาที","ระดับสูง (Epic)","💰 ถุงทอง","+3 เหรียญ","ระดับตำนาน (Legendary)","💎 เพชร","+5 เหรียญ","ระดับเทพนิยาย (Mythic)","❤️ หัวใจ","+1 ชีวิต","ระดับศักดิ์สิทธิ์ (Divine)","⭐ ดาว","+10 เหรียญ","ระดับสวรรค์ (Celestial)","🟢 มรกต","+15 เหรียญ","หายากพิเศษ","💣 ระเบิดยักษ์","−10 เหรียญ, −3 ชีวิต","แตะ ลาก คลิก หรือใช้ปุ่ม ← → หรือ A / D","ผู้เล่นแต่ละคนควบคุมฝั่งของตนเอง","ไอเทม","ความหายาก","โอกาส","ผลลัพธ์","ไอเทมและตะกร้าจะเคลื่อนที่เร็วขึ้นเรื่อยๆ ทุกวินาที","รอบเกมจะสิ้นสุดลงเมื่อชีวิตหมด","สู้กับ AI","เลือกระดับความยากตั้งแต่ 1 ถึง 5","1 — ง่าย, 5 — ยากมาก","คุณเล่นทางฝั่งซ้าย • ใช้ปุ่ม A / D, ปุ่มลูกศร หรือการสัมผัสหน้าจอ","AI • ระดับความยาก","เวลาในเกม","ไม่จำกัดเวลา (นับเพิ่มจากศูนย์)","การนับถอยหลังจะทำให้รอบเกมสิ้นสุดลงเมื่อถึงเวลา 00:00","คอยระวังจำนวนชีวิตของคุณในทั้งสองโหมด","∞ ไม่จำกัด","นับถอยหลัง","นาที","วินาที","ถัดไป","เริ่ม","นาทีและวินาทีต้องอยู่ในช่วง 0–59","วินาทีต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 59","นาทีต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 59","ต้องกำหนดเวลาอย่างน้อย 1 นาที","คุณ","AI ·","ผู้เล่น 1","ผู้เล่น 2","แดง","ส้ม","เหลือง","เขียว","ฟ้า","น้ำเงิน","ม่วง","ชมพู","เทอร์ควอยซ์","เขียวมะนาว","แดงเข้ม","ทอง","น้ำตาล","เทา","ขาว","ดำ","สีของผู้เล่น","กำหนดสีเอง","สองคน","กรอกชื่อหรือเว้นว่างไว้","ซ้าย · A / D","ขวา · ← / →","ใครเก็บเหรียญได้มากที่สุดเป็นผู้ชนะ","เริ่ม","ข้าม","หยุด","เหรียญที่เก็บได้ —","เวลาที่เหลือ","เวลาที่ผ่านไป","เล่นต่อ","หยุด (E)","ด่าน","❄ 5 วิ","เวลาที่เล่น","เสมอ!","หมดเวลา! 00:00","เล่นใหม่","จบเกม","เหรียญ —","• เลเวล","🏆 คะแนนสูงสุด","รับ","สมบัติ!","ไม่สามารถส่งคำเชิญได้ โปรดรีเฟรชโปรไฟล์ของคุณ","คำเชิญ","ชวนคุณมาเล่น!","เล่นด้วยกันไหม?","ตะกร้าของคุณอยู่ทางด้านขวา","ยอมรับ","ปฏิเสธ","กับเพื่อน","ผู้เล่นทั้งสองคนต้องลงชื่อเข้าใช้ด้วย Google และตั้งชื่อเล่น","คำแนะนำสำหรับผู้เล่นสองคน","ชื่อเล่นของคุณ —","กรอกชื่อเล่นของเพื่อน (บอกให้เพื่อนเปิดเมนูหลักไว้)","เชิญ","ใช้ตัวอักษร ตัวเลข หรือขีดล่าง ความยาว 2–16 ตัว","นั่นคือชื่อเล่นของคุณเอง โปรดกรอกชื่อเล่นของเพื่อนแทน","กำลังส่งคำเชิญ…","ยกเลิก","ส่งคำเชิญไม่สำเร็จ โปรดตรวจสอบการเชื่อมต่อของคุณ","กำลังรอ @",". คำเชิญจะหมดอายุใน 90 วินาที","คำเชิญถูกปฏิเสธ","เพื่อนของคุณปฏิเสธคำเชิญ","เชิญคนอื่น","หมดเวลา ลองใหม่อีกครั้ง","ตรวจสอบชื่อเล่นอีกครั้ง หรืออาจมีคำเชิญที่ค้างอยู่ก่อนแล้ว","บนคอมพิวเตอร์เครื่องเดียวกัน","เลือกโหมดผู้เล่นสองคน ฝั่งซ้ายใช้ปุ่ม A และ D ฝั่งขวาใช้ปุ่ม ← และ → หากเล่นบนโทรศัพท์ ให้ใช้วิธีลากนิ้วในฝั่งของตัวเอง","บนอุปกรณ์แยกกัน","ลงชื่อเข้าใช้ด้วย Google เลือก \"เล่นกับเพื่อน\" กรอกชื่อเล่น แล้วแตะ \"เชิญ\" เพื่อนของคุณจะสามารถกดตอบรับได้ที่เมนูหลัก คุณจะเล่นอยู่ฝั่งซ้าย ส่วนเพื่อนจะอยู่ฝั่งขวา สามารถควบคุมได้ด้วยปุ่มลูกศร ปุ่ม A และ D หรือการสัมผัสหน้าจอ","ผู้ชนะ","— คือผู้ที่เก็บเหรียญได้มากที่สุดเมื่อหมดเวลา หรือเมื่อชีวิตของผู้เล่นคนใดคนหนึ่งหมดลง กดปุ่ม E เพื่อหยุดเกมชั่วคราว","วิธีเล่น","เก็บสมบัติและหลบระเบิด","ใช้ปุ่ม A และ D, ปุ่มลูกศร หรือหน้าจอสัมผัส","ไอเทมและความหายาก","ไอเทม","กับเพื่อน","ลองใหม่อีกครั้ง","กำลังเชื่อมต่อ","เชิญเพื่อน","กำลังเชื่อมต่อออนไลน์…","ไม่พบห้อง โปรดตรวจสอบการเชื่อมต่อของคุณและให้เพื่อนของคุณเปิดเกมค้างไว้","ไม่สามารถใช้งาน PeerJS ได้ โปรดตรวจสอบการเชื่อมต่อของคุณและใช้เบราว์เซอร์เวอร์ชันใหม่","เพื่อนของคุณตัดการเชื่อมต่อแล้ว","การเชื่อมต่อขาดหาย โปรดส่งคำเชิญใหม่","กำลังรอเพื่อน…","เต็มหน้าจอ","คนเดียว","ภาษา","ภาษาแบบสุ่ม","ค้นหา","ลากเพื่อย้าย","พื้นที่เล่น","หยุด / เสียง","เสียง","ชื่อเล่นของเพื่อน","รับ สมบัติ!","2–16 ตัวอักษร","4–8 ตัวเลข"],
"vi": ["Mưa ngọc lục bảo","Thêm ngọc lục bảo · +20 mỗi viên","Vịnh kim cương","Thêm kim cương · +10 mỗi viên","Mùa hè vàng","Mỗi đồng xu mang lại +3 điểm","Bắc cực quang","Các vật phẩm rơi chậm hơn 25%","Đêm đầy sao","Thêm ngôi sao · +20 mỗi ngôi sao","s","Sự kiện","Một sự kiện ngẫu nhiên sẽ bắt đầu sau 25 giây.","Tiền thưởng kéo dài 16 giây cho tất cả mọi người.","Các sự kiện cách nhau 25 giây.","Hồ sơ của tôi","Tài khoản","Cài đặt","Đăng nhập bằng Google để sử dụng một biệt danh trên tất cả các thiết bị.","Đăng nhập bằng Google","Tắt tiếng","Bật tiếng","Tên trong trò chơi","Biệt danh","Tên trên Google","Tài khoản Google","Đổi tên","Đăng xuất","Chưa cung cấp","Chưa cung cấp","Đang tải hồ sơ…","Không thể tải hồ sơ. Vui lòng kiểm tra kết nối của bạn.","Thử lại","Đăng xuất","Tiếp theo","Lưu","Đang lưu…","Chúng tôi nên gọi bạn là gì?","Tên của bạn","Chọn bất kỳ tên nào cho trò chơi.","Vui lòng nhập tên.","Không thể đổi tên. Vui lòng thử lại.","Quay lại","Biệt danh của bạn","Sử dụng 2–16 ký tự (tiếng Anh hoặc tiếng Nga), chữ số hoặc dấu gạch dưới (_). Biệt danh này sẽ gắn liền với tài khoản của bạn.","Sử dụng 2–16 ký tự, chữ số hoặc dấu gạch dưới (_). Không dùng khoảng trắng.","Biệt danh đã có người sử dụng. Vui lòng chọn tên khác.","Không thể lưu biệt danh. Vui lòng kiểm tra kết nối của bạn.","Điểm cao nhất —","Kỷ lục","Làm mới","Hồ sơ trên thiết bị này.","Sử dụng một hồ sơ Google trên cả điện thoại và máy tính của bạn.","Mã PIN chỉ có tác dụng trong trình duyệt này.","Đăng nhập bằng mã PIN","Tạo tài khoản","Đang kết nối với Google…","Đang ngoại tuyến","Vui lòng kiểm tra kết nối của bạn với Google.","Đăng nhập bằng Google","Sao chép biệt danh và các kỷ lục? Bản sao cục bộ của bạn vẫn được giữ nguyên. Mã PIN của bạn sẽ không bao giờ bị gửi đi.","Sao chép","Bỏ qua chuyển dữ liệu","Đăng nhập chưa hoàn tất","Vui lòng cho phép cửa sổ bật lên (pop-up) cho trò chơi này.","Vui lòng kiểm tra kết nối hoặc chọn lại tài khoản của bạn.","Đăng xuất không thành công. Vui lòng thử lại.","Người chơi","Đang đồng bộ hóa…","Đã lưu vào hồ sơ Google của bạn","Đồng bộ hóa thất bại. Hãy nhấn Làm mới.","Đăng nhập","Mã PIN","Chỉ dành cho trò chơi và trình duyệt này.","Tạo","Biệt danh phải có từ 2–16 ký tự.","Nhập 4–8 chữ số.","Vui lòng đợi…","Biệt danh đã có người sử dụng. Hãy đăng nhập hoặc chọn tên khác.","Không tìm thấy hồ sơ trong trình duyệt này.","Mã PIN không chính xác.","Vui lòng sử dụng HTTPS và cho phép lưu trữ dữ liệu trang web.","Menu","Chơi lại","🏆 Kỷ lục","Trò chơi gần nhất","trò chơi","trò chơi","trò chơi","trước","Hãy chơi để thiết lập kỷ lục đầu tiên của bạn!","Xếp hạng","Xu","Cấp độ","Thời điểm","Số cấp độ đã vượt qua","kể từ đó","Các kỷ lục chỉ tồn tại cho đến khi trò chơi kết thúc.","Thông thường","🪙 Xu","+1 xu","Ít phổ biến","💣 Bom","−2 xu, −1 mạng","Hiếm","❄️ Xu băng","Làm chậm trong 5 giây","Sử thi","💰 Túi vàng","+3 xu","Huyền thoại","💎 Kim cương","+5 xu","Thần thoại","❤️ Trái tim","+1 mạng","Thiêng liêng","⭐ Ngôi sao","+10 xu","Thiên giới","🟢 Ngọc lục bảo","+15 xu","Cực hiếm","💣 Siêu bom","−10 xu, −3 mạng","Chạm, kéo, nhấp chuột hoặc sử dụng phím ← → hoặc A / D.","Mỗi người chơi điều khiển phía của riêng mình.","Vật phẩm","Độ hiếm","Tỷ lệ xuất hiện","Hiệu ứng","Các vật phẩm và giỏ sẽ tăng tốc độ theo từng giây.","Vòng chơi kết thúc khi hết mạng.","Đấu AI","Chọn độ khó từ 1 đến 5.","1 — dễ, 5 — rất khó.","Bạn chơi ở phía bên trái • A / D, các phím mũi tên hoặc cảm ứng.","AI • Độ khó","Thời gian chơi","Thời gian không giới hạn (đếm tăng dần từ 0).","Đếm ngược (kết thúc vòng chơi khi về 00:00).","Hãy chú ý đến số mạng của bạn trong cả hai chế độ.","∞ Không giới hạn","Đếm ngược","Phút","Giây","Tiếp theo","Bắt đầu","Số phút và giây phải nằm trong khoảng 0–59.","Số giây phải là số nguyên từ 0 đến 59.","Số phút phải là số nguyên từ 0 đến 59.","Cần ít nhất 1 phút","Bạn","AI ·","Người chơi 1","Người chơi 2","Đỏ","Cam","Vàng","Xanh lá","Xanh da trời","Xanh dương","Tím","Hồng","Xanh ngọc","Xanh nõn chuối","Đỏ thẫm","Vàng kim","Nâu","Xám","Trắng","Đen","Màu của người chơi","Màu tùy chỉnh","Hai người","Nhập tên hoặc để trống các ô này.","Trái · A / D","Phải · ← / →","Ai thu thập được nhiều xu nhất sẽ thắng.","Bắt đầu","Bỏ qua","Tạm dừng","Số xu đã thu thập —","Thời gian còn lại","Thời gian đã trôi qua","Tiếp tục","Tạm dừng (E)","Cấp độ","❄ 5 s","Thời gian chơi","Hòa!","Hết thời gian! 00:00","Chơi lại","Trò chơi kết thúc","Số xu —","• Cấp độ","🏆 Điểm cao nhất","HỨNG","KHO BÁU!","Không thể gửi lời mời. Vui lòng làm mới hồ sơ của bạn.","Lời mời","đã mời bạn chơi cùng!","Chơi cùng nhau không?","Giỏ của bạn nằm ở phía bên phải.","Chấp nhận","Từ chối","Cùng bạn","Cả hai người chơi đều phải đăng nhập bằng Google và chọn biệt danh.","Hướng dẫn cho hai người chơi","Biệt danh của bạn —","Nhập biệt danh của bạn bè. Hãy nhờ họ mở menu chính.","Mời","Sử dụng từ 2–16 ký tự, bao gồm chữ cái, chữ số hoặc dấu gạch dưới.","Đây là biệt danh của bạn. Hãy nhập biệt danh của bạn bè thay vào đó.","Đang gửi lời mời…","Hủy","Gửi lời mời thất bại. Vui lòng kiểm tra kết nối của bạn.","Đang chờ @",". Lời mời sẽ hết hạn sau 90 giây.","Lời mời bị từ chối","Bạn của bạn đã từ chối.","Mời người khác","Hết thời gian chờ. Vui lòng thử lại.","Kiểm tra lại biệt danh. Có thể đã có một lời mời đang chờ xử lý.","Trên cùng một thiết bị","Chọn chế độ Hai người chơi. Người bên trái sử dụng phím A và D, người bên phải sử dụng phím ← và →. Trên điện thoại, hãy vuốt ở phía màn hình của bạn.","Trên các thiết bị khác nhau","Đăng nhập bằng Google. Chọn \"Với bạn bè\", nhập biệt danh rồi nhấn \"Mời\". Bạn của bạn sẽ chấp nhận lời mời trong menu chính. Bạn chơi ở phía bên trái, bạn của bạn ở phía bên phải. Sử dụng các phím mũi tên, A và D, hoặc thao tác chạm.","Người chiến thắng","— là người thu thập được nhiều xu nhất khi hết thời gian hoặc khi một trong hai người chơi hết mạng. Nhấn phím E để tạm dừng.","Cách chơi","Thu thập kho báu và tránh bom.","Sử dụng phím A và D, các phím mũi tên hoặc thao tác chạm.","Vật phẩm và độ hiếm","Vật phẩm","Cùng bạn","Thử lại","Đang kết nối","Mời bạn bè","Đang kết nối trực tuyến…","Phòng không khả dụng. Vui lòng kiểm tra kết nối của bạn và nhờ bạn của bạn giữ trò chơi đang mở.","PeerJS không khả dụng. Vui lòng kiểm tra kết nối và sử dụng trình duyệt hiện đại.","Bạn của bạn đã ngắt kết nối.","Mất kết nối. Hãy gửi lời mời mới.","Đang chờ bạn bè…","Toàn màn hình","Một người","Ngôn ngữ","Ngôn ngữ ngẫu nhiên","Tìm kiếm","Kéo để di chuyển","Khu vực chơi","Tạm dừng / Âm thanh","Âm thanh","Biệt danh của bạn bè","HỨNG KHO BÁU!","2–16 ký tự","4–8 chữ số"],
"id": ["Hujan zamrud","Lebih banyak zamrud · +20 per item","Teluk berlian","Lebih banyak berlian · +10 per item","Musim panas keemasan","Setiap koin memberikan +3","Cahaya utara","Item jatuh 25% lebih lambat","Malam berbintang","Lebih banyak bintang · +20 per item","s","Acara","Peristiwa acak akan dimulai dalam 25 detik.","Bonus berlangsung selama 16 detik untuk semua pemain.","Jeda antarperistiwa adalah 25 detik.","Profil saya","Akun","Pengaturan","Masuk dengan Google untuk menggunakan satu nama panggilan di semua perangkat.","Masuk dengan Google","Bisukan","Bunyikan","Nama dalam game","Nama panggilan","Nama Google","Akun Google","Ubah nama","Keluar","Tidak tersedia","Tidak tersedia","Memuat profil…","Tidak dapat memuat profil. Periksa koneksi Anda.","Coba lagi","Keluar","Berikutnya","Simpan","Menyimpan…","Siapa nama Anda?","Nama Anda","Pilih nama apa pun untuk game ini.","Masukkan nama.","Tidak dapat mengubah nama. Coba lagi.","Kembali","Nama panggilan Anda","Gunakan 2–16 huruf (Inggris atau Rusia), angka, atau karakter _. Nama panggilan ini akan tetap terikat dengan akun Anda.","Gunakan 2–16 huruf, angka, atau karakter _. Tanpa spasi.","Nama panggilan sudah digunakan. Pilih yang lain.","Tidak dapat menyimpan nama panggilan. Periksa koneksi Anda.","Skor terbaik —","Rekor","Muat ulang","Profil di perangkat ini.","Gunakan satu profil Google di ponsel dan komputer Anda.","PIN hanya berfungsi di browser ini.","Masuk dengan PIN","Buat akun","Menghubungkan ke Google…","Offline","Periksa koneksi Anda ke Google.","Masuk dengan Google","Salin nama panggilan dan rekor? Data lokal Anda akan tetap ada. PIN Anda tidak akan pernah dikirim.","Salin","Lewati transfer","Proses masuk belum selesai","Izinkan pop-up untuk game ini.","Periksa koneksi Anda atau pilih kembali akun Anda.","Gagal keluar. Coba lagi.","Pemain","Menyinkronkan…","Disimpan ke profil Google Anda","Sinkronisasi gagal. Ketuk Muat ulang.","Masuk","PIN","Hanya untuk permainan dan peramban ini.","Buat","Nama panggilan harus terdiri dari 2–16 karakter.","Masukkan 4–8 digit.","Tunggu sebentar…","Nama panggilan sudah digunakan. Masuk atau pilih yang lain.","Profil tidak ditemukan di peramban ini.","PIN salah.","Gunakan HTTPS dan izinkan penyimpanan situs.","Menu","Main lagi","🏆 Rekor","Permainan terakhir","permainan","permainan","permainan","yang lalu","Mainkan untuk mencetak rekor pertamamu!","Peringkat","Koin","Level","Waktu","Level yang diselesaikan","sejak saat itu","Rekor hanya bertahan hingga permainan ditutup.","Umum","🪙 Koin","+1 koin","Tidak umum","💣 Bom","−2 koin, −1 nyawa","Langka","❄️ Koin es","Gerakan lambat selama 5 detik","Epik","💰 Kantong emas","+3 koin","Legendaris","💎 Berlian","+5 koin","Mitis","❤️ Hati","+1 nyawa","Ilahi","⭐ Bintang","+10 koin","Surgawi","🟢 Zamrud","+15 koin","Sangat langka","💣 Mega bom","−10 koin, −3 nyawa","Ketuk, seret, klik, atau gunakan ← → atau A / D.","Setiap pemain mengendalikan sisinya masing-masing.","Item","Kelangkaan","Peluang","Efek","Item dan keranjang bergerak semakin cepat setiap detiknya.","Putaran berakhir saat nyawa habis.","Lawan AI","Pilih tingkat kesulitan dari 1 hingga 5.","1 — mudah, 5 — sangat sulit.","Kamu bermain di sisi kiri • A / D, tombol panah, atau sentuhan.","AI • Tingkat kesulitan","Waktu permainan","Waktu tidak terbatas dihitung naik dari nol.","Hitung mundur akan mengakhiri putaran pada 00:00.","Perhatikan jumlah nyawamu di kedua mode.","∞ Tanpa batas","Hitung mundur","Menit","Detik","Berikutnya","Mulai","Menit dan detik harus bernilai 0–59.","Detik harus berupa bilangan bulat dari 0 hingga 59.","Menit harus berupa bilangan bulat dari 0 hingga 59.","Minimal diperlukan 1 menit","Kamu","AI ·","Pemain 1","Pemain 2","Merah","Oranye","Kuning","Hijau","Biru langit","Biru","Ungu","Merah muda","Turkois","Hijau limau","Merah tua","Emas","Cokelat","Abu-abu","Putih","Hitam","Warna pemain","Warna kustom","Berdua","Masukkan nama atau biarkan kolom kosong.","Kiri · A / D","Kanan · ← / →","Kumpulkan koin terbanyak untuk menang.","Mulai","Lewati","Jeda","Koin yang terkumpul —","Sisa waktu","Waktu berlalu","Lanjut","Jeda (E)","Lv.","❄ 5 s","Durasi permainan","Seri!","Waktu habis! 00:00","Main lagi","Permainan berakhir","Koin —","• Level","🏆 Skor terbaik","TANGKAP","HARTA!","Undangan tidak tersedia. Muat ulang profil Anda.","Undangan","mengundang Anda untuk bermain!","Main bersama?","Keranjang Anda ada di sebelah kanan.","Terima","Tolak","Bersama teman","Kedua pemain harus masuk dengan Google dan memilih nama panggilan.","Panduan dua pemain","Nama panggilan Anda —","Masukkan nama panggilan teman Anda. Minta mereka untuk membuka menu utama.","Undang","Gunakan 2–16 huruf, angka, atau garis bawah.","Itu adalah nama panggilan Anda. Masukkan nama panggilan teman Anda.","Mengirim undangan…","Batal","Undangan gagal. Periksa koneksi Anda.","Menunggu @",". Undangan kedaluwarsa dalam 90 detik.","Undangan ditolak","Teman Anda menolak.","Undang orang lain","Waktu habis. Coba lagi.","Periksa nama panggilannya. Mungkin sudah ada undangan yang tertunda.","Pada satu komputer","Pilih Dua pemain. Pemain kiri menggunakan A dan D, pemain kanan menggunakan ← dan →. Di ponsel, geser di sisi Anda masing-masing.","Pada perangkat terpisah","Masuk dengan Google. Pilih Bersama teman, masukkan nama panggilan, lalu ketuk Undang. Teman Anda menerima undangan di menu utama. Anda bermain di sisi kiri, teman Anda di sisi kanan. Gunakan tombol panah, A dan D, atau layar sentuh.","Pemenang","— siapa pun yang mengumpulkan koin terbanyak saat waktu habis atau nyawa salah satu pemain habis. Tekan E untuk menjeda.","Cara main","Tangkap harta karun dan hindari bom.","Gunakan tombol A dan D, tombol panah, atau layar sentuh.","Item dan tingkat kelangkaan","Item","Bersama teman","Coba lagi","Menghubungkan","Mengundang teman","Menghubungkan secara daring…","Ruangan tidak tersedia. Periksa koneksi Anda dan minta teman Anda untuk tetap membuka permainan.","PeerJS tidak tersedia. Periksa koneksi Anda dan gunakan peramban modern.","Teman Anda terputus.","Koneksi terputus. Kirim undangan baru.","Menunggu teman…","Layar penuh","Sendiri","Bahasa","Bahasa acak","Cari","Seret untuk memindahkan","Area permainan","Jeda / Suara","Suara","Nama panggilan teman","TANGKAP HARTA!","2–16 karakter","4–8 digit"],
"ms": ["Hujan zamrud","Lebih banyak zamrud · +20 setiap satu","Teluk berlian","Lebih banyak berlian · +10 setiap satu","Musim panas keemasan","Setiap syiling memberikan +3","Aurora (Cahaya Utara)","Objek jatuh 25% lebih perlahan","Malam berbintang","Lebih banyak bintang · +20 setiap satu","s","Acara","Satu peristiwa rawak akan bermula dalam 25 saat.","Bonus ini berlangsung selama 16 saat untuk semua orang.","Peristiwa berlaku dengan selang masa 25 saat.","Profil saya","Akaun","Tetapan","Log masuk dengan Google untuk menggunakan satu nama panggilan pada semua peranti.","Log masuk dengan Google","Redam","Nyahredam","Nama dalam permainan","Nama panggilan","Nama Google","Akaun Google","Tukar nama","Log keluar","Tidak dinyatakan","Tidak dinyatakan","Sedang memuatkan profil…","Tidak dapat memuatkan profil. Semak sambungan anda.","Cuba lagi","Log keluar","Seterusnya","Simpan","Sedang menyimpan…","Apakah nama yang patut kami panggil anda?","Nama anda","Pilih sebarang nama untuk permainan ini.","Masukkan nama.","Tidak dapat menukar nama. Cuba lagi.","Kembali","Nama panggilan anda","Gunakan 2–16 huruf (Inggeris atau Rusia), digit, atau _. Nama panggilan anda kekal dengan akaun ini.","Gunakan 2–16 huruf, digit, atau _. Tiada ruang kosong.","Nama panggilan telah digunakan. Pilih yang lain.","Tidak dapat menyimpan nama panggilan. Semak sambungan anda.","Skor terbaik —","Rekod","Segarkan","Profil pada peranti ini.","Gunakan satu profil Google pada telefon dan komputer anda.","PIN hanya berfungsi dalam pelayar ini.","Log masuk dengan PIN","Buat akaun","Sedang menyambung ke Google…","Luar talian","Semak sambungan anda ke Google.","Log masuk Google","Salin nama panggilan dan rekod? Salinan tempatan anda akan kekal. PIN anda tidak akan dihantar.","Salin","Langkau pemindahan","Log masuk tidak lengkap","Benarkan tetingkap timbul (pop-up) untuk permainan ini.","Semak sambungan anda atau pilih akaun anda sekali lagi.","Gagal log keluar. Cuba lagi.","Pemain","Sedang menyegerakkan…","Disimpan ke profil Google anda","Penyegerakan gagal. Ketik Segarkan.","Log masuk","PIN","Hanya untuk permainan dan pelayar ini.","Cipta","Nama panggilan mestilah 2–16 aksara.","Masukkan 4–8 digit.","Sebentar…","Nama panggilan telah digunakan. Log masuk atau pilih yang lain.","Profil tidak ditemui dalam pelayar ini.","PIN salah.","Gunakan HTTPS dan benarkan storan laman.","Menu","Main lagi","🏆 Rekod","Permainan terakhir","permainan","permainan","permainan","yang lalu","Main untuk mencatat rekod pertama anda!","Kedudukan","Syiling","Tahap","Masa","Tahap yang dilalui","sejak itu","Rekod kekal sehingga permainan ditutup.","Biasa","🪙 Syiling","+1 syiling","Kurang biasa","💣 Bom","−2 syiling, −1 nyawa","Jarang","❄️ Syiling ais","Gerakan perlahan selama 5 saat","Epik","💰 Beg emas","+3 syiling","Legenda","💎 Berlian","+5 syiling","Mitik","❤️ Hati","+1 nyawa","Ilahi","⭐ Bintang","+10 syiling","Surgawi","🟢 Zamrud","+15 syiling","Sangat jarang","💣 Mega bom","−10 syiling, −3 nyawa","Ketik, seret, klik atau gunakan ← → atau A / D.","Setiap pemain mengawal bahagian masing-masing.","Item","Tahap kelangkaan","Kebarangkalian","Kesan","Item dan bakul bergerak semakin laju setiap saat.","Pusingan tamat apabila nyawa habis.","Lawan AI","Pilih tahap kesukaran dari 1 hingga 5.","1 — mudah, 5 — sangat sukar.","Anda bermain di sebelah kiri • A / D, anak panah atau sentuhan.","AI • Tahap kesukaran","Masa permainan","Masa tanpa had akan mengira naik dari sifar.","Kiraan detik akan menamatkan pusingan pada 00:00.","Perhatikan jumlah nyawa anda dalam kedua-dua mod.","∞ Tanpa had","Kira detik","Minit","Saat","Seterusnya","Mula","Minit dan saat mestilah antara 0–59.","Saat mestilah nombor bulat dari 0 hingga 59.","Minit mestilah nombor bulat dari 0 hingga 59.","Sekurang-kurangnya 1 minit diperlukan","Anda","AI ·","Pemain 1","Pemain 2","Merah","Oren","Kuning","Hijau","Biru langit","Biru","Ungu","Merah jambu","Turkois","Hijau limau","Merah tua","Emas","Coklat","Kelabu","Putih","Hitam","Warna pemain","Warna tersuai","Berdua","Masukkan nama atau biarkan ruang kosong.","Kiri · A / D","Kanan · ← / →","Kumpul syiling terbanyak untuk menang.","Mula","Langkau","Jeda","Syiling dikumpul —","Masa berbaki","Masa berlalu","Teruskan","Jeda (E)","Tahap","❄ 5 s","Masa bermain","Seri!","Masa tamat! 00:00","Main semula","Permainan tamat","Syiling —","• Tahap","🏆 Skor terbaik","TANGKAP","HARTA!","Jemputan tidak tersedia. Segarkan profil anda.","Jemputan","menjemput anda untuk bermain!","Main bersama?","Bakul anda berada di sebelah kanan.","Terima","Tolak","Dengan rakan","Kedua-dua pemain mesti log masuk dengan Google dan memilih nama panggilan.","Panduan untuk dua pemain","Nama panggilan anda —","Masukkan nama panggilan rakan anda. Minta mereka buka menu utama.","Jemput","Gunakan 2–16 huruf, digit, atau garis bawah.","Itu nama panggilan anda. Sila masukkan nama panggilan rakan anda.","Menghantar jemputan…","Batal","Jemputan gagal. Semak sambungan anda.","Menunggu @",". Jemputan tamat tempoh dalam 90 saat.","Jemputan ditolak","Rakan anda menolak.","Jemput orang lain","Masa tamat. Cuba lagi.","Semak nama panggilan tersebut. Mungkin sudah ada jemputan yang belum dijawab.","Pada satu komputer","Pilih 'Dua pemain'. Pemain di kiri menggunakan A dan D, pemain di kanan menggunakan ← dan →. Pada telefon, seret di bahagian anda.","Pada peranti berasingan","Log masuk dengan Google. Pilih 'Bersama rakan', masukkan nama panggilan, dan ketik 'Jemput'. Rakan anda menerima jemputan melalui menu utama. Anda bermain di sebelah kiri, rakan anda di sebelah kanan. Gunakan kekunci anak panah, A dan D, atau skrin sentuh.","Pemenang","— sesiapa yang mengumpul syiling terbanyak apabila masa tamat atau nyawa salah seorang pemain habis. Tekan E untuk menjeda.","Cara bermain","Tangkap harta karun dan elakkan bom.","Gunakan kekunci A dan D, kekunci anak panah, atau skrin sentuh.","Barangan dan tahap kelangkaan","Barangan","Dengan rakan","Cuba lagi","Sedang menyambung","Menjemput rakan","Menyambung dalam talian…","Bilik tidak tersedia. Semak sambungan anda dan minta rakan anda untuk membiarkan permainan tetap dibuka.","PeerJS tidak tersedia. Semak sambungan anda dan gunakan pelayar web moden.","Rakan anda telah terputus sambungan.","Sambungan terputus. Hantar jemputan baharu.","Menunggu rakan…","Skrin penuh","Solo","Bahasa","Bahasa rawak","Cari","Seret untuk bergerak","Ruang permainan","Jeda / Bunyi","Bunyi","Nama panggilan rakan","TANGKAP HARTA!","2–16 aksara","4–8 digit"],
"fa": ["باران زمرد","زمرد‌های بیشتر · هر کدام +20","خلیج الماس","الماس‌های بیشتر · هر کدام +10","تابستان طلایی","هر سکه +3 امتیاز می‌دهد","شفق قطبی","سرعت سقوط آیتم‌ها 25٪ کمتر می‌شود","شب پرستاره","ستاره‌های بیشتر · هر کدام +20","ث","رویدادها","یک رویداد تصادفی تا 25 ثانیه دیگر شروع می‌شود.","این پاداش برای همه 16 ثانیه فعال می‌ماند.","فاصله بین رویدادها 25 ثانیه است.","پروفایل من","حساب","تنظیمات","برای استفاده از یک نام مستعار در تمام دستگاه‌ها، با حساب گوگل وارد شوید.","ورود با گوگل","بی‌صدا","با‌صدا","نام در بازی","نام مستعار","نام در گوگل","حساب گوگل","تغییر نام","خروج","وارد نشده","وارد نشده","در حال بارگذاری پروفایل…","بارگذاری پروفایل امکان‌پذیر نبود. اتصال خود را بررسی کنید.","تلاش مجدد","خروج","بعدی","ذخیره","در حال ذخیره…","شما را چه بنامیم؟","نام شما","یک نام برای بازی انتخاب کنید.","یک نام وارد کنید.","تغییر نام انجام نشد. دوباره تلاش کنید.","بازگشت","نام مستعار شما","از 2 تا 16 حرف (انگلیسی یا روسی)، عدد یا علامت «_» استفاده کنید. نام مستعار شما به این حساب متصل می‌ماند.","از 2 تا 16 حرف، عدد یا علامت «_» استفاده کنید. بدون فاصله.","این نام مستعار قبلاً انتخاب شده است. نام دیگری برگزینید.","ذخیره نام مستعار امکان‌پذیر نبود. اتصال خود را بررسی کنید.","بهترین امتیاز —","رکوردها","به‌روزرسانی","پروفایل روی این دستگاه.","از یک پروفایل گوگل روی گوشی و کامپیوتر خود استفاده کنید.","کد پین (PIN) فقط در همین مرورگر کار می‌کند.","ورود با کد پین","ایجاد حساب","در حال اتصال به گوگل…","آفلاین","اتصال خود به گوگل را بررسی کنید.","ورود با گوگل","آیا می‌خواهید نام مستعار و رکوردها را منتقل کنید؟ نسخه محلی (روی دستگاه) باقی می‌ماند. کد پین شما هرگز ارسال نمی‌شود.","کپی","انتقال نده","ورود کامل نشد","اجازه دهید پنجره‌های پاپ‌آپ (pop-up) برای این بازی باز شوند.","اتصال خود را بررسی کنید یا دوباره حساب کاربری‌تان را انتخاب نمایید.","خروج انجام نشد. دوباره تلاش کنید.","بازیکن","در حال همگام‌سازی…","در پروفایل گوگل شما ذخیره شد","همگام‌سازی ناموفق بود. دکمه به‌روزرسانی را بزنید.","ورود","کد پین (PIN)","فقط برای این بازی و مرورگر.","ایجاد","نام مستعار باید بین 2 تا 16 کاراکتر باشد.","4 تا 8 رقم وارد کنید.","لحظه‌ای صبر کنید…","این نام مستعار قبلاً انتخاب شده است. وارد شوید یا نام دیگری برگزینید.","پروفایلی در این مرورگر یافت نشد.","کد (PIN) نادرست است.","از HTTPS استفاده کنید و اجازه ذخیره‌سازی داده‌ها توسط سایت را بدهید.","منو","دوباره","🏆 رکوردها","آخرین بازی","بازی","بازی‌ها","بازی‌ها","پیش","بازی کنید تا اولین رکورد خود را ثبت کنید!","رتبه","سکه","سطح","زمان","سطوح پشت‌سر گذاشته‌شده","از آن زمان","رکوردها تا زمان بسته شدن بازی باقی می‌مانند.","معمولی","🪙 سکه","1+ سکه","غیرمعمول","💣 بمب","2- سکه، 1- جان","کمیاب","❄️ سکه یخی","حرکت آهسته به مدت 5 ثانیه","حماسی","💰 کیسه طلا","3+ سکه","افسانه‌ای","💎 الماس","5+ سکه","اساطیری","❤️ قلب","1+ جان","الهی","⭐ ستاره","10+ سکه","آسمانی","🟢 زمرد","15+ سکه","بسیار کمیاب","💣 مگا بمب","10- سکه، 3- جان","ضربه بزنید، بکشید، کلیک کنید یا از کلیدهای ← → یا A / D استفاده نمایید.","هر بازیکن سمت خود را کنترل می‌کند.","آیتم","میزان کمیابی","احتمال","اثر","سرعت آیتم‌ها و سبدها هر ثانیه افزایش می‌یابد.","وقتی جان‌ها تمام شوند، دور بازی به پایان می‌رسد.","با رایانه","سطح دشواری را از 1 تا 5 انتخاب کنید.","1 — آسان، 5 — بسیار دشوار.","شما در سمت چپ بازی می‌کنید • با کلیدهای A / D، فلش‌ها یا لمس صفحه.","هوش مصنوعی (AI) • سطح دشواری","زمان بازی","در حالت نامحدود، زمان از صفر به بالا می‌شمارد.","در حالت شمارش معکوس، با رسیدن زمان به 00:00، دور بازی تمام می‌شود.","در هر دو حالت، مراقب تعداد جان‌های خود باشید.","∞ نامحدود","شمارش معکوس","دقیقه","ثانیه","بعدی","شروع","دقیقه و ثانیه باید بین 0 تا 59 باشند.","ثانیه باید یک عدد صحیح بین 0 تا 59 باشد.","دقیقه باید یک عدد صحیح بین 0 تا 59 باشد.","حداقل 1 دقیقه مورد نیاز است","شما","هوش مصنوعی ·","بازیکن 1","بازیکن 2","قرمز","نارنجی","زرد","سبز","آبی آسمانی","آبی","بنفش","صورتی","فیروزه‌ای","سبز لیمویی","زرشکی","طلایی","قهوه‌ای","خاکستری","سفید","سیاه","رنگ بازیکن","رنگ دلخواه","دونفره","نام‌ها را وارد کنید یا کادرها را خالی بگذارید.","سمت چپ · A / D","سمت راست · ← / →","هر کس سکه بیشتری جمع کند، برنده است.","شروع","رد شدن","مکث","سکه‌های جمع‌آوری‌شده —","زمان باقی‌مانده","زمان سپری‌شده","ادامه","مکث (E)","مرحله","❄ 5 ث","مدت زمان بازی","مساوی!","زمان تمام شد! 00:00","بازی مجدد","پایان بازی","سکه‌ها —","• سطح","🏆 بهترین امتیازها","گنج‌ها را","بگیر!","دعوت‌نامه‌ها در دسترس نیستند. پروفایل خود را به‌روزرسانی کنید.","دعوت‌نامه","شما را به بازی دعوت کرد!","با هم بازی کنیم؟","سبد شما در سمت راست قرار دارد.","قبول","رد","با دوستان","هر دو بازیکن باید با حساب گوگل وارد شوند و یک نام مستعار انتخاب کنند.","راهنمای بازی دونفره","نام مستعار شما —","نام مستعار دوستتان را وارد کنید. از او بخواهید منوی اصلی را باز کند.","دعوت","از 2 تا 16 حرف، عدد یا زیرخط (_) استفاده کنید.","این نام مستعار خودتان است. نام مستعار دوستتان را وارد کنید.","در حال ارسال دعوت‌نامه…","لغو","ارسال دعوت‌نامه ناموفق بود. اتصال خود را بررسی کنید.","در انتظار @",". دعوت‌نامه تا 90 ثانیه دیگر منقضی می‌شود.","دعوت‌نامه رد شد","دوستتان دعوت را رد کرد.","دعوت از شخص دیگر","زمان به پایان رسید. دوباره تلاش کنید.","نام مستعار را بررسی کنید. ممکن است از قبل دعوت‌نامه‌ای در انتظار باشد.","روی یک کامپیوتر","گزینه «دو بازیکن» را انتخاب کنید. بازیکن سمت چپ از کلیدهای A و D، و بازیکن سمت راست از کلیدهای ← و → استفاده می‌کنند. در گوشی، در سمت مربوط به خودتان انگشت بکشید.","روی دستگاه‌های جداگانه","با حساب گوگل وارد شوید. گزینه «با دوستان» را انتخاب کنید، نام مستعاری وارد کرده و دکمه «دعوت» را بزنید. دوستتان باید در منوی اصلی دعوت را بپذیرد. شما در سمت چپ و دوستتان در سمت راست بازی می‌کنید. از کلیدهای جهت‌نما، A و D یا لمس صفحه استفاده کنید.","برنده","— کسی که وقتی زمان تمام می‌شود یا جان‌های یکی از بازیکنان به پایان می‌رسد، بیشترین سکه را داشته باشد. برای توقف بازی، کلید E را فشار دهید.","راهنما","گنج‌ها را بگیرید و از بمب‌ها دوری کنید.","از کلیدهای A و D، کلیدهای جهت‌نما یا لمس صفحه استفاده کنید.","آیتم‌ها و میزان کمیابی","آیتم‌ها","با دوستان","تلاش مجدد","در حال اتصال","دعوت از یک دوست","در حال اتصال به اینترنت…","اتاق در دسترس نیست. اتصال خود را بررسی کنید و از دوستتان بخواهید بازی را باز نگه دارد.","سرویس PeerJS در دسترس نیست. اتصال خود را بررسی کنید و از یک مرورگر به‌روز استفاده کنید.","دوست شما قطع اتصال کرد.","اتصال قطع شد. دعوت‌نامه جدیدی ارسال کنید.","در انتظار دوست…","تمام‌صفحه","تک‌نفره","زبان","زبان تصادفی","جستجو","برای حرکت، بکشید (درگ کنید)","محیط بازی","مکث / صدا","صدا","نام مستعار دوست","گنج‌ها را بگیر!","2 تا 16 کاراکتر","4 تا 8 رقم"],
"ur": ["زمرد کی بارش","مزید زمرد · ہر ایک پر +20","ہیروں کی خلیج","مزید ہیرے · ہر ایک پر +10","سنہری موسمِ گرما","ہر سکہ +3 دیتا ہے","شمالی روشنیاں (ناردرن لائٹس)","اشیاء 25 فیصد زیادہ آہستہ گرتی ہیں","تاروں بھری رات","مزید ستارے · ہر ایک پر +20","s","تقریبات","ایک بے ترتیب (رینڈم) ایونٹ 25 سیکنڈ میں شروع ہوگا۔","یہ بونس سب کے لیے 16 سیکنڈ تک رہتا ہے۔","ایونٹس کے درمیان 25 سیکنڈ کا وقفہ ہوتا ہے۔","میری پروفائل","اکاؤنٹ","ترتیبات","تمام ڈیوائسز پر ایک ہی نک نیم (عرفی نام) استعمال کرنے کے لیے گوگل کے ذریعے سائن ان کریں۔","گوگل کے ذریعے سائن ان کریں","خاموش (میوٹ)","آواز بحال کریں (ان میوٹ)","گیم میں نام","نک نیم (عرفی نام)","گوگل پر موجود نام","گوگل اکاؤنٹ","نام تبدیل کریں","سائن آؤٹ کریں","فراہم نہیں کیا گیا","فراہم نہیں کیا گیا","پروفائل لوڈ ہو رہی ہے...","پروفائل لوڈ نہیں ہو سکی۔ اپنا کنکشن چیک کریں۔","دوبارہ کوشش کریں","سائن آؤٹ کریں","اگلا","محفوظ کریں","محفوظ ہو رہا ہے...","ہم آپ کو کیا کہہ کر پکاریں؟","آپ کا نام","گیم کے لیے کوئی بھی نام منتخب کریں۔","کوئی نام درج کریں۔","نام تبدیل نہیں ہو سکا۔ دوبارہ کوشش کریں۔","واپس","آپ کا نک نیم (عرفی نام)","2 سے 16 انگریزی یا روسی حروف، ہندسے یا '_' استعمال کریں۔ آپ کا نک نیم اسی اکاؤنٹ کے ساتھ رہے گا۔","2 سے 16 حروف، ہندسے یا '_' استعمال کریں۔ خالی جگہ (اسپیس) نہ دیں۔","یہ نک نیم پہلے ہی لیا جا چکا ہے۔ کوئی اور منتخب کریں۔","نک نیم محفوظ نہیں ہو سکا۔ اپنا کنکشن چیک کریں۔","بہترین اسکور —","ریکارڈ","ریفریش (تازہ کریں)","اس ڈیوائس پر پروفائل۔","اپنے فون اور کمپیوٹر پر ایک ہی گوگل پروفائل استعمال کریں۔","PIN صرف اسی براؤزر میں کام کرتا ہے۔","PIN کے ذریعے سائن ان کریں","اکاؤنٹ بنائیں","گوگل سے منسلک ہو رہا ہے...","آف لائن","گوگل کے ساتھ اپنا کنکشن چیک کریں۔","گوگل سائن ان","کیا عرفی نام (nickname) اور ریکارڈز کاپی کریں؟ آپ کی مقامی کاپی برقرار رہے گی۔ آپ کا PIN کبھی بھی نہیں بھیجا جاتا۔","کاپی کریں","منتقلی چھوڑ دیں (skip کریں)","سائن ان نامکمل ہے","اس گیم کے لیے پاپ اپس (pop-ups) کی اجازت دیں۔","اپنا کنکشن چیک کریں یا دوبارہ اپنا اکاؤنٹ منتخب کریں۔","سائن آؤٹ ناکام رہا۔ دوبارہ کوشش کریں۔","کھلاڑی","مطابقت پذیری (syncing) جاری ہے...","آپ کی گوگل پروفائل میں محفوظ کر لیا گیا","مطابقت پذیری (sync) ناکام رہی۔ 'ریفریش' پر ٹیپ کریں۔","سائن ان کریں","PIN","صرف اس گیم اور براؤزر کے لیے۔","بنائیں","عرفی نام (nickname) 2 سے 16 حروف پر مشتمل ہونا چاہیے۔","4 سے 8 ہندسے درج کریں۔","ذرا انتظار کریں...","یہ عرفی نام پہلے ہی لیا جا چکا ہے۔ سائن ان کریں یا کوئی دوسرا نام منتخب کریں۔","اس براؤزر میں پروفائل نہیں ملی۔","غلط PIN۔","HTTPS استعمال کریں اور سائٹ اسٹوریج کی اجازت دیں۔","مینو","دوبارہ","🏆 ریکارڈ","آخری گیم","گیم","گیمز","گیمز","پہلے","اپنا پہلا ریکارڈ قائم کرنے کے لیے کھیلیں!","درجہ (Rank)","سکے (Coins)","لیول","کب","مکمل کیے گئے لیولز","تب سے","ریکارڈز صرف گیم بند ہونے تک برقرار رہتے ہیں۔","عام (Common)","🪙 سکہ","+1 سکہ","غیر معمولی (Uncommon)","💣 بم","−2 سکے، −1 زندگی","نایاب (Rare)","❄️ برفانی سکہ","5 سیکنڈ کے لیے سست رفتار (Slow motion)","شاندار (Epic)","💰 سونے کی تھیلی","+3 سکے","لیجنڈری (Legendary)","💎 ہیرا","+5 سکے","اساطیری (Mythic)","❤️ دل","+1 زندگی","الوہی (Divine)","⭐ ستارہ","+10 سکے","آسمانی (Celestial)","🟢 زمرد","+15 سکے","انتہائی نایاب (Ultra rare)","💣 میگا بم","−10 سکے، −3 زندگیاں","ٹیپ کریں، گھسیٹیں (ڈریگ کریں)، کلک کریں یا ← → یا A / D کا استعمال کریں۔","ہر کھلاڑی اپنی جانب (سائیڈ) کو کنٹرول کرتا ہے۔","آئٹم (چیز)","نایابیت (Rarity)","امکان","اثر","آئٹمز اور ٹوکریاں ہر گزرتے سیکنڈ کے ساتھ تیز ہوتی جاتی ہیں۔","زندگیاں ختم ہونے پر راؤنڈ اختتام پذیر ہو جاتا ہے۔","کمپیوٹر سے","1 سے 5 تک مشکل کی سطح (difficulty) منتخب کریں۔","1 — آسان، 5 — انتہائی مشکل۔","آپ بائیں جانب کھیلتے ہیں • A / D، تیر کے نشانات (arrows) یا ٹچ کا استعمال کریں۔","AI (مصنوعی ذہانت) • مشکل کی سطح","کھیل کا وقت","لامحدود وقت صفر سے آگے بڑھتا ہے۔","کاؤنٹ ڈاؤن (الٹی گنتی) 00:00 پر پہنچ کر راؤنڈ ختم کر دیتا ہے۔","دونوں موڈز میں اپنی زندگیوں کا خیال رکھیں۔","∞ لامحدود","الٹی گنتی","منٹ","سیکنڈ","اگلا","شروع","منٹ اور سیکنڈ 0 سے 59 کے درمیان ہونے چاہئیں۔","سیکنڈز 0 سے 59 کے درمیان کوئی مکمل عدد (whole number) ہونے چاہئیں۔","منٹس 0 سے 59 کے درمیان کوئی مکمل عدد ہونے چاہئیں۔","کم از کم 1 منٹ درکار ہے۔","آپ","اے آئی (AI) ·","کھلاڑی 1","کھلاڑی 2","سرخ","نارنجی","پیلا","سبز","آسمانی نیلا","نیلا","جامنی","گلابی","فیروزی","ہلکا سبز (لائم)","گہرا سرخ (کرمن)","سنہرا","بھورا","سرمئی","سفید","کالا","کھلاڑی کا رنگ","اپنی مرضی کا رنگ","دو کھلاڑی","نام درج کریں یا خانوں کو خالی چھوڑ دیں۔","بائیں · A / D","دائیں · ← / →","سب سے زیادہ سکے جمع کرنے والا جیتتا ہے۔","شروع","چھوڑیں (Skip)","وقفہ","جمع کیے گئے سکے —","باقی وقت","گزرا ہوا وقت","جاری رکھیں","وقفہ (E)","لیول (Lv.)","❄ 5 s","کھیلا گیا وقت","برابر (ڈرا)!","وقت ختم! 00:00","دوبارہ مقابلہ","کھیل ختم","سکے —","• لیول","🏆 بہترین اسکورز","خزانہ","پکڑو!","دعوت نامے دستیاب نہیں ہیں۔ اپنی پروفائل ریفریش کریں۔","دعوت نامہ","نے آپ کو کھیلنے کی دعوت دی ہے!","کیا ایک ساتھ کھیلیں؟","آپ کی ٹوکری دائیں جانب ہے۔","قبول کریں","مسترد کریں","دوستوں کے ساتھ","دونوں کھلاڑیوں کو گوگل (Google) کے ذریعے سائن ان کرنا ہوگا اور ایک عرفی نام (nickname) منتخب کرنا ہوگا۔","دو کھلاڑیوں کے لیے رہنمائی","آپ کا عرفی نام —","اپنے دوست کا عرفی نام درج کریں۔ ان سے کہیں کہ وہ مین مینو (main menu) کھولیں۔","مدعو کریں (Invite)","2 سے 16 حروف، ہندسے یا انڈر اسکور (_) استعمال کریں۔","یہ آپ کا اپنا عرفی نام ہے۔ اس کی جگہ اپنے دوست کا عرفی نام درج کریں۔","دعوت نامہ بھیجا جا رہا ہے...","منسوخ کریں","دعوت نامہ بھیجنے میں ناکامی۔ اپنا کنکشن چیک کریں۔","@ کا انتظار ہے","۔ دعوت نامہ 90 سیکنڈ میں ختم ہو جائے گا۔","دعوت نامہ مسترد کر دیا گیا","آپ کے دوست نے دعوت نامہ مسترد کر دیا۔","کسی اور کو مدعو کریں","وقت ختم ہو گیا۔ دوبارہ کوشش کریں۔","عرفی نام چیک کریں۔ ہو سکتا ہے کہ پہلے ہی کوئی دعوت نامہ زیرِ التوا ہو۔","ایک ہی کمپیوٹر پر","'دو کھلاڑی' کا انتخاب کریں۔ بائیں جانب والا کھلاڑی A اور D استعمال کرے گا، اور دائیں جانب والا ← اور → استعمال کرے گا۔ فون پر، اپنی طرف اسکرین کو ڈریگ (drag) کریں۔","الگ الگ ڈیوائسز پر","گوگل (Google) کے ذریعے سائن ان کریں۔ 'دوستوں کے ساتھ' کا انتخاب کریں، عرفی نام درج کریں اور 'مدعو کریں' پر ٹیپ کریں۔ آپ کا دوست مین مینو (main menu) میں دعوت قبول کرے گا۔ آپ بائیں جانب کھیلیں گے اور آپ کا دوست دائیں جانب۔ تیر کے نشانات (arrows)، A اور D، یا ٹچ (touch) کا استعمال کریں۔","فاتح","— وقت ختم ہونے پر یا کسی بھی کھلاڑی کی زندگیاں (lives) ختم ہونے پر، جس کے پاس سب سے زیادہ سکے ہوں گے وہ فاتح ہوگا۔ گیم روکنے (pause) کے لیے E دبائیں۔","طریقہ","خزانہ پکڑیں ​​اور بموں سے بچیں۔","A اور D، تیر کے نشانات (arrows) یا ٹچ (touch) کا استعمال کریں۔","اشیاء اور نایابیت","اشیاء","دوستوں کے ساتھ","دوبارہ کوشش کریں","منسلک ہو رہا ہے","دوست کو مدعو کرنا","آن لائن منسلک ہو رہا ہے...","کمرہ (Room) دستیاب نہیں ہے۔ اپنا کنکشن چیک کریں اور اپنے دوست سے کہیں کہ وہ گیم کو کھلا رکھے۔","PeerJS دستیاب نہیں ہے۔ اپنا کنکشن چیک کریں اور کوئی جدید براؤزر استعمال کریں۔","آپ کا دوست منقطع (disconnect) ہو گیا ہے۔","کنکشن ٹوٹ گیا ہے۔ ایک نئی دعوت (invitation) بھیجیں۔","دوست کا انتظار ہے...","فل اسکرین (مکمل اسکرین)","اکیلے","زبان","بے ترتیب زبان","تلاش کریں","منتقل کرنے کے لیے گھسیٹیں (Drag کریں)","کھیل کا میدان","وقفہ / آواز","آواز","دوست کا عرفی نام (nickname)","خزانہ پکڑو!","2 سے 16 حروف","4 سے 8 ہندسے"],
"bn": ["পান্না বৃষ্টি","আরও পান্না · প্রতিটিতে +20","হীরার উপসাগর","আরও হীরা · প্রতিটিতে +10","সোনালী গ্রীষ্ম","প্রতিটি কয়েন দেয় +3","উত্তর মেরুর আলোকচ্ছটা (নর্দার্ন লাইটস)","আইটেমগুলো 25% ধীরগতিতে নিচে পড়ে","তারাময় রাত","আরও তারা · প্রতিটিতে +20","সে","ইভেন্ট","25 সেকেন্ডের মধ্যে একটি র‍্যান্ডম ইভেন্ট শুরু হবে।","বোনাসটি সবার জন্য 16 সেকেন্ড স্থায়ী হবে।","প্রতিটি ইভেন্টের মাঝে 25 সেকেন্ডের ব্যবধান থাকে।","আমার প্রোফাইল","অ্যাকাউন্ট","সেটিংস","সব ডিভাইসে একই ডাকনাম (নিকনেম) ব্যবহার করতে গুগল দিয়ে সাইন ইন করুন।","গুগল দিয়ে সাইন ইন করুন","মিউট","আনমিউট","গেমের নাম","ডাকনাম (নিকনেম)","গুগল নাম","গুগল অ্যাকাউন্ট","নাম পরিবর্তন করুন","সাইন আউট","দেওয়া হয়নি","দেওয়া হয়নি","প্রোফাইল লোড হচ্ছে…","প্রোফাইল লোড করা যায়নি। আপনার ইন্টারনেট সংযোগ পরীক্ষা করুন।","পুনরায় চেষ্টা করুন","সাইন আউট","পরবর্তী","সংরক্ষণ করুন","সংরক্ষণ করা হচ্ছে…","আমরা আপনাকে কী বলে ডাকব?","আপনার নাম","গেমের জন্য যেকোনো একটি নাম বেছে নিন।","একটি নাম লিখুন।","নাম পরিবর্তন করা যায়নি। আবার চেষ্টা করুন।","ফিরুন","আপনার ডাকনাম (নিকনেম)","2–16টি ইংরেজি বা রাশিয়ান অক্ষর, সংখ্যা অথবা '_' ব্যবহার করুন। আপনার ডাকনামটি এই অ্যাকাউন্টের সাথেই থাকবে।","2–16টি অক্ষর, সংখ্যা অথবা '_' ব্যবহার করুন। কোনো স্পেস দেওয়া যাবে না।","এই ডাকনামটি অন্য কেউ ব্যবহার করছে। অন্য একটি বেছে নিন।","ডাকনাম সংরক্ষণ করা যায়নি। আপনার ইন্টারনেট সংযোগ পরীক্ষা করুন।","সেরা স্কোর —","রেকর্ড","রিফ্রেশ","এই ডিভাইসে প্রোফাইল।","আপনার ফোন এবং কম্পিউটারে একই গুগল প্রোফাইল ব্যবহার করুন।","পিন (PIN) শুধুমাত্র এই ব্রাউজারেই কাজ করবে।","পিন (PIN) দিয়ে সাইন ইন করুন","অ্যাকাউন্ট তৈরি করুন","গুগলের সাথে সংযুক্ত হচ্ছে…","অফলাইন","গুগলের সাথে আপনার সংযোগ পরীক্ষা করুন।","গুগল সাইন-ইন","ডাকনাম এবং রেকর্ডগুলো কি কপি করবেন? আপনার ডিভাইসে থাকা তথ্যগুলো থেকেই যাবে। আপনার পিন (PIN) কখনোই কোথাও পাঠানো হয় না।","কপি করুন","স্থানান্তর এড়িয়ে যান","সাইন-ইন সম্পন্ন হয়নি","এই গেমটির জন্য পপ-আপ (pop-ups) অনুমতি দিন।","আপনার ইন্টারনেট সংযোগ পরীক্ষা করুন অথবা পুনরায় আপনার অ্যাকাউন্ট নির্বাচন করুন।","সাইন-আউট করা যায়নি। আবার চেষ্টা করুন।","প্লেয়ার","সিঙ্ক হচ্ছে…","আপনার গুগল প্রোফাইলে সংরক্ষিত হয়েছে","সিঙ্ক করা যায়নি। 'রিফ্রেশ' বাটনে ট্যাপ করুন।","সাইন ইন করুন","পিন (PIN)","শুধুমাত্র এই গেম এবং ব্রাউজারের জন্য।","তৈরি করুন","ডাকনামটি 2–16 অক্ষরের হতে হবে।","4–8 অঙ্কের সংখ্যা লিখুন।","এক মুহূর্ত অপেক্ষা করুন…","এই ডাকনামটি ইতিমধ্যে নেওয়া হয়েছে। সাইন ইন করুন অথবা অন্য একটি বেছে নিন।","এই ব্রাউজারে কোনো প্রোফাইল পাওয়া যায়নি।","ভুল পিন (PIN)।","HTTPS ব্যবহার করুন এবং সাইট স্টোরেজের অনুমতি দিন।","মেনু","আবার খেলুন","🏆 রেকর্ড","সর্বশেষ গেম","গেম","গেমসমূহ","গেমসমূহ","আগে","আপনার প্রথম রেকর্ড গড়তে খেলা শুরু করুন!","র‍্যাঙ্ক","কয়েন","লেভেল","কখন","অতিক্রম করা লেভেল","তখন থেকে","গেম বন্ধ হওয়া পর্যন্ত রেকর্ডগুলো টিকে থাকে।","সাধারণ","🪙 কয়েন","+1 কয়েন","অস্বাভাবিক","💣 বোমা","−2 কয়েন, −1 জীবন","বিরল","❄️ বরফ কয়েন","5 সেকেন্ডের জন্য ধীর গতি (স্লো মোশন)","এপিক","💰 সোনার ব্যাগ","+3 কয়েন","লেজেন্ডারি","💎 হীরা","+5 কয়েন","মিথিক","❤️ হার্ট (জীবন)","+1 জীবন","ডিভাইন","⭐ তারা","+10 কয়েন","সেলেস্টিয়াল","🟢 পান্না","+15 কয়েন","অতি বিরল","💣 মেগা বোমা","−10 কয়েন, −3 জীবন","ট্যাপ করুন, ড্র্যাগ করুন, ক্লিক করুন অথবা ← → বা A / D কী ব্যবহার করুন।","প্রতিটি খেলোয়াড় তাদের নিজস্ব দিক নিয়ন্ত্রণ করে।","আইটেম","বিরলতা","সম্ভাবনা","প্রভাব","প্রতি সেকেন্ডে আইটেম এবং ঝুড়ির গতি বাড়তে থাকে।","জীবন শেষ হয়ে গেলে রাউন্ডটি শেষ হয়।","AI-এর সাথে","1 থেকে 5-এর মধ্যে একটি কঠিনতার স্তর বেছে নিন।","1 — সহজ, 5 — অত্যন্ত কঠিন।","আপনি বাম দিকে খেলছেন • A / D, অ্যারো কী (তীর চিহ্ন) অথবা টাচ ব্যবহার করুন।","AI (কৃত্রিম বুদ্ধিমত্তা) • কঠিনতার স্তর","গেমের সময়","আনলিমিটেড (অসীম) সময় — শূন্য থেকে গণনা শুরু হয়।","কাউন্টডাউন — 00:00-এ পৌঁছালে রাউন্ড শেষ হয়।","উভয় মোডেই আপনার জীবনের দিকে খেয়াল রাখুন।","∞ সীমাহীন","কাউন্টডাউন","মিনিট","সেকেন্ড","পরবর্তী","শুরু","মিনিট এবং সেকেন্ড 0–59-এর মধ্যে হতে হবে।","সেকেন্ড অবশ্যই 0 থেকে 59-এর মধ্যে একটি পূর্ণসংখ্যা হতে হবে।","মিনিট অবশ্যই 0 থেকে 59-এর মধ্যে একটি পূর্ণসংখ্যা হতে হবে।","কমপক্ষে 1 মিনিট প্রয়োজন","আপনি","এআই (AI) ·","প্লেয়ার 1","প্লেয়ার 2","লাল","কমলা","হলুদ","সবুজ","আকাশী","নীল","বেগুনি","গোলাপি","ফিরোজা","লাইম (হালকা সবুজ)","গাঢ় লাল (ক্রিমসন)","সোনালি","বাদামি","ধূসর","সাদা","কালো","প্লেয়ারের রঙ","কাস্টম রঙ","দুজন","নাম লিখুন অথবা ঘরগুলো খালি রাখুন।","বাম দিক · A / D","ডান দিক · ← / →","সবচেয়ে বেশি কয়েন সংগ্রহকারী জয়ী।","শুরু","এড়িয়ে যান (Skip)","বিরতি","সংগৃহীত কয়েন —","অবশিষ্ট সময়","অতিবাহিত সময়","চালান","বিরতি (E)","লেভেল (Lv.)","❄ 5 সে","খেলার সময়","ড্র!","সময় শেষ! 00:00","পুনরায় খেলুন (Rematch)","খেলা শেষ (Game over)","কয়েন —","• লেভেল","🏆 সেরা স্কোর","ধন","ধরো!","আমন্ত্রণ পাঠানো সম্ভব নয়। আপনার প্রোফাইলটি রিফ্রেশ করুন।","আমন্ত্রণ","আপনাকে খেলার জন্য আমন্ত্রণ জানিয়েছেন!","একসাথে খেলবেন?","আপনার ঝুড়িটি ডান দিকে রয়েছে।","গ্রহণ করুন","প্রত্যাখ্যান করুন","বন্ধুদের সাথে","উভয় খেলোয়াড়কেই গুগল (Google) দিয়ে সাইন ইন করতে হবে এবং একটি ডাকনাম (nickname) বেছে নিতে হবে।","দুই খেলোয়াড়ের জন্য নির্দেশিকা","আপনার ডাকনাম —","আপনার বন্ধুর ডাকনাম লিখুন। তাকে মূল মেনু (main menu) খুলতে বলুন।","আমন্ত্রণ জানান","2–16টি অক্ষর, সংখ্যা বা আন্ডারস্কোর (_) ব্যবহার করুন।","এটি আপনার নিজের ডাকনাম। অনুগ্রহ করে আপনার বন্ধুর ডাকনাম লিখুন।","আমন্ত্রণ পাঠানো হচ্ছে…","বাতিল করুন","আমন্ত্রণ পাঠানো ব্যর্থ হয়েছে। আপনার ইন্টারনেট সংযোগ পরীক্ষা করুন।","@ -এর জন্য অপেক্ষা করা হচ্ছে",". আমন্ত্রণটি 90 সেকেন্ডের মধ্যে মেয়াদোত্তীর্ণ হয়ে যাবে।","আমন্ত্রণ প্রত্যাখ্যান করা হয়েছে","আপনার বন্ধু আমন্ত্রণটি প্রত্যাখ্যান করেছেন।","অন্য কাউকে আমন্ত্রণ জানান","সময় শেষ (Timed out)। আবার চেষ্টা করুন।","ডাকনামটি পুনরায় পরীক্ষা করুন। হয়তো ইতিমধ্যে একটি আমন্ত্রণ পাঠানো হয়েছে যা এখনো গৃহীত হয়নি।","একটি কম্পিউটারে","'দুই খেলোয়াড়' মোড বেছে নিন। বাম দিকের খেলোয়াড় A ও D কী (key) ব্যবহার করবেন, আর ডান দিকের খেলোয়াড় ← ও → তীর চিহ্ন ব্যবহার করবেন। ফোনে খেলার সময়, নিজের দিকের অংশে আঙুল দিয়ে টেনে (drag) নিয়ন্ত্রণ করুন।","আলাদা ডিভাইসে","গুগল (Google) দিয়ে সাইন ইন করুন। 'বন্ধুদের সাথে' বিকল্পটি বেছে নিন, একটি ডাকনাম লিখুন এবং 'আমন্ত্রণ জানান'-এ ট্যাপ করুন। আপনার বন্ধু মূল মেনু (main menu) থেকে আমন্ত্রণটি গ্রহণ করবেন। আপনি বাম দিকে খেলবেন এবং আপনার বন্ধু ডান দিকে খেলবেন। তীর চিহ্ন, A ও D কী, অথবা টাচ স্ক্রিন ব্যবহার করে খেলতে পারবেন।","বিজয়ী","— সময় শেষ হয়ে গেলে বা কোনো খেলোয়াড়ের জীবন (lives) ফুরিয়ে গেলে, যার কাছে সবচেয়ে বেশি কয়েন থাকবে, সেই বিজয়ী হবে। খেলা থামাতে E কী (key) চাপুন।","নিয়ম","ধনরত্ন সংগ্রহ করুন এবং বোমা এড়িয়ে চলুন।","A ও D কী, অ্যারো কী (তীর চিহ্ন) অথবা টাচ স্ক্রিন ব্যবহার করুন।","আইটেম ও সেগুলোর দুর্লভতা","আইটেম","বন্ধুদের সাথে","আবার চেষ্টা করুন","সংযুক্ত হচ্ছে","বন্ধুকে আমন্ত্রণ জানানো হচ্ছে","অনলাইনে সংযুক্ত হচ্ছে…","রুমটি পাওয়া যাচ্ছে না। আপনার ইন্টারনেট সংযোগ পরীক্ষা করুন এবং বন্ধুকে গেমটি খোলা রাখতে বলুন।","PeerJS পাওয়া যাচ্ছে না। আপনার ইন্টারনেট সংযোগ পরীক্ষা করুন এবং একটি আধুনিক ব্রাউজার ব্যবহার করুন।","আপনার বন্ধু সংযোগ বিচ্ছিন্ন করেছেন।","সংযোগ বিচ্ছিন্ন হয়েছে। নতুন করে আমন্ত্রণ পাঠান।","বন্ধুর জন্য অপেক্ষা করা হচ্ছে…","ফুলস্ক্রিন (পূর্ণ পর্দা)","একা","ভাষা","যেকোনো ভাষা","অনুসন্ধান","সরানোর জন্য ড্র্যাগ করুন","খেলার জায়গা","বিরতি / শব্দ","শব্দ","বন্ধুর ডাকনাম","ধন ধরো!","2–16টি ক্যারেক্টার","4–8টি সংখ্যা"],
"sw": ["Mvua ya zumaridi","Zumaridi zaidi · +20 kila moja","Guba ya almasi","Almasi zaidi · +10 kila moja","Majira ya joto ya dhahabu","Kila sarafu inatoa +3","Mwanga wa kaskazini","Vitu huanguka polepole zaidi kwa 25%","Usiku wenye nyota","Nyota zaidi · +20 kila moja","s","Matukio","Tukio la nasibu litaanza baada ya sekunde 25.","Bonasi hudumu kwa sekunde 16 kwa kila mtu.","Matukio hutokea kwa pengo la sekunde 25.","Wasifu wangu","Akaunti","Mipangilio","Ingia ukitumia Google ili kutumia jina moja la utani kwenye vifaa vyote.","Ingia ukitumia Google","Nyamazisha","Ondoa unyamazishaji","Jina la mchezoni","Jina la utani","Jina la Google","Akaunti ya Google","Badilisha jina","Ondoka","Haijatolewa","Haijatolewa","Inapakia wasifu…","Imeshindwa kupakia wasifu. Angalia muunganisho wako.","Jaribu tena","Ondoka","Inayofuata","Hifadhi","Inahifadhi…","Tunakuitaje?","Jina lako","Chagua jina lolote kwa ajili ya mchezo.","Weka jina.","Imeshindwa kubadilisha jina. Jaribu tena.","Rudi","Jina lako la utani","Tumia herufi za Kiingereza au Kirusi, tarakimu, au alama ya _ (jumla ya herufi/alama 2–16). Jina lako la utani litabaki na akaunti hii.","Tumia herufi, tarakimu, au alama ya _ (jumla ya 2–16). Hakuna nafasi zilizoachwa wazi.","Jina la utani linatumiwa tayari. Chagua lingine.","Imeshindwa kuhifadhi jina la utani. Angalia muunganisho wako.","Alama ya juu zaidi —","Rekodi","Onyesha upya","Wasifu kwenye kifaa hiki.","Tumia wasifu mmoja wa Google kwenye simu na kompyuta yako.","PIN inafanya kazi kwenye kivinjari hiki pekee.","Ingia kwa kutumia PIN","Fungua akaunti","Inaunganisha na Google…","Hauko mtandaoni","Angalia muunganisho wako na Google.","Kuingia kupitia Google","Nakili jina la utani na rekodi? Nakala iliyo kwenye kifaa chako itabaki. PIN yako haitumwi kamwe.","Nakili","Ruka uhamisho","Kuingia hakukukamilika","Ruhusu madirisha ibukizi (pop-ups) kwa ajili ya mchezo huu.","Angalia muunganisho wako au chagua akaunti yako tena.","Imeshindwa kutoka. Jaribu tena.","Mchezaji","Inasawazisha…","Imehifadhiwa kwenye wasifu wako wa Google","Usawazishaji umeshindwa. Gonga 'Onyesha upya'.","Ingia","PIN","Kwa ajili ya mchezo huu na kivinjari hiki pekee.","Unda","Jina la utani lazima liwe na vibambo 2–16.","Weka tarakimu 4–8.","Subiri kidogo…","Jina la utani linatumiwa tayari. Ingia au chagua jingine.","Wasifu haukupatikana kwenye kivinjari hiki.","PIN si sahihi.","Tumia HTTPS na uruhusu uhifadhi wa tovuti.","Menyu","Cheza tena","🏆 Rekodi","Mchezo wa mwisho","mchezo","michezo","michezo","iliyopita","Cheza ili kuweka rekodi yako ya kwanza!","Nafasi","Sarafu","Ngazi","Wakati","Ngazi zilizokamilishwa","tangu wakati huo","Rekodi hudumu hadi mchezo utakapofungwa.","Cha kawaida","🪙 Sarafu","Sarafu +1","Si cha kawaida","💣 Bomu","Sarafu −2, maisha −1","Adimu","❄️ Sarafu ya barafu","Mwendo wa polepole kwa sekunde 5","Cha kipekee","💰 Mfuko wa dhahabu","Sarafu +3","Cha hadithi","💎 Almasi","Sarafu +5","Cha kizushi","❤️ Moyo","Maisha +1","Cha kimungu","⭐ Nyota","Sarafu +10","Cha mbinguni","🟢 Zumaridi","Sarafu +15","Adimu sana","💣 Bomu kubwa","Sarafu −10, maisha −3","Gusa, buruta, bofya au tumia ← → au A / D.","Kila mchezaji hudhibiti upande wake.","Kitu","Uadimifu","Uwezekano","Athari","Vitu na vikapu huongeza kasi kila sekunde.","Mzunguko huisha wakati maisha yanapoisha.","Dhidi ya AI","Chagua kiwango cha ugumu kutoka 1 hadi 5.","1 — rahisi, 5 — ngumu sana.","Unacheza upande wa kushoto • A / D, mishale au kwa kugusa.","AI • Ugumu","Muda wa mchezo","Muda usio na kikomo huhesabiwa kuanzia sifuri.","Hesabu ya kurudi nyuma humaliza mzunguko saa 00:00.","Fuatilia maisha yako katika aina zote mbili za mchezo.","∞ Bila kikomo","Kipima muda","Dakika","Sekunde","Inayofuata","Anza","Dakika na sekunde lazima ziwe kati ya 0–59.","Sekunde lazima ziwe namba kamili kuanzia 0 hadi 59.","Dakika lazima ziwe namba kamili kuanzia 0 hadi 59.","Angalau dakika 1 inahitajika","Wewe","AI ·","Mchezaji 1","Mchezaji 2","Nyekundu","Chungwa","Njano","Kijani","Bluu angavu","Bluu","Zambarau","Pinki","Kijani-bluu","Kijani-njano","Nyekundu iliyokolea","Dhahabu","Kahawia","Kijivu","Nyeupe","Nyeusi","Rangi ya mchezaji","Rangi maalum","Wawili","Weka majina au acha sehemu hizo wazi.","Kushoto · A / D","Kulia · ← / →","Mwenye sarafu nyingi zaidi hushinda.","Anza","Ruka","Sitisha","Sarafu zilizokusanywa —","Muda uliobaki","Muda uliopita","Endelea","Sitisha (E)","Ngazi","❄ 5 s","Muda uliotumika kucheza","Sare!","Muda umeisha! 00:00","Cheza tena","Mchezo umekwisha","Sarafu —","• Ngazi","🏆 Alama za juu","DAKA","HAZINA!","Mialiko haipatikani. Onyesha upya wasifu wako.","Mwaliko","amekualika kucheza!","Tucheze pamoja?","Kikapu chako kipo upande wa kulia.","Kubali","Kataa","Na marafiki","Wachezaji wote wawili lazima waingie kwa kutumia Google na kuchagua jina la utani.","Mwongozo wa wachezaji wawili","Jina lako la utani —","Weka jina la utani la rafiki yako. Mwambie afungue menyu kuu.","Alika","Tumia herufi, tarakimu, au alama ya mstari wa chini (underscores) 2–16.","Hilo ni jina lako la utani. Weka la rafiki yako badala yake.","Inatuma mwaliko…","Ghairi","Mwaliko umeshindwa kutumwa. Angalia muunganisho wako.","Inasubiri @",". Mwaliko utaisha muda wake baada ya sekunde 90.","Mwaliko umekataliwa","Rafiki yako amekataa.","Alika mtu mwingine","Muda umeisha. Jaribu tena.","Angalia jina la utani. Huenda tayari kuna mwaliko unaosubiri.","Kwenye kompyuta moja","Chagua 'Wachezaji wawili'. Upande wa kushoto hutumia A na D, upande wa kulia hutumia ← na →. Kwenye simu, buruta upande wako.","Kwenye vifaa tofauti","Ingia kwa kutumia Google. Chagua 'Na marafiki', weka jina la utani, kisha uguse 'Alika'. Rafiki yako atakubali kupitia menyu kuu. Wewe unacheza upande wa kushoto, rafiki yako upande wa kulia. Tumia mishale, A na D, au gusa skrini.","Mshindi","— yeyote mwenye sarafu nyingi zaidi wakati muda unapoisha au pale maisha ya mchezaji yeyote yanapomalizika. Bonyeza E kusitisha mchezo.","Maelekezo","Kusanya hazina na ukwepe mabomu.","Tumia A na D, mishale, au gusa skrini.","Vitu na viwango vya nadra","Vitu","Na marafiki","Jaribu tena","Inaunganisha","Kumwalika rafiki","Inaunganisha mtandaoni…","Chumba hakipatikani. Angalia muunganisho wako na umwambie rafiki yako aache mchezo ukiwa wazi.","PeerJS haipatikani. Angalia muunganisho wako na utumie kivinjari cha kisasa.","Rafiki yako amekatisha muunganisho.","Muunganisho umepotea. Tuma mwaliko mpya.","Inasubiri rafiki…","Skrini nzima","Peke yako","Lugha","Lugha nasibu","Tafuta","Buruta ili kusogeza","Uwanja wa mchezo","Sitisha / Sauti","Sauti","Jina la utani la rafiki","DAKA HAZINA!","Herufi 2–16","Namba 4–8"],
"mn": ["Маргад эрдэнийн бороо","Илүү олон маргад эрдэнэ · тус бүр +20","Очир эрдэнийн булан","Илүү олон очир эрдэнэ · тус бүр +10","Алтан зун","Зоос бүр +3 оноо өгнө","Хойд туйлын туяа","Зүйлс 25%-иар удаан унана","Одтой шөнө","Илүү олон од · тус бүр +20","с","Үйл явдал","Санамсаргүй үйл явдал 25 секундын дараа эхэлнэ.","Урамшуулал хүн бүрд 16 секундын турш үргэлжилнэ.","Үйл явдлууд хоорондоо 25 секундын зайтай байна.","Миний профайл","Бүртгэл","Тохиргоо","Бүх төхөөрөмж дээр нэг нэр ашиглахын тулд Google-ээр нэвтэрнэ үү.","Google-ээр нэвтрэх","Дууг хаах","Дууг нээх","Тоглоомын нэр","Нэр (хоч)","Google-ийн нэр","Google хаяг","Нэр өөрчлөх","Гарах","Оруулаагүй байна","Оруулаагүй байна","Профайл ачаалж байна…","Профайлыг ачаалж чадсангүй. Интернэт холболтоо шалгана уу.","Дахин оролдох","Гарах","Дараах","Хадгалах","Хадгалж байна…","Таныг юу гэж дуудах вэ?","Таны нэр","Тоглоомд зориулж дурын нэр сонгоно уу.","Нэр оруулна уу.","Нэрийг өөрчилж чадсангүй. Дахин оролдоно уу.","Буцах","Таны нэр (хоч)","Англи эсвэл Орос үсэг, тоо эсвэл \"_\" тэмдэг ашиглан 2–16 тэмдэгтээс бүрдсэн нэр оруулна уу. Энэ нэр таны хаягтай хамт хадгалагдана.","2–16 үсэг, тоо эсвэл \"_\" тэмдэг ашиглана уу. Зай (space) ашиглаж болохгүй.","Энэ нэр аль хэдийн эзэмшигдсэн байна. Өөр нэр сонгоно уу.","Нэрийг хадгалж чадсангүй. Интернэт холболтоо шалгана уу.","Шилдэг оноо —","Амжилт","Шинэчлэх","Энэ төхөөрөмж дээрх профайл.","Утас болон компьютер дээрээ нэг Google профайлыг ашиглаарай.","PIN код нь зөвхөн энэ хөтөч дээр л ажиллана.","Бүртгэл үүсгэх","PIN кодоор нэвтрэх","Google-д холбогдож байна…","Офлайн (сүлжээгүй)","Google-тэй холбогдсон эсэхээ шалгана уу.","Google-ээр нэвтрэх","Хоч болон амжилтуудыг хуулах уу? Таны төхөөрөмж дээрх өгөгдөл хэвээр үлдэнэ. PIN код хэзээ ч илгээгдэхгүй.","Хуулах","Шилжүүлэхгүй алгасах","Нэвтрэх үйл явц дуусаагүй байна","Энэ тоглоомын хувьд цонх нээгдэхийг (pop-up) зөвшөөрнө үү.","Холболтоо шалгах эсвэл бүртгэлээ дахин сонгоно уу.","Гарах (sign-out) үйлдэл амжилтгүй боллоо. Дахин оролдоно уу.","Тоглогч","Синхрончилж байна…","Таны Google профайлд хадгалагдлаа","Синхрончлол амжилтгүй боллоо. \"Шинэчлэх\" товчийг дарна уу.","Нэвтрэх","PIN код","Зөвхөн энэ тоглоом болон хөтөчид зориулагдсан.","Үүсгэх","Хоч нь 2–16 тэмдэгтээс бүрдэх ёстой.","4–8 оронтой тоо оруулна уу.","Түр хүлээнэ үү…","Энэ хочийг хэдийнээ авсан байна. Нэвтрэх эсвэл өөр хоч сонгоно уу.","Энэ хөтөч дээр профайл олдсонгүй.","PIN код буруу байна.","HTTPS ашиглаж, тухайн сайтын өгөгдөл хадгалахыг зөвшөөрнө үү.","Цэс","Дахин тоглох","🏆 Амжилт","Сүүлийн тоглоом","тоглоом","тоглоомууд","тоглоомууд","өмнө","Тоглож, анхны амжилтаа тогтооно уу!","Байр суурь","Зоос","Түвшин","Хэзээ","Давсан түвшин","түүнээс хойш","Амжилтууд нь тоглоомыг хаах хүртэл хадгалагдана.","Энгийн","🪙 Зоос","+1 зоос","Ховордуу","💣 Бөмбөг","−2 зоос, −1 амь","Ховор","❄️ Мөсөн зоос","5 секундын турш удаашрал","Эпик","💰 Алтны уут","+3 зоос","Домогт","💎 Очир эрдэнэ","+5 зоос","Мифик","❤️ Зүрх","+1 амь","Тэнгэрлэг","⭐ Од","+10 зоос","Селестиал","🟢 Маргад эрдэнэ","+15 зоос","Хэт ховор","💣 Мега бөмбөг","−10 зоос, −3 амь","Дэлгэцэд хүрэх, чирэх, дарах, эсвэл ← → болон A / D товчлууруудыг ашиглана уу.","Тоглогч бүр өөрийн талыг удирдана.","Зүйл","Ховор чанар","Магадлал","Үр нөлөө","Зүйлс болон сагснуудын хөдөлгөөний хурд секунд тутамд нэмэгдэнэ.","Амь дуусахад тоглолтын үе (раунд) өндөрлөнө.","AI-тай","1-ээс 5 хүртэлх хүндрэлийн түвшнээс сонгоно уу.","1 — хялбар, 5 — маш хэцүү.","Та зүүн талд тоглоно • A / D, сумтай товчлуурууд эсвэл дэлгэцэнд хүрэх аргыг ашиглаарай.","Хиймэл оюун ухаан (AI) • Хүндрэлийн түвшин","Тоглоомын хугацаа","Хязгааргүй горимд хугацааг тэгээс эхлэн тоолно.","Урвуу тоолол 00:00 болоход тоглолтын үе дуусна.","Аль ч горимд амьныхаа тоог анхаарч байгаарай.","∞ Хязгааргүй","Тоолуур","Минут","Секунд","Дараах","Эхлэх","Минут болон секундын утга 0–59 хооронд байх ёстой.","Секунд нь 0-ээс 59 хүртэлх бүхэл тоо байх ёстой.","Минут нь 0-ээс 59 хүртэлх бүхэл тоо байх ёстой.","Дор хаяж 1 минут шаардлагатай.","Та","Хиймэл оюун ухаан (AI) ·","Тоглогч 1","Тоглогч 2","Улаан","Улбар шар","Шар","Ногоон","Цэнхэр (тэнгэрийн өнгө)","Хөх","Ягаан хөх (нил ягаан)","Ягаан","Оюу ногоон","Цайвар ногоон","Гүн улаан","Алтлаг","Бор","Саарал","Цагаан","Хар","Тоглогчийн өнгө","Өөрийн сонгосон өнгө","Хоёулаа","Нэрээ оруулна уу эсвэл хоосон орхино уу.","Зүүн · A / D","Баруун · ← / →","Хамгийн олон зоос цуглуулсан нь хожно.","Эхлэх","Алгасах","Түр зогсох","Цуглуулсан зоос —","Үлдсэн хугацаа","Өнгөрсөн хугацаа","Үргэлжлүүлэх","Түр зогсох (E)","Түвшин","❄ 5 с","Тоглосон хугацаа","Тэнцлээ!","Хугацаа дууслаа! 00:00","Дахин тоглох","Тоглоом дууслаа","Зоос —","• Түвшин","🏆 Шилдэг оноонууд","ЭРДЭНЭС","ЦУГЛУУЛ!","Урилга илгээх боломжгүй байна. Профайлаа шинэчилнэ үү.","Урилга","таныг тоглохыг урьсан байна!","Хамт тоглох уу?","Таны сагс баруун талд байна.","Зөвшөөрөх","​​Татгалзах","Найзуудтай","Хоёр тоглогч хоёулаа Google-ээр нэвтэрч, хоч сонгох ёстой.","Хоёр тоглогчид зориулсан заавар","Таны хоч —","Найзынхаа хочийг оруулна уу. Тэднээс үндсэн цэсийг нээхийг хүсээрэй.","Урих","2–16 үсэг, тоо эсвэл доогуур зураас ашиглана уу.","Энэ бол таны хоч байна. Үүний оронд найзынхаа хочийг оруулна уу.","Урилга илгээж байна…","Цуцлах","Урилга илгээх боломжгүй боллоо. Холболтоо шалгана уу.","@-г хүлээж байна",". Урилгын хугацаа 90 секундын дараа дуусна.","Урилгаас татгалзлаа","Таны найз татгалзсан байна.","Өөр хэн нэгнийг урих","Хугацаа дууссан. Дахин оролдоно уу.","Хочийг шалгана уу. Урилга аль хэдийн илгээгдсэн байж магадгүй.","Нэг компьютер дээр","\"Хоёр тоглогч\" горимыг сонгоно уу. Зүүн талын тоглогч A болон D товчлууруудыг, баруун талын тоглогч ← болон → сумтай товчлууруудыг ашиглана. Утсан дээр тоглож байгаа бол өөрийн тал дээр хуруугаараа чирж удирдаарай.","Тусдаа төхөөрөмж дээр","Google-ээр нэвтэрнэ үү. \"Найзуудтайгаа\" гэснийг сонгоод, хочоо оруулан \"Урих\" товчийг дарна уу. Таны найз үндсэн цэснээс урилгыг хүлээн авна. Та зүүн талд, найз тань баруун талд тоглоно. Сумтай товчлуурууд, A болон D товчлуурууд эсвэл мэдрэгчтэй дэлгэц ашиглан тоглоорой.","Ялагч","— тоглоомын хугацаа дуусах эсвэл аль нэг тоглогчийн амь дуусахад хамгийн олон зоос цуглуулсан тоглогч ялна. Тоглоомыг түр зогсоохын тулд E товчийг дарна уу.","Заавар","Эрдэнэсийг барьж, бөмбөгнөөс зайлсхийгээрэй.","A болон D товчлуурууд, сумтай товчлуурууд эсвэл мэдрэгчтэй дэлгэц ашиглана уу.","Эд зүйлс ба ховор чанар","Эд зүйлс","Найзуудтай","Дахин оролдох","Холбогдож байна","Найзаа урих","Онлайн холболт хийж байна…","Өрөө боломжгүй байна. Холболтоо шалгаад, найзаасаа тоглоомоо нээлттэй байлгахыг хүсээрэй.","PeerJS ажиллах боломжгүй байна. Холболтоо шалгаад, орчин үеийн вэб хөтөч ашиглана уу.","Таны найз холболтоос гарлаа.","Холболт тасарлаа. Шинээр урилга илгээнэ үү.","Найзыгаа хүлээж байна…","Бүтэн дэлгэц","Ганцаараа","Хэл","Санамсаргүй хэл","Хайх","Чирч зөөх","Тоглоомын талбар","Түр зогсох / Дуу","Дуу","Найзын хоч","ЭРДЭНЭС ЦУГЛУУЛ!","2–16 тэмдэгт","4–8 оронтой тоо"],
"is": ["Smaragdarigning","Fleiri smaragdar · +20 hver","Demantavík","Fleiri demantar · +10 hver","Gullið sumar","Hver mynt gefur +3","Norðurljós","Hlutir falla 25% hægar","Stjörnubjört nótt","Fleiri stjörnur · +20 hver","s","Viðburðir","Handahófskenndur atburður hefst eftir 25 sekúndur.","Bónusinn varir í 16 sekúndur fyrir alla.","Það líða 25 sekúndur á milli atburða.","Minn prófíll","Aðgangur","Stillingar","Skráðu þig inn með Google til að nota sama notendanafn í öllum tækjum.","Skráðu þig inn með Google","Þagga","Kveikja á hljóði","Nafn í leiknum","Notendanafn","Google-nafn","Google-reikningur","Breyta nafni","Skrá út","Ekki tilgreint","Ekki tilgreint","Hleð prófíl…","Ekki tókst að hlaða prófíl. Athugaðu tenginguna.","Reyna aftur","Skrá út","Næsta","Vista","Vistar…","Hvað eigum við að kalla þig?","Nafnið þitt","Veldu hvaða nafn sem er fyrir leikinn.","Sláðu inn nafn.","Ekki tókst að breyta nafni. Reyndu aftur.","Til baka","Notendanafn","Notaðu 2–16 enska eða rússneska stafi, tölustafi eða _. Notendanafnið fylgir þessum reikningi.","Notaðu 2–16 stafi, tölustafi eða _. Engin bil.","Notendanafn er frátekið. Veldu annað.","Ekki tókst að vista notendanafn. Athugaðu tenginguna.","Besti árangur —","Met","Endurhlaða","Prófíll í þessu tæki.","Notaðu sama Google-prófíl í símanum og tölvunni.","PIN-númer virkar aðeins í þessum vafra.","Skrá inn með PIN-númeri","Stofna reikning","Tengist Google…","Ótengdur","Athugaðu tenginguna við Google.","Innskráning með Google","Afrita notendanafn og met? Afritið sem er vistað í tækinu helst óbreytt. PIN-númerið þitt er aldrei sent.","Afrita","Sleppa flutningi","Innskráningu ekki lokið","Leyfa sprettiglugga fyrir þennan leik.","Athugaðu tenginguna eða veldu reikninginn þinn aftur.","Ekki tókst að skrá út. Reyndu aftur.","Spilari","Samstillir…","Vistað á Google-prófílinn þinn","Samstilling mistókst. Ýttu á Endurhlaða.","Skrá inn","PIN-númer","Aðeins fyrir þennan leik og þennan vafra.","Búa til","Gælunafn verður að vera 2–16 stafir.","Sláðu inn 4–8 tölustafi.","Augnablik…","Gælunafnið er frátekið. Skráðu þig inn eða veldu annað.","Enginn prófíll fannst í þessum vafra.","Rangt PIN-númer.","Notaðu HTTPS og leyfðu geymslu gagna í vafranum.","Valmynd","Spila aftur","🏆 Met","Síðasti leikur","leikur","leikir","leikir","síðan","Spilaðu til að setja þitt fyrsta met!","Staða","Myntir","Stig","Hvenær","Stig kláruð","síðan þá","Met gilda þar til leiknum er lokað.","Algengt","🪙 Mynt","+1 mynt","Sjaldgæft","💣 Sprengja","−2 myntir, −1 líf","Mjög sjaldgæft","❄️ Ísmynt","Hægir á leiknum í 5 sek.","Epískt","💰 Gullpoki","+3 myntir","Goðsagnakennt","💎 Demantur","+5 myntir","Goðsögulegt","❤️ Hjarta","+1 líf","Guðdómlegt","⭐ Stjarna","+10 myntir","Himneskt","🟢 Smaragður","+15 myntir","Ofursjaldgæft","💣 Megasprengja","−10 myntir, −3 líf","Bankaðu, dragðu, smelltu eða notaðu ← → eða A / D.","Hver spilari stjórnar sínum helmingi.","Hlutur","Sjaldgæfni","Líkur","Áhrif","Hlutir og körfur fara hraðar með hverri sekúndu.","Umferðinni lýkur þegar lífin klárast.","Gegn AI","Veldu erfiðleikastig frá 1 til 5.","1 — auðvelt, 5 — mjög erfitt.","Þú spilar vinstra megin • A / D, örvatakkar eða snertiskjár.","Tölva (AI) • Erfiðleiki","Leiktími","Ótakmarkaður tími – telur upp frá núlli.","Niðurtalning – umferðinni lýkur við 00:00.","Fylgstu með lífunum í báðum stillingum.","∞ Ótakmarkað","Niðurtalning","Mínútur","Sekúndur","Næsta","Byrja","Mínútur og sekúndur verða að vera á bilinu 0–59.","Sekúndur verða að vera heiltala á bilinu 0 til 59.","Mínútur verða að vera heiltala á bilinu 0 til 59.","Þarf að vera að minnsta kosti 1 mínúta","Þú","Gervigreind ·","Spilari 1","Spilari 2","Rauður","Appelsínugulur","Gulur","Grænn","Ljósblár","Blár","Fjólublár","Bleikur","Turkís","Límónugrænn","Dökkrauður","Gullinn","Brúnn","Grár","Hvítur","Svartur","Litur spilara","Sérsniðinn litur","Tveir","Sláðu inn nöfn eða skildu reitina eftir tóma.","Vinstra megin · A / D","Hægra megin · ← / →","Sá sem safnar flestum myntum vinnur.","Byrja","Sleppa","Hlé","Safnaðar myntir —","Tími eftir","Liðinn tími","Halda áfram","Hlé (E)","Stig","❄ 5 s","Spilatími","Jafntefli!","Tíminn er úti! 00:00","Spila aftur","Leik lokið","Myntir —","• Stig","🏆 Bestu skor","GRÍPTU","FJÁRSJÓÐ!","Boð eru ekki tiltæk. Endurhlaða prófíl.","Boð","bauð þér að spila!","Spila saman?","Karfan þín er hægra megin.","Samþykkja","Hafna","Með vinum","Báðir spilarar verða að skrá sig inn með Google og velja gælunafn.","Leiðbeiningar fyrir tvo spilara","Gælunafnið þitt —","Sláðu inn gælunafn vinar þíns. Biddu viðkomandi um að opna aðalvalmyndina.","Bjóða","Notaðu 2–16 stafi, tölustafi eða undirstrik.","Þetta er þitt gælunafn. Sláðu inn gælunafn vinar þíns í staðinn.","Sendi boð…","Hætta við","Ekki tókst að senda boð. Athugaðu tenginguna.","Bíð eftir @",". Boðið rennur út eftir 90 sekúndur.","Boði boðið hafnað","Vinur þinn hafnaði boðinu.","Bjóða öðrum","Tíminn rann út. Reyndu aftur.","Athugaðu gælunafnið. Mögulega er nú þegar boð í bið.","Á einni tölvu","Veldu „Tveir spilarar“. Sá vinstra megin notar A og D, sá hægra megin notar ← og →. Í síma: dragðu fingurinn þínum megin á skjánum.","Á sitthvoru tækinu","Skráðu þig inn með Google. Veldu „Með vinum“, sláðu inn gælunafn og ýttu á „Bjóða“. Vinur þinn samþykkir boðið í aðalvalmyndinni. Þú spilar vinstra megin, vinur þinn hægra megin. Notaðu örvatakkana, A og D, eða snertiskjáinn.","Sigurvegari","— sá sem hefur flestar myntir þegar tíminn rennur út eða líf annars hvors spilarans klárast. Ýttu á E til að gera hlé.","Reglur","Gríptu fjársjóð og forðastu sprengjur.","Notaðu A og D, örvatakkana eða snertiskjá.","Hlutir og sjaldgæfni","Hlutir","Með vinum","Reyna aftur","Tengist","Bjóða vini","Tengist á netinu…","Herbergi ekki tiltækt. Athugaðu tenginguna þína og biddu vin þinn um að hafa leikinn opinn.","PeerJS ekki tiltækt. Athugaðu tenginguna þína og notaðu nútímalegan vafra.","Vinur þinn aftengdist.","Tenging rofnaði. Sendu nýtt boð.","Bíð eftir vini…","Heilskjár","Einn","Tungumál","Handahófskennt tungumál","Leita","Dragðu til að færa","Leiksvæði","Hlé / Hljóð","Hljóð","Gælunafn vinar","GRÍPTU FJÁRSJÓÐ!","2–16 stafir","4–8 tölustafir"]
}
const words=menuPack ? translatedPacks[localeCode] : phrases.map(row=>row[localeCode==='ru'?0:localeCode==='uz'?1:2])
// Format game strings only. Keep player names, times and key bindings intact.
function gamePunctuation(text, lang) {
  let s = text.replace(/\.{3}/g,'…').replace(/[ \t]+([,.…،。！？])/g,'$1')
  if (lang === 'fr') return s.replace(/\s*([!?;])/g,'\u202f$1').replace(/\s*:(?!\d)/g,'\u00a0:').replace(/\s*%/g,'\u00a0%')
  if (lang === 'zh' || lang === 'ja') return s.replace(/\?/g,'？').replace(/!/g,'！').replace(/,(?!\d)\s*/g,lang==='ja'?'、':'，').replace(/\.(?=\s|$)\s*/g,'。').replace(/:(?!\d)\s*/g,'：')
  if (['ar','fa','ur'].includes(lang)) {
    s = s.replace(/\?/g,'؟').replace(/,(?!\d)/g,'،').replace(/;/g,'؛')
    if (lang==='ur') s=s.replace(/\.(?=\s|$)/g,'۔')
  }
  if (lang==='el') s=s.replace(/\?/g,';')
  if (lang==='hi'||lang==='bn') s=s.replace(/\.(?=\s|$)/g,'।')
  return s
}
const isolateName = name => '\u2068'+name+'\u2069'
function celebrate(name) {
  const isolated = isolateName(name)
  if(localeCode==='hy') return isolated+'։'
  return (localeCode==='es'?'¡':'')+isolated+gamePunctuation('!',localeCode)
}
const chanceFormat = new Intl.NumberFormat(localeCode,{style:'percent',maximumFractionDigits:2})
words.forEach((s,i)=>words[i]=gamePunctuation(s,localeCode))
if(localeCode==='es') words[201]=words[201].replace(/^¡/,'')
// The two menu lines and the browser tab share a punctuation-free title.
for (const id of [197,198,255]) words[id]=words[id].replace(/[¡!！՛]/gu,'').trim()
if(['ja','zh'].includes(localeCode))words[255]=words[197]+words[198]
document.documentElement.lang=localeCode
document.title=words[255]
const rtlGame=['he','ar','fa','ur'].includes(localeCode)
const $ = s => document.querySelector(s), c = $('canvas').getContext('2d'), pi = Math.PI
c.scale(1.6, 1.6)

function fill(f, s, w = 2) {
  c.fillStyle = f;
  c.fill();
  if(s) {
    c.strokeStyle = s;
    c.lineWidth = w;
    c.stroke()
  }
}

function oval(x, y, a, b, f, s, w) {
  c.beginPath();
  c.ellipse(x, y, a, b, 0, 0, 2*pi);
  fill(f, s, w)
}

function path(d, f, s, w) {
  let p = new Path2D(d);
  c.fillStyle = f;
  c.fill(p);
  if(s) {
    c.strokeStyle = s;
    c.lineWidth = w;
    c.stroke(p)
  }
}

function grad(a, b, ...colors) {
  let g = c.createLinearGradient(0, a, 0, b);
  colors.forEach((v, i) => g.addColorStop(i/(colors.length-1), v));
  return g
}

function at(x, y, z, fn, r = 0) {
  c.save();
  c.translate(x, y);
  c.rotate(r);
  c.scale(z, z);
  fn();
  c.restore()
}

function star(n, a, b, f, s, w) {
  c.beginPath();
  for(let i = 0; i < 2*n; i++) {
    let t = i*pi/n, r = i%2 ? b : a;
    c.lineTo(Math.sin(t)*r, -Math.cos(t)*r)
  } c.closePath();
  fill(f, s, w)
}

function label(str, x, y, size, f, s = '#113769', w = 5) {
  const previousDirection = c.direction
  c.direction = rtlGame && /[\u0590-\u08ff]/.test(str) ? 'rtl' : 'ltr'
  c.font = '1000 ' + size + 'px Arial';
  c.textAlign = 'center';
  c.lineJoin = 'round';
  c.lineWidth = w;
  c.strokeStyle = s;
  c.strokeText(str, x, y, size>=80?850:2000);
  c.fillStyle = f;
  c.fillText(str, x, y, size>=80?850:2000)
  c.direction = previousDirection
}

function palm() {
  path('M-15 0 Q-39 -90 29 -184 L42 -178 Q-6 -90 16 0Z', '#ab562f', '#703437', 4)
  for(let i = 0; i < 7; i++)oval(-4 + i*i*.56, -12-i*21, 12-i, 5, '#ec9650')
  for(let i of [-1, 1])for(let j = 0; j < 3; j++)at(35, -177, 1-j*.1, () => {
    c.scale(i, 1); path('M0 0 Q62 -82 145 3 Q112 -6 98 2 L84 -10 L88 3 L57 6 L47 -5 L50 8 Q25 5 0 0', grad(-38, 10, '#bcf441', '#1ac85c', '#058966'), '#087563', 3)
  }, i*(j*.77-.68))
  for(let i = 0; i < 3; i++)oval(25 + i*11, -177 + i%2*11, 10, 11, '#984320', '#60322c')
}

// Один общий календарь, независимые броски для каждой половины поля.
const festivals = [
  {id:'jade', name:(words[0]), hint:(words[1]), kind:7, value:20, chance:.11,
   sky:['#004e46','#00ac79','#7af5bd','#e4ffd2'], tint:'#00be77', ink:'#004c39'},
  {id:'diamond', name:(words[2]), hint:(words[3]), kind:3, value:10, chance:.16,
   sky:['#123ecb','#009eff','#70edff','#daffff'], tint:'#008cff', ink:'#073d98'},
  {id:'gold', name:(words[4]), hint:(words[5]), kind:0, value:3, chance:0,
   sky:['#ee552d','#ff9827','#ffe45c','#fffac3'], tint:'#ff9a00', ink:'#81330a'},
  {id:'aurora', name:(words[6]), hint:(words[7]), kind:null, chance:0,
   sky:['#071638','#12306e','#34e8cc','#87ddee'], tint:'#146996', ink:'#062249'},
  {id:'stars', name:(words[8]), hint:(words[9]), kind:4, value:20, chance:.085,
   sky:['#0f103e','#35207d','#712aba','#d58bfe'], tint:'#5528b9', ink:'#32115f'}
]
let festival = null, queue = [], nextFestival = 25
function tickFestival() {
  if (time < nextFestival) return
  if (festival) {
    festival = null
    nextFestival += 25
    return
  }
  if (!queue.length) queue = festivals.slice()
  festival = queue.splice(Math.floor(Math.random()*queue.length),1)[0]
  nextFestival += 16
}
function rollItem() {
  const r = Math.random()
  if (!festival) return pickDrop(r)
  const {kind, chance} = festival
  return r < chance ? kind : pickDrop((r-chance)/(1-chance))
}
function festivalArt(t) {
  const {id,tint,ink} = festival
  c.save()
  c.globalCompositeOperation = 'color'
  c.fillStyle = tint
  c.fillRect(0,0,1000,625)
  c.globalCompositeOperation = 'source-over'
  c.fillStyle = id==='stars' ? '#18074093' : tint+'39'
  c.fillRect(0,0,1000,625)
  if (id==='diamond' || id==='jade') {
    for (let side of [0,1]) for(let i=0;i<6;i++) {
      const x = 15 + i*31
      at(side ? 1000-x : x,505,0.52+0.54*Math.sin(i*1.27)**2,()=>{
        path('M-20 0 L-24 -106 L0 -155 L24 -106 L20 0Z',grad(-155,0,'#f4ffff',tint,ink),'#caffff',2)
        path('M0 -155 L-8 -98 L-6 0 H-20 L-24 -106Z','#ffffff79')
        path('M0 -155 L24 -106 L20 0 H10 L8 -98Z',ink+'68')
        path('M-24 -106 L0 -155 L24 -106 L-8 -98Z','#eeffff96')
      },(side?-1:1)*(i-2)*.13)
    }
  }
  if (id==='gold') {
    for(let i=0;i<16;i++)at(782,124,1,()=>path('M0 0 L-30 -355 H30Z','#fff6a52e'),i*pi/8+t*.035)
    oval(782,124,48,48,'#fffbb1')
  }
  if (id==='aurora') {
    c.fillStyle='#03133280'
    c.fillRect(0,0,1000,625)
    c.globalCompositeOperation='lighter'
    for(let band=0;band<2;band++) {
      for(let x=0;x<1000;x+=4) {
        const y=205+band*74+58*Math.sin(x*.008+t*.5+band)+21*Math.cos(x*.017-t*.6)
        c.fillStyle=grad(y-190,y+12,'#36ffe000',band?'#9857ff35':'#11ebaa49',band?'#cb81ff8d':'#45ffc9b0','#3cdfff00')
        c.fillRect(x,y-190,4,202)
      }
    }
    c.globalCompositeOperation='source-over'
  }
  if (id==='stars') {
    oval(782,124,47,47,'#fff4be')
    oval(800,111,42,42,'#34236b')
    for(let i=0;i<4;i++)at((t*110+i*281)%1300-180,125+i*65,1,()=>{
      path('M0 0 L-128 -31 L-12 3Z','#ecd6ff55')
      star(4,7,2,'#fffdd6')
    })
  }
  for (let i=0;i<52;i++) {
    const x=(i*173+22*Math.sin(i+t))%1000
    const y=id==='stars'?i*83%432:((i*83+t*(12+i%12))%550)-20
    c.globalAlpha=.52+.32*Math.sin(i+t*2)
    at(x,y,.55+(i%5)*.15,()=>{
      if(id==='jade') {
        path('M0 8 Q-12 0 0 -10 Q12 0 0 8','#c7ff73')
      } else star(4,6,1.6,'#ffffff')
    },id==='stars'?0:i+t*.72)
  }
  c.restore()
}
function festivalBanner() {
  const left = Math.ceil(nextFestival-time)
  c.save()
  c.fillStyle=festival.ink
  c.globalAlpha=.92
  c.fillRect(304,85,392,63)
  c.globalAlpha=1
  c.fillStyle=festival.sky[2]
  c.fillRect(304,145,392*(nextFestival-time)/16,4)
  label(festival.name+' · '+left+(" "+words[10]),500,111,23,'white',festival.ink,1)
  label(festival.hint,500,136,19,'#fff4b0',festival.ink,1)
  c.restore()
}
$('#events').onclick=()=>dialog('info',(words[11]),
  (words[12]+"<br>"+words[13]+"<br><br>")+
  festivals.map(f=>'<b style="color:'+f.sky[2]+'">'+f.name+'</b> — '+f.hint).join('<br>')+
  ("<br><br>"+words[14]),home)

function sky(t, theme) {
  c.fillStyle = theme ? grad(0,460,...theme.sky) : grad(0, 460, '#1477ee', '#31caff', '#a3f6ff', '#fffac2');
  c.fillRect(0, 0, 1000, 625)
  let g = c.createRadialGradient(782, 124, 35, 782, 124, 147);
  g.addColorStop(0, '#fff894');
  g.addColorStop(1, '#ffff9600');
  c.fillStyle = g;
  c.fillRect(630, 0, 310, 280);
  oval(782, 124, 43, 43, '#fffde0')
  for(let i = 0; i < 10; i++)at((i*397 + t*7)%1400-190, 75 + i*36, .55 + i%4*.27, () => {
    oval(0, 6, 122, 23, '#c7f4ff'); for(let [x, y, r] of [[-60, -15, 37], [0, -31, 59], [61, -13, 34], [0, 0, 112]])oval(x, y, r, r == 112 ? 20 : r*.8, '#ffffff')
  })
  path('M0 465V367 Q65 271 142 386 Q204 293 285 411 Q350 369 402 462 L577 462 Q681 346 716 393 Q820 255 880 379 Q950 311 1000 320V470Z', '#53bcd3')
  c.fillStyle = grad(449, 554, '#149adc', '#28e1e4', '#acfff0');
  c.fillRect(0, 449, 1000, 120)
  for(let i = 0; i < 54; i++)oval((i*173 + 10*Math.sin(t + i))%1000, 453 + i*17%95, 5 + i%19, 1.6, '#ffffff99')
  path('M0 485 Q170 560 450 539 Q850 535 1000 481V625H0Z', grad(510, 625, '#fff8ae', '#ffbe55'), '#fffbd2', 8)
  for(let i = 0; i < 80; i++)oval(i*113%1000, 554 + i*31%71, 2 + i%5, 1.7, '#ed96396b')
  for(let i of [0, 1])at(i*1000, 505, 1, () => {
    if(i)c.scale(-1, 1); at(11, 0, 1.32, palm); at(137, -20, .55, palm); oval(55, -6, 152, 23, '#ffda70'); for(let j = 0; j < 8; j++)oval(j*23, -23, 33, 22 + 15*Math.sin(j + 1), '#099c71', '#087e70', 3); for(let j = 0; j < 7; j++)at(0, 123, 1, () => oval(0, -66, 22, 85, j%2 ? '#029984' : '#0e685c', '#095c60', 3), j*.25)
  })
}
const gold = '#9b4606'

function sprite(k) {
  if (k === 8) {
    path('M-3 -45 Q-3 -78 28 -62 L38 -53','transparent','#492638',8)
    at(38,-53,1,()=>star(9,17,7,'#fff272','#ff5125',3))
    oval(0,-43,17,11,'#b72527','#190f25',4)
    oval(0,0,46,46,grad(-44,46,'#58445b','#24172d','#100c19'),'#ff442b',5)
    oval(-18,-27,10,5,'#ffb6a0')
    at(0,3,1,()=>star(12,36,28,'#a81326','#ff7a28',3))
    label('−3♥',0,11,24,'#fff7cf','#661329',3)
    return
  }
  c.lineJoin = 'round'
  if(k === 6) {
    path('M0 22 C-5 17 -24 5 -24 -8 C-24 -23 -8 -26 0 -14 C8 -26 24 -23 24 -8 C24 5 5 17 0 22Z', grad(-21, 22, '#ff85ab', '#ff234e', '#c30748'), '#fff9e2', 3)
    oval(12, -13, 5, 3, '#ffd8de')
  } else if(k === 0 || k === 5) {
    let b = k === 5;
    oval(0, 2, 20, 21, b ? '#008bde' : '#ef8200', b ? '#07518e' : gold, 3);
    oval(0, -1, 19, 19, b ? '#94fbff' : '#fff476');
    oval(0, -1, 15, 15, grad(-15, 14, b ? '#0099ef' : '#ff9600', b ? '#79edff' : '#ffda11'), b ? '#fff' : '#ffbb04', 2)
    if(b)label('❄', 0, 8, 25, 'white', '#078bdb', 2);
    else star(5, 12, 6, '#fff683', '#e18b00', 1.6)
  } else if(k === 1) {
    path('M-9 -9 L-15 -24 L-3 -21 L6 -26 L14 -23 L8 -9 C35 17 19 24 0 23 C-28 24 -27 8 -9 -9Z', grad(-15, 24, '#ffae14', '#ffe464', '#da6710'), gold, 3);
    oval(0, -10, 11, 4, '#ed4a32', '#942421');
    label('$', 0, 16, 23, '#fff68b', gold, 3)
  } else if(k === 2) {
    path('M3 -16 Q5 -36 20 -25', 'transparent', '#562932', 4);
    at(20, -25, 1, () => star(7, 10, 4, '#fff57a', '#ff6411'));
    oval(2, -16, 9, 6, '#48516a', '#141128');
    oval(0, 3, 20, 20, grad(-17, 20, '#576080', '#16132c'), '#110e23', 3);
    oval(-8, -6, 5, 4, '#b1c2e8');
    label('×', 3, 14, 24, '#ff634a', '#251734', 2)
  } else if(k === 7) {
    path('M-10 -23 H10 L19 -13 V13 L10 23 H-10 L-19 13 V-13Z','#00864b','#003b35',3)
    path('M-10 -22 H10 L18 -13 L10 -9 H-10 L-18 -13Z','#91ffd4')
    path('M-18 -13 L-10 -8 V9 L-18 13Z','#25ff86')
    path('M18 -13 L10 -8 V9 L18 13Z','#006135')
    path('M-18 13 L-10 9 H10 L18 13 L10 22 H-10Z','#00ce65')
    path('M-6 -13 H6 L11 -8 V8 L6 13 H-6 L-11 8 V-8Z',grad(-13,13,'#00ff8c','#008550'),'#c4ffde',1.6)
    path('M-9 2 V-7 L-5 -11 H4Z','#ffffff91')
    at(10,11,.7,()=>star(4,8,2,'white'))
  } else if(k === 3) {
    path('M-24 -6 L-13 -18 H13 L24 -6 L0 23Z', '#0aa4ff', '#143594', 3);
    path('M-23 -6 L-12 -17 H12 L23 -6Z', '#9fffff');
    path('M-11 -6 L0 21 L11 -6Z', '#43faff');
    path('M-11 -6 L0 -17 L11 -6Z', 'white');
    path('M11 -6 H22 L0 21Z', '#3454fa')
  } else {
    star(5, 26, 14, '#ffb005', gold, 4);
    star(5, 23, 12, grad(-21, 19, '#fff87f', '#ffc400'), '#fff891', 3);
    for(let x of [-5, 5])oval(x, 0, 2, 4, '#70300d')
  }
  if(k !== 2)at(-13, -14, 1, () => star(4, 7, 2, 'white'))
}

function basket(x, y) {
  at(x, y, 1, () => {
    oval(0, 30, 59, 7, '#934b303d'); path('M-48 -16 L-38 22 Q0 35 38 22 L48 -16Z', grad(-16, 29, '#ffdd73', '#dd7620', '#9c4216'), '#743212', 4)
    for(let i = -3; i <= 3; i++)path('M' + i*12 + ' -13 l' + (-i*1.8) + ' 36', 'transparent', '#914210', 3)
    for(let j = 0; j < 3; j++)at(0, j*11-7, 1, () => path('M-41 0 Q0 11 41 0', 'transparent', '#ffba44', 5))
    oval(0, -15, 51, 12, '#713010', '#813208', 6); oval(0, -15, 51, 12, '#58211b', '#ffbd3f', 5)
  })
}

// Один экземпляр на участника. Координаты заданы в пространстве 1000 × 625.
class Player {
  constructor(side, split) {
    this.side = side
    this.left = side * 500 + 52
    this.right = split ? side * 500 + 448 : 948
    this.x = (this.left + this.right) / 2
    this.speed = 0
    this.score = 0
    this.lives = 3
    this.freeze = 0
    this.nextDrop = 0
    this.loot = []
    this.split = split
  }

  advance(dt, pace) {
    this.freeze = Math.max(0, this.freeze - dt)
    const arrows = botLevel || !this.split || this.side === 1
    const letters = this.side === 0
    const left = (arrows && keys.ArrowLeft) || (letters && keys.KeyA)
    const right = (arrows && keys.ArrowRight) || (letters && keys.KeyD)
    const limit = (this.split ? 455 : 625) * pace
    const direction = room ? (this.side ? room.dir : localDir()) : Number(!!right) - Number(!!left)
    if (botLevel && this.side === 1) {
      this.speed = steerBot(this,dt,limit)
    } else if (targets[this.side] !== null) {
      this.speed = touchSpeed(this.side, this.x, limit, dt)
    } else {
      const smoothing = 1 - Math.exp(-(this.split ? 21 : 18) * dt)
      this.speed += (direction * limit - this.speed) * smoothing
    }
    this.x = Math.max(this.left, Math.min(this.right, this.x + this.speed * dt))
    this.nextDrop -= dt
    if (this.nextDrop <= 0) this.spawn()
  }

  spawn() {
    const width = this.split ? 500 : 1000
    const k = rollItem()
    const margin = k === 8 ? 60 : 35
    items.push({
      owner: this,
      k,
      x: this.side * 500 + margin + (width - 2 * margin) * Math.random(),
      y: k === 8 ? -55 : -32,
      speed: 0.95 + Math.random() * 0.12
    })
    const interval = 0.28 + 0.41 / lvl() ** 0.7
    this.nextDrop = interval * (0.8 + Math.random() * 0.35) * (this.freeze ? 0.72 : 1)
  }

  collect(item) {
    const kind = item.k
    const points = festival && festival.kind === kind && festival.value ? festival.value : [1, 3, -2, 5, 10, 0, 0, 15, -10][kind]
    this.score = Math.max(0, this.score + points)
    if (kind === 2 || kind === 8) {
      this.lives = Math.max(0, this.lives - (kind === 8 ? 3 : 1))
    } else {
      if (kind === 6) this.lives++
      if (kind === 5) this.freeze = 5
      if (this.loot.length >= 15) this.loot.shift()
      this.loot.push(kind)
    }
    if(room?.host)sendRoom({type:'catch',k:kind,x:item.x,points})
    beep(kind)
    celebrate(item, kind, points)
  }
}
let players = []

function loadedBasket(pos, side) {
  c.save(); c.translate(0,-566)
  basket(pos, 566)
  const slots = [[0, 0], [-1, 0], [1, 0], [-2, 0], [2, 0], [-.5, 1], [.5, 1], [-1.5, 1], [1.5, 1], [0, 2], [-1, 2], [1, 2], [-.5, 3], [.5, 3], [0, 4]]
  players[side].loot.forEach((k, i) => {
    let [col, row] = slots[i]
    at(pos + col*16, 549-row*10, .41, () => sprite(k), col*.18)
  })
  if(players[side].loot.length)at(pos, 551, 1, () => path('M-49 1 Q0 24 49 1', 'transparent', '#ffc04d', 4))
  c.restore()
}
let mode = 'menu', time = 0, items = [], fx = [], keys = {}
let audio, on = true, best = [], saved = true, ages = {}
let profile = null

// Per-player progress. Merge device totals by maximum so sync retries never double credit.
const social={"ru":["Играть по сети","Мои друзья","Добавить в друзья","Заявка в друзья","Заявка отправлена","Игрок не найден","Всего монет","В друзьях с"],"en":["Play online","My friends","Add friend","Friend request","Request sent","Player not found","Total coins","Friends since"],"uz":["Onlayn o‘ynash","Do‘stlarim","Do‘stlik taklif qilish","Do‘stlik so‘rovi","So‘rov yuborildi","O‘yinchi topilmadi","Jami tangalar","Do‘stlik sanasi"],"uk":["Грати онлайн","Мої друзі","Додати в друзі","Запит на дружбу","Запит надіслано","Гравця не знайдено","Усього монет","Друзі з"],"he":["משחק ברשת","החברים שלי","הוספה לחברים","בקשת חברות","הבקשה נשלחה","השחקן לא נמצא","סך המטבעות","חברים מאז"],"ar":["العب عبر الإنترنت","أصدقائي","إضافة صديق","طلب صداقة","أُرسل الطلب","لم يتم العثور على اللاعب","مجموع العملات","أصدقاء منذ"],"fr":["Jouer en ligne","Mes amis","Ajouter en ami","Demande d’amitié","Demande envoyée","Joueur introuvable","Total de pièces","Amis depuis"],"de":["Online spielen","Meine Freunde","Freund hinzufügen","Freundschaftsanfrage","Anfrage gesendet","Spieler nicht gefunden","Münzen insgesamt","Befreundet seit"],"es":["Jugar en línea","Mis amigos","Añadir amigo","Solicitud de amistad","Solicitud enviada","Jugador no encontrado","Monedas totales","Amigos desde"],"it":["Gioca online","I miei amici","Aggiungi amico","Richiesta di amicizia","Richiesta inviata","Giocatore non trovato","Monete totali","Amici dal"],"pt":["Jogar online","Meus amigos","Adicionar amigo","Pedido de amizade","Pedido enviado","Jogador não encontrado","Total de moedas","Amigos desde"],"tr":["Çevrimiçi oyna","Arkadaşlarım","Arkadaş ekle","Arkadaşlık isteği","İstek gönderildi","Oyuncu bulunamadı","Toplam altın","Arkadaşlık tarihi"],"zh":["在线游戏","我的好友","添加好友","好友请求","已发送请求","找不到玩家","金币总数","成为好友的日期"],"ja":["オンライン対戦","フレンド","フレンド追加","フレンド申請","申請済み","プレイヤーが見つかりません","合計コイン","フレンドになった日"],"ko":["온라인 게임","내 친구","친구 추가","친구 요청","요청 전송됨","플레이어를 찾을 수 없습니다","총 코인","친구가 된 날"],"hi":["ऑनलाइन खेलें","मेरे दोस्त","दोस्त बनाएँ","दोस्ती का अनुरोध","अनुरोध भेजा गया","खिलाड़ी नहीं मिला","कुल सिक्के","दोस्ती की तारीख"],"kk":["Онлайн ойнау","Достарым","Дос қосу","Достық сұрауы","Сұрау жіберілді","Ойыншы табылмады","Барлық монета","Достық күні"],"ky":["Онлайн ойноо","Досторум","Дос кошуу","Достук өтүнүчү","Өтүнүч жөнөтүлдү","Оюнчу табылган жок","Жалпы тыйындар","Достук күнү"],"tg":["Бозии онлайн","Дӯстони ман","Иловаи дӯст","Дархости дӯстӣ","Дархост фиристода шуд","Бозигар ёфт нашуд","Ҳамаи тангаҳо","Санаи дӯстӣ"],"az":["Onlayn oyna","Dostlarım","Dost əlavə et","Dostluq sorğusu","Sorğu göndərildi","Oyunçu tapılmadı","Ümumi sikkələr","Dostluq tarixi"],"hy":["Խաղալ առցանց","Իմ ընկերները","Ավելացնել ընկեր","Ընկերության հայտ","Հայտն ուղարկված է","Խաղացողը չի գտնվել","Ընդհանուր մետաղադրամներ","Ընկերության ամսաթիվ"],"ka":["ონლაინ თამაში","ჩემი მეგობრები","მეგობრის დამატება","მეგობრობის თხოვნა","თხოვნა გაიგზავნა","მოთამაშე ვერ მოიძებნა","სულ მონეტები","მეგობრობის თარიღი"],"be":["Гуляць анлайн","Мае сябры","Дадаць у сябры","Запыт у сябры","Запыт адпраўлены","Гулец не знойдзены","Усяго манет","Сябры з"],"pl":["Graj online","Moi znajomi","Dodaj znajomego","Zaproszenie do znajomych","Wysłano zaproszenie","Nie znaleziono gracza","Łącznie monet","Znajomi od"],"nl":["Online spelen","Mijn vrienden","Vriend toevoegen","Vriendschapsverzoek","Verzoek verzonden","Speler niet gevonden","Totaal munten","Vrienden sinds"],"sv":["Spela online","Mina vänner","Lägg till vän","Vänförfrågan","Förfrågan skickad","Spelaren hittades inte","Totalt antal mynt","Vänner sedan"],"no":["Spill på nett","Mine venner","Legg til venn","Venneforespørsel","Forespørsel sendt","Fant ikke spilleren","Mynter totalt","Venner siden"],"fi":["Pelaa verkossa","Kaverit","Lisää kaveri","Kaveripyyntö","Pyyntö lähetetty","Pelaajaa ei löytynyt","Kolikot yhteensä","Kavereita alkaen"],"da":["Spil online","Mine venner","Tilføj ven","Venneanmodning","Anmodning sendt","Spiller ikke fundet","Mønter i alt","Venner siden"],"el":["Παιχνίδι online","Οι φίλοι μου","Προσθήκη φίλου","Αίτημα φιλίας","Το αίτημα στάλθηκε","Ο παίκτης δεν βρέθηκε","Σύνολο νομισμάτων","Φίλοι από"],"cs":["Hrát online","Moji přátelé","Přidat přítele","Žádost o přátelství","Žádost odeslána","Hráč nenalezen","Celkem mincí","Přátelé od"],"sk":["Hrať online","Moji priatelia","Pridať priateľa","Žiadosť o priateľstvo","Žiadosť odoslaná","Hráč sa nenašiel","Spolu mincí","Priatelia od"],"hu":["Online játék","Barátaim","Barát hozzáadása","Barátkérelem","Kérelem elküldve","Nincs ilyen játékos","Összes érme","Barátság kezdete"],"ro":["Joacă online","Prietenii mei","Adaugă prieten","Cerere de prietenie","Cerere trimisă","Jucător negăsit","Total monede","Prieteni din"],"bg":["Играй онлайн","Моите приятели","Добави приятел","Покана за приятелство","Поканата е изпратена","Няма такъв играч","Общо монети","Приятели от"],"sr":["Играј онлајн","Моји пријатељи","Додај пријатеља","Захтев за пријатељство","Захтев је послат","Играч није пронађен","Укупно новчића","Пријатељи од"],"hr":["Igraj online","Moji prijatelji","Dodaj prijatelja","Zahtjev za prijateljstvo","Zahtjev poslan","Igrač nije pronađen","Ukupno novčića","Prijatelji od"],"lt":["Žaisti internetu","Mano draugai","Pridėti draugą","Draugystės prašymas","Prašymas išsiųstas","Žaidėjas nerastas","Iš viso monetų","Draugai nuo"],"lv":["Spēlēt tiešsaistē","Mani draugi","Pievienot draugu","Draudzības pieprasījums","Pieprasījums nosūtīts","Spēlētājs nav atrasts","Kopā monētu","Draugi kopš"],"et":["Mängi võrgus","Minu sõbrad","Lisa sõber","Sõbrakutse","Kutse saadetud","Mängijat ei leitud","Münte kokku","Sõbrad alates"],"th":["เล่นออนไลน์","เพื่อนของฉัน","เพิ่มเพื่อน","คำขอเป็นเพื่อน","ส่งคำขอแล้ว","ไม่พบผู้เล่น","เหรียญทั้งหมด","เป็นเพื่อนตั้งแต่"],"vi":["Chơi trực tuyến","Bạn bè","Kết bạn","Lời mời kết bạn","Đã gửi lời mời","Không tìm thấy người chơi","Tổng số xu","Bạn bè từ"],"id":["Main daring","Teman saya","Tambah teman","Permintaan pertemanan","Permintaan terkirim","Pemain tidak ditemukan","Total koin","Berteman sejak"],"ms":["Main dalam talian","Rakan saya","Tambah rakan","Permintaan rakan","Permintaan dihantar","Pemain tidak ditemui","Jumlah syiling","Berkawan sejak"],"fa":["بازی آنلاین","دوستان من","افزودن دوست","درخواست دوستی","درخواست ارسال شد","بازیکن پیدا نشد","مجموع سکه‌ها","تاریخ دوستی"],"ur":["آن لائن کھیلیں","میرے دوست","دوست بنائیں","دوستی کی درخواست","درخواست بھیج دی گئی","کھلاڑی نہیں ملا","کل سکے","دوستی کی تاریخ"],"bn":["অনলাইনে খেলুন","আমার বন্ধুরা","বন্ধু যোগ করুন","বন্ধুত্বের অনুরোধ","অনুরোধ পাঠানো হয়েছে","খেলোয়াড় পাওয়া যায়নি","মোট কয়েন","বন্ধুত্বের তারিখ"],"sw":["Cheza mtandaoni","Marafiki zangu","Ongeza rafiki","Ombi la urafiki","Ombi limetumwa","Mchezaji hajapatikana","Jumla ya sarafu","Marafiki tangu"],"mn":["Онлайнаар тоглох","Миний найзууд","Найз нэмэх","Найзын хүсэлт","Хүсэлт илгээгдлээ","Тоглогч олдсонгүй","Нийт зоос","Найзалсан огноо"],"is":["Spila á netinu","Vinir mínir","Bæta við vini","Vinabeiðni","Beiðni send","Spilari fannst ekki","Samtals mynt","Vinir síðan"]}[localeCode]
const gameNick=n=>typeof n==='string'&&/^[а-яА-ЯёЁa-zA-Z0-9_]{2,16}$/.test(n)
const tokenHex=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('')
const walletDevice=(()=>{try{const k='coinsDeviceV1';return localStorage[k]||(localStorage[k]=tokenHex())}catch{return tokenHex()}})()
let progress={coins:{},friends:{}},roundPurse=null
function mergeProgress(a,b){
  const coins=Object.create(null),friends=Object.create(null),removed=Object.create(null)
  for(const doc of [a,b]){
    for(const [id,at] of Object.entries(doc?.removed||{})){
      if(gameNick(id)&&Number.isSafeInteger(at)&&at>0&&at<=8640000000000000)removed[id.toLowerCase()]=Math.max(removed[id.toLowerCase()]||0,at)
    }
    for(const [id,n] of Object.entries(doc?.coins||{}))if(/^[a-f0-9]{32}$/.test(id)&&Number.isSafeInteger(n)&&n>=0)coins[id]=Math.max(coins[id]||0,n)
    for(const f of Object.values(doc?.friends||{})){
      if(!gameNick(f?.nick)||!Number.isSafeInteger(f.at)||f.at<1||f.at>8640000000000000)continue
      const k=f.nick.toLowerCase()
      if(!friends[k]||friends[k].at<f.at)friends[k]={nick:f.nick,at:f.at,face:faces.includes(f.face)?f.face:'👤'}
    }
  }
  for(const [id,at] of Object.entries(removed)){
    if(friends[id] && friends[id].at>at)delete removed[id]
    else delete friends[id]
  }
  return {coins,friends,removed}
}
function readProgress(){try{return JSON.parse(localStorage.getItem(recordKey('coinsProgressV1')))}catch{return null}}
function showBalance(){
  const total=Object.values(progress.coins).reduce((n,v)=>n+v,0)
  const el=$('#coinBank');if(!el)return
  el.textContent='🪙 '+total.toLocaleString(localeCode);el.title=social[6];el.setAttribute('aria-label',social[6]+' '+total)
}
function saveProgress(){
  progress=mergeProgress(readProgress(),progress)
  try{localStorage.setItem(recordKey('coinsProgressV1'),JSON.stringify(progress))}catch{}
  showBalance()
}
function bankRound(){
  const round=roundPurse;roundPurse=null
  if(!round||round.owner!==profile)return
  const score=players[round.side]?.score
  if(!Number.isSafeInteger(score)||score<=0)return
  progress=mergeProgress(readProgress(),progress)
  progress.coins[walletDevice]=(progress.coins[walletDevice]||0)+score
  saveProgress();if(dual)syncCoins()
}
window.addEventListener('storage',e=>{if(e.key===recordKey('coinsProgressV1')){progress=mergeProgress(progress,readProgress());showBalance();refreshPalList()}})

const accountButton = $('#account')
function recordKey(base) {
  return profile ? base + ':' + profile.id : base
}
const accountLabel = $('#accountName')
const accountStyle = document.createElement('style')
accountStyle.textContent = `
  #account.googleAvatar {box-sizing:border-box;width:clamp(44px,5.5cqw,74px);height:clamp(44px,5.5cqw,74px);padding:0;border:3px solid #ffed91;border-radius:24%;background:linear-gradient(145deg,#21cbcb,#1160a7);box-shadow:0 4px 0 #09457f;justify-content:center}
  #account.googleAvatar svg {display:none}
  #account.googleAvatar span {display:grid;place-items:center;width:100%;height:100%;font-size:clamp(21px,2.7cqw,36px);color:white}
  #account.googleAvatar img {width:100%;height:100%;object-fit:cover;position:absolute;inset:0}
  #googleDetails {display:grid;gap:.25em;overflow-wrap:anywhere;max-width:32em;margin:auto}
  #googleDetails small {color:#ffea87;margin-top:.4em}
`
document.head.append(accountStyle)

const avatarText={"ru":["Изменить аватарку","Выбрать фото","Показывать фото сопернику"],"uz":["Avatarni almashtirish","Rasm tanlash","Rasmni raqibga ko‘rsatish"],"en":["Change avatar","Choose photo","Show photo to opponent"],"uk":["Змінити аватар","Вибрати фото","Показувати фото супернику"],"he":["שינוי תמונת פרופיל","בחירת תמונה","הצגת התמונה ליריב"],"ar":["تغيير الصورة الرمزية","اختر صورة","إظهار الصورة للخصم"],"fr":["Changer d’avatar","Choisir une photo","Montrer la photo à l’adversaire"],"de":["Avatar ändern","Foto auswählen","Foto dem Gegner zeigen"],"es":["Cambiar avatar","Elegir foto","Mostrar foto al rival"],"it":["Cambia avatar","Scegli foto","Mostra la foto all’avversario"],"pt":["Mudar avatar","Escolher foto","Mostrar foto ao adversário"],"tr":["Avatarı değiştir","Fotoğraf seç","Fotoğrafı rakibe göster"],"zh":["更换头像","选择照片","向对手显示照片"],"ja":["アバターを変更","写真を選ぶ","対戦相手に写真を表示"],"ko":["아바타 변경","사진 선택","상대에게 사진 공개"],"hi":["अवतार बदलें","फ़ोटो चुनें","प्रतिद्वंद्वी को फ़ोटो दिखाएँ"],"kk":["Аватарды өзгерту","Фото таңдау","Фотоны қарсыласқа көрсету"],"ky":["Аватарды өзгөртүү","Сүрөт тандоо","Сүрөттү атаандашка көрсөтүү"],"tg":["Иваз кардани аватар","Интихоби акс","Аксро ба рақиб нишон диҳед"],"az":["Avatarı dəyiş","Şəkil seç","Şəkli rəqibə göstər"],"hy":["Փոխել ավատարը","Ընտրել լուսանկար","Ցույց տալ լուսանկարը մրցակցին"],"ka":["ავატარის შეცვლა","ფოტოს არჩევა","ფოტოს ჩვენება მეტოქისთვის"],"be":["Змяніць аватар","Выбраць фота","Паказваць фота саперніку"],"pl":["Zmień awatar","Wybierz zdjęcie","Pokaż zdjęcie przeciwnikowi"],"nl":["Avatar wijzigen","Foto kiezen","Foto tonen aan tegenstander"],"sv":["Byt avatar","Välj foto","Visa fotot för motståndaren"],"no":["Bytt avatar","Velg bilde","Vis bildet til motstanderen"],"fi":["Vaihda hahmokuva","Valitse kuva","Näytä kuva vastustajalle"],"da":["Skift avatar","Vælg billede","Vis billedet til modstanderen"],"el":["Αλλαγή avatar","Επιλογή φωτογραφίας","Εμφάνιση φωτογραφίας στον αντίπαλο"],"cs":["Změnit avatar","Vybrat fotku","Ukázat fotku soupeři"],"sk":["Zmeniť avatar","Vybrať fotku","Ukázať fotku súperovi"],"hu":["Avatar módosítása","Fénykép kiválasztása","Fotó megjelenítése az ellenfélnek"],"ro":["Schimbă avatarul","Alege fotografia","Arată fotografia adversarului"],"bg":["Смяна на аватара","Избор на снимка","Показвай снимката на противника"],"sr":["Промени аватар","Изабери слику","Прикажи слику противнику"],"hr":["Promijeni avatar","Odaberi sliku","Pokaži sliku protivniku"],"lt":["Keisti avatarą","Pasirinkti nuotrauką","Rodyti nuotrauką varžovui"],"lv":["Mainīt avatāru","Izvēlēties foto","Rādīt foto pretiniekam"],"et":["Muuda avatari","Vali foto","Näita fotot vastasele"],"th":["เปลี่ยนอวาตาร์","เลือกรูปภาพ","แสดงรูปให้คู่แข่งเห็น"],"vi":["Đổi ảnh đại diện","Chọn ảnh","Hiển thị ảnh cho đối thủ"],"id":["Ganti avatar","Pilih foto","Tampilkan foto ke lawan"],"ms":["Tukar avatar","Pilih foto","Tunjukkan foto kepada lawan"],"fa":["تغییر آواتار","انتخاب عکس","نمایش عکس به حریف"],"ur":["اوتار بدلیں","تصویر منتخب کریں","حریف کو تصویر دکھائیں"],"bn":["অবতার বদলান","ছবি বাছুন","প্রতিপক্ষকে ছবি দেখান"],"sw":["Badili avatari","Chagua picha","Onyesha picha kwa mpinzani"],"mn":["Аватар солих","Зураг сонгох","Өрсөлдөгчид зургаа харуулах"],"is":["Breyta avatari","Velja mynd","Sýna mótherja myndina"]}[localeCode]
const faces=['🦊','🐼','🐯','🐸','🐱','🐶','🐲','🦉','🦄','🐬','🦁','👑','💎','🚀','🤖']
const faceCache=new Map(), chosenFaces=new Set()
function faceKey(side){return 'coinsAvatar.v1.'+(side?'second':profile?.id||'guest')}
function validFace(v){return faces.includes(v)||(typeof v==='string'&&v.length<24000&&/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]+=*$/.test(v))}
function makeFace(value,share=false){
  const face={value,share}
  if(!faces.includes(value)){
    face.image=new Image()
    face.image.src=value
  }
  return face
}
function myFace(side=0){
  const key=faceKey(side)
  if(!faceCache.has(key)){
    let obj
    try{obj=JSON.parse(localStorage.getItem(key))}catch{}
    faceCache.set(key,validFace(obj?.value)?makeFace(obj.value,obj.share===true):makeFace(faces[side]))
  }
  return faceCache.get(key)
}
function publicFace(){
  const f=myFace()
  return faces.includes(f.value)||f.share?f.value:faces[0]
}
function setPortrait(el,f){
  el.replaceChildren()
  if(f.image){const img=f.image.cloneNode();img.alt='';el.append(img)}else el.textContent=f.value
}
const botFace=makeFace('🤖'), guestFace=makeFace('🐼')
function basketPortrait(i,color){
  const face=room ? (i===Number(!room.host)?myFace():room.peerFace||guestFace) : i&&botLevel?botFace:myFace(i)
  c.save()
  c.translate(0,10)
  oval(0,1,18,18,'#713010')
  oval(0,0,17,17,dual?color:'#ffbc25','#fff4b3',1.6)
  oval(0,0,14,14,'#10386a')
  c.beginPath();c.arc(0,0,14,0,Math.PI*2);c.clip()
  if(face.image?.naturalWidth)c.drawImage(face.image,-14,-14,28,28)
  else {
    c.font='21px "Segoe UI Emoji", "Apple Color Emoji", sans-serif'
    c.textAlign='center';c.textBaseline='middle';c.fillStyle='white'
    c.fillText(face.image?'👤':face.value,0,1)
  }
  c.restore()
}
const cropHint={
  "ru": "Перетащите фото и выберите масштаб",
  "uz": "Suratni suring va o‘lchamini sozlang",
  "en": "Drag the photo and adjust the zoom",
  "uk": "Перетягніть фото й налаштуйте масштаб",
  "he": "גררו את התמונה והתאימו את הגודל",
  "ar": "اسحب الصورة واضبط التكبير",
  "fr": "Déplacez la photo et ajustez le zoom",
  "de": "Foto verschieben und Zoom anpassen",
  "es": "Arrastra la foto y ajusta el zoom",
  "it": "Sposta la foto e regola lo zoom",
  "pt": "Arraste a foto e ajuste o zoom",
  "tr": "Fotoğrafı sürükleyip yakınlaştırmayı ayarla",
  "zh": "拖动照片并调整缩放比例",
  "ja": "写真をドラッグして倍率を調整",
  "ko": "사진을 드래그하고 확대 비율을 조절하세요",
  "hi": "फ़ोटो खिसकाएँ और ज़ूम बदलें",
  "kk": "Фотоны жылжытып, масштабын реттеңіз",
  "ky": "Сүрөттү жылдырып, өлчөмүн тууралаңыз",
  "tg": "Аксро ҳаракат диҳед ва андозаашро танзим кунед",
  "az": "Şəkli sürüşdürün və ölçüsünü tənzimləyin",
  "hy": "Տեղաշարժեք նկարը և կարգավորեք չափը",
  "ka": "გადაადგილეთ ფოტო და შეცვალეთ მასშტაბი",
  "be": "Перацягніце фота і наладзьце маштаб",
  "pl": "Przesuń zdjęcie i dostosuj powiększenie",
  "nl": "Versleep de foto en pas de zoom aan",
  "sv": "Dra bilden och justera zoomen",
  "no": "Dra bildet og juster zoomnivået",
  "fi": "Siirrä kuvaa ja säädä zoomausta",
  "da": "Træk billedet, og juster zoomniveauet",
  "el": "Σύρετε τη φωτογραφία και ρυθμίστε το ζουμ",
  "cs": "Posuňte fotku a upravte přiblížení",
  "sk": "Posuňte fotku a upravte priblíženie",
  "hu": "Húzd a képet a helyére és állítsd be a nagyítást",
  "ro": "Trage fotografia și ajustează mărirea",
  "bg": "Преместете снимката и настройте мащаба",
  "sr": "Померите слику и подесите увећање",
  "hr": "Pomaknite sliku i prilagodite zumiranje",
  "lt": "Vilkite nuotrauką ir keiskite mastelį",
  "lv": "Velciet fotoattēlu un pielāgojiet mērogu",
  "et": "Lohista fotot ja kohanda suurendust",
  "th": "ลากรูปภาพและปรับการซูม",
  "vi": "Kéo ảnh và điều chỉnh độ phóng đại",
  "id": "Geser foto dan atur zoom",
  "ms": "Seret foto dan laraskan zum",
  "fa": "عکس را جابه‌جا کنید و اندازه را تنظیم کنید",
  "ur": "تصویر کو کھسکائیں اور زوم تبدیل کریں",
  "bn": "ছবি সরান ও জুম ঠিক করুন",
  "sw": "Sogeza picha na ubadilishe ukubwa",
  "mn": "Зургаа зөөж, хэмжээг тохируулна уу",
  "is": "Dragðu myndina og stilltu stækkunina"
}[localeCode]
async function readPortrait(file){
  if(!file||file.size>16*1024*1024||!/^image\/(jpeg|png|webp)$/i.test(file.type))throw Error()
  const url=URL.createObjectURL(file)
  try{
    const img=new Image();img.src=url;await img.decode()
    if(!img.naturalWidth||!img.naturalHeight)throw Error()
    return img
  }finally{URL.revokeObjectURL(url)}
}
function portraitEditor(img,host){
  host.innerHTML='<span id="cropHelp"></span><span id="cropStage"><canvas width="640" height="640" tabindex="0" aria-labelledby="cropHelp"></canvas><span id="cropBadge"><canvas width="128" height="128"></canvas></span></span><span id="cropBar" dir="ltr"><button type="button">−</button><input type="range" min="100" max="500" step="1" value="100" aria-labelledby="cropHelp"><button type="button">+</button><output>1×</output><button type="button">↺</button></span>'
  host.querySelector('#cropHelp').textContent=cropHint
  const [stage,thumb]=host.querySelectorAll('canvas'),slider=host.querySelector('input'),amount=host.querySelector('output')
  const [minus,plus,reset]=host.querySelectorAll('button')
  const w=img.naturalWidth,h=img.naturalHeight,base=Math.min(w,h),diameter=560
  const ctx=stage.getContext('2d'),out=thumb.getContext('2d'),pointers=new Map()
  let x=w/2,y=h/2,zoom=1
  const clamp=(v,min,max)=>Math.max(min,Math.min(max,v))
  function draw(){
    const size=base/zoom,r=size/2,scale=diameter/size
    x=clamp(x,r,w-r);y=clamp(y,r,h-r)
    ctx.fillStyle='#082044';ctx.fillRect(0,0,640,640)
    ctx.drawImage(img,320-x*scale,320-y*scale,w*scale,h*scale)
    ctx.beginPath();ctx.rect(0,0,640,640);ctx.moveTo(600,320);ctx.arc(320,320,280,0,2*Math.PI)
    ctx.fillStyle='rgba(3,16,51,.67)';ctx.fill('evenodd')
    ctx.beginPath();ctx.arc(320,320,282,0,2*Math.PI);ctx.strokeStyle='#ffe569';ctx.lineWidth=6;ctx.stroke()
    ctx.save();ctx.beginPath();ctx.arc(320,320,280,0,2*Math.PI);ctx.clip()
    ctx.strokeStyle='#ffffff66';ctx.lineWidth=2;ctx.beginPath()
    for(const n of [320-diameter/6,320+diameter/6]){ctx.moveTo(n,0);ctx.lineTo(n,640);ctx.moveTo(0,n);ctx.lineTo(640,n)}
    ctx.stroke();ctx.restore()
    out.fillStyle='#153f75';out.fillRect(0,0,128,128);out.imageSmoothingQuality='high'
    out.drawImage(img,x-r,y-r,size,size,0,0,128,128)
    slider.value=Math.round(zoom*100);amount.textContent=Number(zoom.toFixed(2)).toLocaleString(localeCode)+'×'
    minus.disabled=zoom<=1;plus.disabled=zoom>=5
  }
  function move(target,before={x:0,y:0},after=before){
    const next=clamp(target,1,5)
    x+=(before.x/zoom-after.x/next)*base/diameter
    y+=(before.y/zoom-after.y/next)*base/diameter
    zoom=next;draw()
  }
  slider.oninput=()=>move(Number(slider.value)/100)
  minus.onclick=()=>move(zoom-.25);plus.onclick=()=>move(zoom+.25)
  reset.onclick=()=>{x=w/2;y=h/2;zoom=1;draw()}
  function point(e){const b=stage.getBoundingClientRect();return {x:(e.clientX-b.left)*640/b.width-320,y:(e.clientY-b.top)*640/b.height-320}}
  function gesture(){
    const [a,b]=pointers.values()
    if(!b)return {...a,d:1}
    return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))}
  }
  stage.onpointerdown=e=>{if(e.button!==0||pointers.size>=2)return;stage.setPointerCapture(e.pointerId);pointers.set(e.pointerId,point(e))}
  stage.onpointermove=e=>{
    if(!pointers.has(e.pointerId))return
    const a=gesture();pointers.set(e.pointerId,point(e));const b=gesture()
    move(zoom*b.d/a.d,a,b)
  }
  stage.onlostpointercapture=stage.onpointercancel=stage.onpointerup=e=>pointers.delete(e.pointerId)
  stage.addEventListener('wheel',e=>{e.preventDefault();move(zoom*Math.exp(-e.deltaY*(e.deltaMode ? .045 : .0015)),point(e))},{passive:false})
  stage.onkeydown=e=>{
    const delta={ArrowLeft:[-10,0],ArrowRight:[10,0],ArrowUp:[0,-10],ArrowDown:[0,10]}[e.key]
    if(!delta)return
    e.preventDefault();e.stopPropagation();move(zoom,{x:0,y:0},{x:delta[0],y:delta[1]})
  }
  draw()
  return ()=>{
    const value=thumb.toDataURL('image/jpeg',.82)
    if(!validFace(value))throw Error()
    return value
  }
}
function chooseAvatar(side=0,back=googleSettings){
  const key=faceKey(side)
  let draft=myFace(side),version=0,exportCrop=null
  function save(){
    if(key!==faceKey(side))return back()
    if(exportCrop){
      try{draft=makeFace(exportCrop())}catch{note.textContent='⚠ JPG · PNG · WebP';return}
    }
    const item=makeFace(draft.value,!!draft.image&&!side&&share.checked)
    try{localStorage.setItem(key,JSON.stringify({value:item.value,share:item.share}))}catch{note.textContent='⚠ '+words[97]}
    chosenFaces.add(key);faceCache.set(key,item)
    if(!side)renderAccount()
    back()
  }
  dialog('info',avatarText[0],'<span id="cropEditor"></span><span id="facePreview"></span><span id="faceGrid"></span><input type="file" hidden accept="image/jpeg,image/png,image/webp" id="faceFile"><label id="shareFace" hidden><input type="checkbox"></label><small role="status" id="faceNote"></small>',[words[35],save],[avatarText[1],()=>file.click()],[words[42],()=>{
    if(!exportCrop)return back()
    version++;exportCrop=null;$('#cropEditor').replaceChildren();share.checked=draft.share;refresh()
  }])
  const preview=$('#facePreview'),grid=$('#faceGrid'),file=$('#faceFile'),note=$('#faceNote'),share=$('#shareFace input'),ok=$('#actions button')
  share.parentElement.append(' '+avatarText[2]);share.checked=draft.share
  function refresh(){
    setPortrait(preview,draft)
    share.parentElement.hidden=side===1||!draft.image
    for(const b of grid.children)b.setAttribute('aria-pressed',String(b.textContent===draft.value))
    note.textContent='';ok.disabled=false
  }
  for(const icon of faces){
    const b=document.createElement('button');b.type='button';b.textContent=icon
    b.onclick=()=>{version++;draft=makeFace(icon);share.checked=false;refresh()};grid.append(b)
  }
  file.onchange=async()=>{
    const f=file.files[0];if(!f)return
    file.value='';const token=++version;ok.disabled=true
    try{
      const img=await readPortrait(f)
      if(version!==token||!grid.isConnected)return
      exportCrop=portraitEditor(img,$('#cropEditor'))
      share.checked=false;share.parentElement.hidden=side===1;note.textContent='';ok.disabled=false
      $('#cropStage').closest('article').scrollTop=0
    }catch{if(version===token){note.textContent='⚠ JPG · PNG · WebP ≤ 16 MB';ok.disabled=false}}
  }
  refresh()
}
function addFaceChoices(){
  const row=document.createElement('span');row.id='facePlayers'
  for(const i of [0,1]){
    const b=document.createElement('button');b.type='button';b.title=avatarText[0]+' · '+words[154+i];b.setAttribute('aria-label',b.title)
    setPortrait(b,myFace(i))
    b.onclick=()=>{
      const drafts=[$('#nick1').value,$('#nick2').value]
      chooseAvatar(i,()=>{askNames();$('#nick1').value=drafts[0];$('#nick2').value=drafts[1]})
    };row.append(b)
  }
  $('.names').after(row)
}
function renderAccount(){
  const google=profile?.google && cloudUser && profile.id==='google-'+cloudUser.uid
  const selected=chosenFaces.has(faceKey(0)) || (()=>{try{return !!localStorage.getItem(faceKey(0))}catch{return false}})()
  accountButton.classList.toggle('googleAvatar',!!google||selected)
  accountButton.classList.toggle('faceChosen',selected)
  const label=google?(words[15]):(words[16])
  accountButton.setAttribute('aria-label',label)
  accountButton.title=label
  accountLabel.textContent=profile?.name || (words[16])
  if(selected){setPortrait(accountLabel,myFace());return}
  if(!google)return
  accountLabel.textContent=Array.from(cloudUser.displayName?.trim() || cloudUser.email || profile.name || 'G')[0].toUpperCase()
  if(!cloudUser.photoURL)return
  try{
    const url=new URL(cloudUser.photoURL)
    if(url.protocol!=='https:' || !url.hostname.endsWith('.googleusercontent.com'))return
    const photo=new Image()
    photo.alt=''
    photo.referrerPolicy='no-referrer'
    photo.onerror=()=>photo.remove()
    photo.src=url.href
    accountLabel.append(photo)
  }catch{}
}
const settingsButton=document.createElement('button')
settingsButton.type='button'
settingsButton.textContent='⚙︎'
settingsButton.title=(words[17])
settingsButton.setAttribute('aria-label',(words[17]))
settingsButton.onclick=googleSettings
$('#sound').before(settingsButton)
accountStyle.textContent+=' #identityField{display:block;box-sizing:border-box;width:min(90%,20em);margin:.65em auto;padding:.55em;border:.15em solid #57ddff;border-radius:.7em;font:bold max(16px,1em) Arial;text-align:center;color:#12396a} #identityHint{display:block;font-size:.84em;color:#ffe989} #googleDetails{gap:.08em;font-size:.88em}'
function googleSettings(){
  const p=profile
  if(!p?.google || !cloudUser){
    dialog('info',(words[17]),(words[18]), [(words[19]),googleMenu],[on?(words[20]):(words[21]),()=>{$('#sound').click();googleSettings()}],home)
    return
  }
  if(!p.identity)return readIdentity(p,true)
  dialog('info',(words[17]),("<span id=\"googleDetails\"><small>"+words[22]+"</small><b id=\"chosenName\" dir=\"auto\"></b><small>"+words[23]+"</small><b id=\"chosenNick\" dir=\"auto\"></b><small>"+words[24]+"</small><b id=\"googleName\" dir=\"auto\"></b><small>"+words[25]+"</small><b id=\"googleMail\" dir=\"auto\"></b></span>"),
    [(words[26]),()=>nameStep(p,p.identity.name)],[(words[27]),logoutCoins],home)
  $('#chosenName').textContent=p.identity.name
  $('#chosenNick').textContent='@'+p.identity.nick
  $('#googleName').textContent=cloudUser.displayName || (words[28])
  $('#googleMail').textContent=cloudUser.email || (words[29])
}
function identityActive(p){return p===profile && p.google && p.id==='google-'+cloudUser?.uid}
function acceptIdentity(p,value){
  p.identity=value
  p.name=value.nick
  renderAccount()
  listenForFriends(p)
  if(friendIntent)queueMicrotask(()=>{if(identityActive(p))(friendIntent==='list'?friendsMenu:onlineMenu)()})
}
async function readIdentity(p,explicit=false){
  if(!identityActive(p))return
  const request=p.request=(p.request||0)+1
  if(explicit)dialog('info',(words[17]),("<span id=\"identityLoading\">"+words[30]+"</span>"),home)
  const {d,db}=cloudAPI
  const active=()=>identityActive(p)&&request===p.request
  const visible=()=>explicit ? mode==='info'&&$('#identityLoading') : mode==='menu'
  try{
    const value=(await d.get(d.ref(db,'identities/'+cloudUser.uid))).val()
    if(!active())return
    if(value){acceptIdentity(p,value);if(explicit&&visible()&&!friendIntent)googleSettings();return}
    p.needsName=true
    if(visible())nameStep(p)
  }catch{
    if(active()&&visible())dialog('info',(words[17]),(words[31]), [(words[32]),googleSettings],[(words[33]),logoutCoins],home)
  }
}
function identityForm(title,placeholder,value,max,hint,submit,back){
  dialog('info',title,'<input id="identityField" dir="auto" autocomplete="off" spellcheck="false"><span role="status" id="identityHint"></span>',[max===32&&!profile.identity?(words[34]):(words[35]),send],back)
  const field=$('#identityField'),note=$('#identityHint'),buttons=$('#actions').querySelectorAll('button')
  field.placeholder=placeholder;field.setAttribute('aria-label',placeholder);field.maxLength=max;field.value=value;note.textContent=hint
  function send(){
    if(field.disabled)return
    submit(field.value.trim().normalize('NFC'),message=>{if(field.isConnected){note.textContent=message;field.focus()}},async action=>{
      field.disabled=true;buttons.forEach(b=>b.disabled=true);note.textContent=(words[36])
      try{await action()}finally{field.disabled=false;buttons.forEach(b=>b.disabled=false)}
    })
  }
  field.onkeydown=e=>{if(e.key==='Enter'&&!e.repeat&&!e.isComposing){e.preventDefault();e.stopPropagation();send()}}
  if(!matchMedia('(pointer: coarse)').matches)field.focus()
}
function nameStep(p,value='',nick=''){
  if(!identityActive(p))return
  p.needsName=false
  identityForm((words[37]),(words[38]),value,32,(words[39]),(name,warn,busy)=>{
    if(!name)return warn((words[40]))
    if(!p.identity)return nickStep(p,name,nick)
    busy(async()=>{
      const {d,db}=cloudAPI
      try{await d.set(d.ref(db,'identities/'+cloudUser.uid+'/name'),name);if(identityActive(p)){p.identity.name=name;googleSettings()}}
      catch{warn((words[41]))}
    })
  },p.identity?[(words[42]),googleSettings]:[(words[33]),logoutCoins])
}
function nickStep(p,name,nick){
  identityForm((words[43]),(words[23]),nick,16,(words[44]),(nick,warn,busy)=>{
    if(!/^[а-яА-ЯёЁa-zA-Z0-9_]{2,16}$/.test(nick))return warn((words[45]))
    if(!identityActive(p))return
    busy(async()=>{
      const {d,db}=cloudAPI,uid=cloudUser.uid,identity={name,nick}
      try{
        await d.update(d.ref(db),{['identities/'+uid]:identity,['handles/'+nick.toLowerCase()]:uid})
        if(identityActive(p)){acceptIdentity(p,identity);show('menu')}
      }catch(err){
        if(!identityActive(p))return
        if(/permission.denied/i.test(err.code+' '+err.message)){
          try{
            const current=(await d.get(d.ref(db,'identities/'+uid))).val()
            if(!identityActive(p))return
            if(current){acceptIdentity(p,current);googleSettings();return}
            return warn((words[46]))
          }catch{}
        }
        warn((words[47]))
      }
    })
  },[(words[42]),()=>nameStep(p,name,$('#identityField').value)])
}
function switchProfile(next) {
  if(!next?.google)clearInbox()
  profile = next
  renderAccount()
  loadRecords()
  show('menu')
}
// Google sign-in. Guest scores stay on this device.
let cloudAPI, cloudReady, cloudStatus = '', cloudUser, pendingGoogle
function accountMenu() {
  if (profile?.google) {
    if(!profile.identity)return readIdentity(profile,true)
    dialog('info',(words[15]),("<b id=\"profileTitle\"></b><br>"+words[48]+" ")+(best[0]?.[0] || 0)+' 🪙<br><span id="cloudStatus"></span>',
      [(words[49]),()=>$('#records').onclick()], [(words[50]),()=>syncCoins(true)], home)
    $('#profileTitle').textContent=profile.identity ? '@'+profile.identity.nick : (cloudUser?.displayName || 'Google')
    $('#cloudStatus').textContent=cloudStatus
    return
  }
  signInPanel(false)
}
const signInMessages = {
  "ru": "Чтобы играть с друзьями, войдите через Google. Если у вас ещё нет игрового аккаунта, мы создадим его при первом входе.",
  "en": "Sign in with Google to play with friends. Your game account is created the first time you sign in.",
  "uz": "Do‘stlaringiz bilan o‘ynash uchun Google orqali kiring. Birinchi kirishda o‘yin hisobingiz yaratiladi.",
  "uk": "Щоб грати з друзями, увійдіть через Google. Під час першого входу буде створено ігровий акаунт.",
  "he": "כדי לשחק עם חברים, היכנסו דרך Google. חשבון המשחק ייווצר בכניסה הראשונה.",
  "ar": "سجّل الدخول باستخدام Google للعب مع الأصدقاء. سيُنشأ حساب اللعبة عند تسجيل الدخول لأول مرة.",
  "fr": "Connectez-vous avec Google pour jouer avec vos amis. Votre compte de jeu sera créé à la première connexion.",
  "de": "Melde dich mit Google an, um mit Freunden zu spielen. Dein Spielkonto wird bei der ersten Anmeldung erstellt.",
  "es": "Inicia sesión con Google para jugar con amigos. Tu cuenta de juego se creará al iniciar sesión por primera vez.",
  "it": "Accedi con Google per giocare con gli amici. Il tuo account di gioco verrà creato al primo accesso.",
  "pt": "Entre com o Google para jogar com amigos. Sua conta de jogo será criada no primeiro acesso.",
  "tr": "Arkadaşlarınla oynamak için Google ile oturum aç. Oyun hesabın ilk girişte oluşturulur.",
  "zh": "使用 Google 登录即可与好友一起玩。首次登录时会自动创建游戏账号。",
  "ja": "友達と遊ぶには Google でログインしてください。初回ログイン時にゲームアカウントが作成されます。",
  "ko": "친구와 플레이하려면 Google로 로그인하세요. 처음 로그인할 때 게임 계정이 만들어집니다.",
  "hi": "दोस्तों के साथ खेलने के लिए Google से साइन इन करें। पहली बार साइन इन करने पर गेम खाता बन जाएगा।",
  "kk": "Достарыңызбен ойнау үшін Google арқылы кіріңіз. Ойын тіркелгісі алғаш кіргенде жасалады.",
  "ky": "Досторуңуз менен ойноо үчүн Google аркылуу кириңиз. Оюн аккаунту биринчи жолу киргенде түзүлөт.",
  "tg": "Барои бозӣ бо дӯстон тавассути Google ворид шавед. Ҳисоби бозӣ ҳангоми воридшавии аввал сохта мешавад.",
  "az": "Dostlarla oynamaq üçün Google ilə daxil olun. Oyun hesabınız ilk girişdə yaradılacaq.",
  "hy": "Ընկերների հետ խաղալու համար մուտք գործեք Google-ի միջոցով։ Խաղի հաշիվը կստեղծվի առաջին մուտքի ժամանակ։",
  "ka": "მეგობრებთან სათამაშოდ შედით Google-ით. თამაშის ანგარიში პირველი შესვლისას შეიქმნება.",
  "be": "Каб гуляць з сябрамі, увайдзіце праз Google. Гульнявы акаўнт будзе створаны пры першым уваходзе.",
  "pl": "Zaloguj się przez Google, aby grać ze znajomymi. Konto w grze powstanie przy pierwszym logowaniu.",
  "nl": "Log in met Google om met vrienden te spelen. Je spelaccount wordt bij de eerste aanmelding aangemaakt.",
  "sv": "Logga in med Google för att spela med vänner. Ditt spelkonto skapas första gången du loggar in.",
  "no": "Logg inn med Google for å spille med venner. Spillkontoen opprettes første gang du logger inn.",
  "fi": "Kirjaudu Googlella pelataksesi ystävien kanssa. Pelitili luodaan ensimmäisellä kirjautumiskerralla.",
  "da": "Log ind med Google for at spille med venner. Din spilkonto oprettes første gang du logger ind.",
  "el": "Συνδεθείτε μέσω Google για να παίξετε με φίλους. Ο λογαριασμός παιχνιδιού δημιουργείται στην πρώτη σύνδεση.",
  "cs": "Přihlaste se přes Google a hrajte s přáteli. Herní účet se vytvoří při prvním přihlášení.",
  "sk": "Prihláste sa cez Google a hrajte s priateľmi. Herný účet sa vytvorí pri prvom prihlásení.",
  "hu": "Jelentkezz be a Google-lal, hogy a barátaiddal játszhass. A játékfiókod az első bejelentkezéskor jön létre.",
  "ro": "Conectează-te cu Google pentru a juca cu prietenii. Contul de joc se creează la prima conectare.",
  "bg": "Влезте с Google, за да играете с приятели. Игровият акаунт се създава при първото влизане.",
  "sr": "Пријавите се преко Google-а да бисте играли са пријатељима. Налог за игру се креира при првој пријави.",
  "hr": "Prijavite se putem Googlea za igru s prijateljima. Račun za igru stvara se pri prvoj prijavi.",
  "lt": "Prisijunkite per „Google“, kad galėtumėte žaisti su draugais. Žaidimo paskyra sukuriama pirmą kartą prisijungus.",
  "lv": "Lai spēlētu ar draugiem, pierakstieties ar Google. Spēles konts tiks izveidots pirmajā pierakstīšanās reizē.",
  "et": "Sõpradega mängimiseks logi sisse Google’i kaudu. Mängukonto luuakse esimesel sisselogimisel.",
  "th": "ลงชื่อเข้าใช้ด้วย Google เพื่อเล่นกับเพื่อน ระบบจะสร้างบัญชีเกมเมื่อเข้าสู่ระบบครั้งแรก",
  "vi": "Đăng nhập bằng Google để chơi với bạn bè. Tài khoản trò chơi sẽ được tạo khi bạn đăng nhập lần đầu.",
  "id": "Masuk dengan Google untuk bermain bersama teman. Akun game dibuat saat pertama kali masuk.",
  "ms": "Log masuk dengan Google untuk bermain dengan rakan. Akaun permainan akan dibuat semasa log masuk pertama.",
  "fa": "برای بازی با دوستان با Google وارد شوید. حساب بازی در اولین ورود ساخته می‌شود.",
  "ur": "دوستوں کے ساتھ کھیلنے کے لیے Google سے سائن ان کریں۔ پہلی بار سائن ان کرنے پر گیم اکاؤنٹ بن جائے گا۔",
  "bn": "বন্ধুদের সঙ্গে খেলতে Google দিয়ে সাইন ইন করুন। প্রথমবার সাইন ইন করলে গেম অ্যাকাউন্ট তৈরি হবে।",
  "sw": "Ingia kwa Google ili kucheza na marafiki. Akaunti yako ya mchezo itaundwa utakapoingia kwa mara ya kwanza.",
  "mn": "Найзуудтайгаа тоглохын тулд Google-ээр нэвтэрнэ үү. Анх нэвтрэхэд тоглоомын бүртгэл үүснэ.",
  "is": "Skráðu þig inn með Google til að spila með vinum. Leikjareikningur verður til við fyrstu innskráningu."
}
function signInPanel(friends) {
  const message = signInMessages[localeCode] || words[207]
  dialog('info', words[friends ? 206 : 16], message,
    [words[19], () => { friendIntent = friends; googleMenu() }], home)
}
function cloudMessage(text){
  cloudStatus=text
  const label=$('#cloudStatus')
  if(label)label.textContent=text
}
function prepareCoins(){
  if(cloudReady)return cloudReady
  const base='https://www.gstatic.com/firebasejs/13.5.1/firebase-'
  cloudReady=Promise.all(['app','auth','database'].map(name=>import(base+name+'.js'))).then(async ([app,a,d])=>{
    const game=app.initializeApp({apiKey:"AIzaSyCuLfXBhCQRslQi4TFNq5dAS41lhQ0kTLA",authDomain:"coins-treasure.firebaseapp.com",projectId:"coins-treasure",storageBucket:"coins-treasure.firebasestorage.app",messagingSenderId:"943989202994",appId:"1:943989202994:web:b64bee0aaa843eff6b5c2b",databaseURL:"https://coins-treasure-default-rtdb.europe-west1.firebasedatabase.app"},'coins')
    const auth=a.getAuth(game),db=d.getDatabase(game)
    await auth.authStateReady()
    cloudAPI={auth,a,d,db}
    a.onAuthStateChanged(auth,user=>{
      cloudUser=user
      if(profile?.google && profile.id!=='google-'+user?.uid){
        clearInbox()
        if(room)leaveRoom()
        profile=null
        renderAccount()
        if($('#palList') || $('#palStatus') || $('#waitingNick') || $('#joinCode') || $('#googleDetails') || $('#cloudStatus') || $('#identityField') || $('#identityLoading'))show('menu')
        loadRecords()
      }
      if(!user || pendingGoogle || profile)return
      if(mode==='menu')useCoins(user)
    })
  }).catch(()=>{cloudReady=null})
  return cloudReady
}
function googleMenu(){
  if(!cloudAPI){
    dialog('info','Google',(words[56]),home)
    const title=$('h2')
    prepareCoins().then(()=>{
      if(mode!=='info'||title.textContent!=='Google')return
      if(cloudAPI)googleMenu()
      else dialog('info',(words[57]),(words[58]), [(words[32]),googleMenu],home)
    })
    return
  }
  loginCoins()
}
async function loginCoins(){
  if(pendingGoogle)return
  pendingGoogle=true
  const {a,auth}=cloudAPI
  try{
    const provider=new a.GoogleAuthProvider()
    provider.setCustomParameters({prompt:'select_account'})
    const result=auth.currentUser || (await a.signInWithPopup(auth,provider)).user
    cloudUser=result
    if(mode==='info')useCoins(result)
  }catch(err){
    if(mode==='info')dialog('info',(words[63]),err.code==='auth/popup-blocked'?(words[64]):(words[65]), [(words[32]),googleMenu],home)
  }finally{pendingGoogle=false}
}
async function logoutCoins(){
  try{await cloudAPI.a.signOut(cloudAPI.auth);cloudUser=null;if(mode==='info')switchProfile(null)}catch{cloudMessage((words[66]))}
}
function useCoins(user){
  if(profile?.google)return
  switchProfile({name:words[67],id:'google-'+user.uid,google:true})
  readIdentity(profile)
  syncCoins(true)
}
function combineCoins(value,local){
  let data={}
  try{data=JSON.parse(value)||{}}catch{}
  const rows=uniqueRecords([...uniqueRecords(data.best),...local.best])
  const history={}
  for(const [score,level] of rows){
    for(const entry of [data.ages?.[score],local.ages?.[score]]){
      if(entry?.level===level && [entry.games,entry.levels].every(n=>Number.isSafeInteger(n)&&n>=0) && (!history[score]||history[score].games<entry.games))history[score]={level,games:entry.games,levels:entry.levels}
    }
  }
  const name=typeof data.name==='string'&&data.name.trim()?data.name.slice(0,16):local.name
  return {name,best:rows,ages:history,...mergeProgress(data,local)}
}
let syncSeq=0
async function syncCoins(refresh=false){
  if(!profile?.google||!cloudAPI||!cloudUser||profile.id!=='google-'+cloudUser.uid)return
  const seq=++syncSeq, active=profile, {d,db}=cloudAPI
  const record=d.ref(db,'players/'+cloudUser.uid)
  const local={...mergeProgress(progress),name:profile.name,best:[...best],ages:{...ages}}
  cloudMessage((words[68]))
  try{
    const result=await d.runTransaction(record,value=>JSON.stringify(combineCoins(value,local)),{applyLocally:false})
    if(seq!==syncSeq||active!==profile)return
    const merged=combineCoins(result.snapshot.val(),local)
    best=merged.best; ages=merged.ages; profile.name=profile.identity?.nick || merged.name
    progress=mergeProgress(progress,merged);saveProgress()
    refreshPalList()
    renderAccount()
    storeRecords()
    cloudMessage((words[69]))
    if(refresh && mode==='info' && $('#cloudStatus'))accountMenu()
  }catch{if(active===profile)cloudMessage((words[70]))}
}
window.addEventListener('online',()=>syncCoins())
window.addEventListener('focus',()=>{if(mode==='menu'&&profile?.google)syncCoins()})
accountButton.onclick = accountMenu
function loadRecords() {
  progress=mergeProgress(readProgress());showBalance()
  best=[]
  ages={}
  saved=true
  try {
    best=uniqueRecords(JSON.parse(localStorage[recordKey('treasureIslandV1')] || '[]'))
    const history=JSON.parse(localStorage[recordKey('treasureAgesV1')] || '{}')
    for(const [score, level] of best) {
      const entry=history?.[score]
      if(entry && entry.level===level && [entry.games,entry.levels].every(v=>Number.isSafeInteger(v)&&v>=0)) ages[score]=entry
    }
  } catch { saved=false }
}
loadRecords()

function unlock() {
  try {
    audio??=new AudioContext();
    audio.resume()
  } catch {
  }
}

function beep(k) {
  const mega = k === 8
  if (mega) k = 2
  if(!audio || !on)return
  let a = audio, t = a.currentTime
  for(let i = 0; i < (k === 2 ? 1 : k === 4 ? 5 : 2); i++) {
    let o, g = a.createGain(), s = t + .075*i, d = mega ? .95 : k === 2 ? .48 : .22
    if(k === 2) {
      o = a.createBufferSource();
      let b = a.createBuffer(1, Math.ceil(a.sampleRate*d), a.sampleRate), z = b.getChannelData(0), q = 0;
      for(let j = 0; j < z.length; j++)z[j] = q = q*.87 + .13*(Math.random()*2-1);
      o.buffer = b
    }
    else {
      o = a.createOscillator();
      o.frequency.value = (k === 5 ? 480 : 780)*1.26**i
    }
    g.gain.setValueAtTime(k === 2 ? 1 : .09, s);
    g.gain.exponentialRampToValueAtTime(.0001, s + d);
    o.connect(g).connect(a.destination);
    o.start(s);
    o.stop(s + d)
  }
}
$('#sound').onclick = () => {
  unlock();
  on = !on;
  $('#sound').textContent = on ? '🔊' : '🔇';
  beep(0)
}

// Каждый палец управляет только той половиной, где началось касание.
const fingers = [null, null]
const targets = [null, null]
function steer(event) {
  const side = fingers.findIndex(f => f && f.id === event.pointerId)
  if (side < 0) return
  const bounds = $('canvas').getBoundingClientRect()
  const target = (event.clientX - bounds.left) * 1000 / bounds.width
  const left = side ? 552 : 52
  targets[side] = Math.max(left, Math.min(dual && !side ? 448 : 948, target))
}
function release(event) {
  const side = fingers.findIndex(f => f && f.id === event.pointerId)
  if (side < 0) return
  if (event.type !== "pointerup") targets[side] = null
  fingers[side] = null
  players[side].speed = 0
}
for (const surface of [$('canvas'), $('#pad')]) {
  surface.onpointerdown = event => {
    if (mode !== 'play' || event.button !== 0) return
    const rect = $('canvas').getBoundingClientRect()
    const side = dual && event.clientX >= rect.left + rect.width / 2 ? 1 : 0
    if (botLevel && side) return
    if (room && side !== Number(!room.host)) return
    if (fingers[side]) return
    try { surface.setPointerCapture(event.pointerId) } catch { /* Касание уже завершилось. */ }
    fingers[side] = { id: event.pointerId }
    steer(event)
  }
  surface.onpointermove = steer
  surface.onpointerup = surface.onpointercancel = surface.onlostpointercapture = release
  surface.oncontextmenu = event => event.preventDefault()
}
function touchSpeed(side, pos, speed, dt) {
  const distance = targets[side] - pos
  if (!fingers[side] && Math.abs(distance) < 0.01) { targets[side] = null; return 0 }
  return Math.sign(distance) * Math.min(speed, Math.abs(distance) / dt)
}

function show(m) {
  fingers.fill(null)
  targets.fill(null)
  $('#pad').hidden = m !== 'play'
  $('#pad').className = dual ? 'dual' : ''
  if (m === 'play') last = performance.now()
  mode = m;
  if(m==='menu')botLevel=0
  if(m==='menu' && cloudUser && !profile && !pendingGoogle){useCoins(cloudUser);return}
  document.getElementById('languageGlobe')?.toggleAttribute('hidden',m!=='menu')
  settingsButton.hidden = m !== 'menu'
  if(m==='menu' && profile?.needsName){nameStep(profile);return}
  accountButton.hidden = m !== 'menu'
  $('#menu').hidden = m != 'menu';
  $('#modal').hidden = ['menu', 'play'].includes(m);
  $('#hud').hidden = !['play', 'pause'].includes(m);
  $('#pause').hidden = m != 'play';
  keys = {
  };
  document.activeElement.blur()
  queueMicrotask(checkInbox)
}

function dialog(m, h, p, ...buttons) {
  show(m);
  $('h2').textContent = h;
  $('p').innerHTML = p;
  $('#actions').replaceChildren();
  const settingsPanel=h===words[17] && (p.includes('googleDetails')||p===words[18])
  if(settingsPanel)buttons.unshift(['🌐 '+words[247],chooseLanguage],['🖼️ '+avatarText[0],()=>chooseAvatar()])
  buttons.forEach(([name, fn], i) => {
    let b = document.createElement('button'); b.textContent = name; b.onclick = fn; if(!i || fn === setMinutes)b.className = 'play'; $('#actions').append(b)
  })
  if(settingsPanel){$('#actions').children[1].id='avatarSettings';inviteSettings()}
}
function uniqueRecords(rows) {
  const first = new Map()
  if (!Array.isArray(rows)) return []
  for (const row of rows) {
    if (!Array.isArray(row)) continue
    const [coins, level] = row
    if (Number.isInteger(coins) && coins > 0 && Number.isInteger(level) && level > 0 && !first.has(coins)) {
      first.set(coins, level)
    }
  }
  return Array.from(first).sort((a, b) => b[0] - a[0]).slice(0, 5)
}

function saveSoloScore() {
  const coins = players[0].score
  // Считаем только завершённые одиночные раунды. Повтор не меняет первую запись.
  const fresh = coins > 0 && !best.some(row => row[0] === coins)
  if (fresh) best = uniqueRecords([...best, [coins, lvl()]])
  const nextAges = {}
  for (const [score, level] of best) {
    if (fresh && score === coins) {
      nextAges[score] = {level, games: 0, levels: 0}
    } else if (ages[score]) {
      nextAges[score] = {level, games: ages[score].games + 1, levels: ages[score].levels + lvl() - 1}
    }
  }
  ages = nextAges
  storeRecords()
  syncCoins()
}

function storeRecords() {
  try {
    localStorage[recordKey('treasureIslandV1')] = JSON.stringify(best)
    localStorage[recordKey('treasureAgesV1')] = JSON.stringify(ages)
  } catch {
    saved = false
  }
}

function returnToMenu() {
  friendIntent=false
  if(mode==='pause')bankRound()
  if(room) leaveRoom()
  if (mode === 'pause' && !dual) saveSoloScore()
  show('menu')
}

let home = [(words[82]), returnToMenu], again = [(words[83]), start]
const recordsSignIn = {
  "ru": "Чтобы посмотреть свои рекорды, войдите в аккаунт через Google.",
  "en": "Sign in with Google to see your high scores.",
  "uz": "Rekordlaringizni ko‘rish uchun Google orqali kiring.",
  "uk": "Щоб переглянути свої рекорди, увійдіть через Google.",
  "he": "כדי לראות את השיאים שלך, יש להיכנס דרך Google.",
  "ar": "سجّل الدخول باستخدام Google لعرض أرقامك القياسية.",
  "fr": "Connectez-vous avec Google pour voir vos meilleurs scores.",
  "de": "Melde dich mit Google an, um deine Bestleistungen zu sehen.",
  "es": "Inicia sesión con Google para ver tus récords.",
  "it": "Accedi con Google per vedere i tuoi record.",
  "pt": "Entre com o Google para ver seus recordes.",
  "tr": "Rekorlarını görmek için Google ile oturum aç.",
  "zh": "使用 Google 登录后即可查看你的最高分。",
  "ja": "ハイスコアを見るには Google でログインしてください。",
  "ko": "최고 기록을 보려면 Google로 로그인하세요.",
  "hi": "अपने सर्वश्रेष्ठ स्कोर देखने के लिए Google से साइन इन करें।",
  "kk": "Өз рекордтарыңызды көру үшін Google арқылы кіріңіз.",
  "ky": "Рекорддоруңузду көрүү үчүн Google аркылуу кириңиз.",
  "tg": "Барои дидани рекордҳои худ тавассути Google ворид шавед.",
  "az": "Rekordlarınızı görmək üçün Google ilə daxil olun.",
  "hy": "Ձեր ռեկորդները տեսնելու համար մուտք գործեք Google-ի միջոցով։",
  "ka": "თქვენი რეკორდების სანახავად შედით Google-ით.",
  "be": "Каб паглядзець свае рэкорды, увайдзіце праз Google.",
  "pl": "Zaloguj się przez Google, aby zobaczyć swoje rekordy.",
  "nl": "Log in met Google om je hoogste scores te bekijken.",
  "sv": "Logga in med Google för att se dina rekord.",
  "no": "Logg inn med Google for å se rekordene dine.",
  "fi": "Kirjaudu Googlella nähdäksesi ennätyksesi.",
  "da": "Log ind med Google for at se dine rekorder.",
  "el": "Συνδεθείτε μέσω Google για να δείτε τα ρεκόρ σας.",
  "cs": "Přihlaste se přes Google a zobrazte si své rekordy.",
  "sk": "Ak chcete vidieť svoje rekordy, prihláste sa cez Google.",
  "hu": "A rekordjaid megtekintéséhez jelentkezz be a Google-lal.",
  "ro": "Conectează-te cu Google pentru a vedea recordurile tale.",
  "bg": "Влезте с Google, за да видите рекордите си.",
  "sr": "Пријавите се преко Google-а да бисте видели своје рекорде.",
  "hr": "Prijavite se putem Googlea da biste vidjeli svoje rekorde.",
  "lt": "Prisijunkite per „Google“, kad pamatytumėte savo rekordus.",
  "lv": "Lai redzētu savus rekordus, pierakstieties ar Google.",
  "et": "Oma rekordite vaatamiseks logi sisse Google’i kaudu.",
  "th": "ลงชื่อเข้าใช้ด้วย Google เพื่อดูคะแนนสูงสุดของคุณ",
  "vi": "Đăng nhập bằng Google để xem kỷ lục của bạn.",
  "id": "Masuk dengan Google untuk melihat skor tertinggi Anda.",
  "ms": "Log masuk dengan Google untuk melihat rekod anda.",
  "fa": "برای دیدن رکوردهایتان با Google وارد شوید.",
  "ur": "اپنے ریکارڈ دیکھنے کے لیے Google سے سائن ان کریں۔",
  "bn": "নিজের সর্বোচ্চ স্কোর দেখতে Google দিয়ে সাইন ইন করুন।",
  "sw": "Ingia kwa Google ili kuona alama zako bora.",
  "mn": "Өөрийн дээд амжилтыг харахын тулд Google-ээр нэвтэрнэ үү.",
  "is": "Skráðu þig inn með Google til að sjá metin þín."
}
$('#records').onclick = () => {
  if (!cloudUser || !profile?.google || !identityActive(profile)) {
    dialog('info', words[84], recordsSignIn[localeCode], [words[19], googleMenu], home)
    return
  }
  dialog('info', words[84], table(), home)
}

function quantity(n, one, few, many) {
  const last = n % 10
  const teen = n % 100 >= 11 && n % 100 <= 14
  return n + ' ' + (teen ? many : last === 1 ? one : last >= 2 && last <= 4 ? few : many)
}

function recordAge(score) {
  const age = ages[score]
  if (!age) return '—'
  if (!age.games) return (words[85])
  return quantity(age.games, (words[86]), (words[87]), (words[88])) + (" "+words[89])
}

function table() {
  if (!best.length) return (words[90])
  const rows = best.map(([score, level], i) => {
    const passed = ages[score] ? ages[score].levels : '—'
    return '<tr><td>' + (i + 1) + '</td><td>' + score + '</td><td>' + level +
      '</td><td>' + recordAge(score) + '</td><td>' + passed + '</td></tr>'
  }).join('')
  return ("<table class=\"records\"><tr><th>"+words[91]+"</th><th>"+words[92]+"</th><th>"+words[93]+"</th><th>"+words[94]+"</th><th>"+words[95]+"<br>"+words[96]+"</th></tr>") +
    rows + '</table>' + (saved ? '' : ("<br>"+words[97]))
}
const drops = [
[0, 49, (words[98]), '#ffffff', (words[99]), (words[100])],
[2, 20, (words[101]), '#70ff82', (words[102]), (words[103])],
[5, 12, (words[104]), '#66dfff', (words[105]), (words[106])],
[1, 8, (words[107]), '#dba0ff', (words[108]), (words[109])],
[3, 5, (words[110]), '#ffba46', (words[111]), (words[112])],
[6, 4, (words[113]), '#ff87b5', (words[114]), (words[115])],
[4, 1, (words[116]), '#fff243', (words[117]), (words[118])],
[7, 0.5, (words[119]), '#55ffad', (words[120]), (words[121])],
[8, 0.5, (words[122]), '#ff937e', (words[123]), (words[124])]]

function pickDrop(r) {
  let limit = 0;
  for(const [k, chance] of drops) {
    limit += chance;
    if(r*100 < limit)return k
  } return 4
}

function guide() {
  return (words[125]+"<br>"+words[126]) +
  ("<table class=\"guide\"><tr><th>"+words[127]+"</th><th>"+words[128]+"</th><th>"+words[129]+"</th><th>"+words[130]+"</th></tr>") +
  drops.map(([k, chance, tier, color, name, effect]) => '<tr><td>' + name + '</td><td style="color:' + color + '">● ' + tier + '</td><td>' + '<bdi>' + chanceFormat.format(chance/100) + '</bdi></td><td>' + effect + '</td></tr>').join('') +
  ("</table>"+words[131]+"<br>"+words[132])
}
$('#help').onclick = helpMenu
let botLevel = 0
const botButton = document.createElement('button')
botButton.className='play'
botButton.id='versusAI'
botButton.textContent=(words[133])
$('#friends').after(botButton)
accountStyle.textContent += `
#menu #versusAI {background:linear-gradient(#ff8890,#e63857);border-color:#fff0bc;color:white;text-shadow:0 .1em #a62545;box-shadow:0 .5cqw #a01938,0 .8cqw #17225855}
@media (orientation:landscape), (min-width:1101px){#menu .modes {gap:1cqw} #menu .modes button.play {white-space:nowrap;font-size:2.19cqw;padding:1.25cqw 1.65cqw}}
@media (orientation:portrait) and (max-width:1100px){#menu .modes:has(#versusAI){gap:1.45dvh} #menu .modes #versusAI,#menu .modes:has(#versusAI) .play {font-size:min(5vw,3.5dvh);padding:1.15dvh 1vw}}
#actions:has(.botPick){display:grid;grid-template-columns:repeat(5,1fr);gap:.48em;align-items:center;margin:auto;width:min(95%,25em)}
#actions .botPick {display:grid;place-items:center;width:100%;aspect-ratio:1;padding:0;margin:0;border-radius:30%;background:linear-gradient(#fff27b,#ffae16);color:#773009;font-size:1.3em;border-color:#fff6bb;box-shadow:0 .18em #bf560c;text-shadow:none}
#actions .botPick:hover,#actions .botPick:focus-visible{background:#8affda;transform:translateY(-4%)}
#actions:has(.botPick) button:last-child{grid-column:1/-1;justify-self:center}
`
botButton.onclick=()=>{
  const choices=Array.from({length:5},(_,i)=>[String(i+1),()=>{botLevel=i+1;chooseTime(true)}])
  dialog('info',(words[133]),(words[134]+"<br>"+words[135]+"<br>"+words[136]),...choices,home)
  Array.from($('#actions').children).slice(0,5).forEach(b=>b.className='botPick')
}
// Both baskets have the same speed ceiling. The CPU only sees its own falling items.
function steerBot(p,dt,limit){
  const rank=botLevel-1
  const maxSpeed=limit*[.44,.58,.72,.87,1][rank]
  p.think=(p.think||0)-dt
  if(p.think<=0){
    p.think=[.46,.32,.22,.13,.065][rank]
    const speed=(177+3.2*time)*(festival?.id==='aurora' ? .75 : 1)*(p.freeze ? .45 : 1)
    const drops=[]
    for(const o of items){
      if(o.owner!==p || o.y<0)continue
      const eta=((o.k===8?510:545)-o.y)/(speed*o.speed)
      if(eta<=0 || eta>[.64,.81,1,1.26,1.55][rank])continue
      const value=festival?.kind===o.k && festival.value || [1,3,-2,5,10,2,p.lives===1?9:3,15,-10][o.k]
      drops.push({x:o.x,eta,value,r:o.k===8?74:53})
    }
    let best=-Infinity,goal=p.x
    const candidates=[p.x,p.left,p.right,...drops.map(o=>o.x)]
    for(let x=p.left;x<p.right;x+=25)candidates.push(x)
    for(const x of candidates){
      if(x<p.left||x>p.right)continue
      const distance=x-p.x
      let score=-Math.abs(distance)*.001
      for(const o of drops){
        const pos=p.x+Math.sign(distance)*Math.min(Math.abs(distance),maxSpeed*o.eta)
        const miss=Math.abs(pos-o.x)
        if(miss>=o.r)continue
        const reward=o.value<0 ? -(o.r===74?65:18) : 1+(o.value-1)*(.15+.21*rank)
        score+=reward*(1-.28*miss/o.r)/(.12+o.eta*o.eta)
      }
      if(score>best){best=score;goal=x}
    }
    const error=[80,55,32,14,0][rank]
    p.goal=Math.max(p.left,Math.min(p.right,goal+(drops.length?error*(Math.random()*2-1):0)))
  }
  return Math.max(-maxSpeed,Math.min(maxSpeed,(p.goal-p.x)/Math.max(dt,.00001)))
}

let dual = false

function start() {
  dual = false;
  begin()
}

function begin() {
  festival = null; queue = []; nextFestival = 25
  unlock();
  time = 0
  elapsed = 0
  players = dual ? [new Player(0, true), new Player(1, true)] : [new Player(0, false)]
  roundPurse={owner:profile,side:room&&!room.host?1:0}
  $('#hud').className = dual ? 'dual' : '';
  items = [];
  fx = [];
  show('play');
  hud()
}
// Время раунда считается отдельно от частоты кадров и скорости предметов.
let limitSeconds = 0
let elapsed = 0
let rememberedMinutes = 5, rememberedSeconds = 0

function clockText(seconds) {
  const minutes = Math.floor(seconds / 60)
  return String(minutes).padStart(2, '0') + ':' + String(seconds % 60).padStart(2, '0')
}
function clockValue() {
  return limitSeconds ? Math.max(0, Math.ceil(limitSeconds - elapsed)) : Math.floor(elapsed)
}
function chooseTime(two) {
  dual = two
  dialog('info', botLevel ? (words[137]+" ")+botLevel : (words[138]),
    ("<span id=\"clockChoice\"></span>"+words[139]+"<br>"+words[140]+"<br>"+words[141]),
    [(words[142]), () => launch(0)],
    [(words[143]), setMinutes], home)
}
function setMinutes() {
  dialog('info', (words[143]),
    ("<span class=\"duration\"><label>"+words[144]+"<input type=\"text\" inputmode=\"numeric\" autocomplete=\"off\" pattern=\"[0-5]?[0-9]\" id=\"minutes\" value=\"") + rememberedMinutes + '"></label>' +
    ("<label>"+words[145]+"<input type=\"text\" inputmode=\"numeric\" autocomplete=\"off\" pattern=\"[0-5]?[0-9]\" id=\"seconds\" value=\"") + rememberedSeconds + '"></label></span>' +
    '<span id="minuteHint" role="status"></span>',
    [dual ? (words[146]) : (words[147]), confirmMinutes], [(words[42]), () => chooseTime(dual)], home)
  for (const field of [$('#minutes'), $('#seconds')]) {
    field.onfocus = function () { this.select() }
    let previous = field.value
    const allowed = value => /^[0-9]{0,2}$/.test(value) && Number(value) <= 59
    const accepts = text => allowed(field.value.slice(0, field.selectionStart) + text + field.value.slice(field.selectionEnd))
    const warn = () => { $('#minuteHint').textContent = (words[148]) }
    field.onbeforeinput = e => {
      if (e.data != null && !accepts(e.data)) { e.preventDefault(); warn() }
    }
    field.onpaste = e => {
      if (e.clipboardData && !accepts(e.clipboardData.getData('text/plain'))) { e.preventDefault(); warn() }
    }
    field.oninput = () => {
      if (!allowed(field.value)) { field.value = previous; warn(); return }
      previous = field.value
      $('#minuteHint').textContent = ''
    }
  }
}
function confirmMinutes() {
  const minutes = Number($('#minutes').value)
  const seconds = Number($('#seconds').value)
  const total = minutes * 60 + seconds
  const hint = $('#minuteHint')
  if ($('#seconds').validity?.badInput || !Number.isInteger(seconds) || seconds < 0 || seconds > 59) {
    hint.textContent = (words[149])
    return
  }
  if ($('#minutes').validity?.badInput || !Number.isInteger(minutes) || minutes < 0 || minutes > 59 || !Number.isSafeInteger(total)) {
    hint.textContent = (words[150])
    return
  }
  if (total < 60) {
    hint.textContent = (words[151])
    return
  }
  rememberedMinutes = minutes
  rememberedSeconds = seconds
  launch(total)
}
function launch(seconds) {
  limitSeconds = seconds
  if(botLevel){names=[profile?.identity?.nick || (words[152]),(words[153]+" ")+botLevel];match()}
  else if (dual) askNames()
  else start()
}
$('#start').onclick = () => chooseTime(false)

function match() {
  dual = true;
  begin()
}
const defaults = [(words[154]), (words[155])]
let names = defaults

function enterNames(skip = false) {
  names = defaults.map((fallback, i) => skip ? fallback : ($('#nick' + (i + 1)).value.trim() || fallback))
  match()
}
$('#duo').onclick = () => chooseTime(true)
const colors = ['#0958bd', '#a22668']
const palette = [
  [(words[156]),'#e32737'], [(words[157]),'#ff8614'], [(words[158]),'#ffe01a'], [(words[159]),'#0da746'],
  [(words[160]),'#36caff'], [(words[161]),'#0958bd'], [(words[162]),'#8235d5'], [(words[163]),'#ff83bc'],
  [(words[164]),'#0ed5bd'], [(words[165]),'#a4ed36'], [(words[166]),'#a22668'], [(words[167]),'#e7ab11'],
  [(words[168]),'#85401e'], [(words[169]),'#858b98'], [(words[170]),'#ffffff'], [(words[171]),'#101018']
]
function inkFor(hex) {
  const rgb = hex.slice(1).match(/../g).map(pair => {
    const n = parseInt(pair,16)/255
    return n <= .04045 ? n/12.92 : ((n+.055)/1.055)**2.4
  })
  return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2] > .179 ? '#080d18' : '#ffffff'
}
function picker(i) {
  return '<span class="picker" id="picker'+i+("\"><span class=\"swatches\" role=\"group\" aria-label=\""+words[172]+" ")+(i+1)+'">'+
    palette.map(([title,hex])=>'<button type="button" data-color="'+hex+'" title="'+title+'" aria-label="'+title+'" style="background:'+hex+'"></button>').join('')+
    ("</span><label class=\"custom\">"+words[173]+" <input type=\"color\" id=\"color")+i+'" value="'+colors[i]+'"></label></span>'
}
function setColor(i, hex) {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) return
  colors[i] = hex
  const root = $('main').style
  root.setProperty('--player'+i,hex)
  root.setProperty('--ink'+i,inkFor(hex))
  $('#color'+i).value = hex
  $('#nick'+(i+1)).style.borderColor = hex
  for(const button of $('#picker'+i).querySelectorAll('button')) {
    button.setAttribute('aria-pressed',String(button.dataset.color === hex))
  }
}
function askNames() {
  dialog('info', (words[174]), (words[175]+"<span class=\"names\"><label>"+words[176]+"<input id=\"nick1\" placeholder=\""+words[154]+"\" maxlength=\"14\" autocomplete=\"off\"></label><label>"+words[177]+"<input id=\"nick2\" placeholder=\""+words[155]+"\" maxlength=\"14\" autocomplete=\"off\"></label></span><span class=\"palettes\">")+picker(0)+picker(1)+("</span>"+words[178]), [(words[179]), () => enterNames()], [(words[180]), () => enterNames(true)], home)
  for (const i of [0,1]) {
    setColor(i,colors[i])
    $('#picker'+i).onclick = e => {
      if(e.target.dataset.color) setColor(i,e.target.dataset.color)
    }
    $('#color'+i).oninput = e => setColor(i,e.target.value)
  }
  $('#actions').children[1].id = 'skip'
  addFaceChoices()
  if(profile?.identity)$('#nick1').value=profile.identity.nick
  if (!window.matchMedia?.('(any-pointer: coarse)').matches) $('#nick1').focus()
}

function safeName(i) {
  return names[i].replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

function results() {
  return players.map((player,i)=>'<span class="playerDot" style="background:'+colors[i]+'"></span> '+'<bdi>'+safeName(i)+'</bdi> — '+player.score+' 🪙').join('<br>')
}

function pause() {
  if(room) {
    if (room.phase !== 'playing') return
    const stop=mode==='play'
    sendRoom({type:'pause',stop})
    if(room?.host)onlinePause(stop)
    return
  }
  if(mode === 'play')dialog('pause', (words[181]), (dual ? results() : (words[182]+" ") + players[0].score) + '<br>' + (limitSeconds ? (words[183]+" ") : (words[184]+" ")) + clockText(clockValue()), [(words[185]), () => show('play')], home);
  else if(mode === 'pause')show('play')
}
$('#pause').title = (words[186]); $('#pause').onclick = pause
window.onblur = () => {
  keys = {
  };
  if(mode === 'play' && !room)pause()
}
window.onkeydown = e => {
  if (['KeyA','KeyD','ArrowLeft','ArrowRight'].includes(e.code)) {
    const side = room ? Number(!room.host) : dual && !botLevel && e.code.startsWith('Arrow') ? 1 : 0
    if (!fingers[side]) targets[side] = null
  }
  if(e.target.tagName === 'INPUT') {
    if(e.key === 'Enter' && !e.isComposing && !e.repeat) {
      e.preventDefault();
      if(e.target.id === 'nick1')$('#nick2').focus();
      else if(e.target.id === 'minutes' || e.target.id === 'seconds') confirmMinutes()
      else if(e.target.id === 'nick2') enterNames()
    }
    if (e.key === 'KeyE') returnToMenu()
    return
  }
  if (e.code === 'KeyE' && !e.repeat && !e.ctrlKey && !e.altKey && !e.metaKey) pause();
  keys[e.code] = true;
  if(e.code.startsWith('Arrow'))e.preventDefault()
}
window.onkeyup = e => keys[e.code] = false
const lvl = () => 1 + Math.floor(time/15)

function hearts(n) {
  return n > 3 ? '♥ × ' + n : '♥'.repeat(n)
}

function hud() {
  const first = players[0]
  const seconds = clockValue()
  const display = (words[187]+" ") + lvl() + '<br>' + (limitSeconds ? '↓ ' : '↑ ') + clockText(seconds)
  if ($('#level').innerHTML !== display) $('#level').innerHTML = display
  $('#level').style.backgroundColor = limitSeconds && seconds <= 10 ? '#a2213f' : ''
  $('#ice').hidden = dual || !first.freeze
  if (!dual) {
    $('#points').textContent = '🪙 ' + first.score
    $('#life').textContent = hearts(first.lives)
    $('#ice').textContent = '❄ ' + Math.ceil(first.freeze) + (" "+words[10])
    return
  }
  for (const player of players) {
    const node = player.side ? $('#life') : $('#points')
    const timer = player.freeze ? ' ❄' + Math.ceil(player.freeze) : ''
    const markup = '<b dir="auto">' + safeName(player.side) + '</b>🪙 ' + player.score +
      '　<span class="hearts">' + hearts(player.lives) + '</span>' + timer
    if (node.innerHTML !== markup) node.innerHTML = markup
  }
}

function celebrate(o, k, n) {
  for(let i = 0; i < (k === 8 ? 52 : 18); i++) {
    let a = Math.random()*pi*2, r = 50 + Math.random()*150;
    fx.push( {
      x : o.x, y : 535, vx : r*Math.cos(a), vy : r*Math.sin(a)-110, t : .6, f : k === 8 ? "#ff4621" : k === 7 ? "#36ff9c" : k === 6 ? '#ff4279' : k === 2 ? '#ff5734' : k === 5 ? '#93ffff' : '#ffe632'
    })
  }
  fx.push( {
    x : o.x, y : 498, vx : 0, vy : -100, t : .8, msg : k === 8 ? "💥 −3 ♥" : k === 6 ? '+1 ♥' : k === 5 ? (words[188]) : n > 0 ? '+' + n : '💥 −1 ♥'
  })
}

function finishRound(expired = false) {
  bankRound()
  if(room) {
    room.phase='done'
    if(room.host)syncRoom(true)
  }
  const duration = (words[189]+" ") + clockText(Math.floor(elapsed)) + '<br>'
  const [first, second] = players
  if (dual) {
    const winner = first.score > second.score ? names[0] : names[1]
    const title = first.score === second.score ? (words[190]) : '🏆 ' + celebrate(winner)
    dialog('end', title, (expired ? (words[191]+"<br>") : '') + duration + results() + ("<br>"+words[93]+" ") + lvl(), room ? [(words[192]), requestRematch] : [(words[83]), match], home)
  } else {
    saveSoloScore()
    dialog('end', expired ? (words[191]) : (words[193]), duration + (words[194]+" ") + players[0].score + ("　"+words[195]+" ") + lvl() + ("<br>"+words[196]) + table(), again, home)
  }
}

// Сначала учитываем все одновременные попадания, затем определяем победителя.
function update(dt) {
  time += dt
  tickFestival()
  const pace = 1 + 0.85 * time / (time + 65)
  for (const player of players) player.advance(dt, pace)
  items = items.filter(item => {
    const player = item.owner
    const previous = item.y
    item.y += dt * (177 + 3.2 * time) * item.speed * (festival && festival.id === "aurora" ? .75 : 1) * (player.freeze ? 0.45 : 1)
    const rim = item.k === 8 ? 510 : 545
    const crossesRim = previous < rim && item.y >= rim
    if (crossesRim && player.lives > 0 && Math.abs(item.x - player.x) < (item.k === 8 ? 74 : 53)) {
      player.collect(item)
      return false
    }
    return item.y < 710
  })
  if (players.some(player => player.lives === 0)) finishRound()
  for(let p of fx) {
    p.t -= dt;
    p.x += p.vx*dt;
    p.y += p.vy*dt;
    if(!p.msg)p.vy += 440*dt
  }
  fx = fx.filter(p => p.t > 0);
}

function intro(t) {
  for(let [a, b, k, z, r] of [[207, 158, 0, 1.65, -.3], [808, 233, 3, 1.75, .24], [134, 306, 1, 1.7, -.26], [856, 365, 2, 1.42, .3], [291, 365, 5, 1.16, -.3], [692, 106, 4, 1.4, .29], [718, 400, 0, 1.4, .2]])at(a, b + 7*Math.sin(t*2 + a), z, () => sprite(k), r)
  c.save()
  c.direction = rtlGame ? 'rtl' : 'ltr'
  for(let [str, y, size] of [[(words[197]), 152, 102], [(words[198]), 242, 83]]) {
    label(str, 500, y + 9, size, '#10366c', '#10366c', 17);
    label(str, 500, y, size, 'white', '#125092', 15);
    label(str, 500, y, size, grad(y-size*.74, y, '#fffba8', '#ffdb24', '#ff8e09'), '#fffde5', 5)
  }
  c.restore()
  at(500, 516, 1.38, () => {
    basket(0, 0)
    c.save()
    c.clip(new Path2D('M-47 -50 H47 V-15 C47 -2 -47 -2 -47 -15 Z'))
    for(let [dx, dy, z, r] of [[-23, -20, .53, -.45], [22, -21, .54, .45], [0, -25, .61, .08], [-35, -12, .43, -.6], [34, -12, .45, .65], [-14, -12, .56, -.25], [12, -12, .54, .22]])
    at(dx, dy, z, () => sprite(0), r)
    c.restore()
    c.beginPath(); c.ellipse(0, -15, 51, 12, 0, 0, pi); c.strokeStyle = '#ffbd3f'; c.lineWidth = 5; c.stroke()
  })
  for(let i = 0; i < 19; i++)at(79 + i*163%841, 55 + i*87%407, .6 + .45*Math.sin(t*3 + i), () => star(4, 11, 2, 'white'))
}
// Высота поля меняется вместе с окном. Физика одинакова на всех устройствах.
let fieldHeight = 625
function resizeBoard() {
  const canvas = $('canvas')
  const w = canvas.clientWidth, h = canvas.clientHeight
  if (!w || !h) return
  fieldHeight = 1000 * h / w
  const scale = Math.min(2, w * (window.devicePixelRatio || 1) / 1000)
  canvas.width = Math.round(1000 * scale)
  canvas.height = Math.round(fieldHeight * scale)
  c.setTransform(canvas.width / 1000, 0, 0, canvas.height / fieldHeight, 0, 0)
}
if (window.ResizeObserver) new ResizeObserver(resizeBoard).observe($('canvas'))
window.onresize = resizeBoard
resizeBoard()
function background(t, theme) {
  const extra = fieldHeight - 625
  c.save()
  if (extra > 0) {
    c.fillStyle = grad(0,extra+1,theme ? theme.ink : '#083ab0',theme ? theme.sky[0] : '#1477ee')
    c.fillRect(0,0,1000,extra+1)
    for (let i=0;i<12;i++) {
      const x = (i*397+t*9)%1400-200, y = extra*(i+.5)/12
      at(x,y,.6+i%3*.3,()=>{
        oval(0,0,108,19,'#ffffff37')
        oval(10,-17,51,36,'#ffffff30')
        oval(-41,-11,34,24,'#ffffff24')
      })
    }
    c.translate(0,extra)
  } else c.scale(1,fieldHeight/625)
  sky(t,theme)
  if(theme)festivalArt(time)
  c.restore()
}

function drawScene(t,theme) {
  background(t,theme)
  const tall = fieldHeight > 760
  const menu = mode==='menu'||mode==='info'
  if(menu) {
    if(!tall) {
      c.save()
      c.translate(500,0)
      c.scale(fieldHeight/625,fieldHeight/625)
      c.translate(-500,0)
      intro(t)
      c.restore()
      return
    }
    c.save()
    c.translate(0,fieldHeight*.08)
    c.beginPath();c.rect(0,0,1000,275);c.clip()
    intro(t)
    c.restore()
    at(500,fieldHeight-135,1.8,()=>{
      basket(0, 0)
      for(let i=-2;i<=2;i++)at(i*15,-27+Math.abs(i)*4,.54,()=>sprite(0),i*.25)
      path('M-50 -14 Q0 8 50 -14','transparent','#ffc341',5)
    })
    return
  }
  const magnify = tall ? (dual ? 1.34 : 1.62) : 1
  const bottom = fieldHeight - (tall?96:59)
  const top = tall ? 138 : 0
  const screenY = y => top + (bottom-top)*y/566
  for(const p of players) {
    if(p.freeze) {
      c.fillStyle='#90eeff55'
      c.fillRect(p.side*500,0,dual?500:1000,fieldHeight)
    }
  }
  if(dual) {
    c.fillStyle='#ffffffaa'
    c.fillRect(498,top||77,4,fieldHeight)
  }
  for(const o of items)at(o.x,screenY(o.y),magnify,()=>sprite(o.k),.19*Math.sin(time*4+o.x))
  players.forEach((player,i)=>{
    const pos=player.x, color=colors[i]
    const size = magnify
    at(pos,bottom,size,()=>{
      loadedBasket(0,i)
      basketPortrait(i,color)



    })
    if(dual && !tall)label(botLevel?(i?names[1]:'A D  •  ← →'):room?names[i]:i?'2  •  ← →':'1  •  A D',pos,fieldHeight-8,18,inkFor(color),color,6)
  })
  if(theme)at(500,tall?top:0,tall?1.55:1,()=>{c.translate(-500,tall?-70:0);festivalBanner()})
  for(const p of fx)at(p.x,screenY(p.y),magnify,()=>{
    c.globalAlpha=Math.min(1,p.t*3)
    if(p.msg)label(p.msg,0,0,31,p.msg.includes('♥')?'#ffb6ca':'white')
    else star(4,12*p.t,3,p.f,'white',1)
  },p.msg?0:p.t*7)
}

let last = performance.now()

function frame(now) {
  const delta = Math.max(0, (now - last) / 1000)
  let dt = Math.min(.08, delta)
  const spectator = room && !room.host
  if (!spectator && mode === 'play') {
    elapsed += delta
    if (limitSeconds && elapsed >= limitSeconds) {
      elapsed = limitSeconds
      finishRound(true)
    }
  }
  last = now
  if(!spectator && mode === 'play')while(dt > 0 && mode === 'play') {
    let d = Math.min(dt, .012);
    update(d);
    dt -= d
  }
  networkFrame(now,delta)
  if (mode === "play") hud()
  let t = now/1000;
  const theme = mode === "menu" || mode === "info" ? null : festival
  drawScene(t,theme)
  requestAnimationFrame(frame)
}
requestAnimationFrame(frame)

// Сетевая партия. Только ведущий рассчитывает физику, предметы и очки.
let room = null
function leaveRoom() {
  const r = room
  room = null
  if (!r) return
  clearTimeout(r.timeout)
  clearInterval(r.pulse)
  clearChallenge(r)
  r.link?.close()
  r.peer?.destroy()
  if(r.original) {
    names = r.original.names
    colors.splice(0,2,...r.original.colors)
    paintPlayers()
  }
}
function paintPlayers() {
  colors.forEach((hex,i)=>{
    $('main').style.setProperty('--player'+i,hex)
    $('main').style.setProperty('--ink'+i,inkFor(hex))
  })
}
const nickBadge=document.createElement('span')
nickBadge.id='menuNick'
accountButton.after(nickBadge)
accountStyle.textContent+=`
#menuNick {display:none;position:absolute;top:2cqw;left:calc(2cqw + clamp(44px,5.5cqw,74px) + .45em);height:clamp(44px,5.5cqw,74px);align-items:center;color:white;font:bold clamp(13px,1.65cqw,23px) Arial;text-shadow:0 2px 3px #063065;pointer-events:none;max-width:27%;white-space:nowrap;overflow:hidden}
#account.googleAvatar:not([hidden]) + #menuNick:not(:empty){display:flex}
#menuNick b{background:#073b79df;padding:.4em .65em;border-radius:1em;overflow:hidden;text-overflow:ellipsis}
#modal article:has(.guide){max-height:86dvh;overflow-y:auto}
#joinCode{margin:1em auto .6em;text-align:center;box-sizing:border-box}
#joinStatus{display:block;color:#ffe984;font-size:.9em}
#duoGuide{max-width:32em;display:block;text-align:left;line-height:1.35}
#duoGuide b{color:#ffdf5f}
@media (orientation:portrait) and (max-width:1100px){#menuNick{top:max(3vw,env(safe-area-inset-top));left:calc(3vw + 50px);max-width:38vw;height:44px}}`
let stopInbox,stopClock,clockOffset=0,incoming=[],friendIntent=false
const serverTime=()=>Date.now()+clockOffset
function clearInbox(){
  stopInbox?.();stopClock?.();stopInbox=stopClock=null
  incoming=[];seenInvites.clear();inviteErrors.clear();clearTimeout(inviteTimer);expandInbox(false);nickBadge.replaceChildren();checkInbox()
}
function listenForFriends(p){
  clearInbox()
  const nick=p.identity.nick
  const badge=document.createElement('b');badge.textContent='@'+nick;nickBadge.append(badge)
  const {d,db}=cloudAPI
  stopClock=d.onValue(d.ref(db,'.info/serverTimeOffset'),s=>{clockOffset=Number(s.val())||0;checkInbox()})
  stopInbox=d.onValue(d.ref(db,'challenges/'+nick.toLowerCase()),snapshot=>{
    if(!identityActive(p))return
    incoming=[]
    snapshot.forEach(child=>{
      const v=child.val()
      if(!gameNick(v?.nick)||typeof v.token!=='string'||!Number.isFinite(v.at)||child.key!==v.nick.toLowerCase())return
      const kind=friendKind(v),entry={...v,ref:child.ref}
      if(kind===4){receiveRemoval(entry);return}
      if(kind && v.at<=(progress.removed?.[v.nick.toLowerCase()]||0))return
      if(v.at+(kind?friendLife:90000)<=serverTime())return
      if(kind===2||kind===3){receiveFriendReply(entry);return}
      incoming.push(entry)
    })
    checkInbox()

  },()=>cloudMessage((words[199])))
}

const inviteWords={
 "ru": [
  "Приглашения",
  "Приглашения в игру",
  "Заявки в друзья",
  "Нет приглашений"
 ],
 "en": [
  "Invitations",
  "Game invites",
  "Friend requests",
  "No invitations"
 ],
 "uz": [
  "Takliflar",
  "O‘yinga takliflar",
  "Do‘stlik so‘rovlari",
  "Takliflar yo‘q"
 ],
 "uk": [
  "Запрошення",
  "Запрошення до гри",
  "Запити на дружбу",
  "Немає запрошень"
 ],
 "he": [
  "הזמנות",
  "הזמנות למשחק",
  "בקשות חברות",
  "אין הזמנות"
 ],
 "ar": [
  "الدعوات",
  "دعوات اللعب",
  "طلبات الصداقة",
  "لا توجد دعوات"
 ],
 "fr": [
  "Invitations",
  "Invitations à jouer",
  "Demandes d’amitié",
  "Aucune invitation"
 ],
 "de": [
  "Einladungen",
  "Spieleinladungen",
  "Freundschaftsanfragen",
  "Keine Einladungen"
 ],
 "es": [
  "Invitaciones",
  "Invitaciones a jugar",
  "Solicitudes de amistad",
  "Sin invitaciones"
 ],
 "it": [
  "Inviti",
  "Inviti a giocare",
  "Richieste di amicizia",
  "Nessun invito"
 ],
 "pt": [
  "Convites",
  "Convites para jogar",
  "Pedidos de amizade",
  "Sem convites"
 ],
 "tr": [
  "Davetler",
  "Oyun davetleri",
  "Arkadaşlık istekleri",
  "Davet yok"
 ],
 "zh": [
  "邀请",
  "游戏邀请",
  "好友请求",
  "暂无邀请"
 ],
 "ja": [
  "招待",
  "ゲームへの招待",
  "フレンド申請",
  "招待はありません"
 ],
 "ko": [
  "초대",
  "게임 초대",
  "친구 요청",
  "초대가 없습니다"
 ],
 "hi": [
  "निमंत्रण",
  "खेल के निमंत्रण",
  "दोस्ती के अनुरोध",
  "कोई निमंत्रण नहीं"
 ],
 "kk": [
  "Шақырулар",
  "Ойынға шақырулар",
  "Достық сұраулары",
  "Шақыру жоқ"
 ],
 "ky": [
  "Чакыруулар",
  "Оюнга чакыруулар",
  "Достук өтүнүчтөрү",
  "Чакыруу жок"
 ],
 "tg": [
  "Даъватҳо",
  "Даъватҳо ба бозӣ",
  "Дархостҳои дӯстӣ",
  "Даъват нест"
 ],
 "az": [
  "Dəvətlər",
  "Oyun dəvətləri",
  "Dostluq sorğuları",
  "Dəvət yoxdur"
 ],
 "hy": [
  "Հրավերներ",
  "Խաղի հրավերներ",
  "Ընկերության հայտեր",
  "Հրավերներ չկան"
 ],
 "ka": [
  "მოწვევები",
  "თამაშის მოწვევები",
  "მეგობრობის თხოვნები",
  "მოწვევები არ არის"
 ],
 "be": [
  "Запрашэнні",
  "Запрашэнні ў гульню",
  "Запыты ў сябры",
  "Запрашэнняў няма"
 ],
 "pl": [
  "Zaproszenia",
  "Zaproszenia do gry",
  "Zaproszenia do znajomych",
  "Brak zaproszeń"
 ],
 "nl": [
  "Uitnodigingen",
  "Speluitnodigingen",
  "Vriendschapsverzoeken",
  "Geen uitnodigingen"
 ],
 "sv": [
  "Inbjudningar",
  "Spelinbjudningar",
  "Vänförfrågningar",
  "Inga inbjudningar"
 ],
 "no": [
  "Invitasjoner",
  "Spillinvitasjoner",
  "Venneforespørsler",
  "Ingen invitasjoner"
 ],
 "fi": [
  "Kutsut",
  "Pelikutsut",
  "Kaveripyynnöt",
  "Ei kutsuja"
 ],
 "da": [
  "Invitationer",
  "Spilinvitationer",
  "Venneanmodninger",
  "Ingen invitationer"
 ],
 "el": [
  "Προσκλήσεις",
  "Προσκλήσεις για παιχνίδι",
  "Αιτήματα φιλίας",
  "Δεν υπάρχουν προσκλήσεις"
 ],
 "cs": [
  "Pozvánky",
  "Pozvánky do hry",
  "Žádosti o přátelství",
  "Žádné pozvánky"
 ],
 "sk": [
  "Pozvánky",
  "Pozvánky do hry",
  "Žiadosti o priateľstvo",
  "Žiadne pozvánky"
 ],
 "hu": [
  "Meghívók",
  "Játékmeghívók",
  "Barátkérelmek",
  "Nincsenek meghívók"
 ],
 "ro": [
  "Invitații",
  "Invitații la joc",
  "Cereri de prietenie",
  "Nicio invitație"
 ],
 "bg": [
  "Покани",
  "Покани за игра",
  "Покани за приятелство",
  "Няма покани"
 ],
 "sr": [
  "Позиви",
  "Позиви за игру",
  "Захтеви за пријатељство",
  "Нема позива"
 ],
 "hr": [
  "Pozivnice",
  "Pozivi za igru",
  "Zahtjevi za prijateljstvo",
  "Nema pozivnica"
 ],
 "lt": [
  "Kvietimai",
  "Kvietimai žaisti",
  "Draugystės prašymai",
  "Kvietimų nėra"
 ],
 "lv": [
  "Uzaicinājumi",
  "Spēles uzaicinājumi",
  "Draudzības pieprasījumi",
  "Nav uzaicinājumu"
 ],
 "et": [
  "Kutsed",
  "Mängukutsed",
  "Sõbrakutsed",
  "Kutseid pole"
 ],
 "th": [
  "คำเชิญ",
  "คำเชิญเล่นเกม",
  "คำขอเป็นเพื่อน",
  "ไม่มีคำเชิญ"
 ],
 "vi": [
  "Lời mời",
  "Lời mời chơi",
  "Lời mời kết bạn",
  "Không có lời mời"
 ],
 "id": [
  "Undangan",
  "Undangan bermain",
  "Permintaan pertemanan",
  "Tidak ada undangan"
 ],
 "ms": [
  "Jemputan",
  "Jemputan bermain",
  "Permintaan rakan",
  "Tiada jemputan"
 ],
 "fa": [
  "دعوت‌ها",
  "دعوت به بازی",
  "درخواست‌های دوستی",
  "دعوتی نیست"
 ],
 "ur": [
  "دعوتیں",
  "کھیل کی دعوتیں",
  "دوستی کی درخواستیں",
  "کوئی دعوت نہیں"
 ],
 "bn": [
  "আমন্ত্রণ",
  "খেলার আমন্ত্রণ",
  "বন্ধুত্বের অনুরোধ",
  "কোনো আমন্ত্রণ নেই"
 ],
 "sw": [
  "Mialiko",
  "Mialiko ya kucheza",
  "Maombi ya urafiki",
  "Hakuna mialiko"
 ],
 "mn": [
  "Урилга",
  "Тоглох урилга",
  "Найзын хүсэлт",
  "Урилга байхгүй"
 ],
 "is": [
  "Boð",
  "Leikboð",
  "Vinabeiðnir",
  "Engin boð"
 ]
}[localeCode]
const invitePrefsKey='coinsInvitePrefsV1'
let invitePrefs=[true,true],inviteTimer,expanded=false
const responding=new Set(),inviteErrors=new Set()
let seenInvites=new Set()
function readInvitePrefs(){
  try{const prefs=JSON.parse(localStorage.getItem(invitePrefsKey));invitePrefs=[prefs?.[0]!==false,prefs?.[1]!==false]}catch{}
}
readInvitePrefs()
function inviteSettings(){
  const area=document.createElement('span');area.id='invitePrefs'
  for(const i of [0,1]){
    const line=document.createElement('label'),toggle=document.createElement('input')
    toggle.type='checkbox';toggle.setAttribute('role','switch');toggle.checked=invitePrefs[i]
    toggle.onchange=()=>{
      invitePrefs[i]=toggle.checked
      try{localStorage.setItem(invitePrefsKey,JSON.stringify(invitePrefs))}catch{}
      checkInbox()
    }
    line.append((i?'🤝 ':'🎮 ')+inviteWords[i+1],toggle);area.append(line)
  }
  $('#modal p').append(area)
}
const tray=document.createElement('aside')
tray.id='inviteTray';tray.dir=rtlGame?'rtl':'ltr';tray.setAttribute('aria-label',inviteWords[0])
tray.innerHTML='<div id="inviteBox" hidden><div id="inviteHead"><strong></strong><button type="button">✕</button></div><div id="inviteList"></div></div><button id="inviteBell" type="button" aria-controls="inviteBox" aria-expanded="false"><span aria-hidden="true">🔔</span><b hidden></b></button>'
$('main').append(tray)
const inviteBox=$('#inviteBox'),bell=$('#inviteBell'),inviteList=$('#inviteList'),badgeCount=$('#inviteBell b')
$('#inviteHead strong').textContent=inviteWords[0]
$('#inviteHead button').setAttribute('aria-label',words[42]);bell.title=inviteWords[0]
function expandInbox(open){
  expanded=open;inviteBox.hidden=!open;bell.setAttribute('aria-expanded',String(open))
}
bell.onclick=()=>expandInbox(!expanded)
$('#inviteHead button').onclick=()=>{expandInbox(false);bell.focus()}
tray.onkeydown=e=>{if(e.key==='Escape'){e.stopPropagation();expandInbox(false);bell.focus()}}
window.addEventListener('storage',e=>{
  if(e.key!==invitePrefsKey)return
  readInvitePrefs();document.querySelectorAll('#invitePrefs input').forEach((el,i)=>el.checked=invitePrefs[i]);checkInbox()
})
function expiresAt(v){return v.at+(friendKind(v)===1?friendLife:90000)}
function invitationRow(v){
  const friend=friendKind(v)===1
  const entry=document.createElement('div');entry.className='inviteRow'
  const title=document.createElement('small'),nick=document.createElement('bdi')
  title.textContent=(friend?'🤝 ':'🎮 ')+inviteWords[friend?2:1];nick.textContent='@'+v.nick
  entry.append(title,nick)
  for(const yes of [true,false]){
    const button=document.createElement('button');button.type='button';button.textContent=words[yes?204:205]
    button.disabled=responding.has(v.token);button.onclick=()=>answerInvite(v,yes);entry.append(button)
  }
  if(inviteErrors.has(v.token)){
    const error=document.createElement('small');error.textContent=words[223];entry.append(error)
  }
  return entry
}
function checkInbox(){
  clearTimeout(inviteTimer)
  const visible=!room&&(mode==='menu'||(mode==='info'&&!!$('#modal p :is(#joinCode,#palList,#palStatus)')))
  tray.hidden=!visible
  if(!visible){expandInbox(false);return}
  const now=serverTime()
  const active=incoming.filter(v=>expiresAt(v)>now&&invitePrefs[friendKind(v)===1?1:0]).sort((a,b)=>b.at-a.at)
  const fresh=active.some(v=>!seenInvites.has(v.token))
  seenInvites=new Set(active.map(v=>v.token))
  const scroll=inviteList.scrollTop
  inviteList.replaceChildren(...active.map(invitationRow))
  if(!active.length)inviteList.textContent=inviteWords[3]
  badgeCount.hidden=!active.length;badgeCount.textContent=String(active.length)
  bell.setAttribute('aria-label',inviteWords[0]+' · '+active.length)
  if(fresh)expandInbox(true)
  inviteList.scrollTop=fresh?0:scroll
  if(active.length)inviteTimer=setTimeout(checkInbox,Math.max(20,Math.min(...active.map(expiresAt))-now+10))
}
async function answerInvite(v,yes){
  const owner=profile
  if(room||!owner?.identity||!identityActive(owner)||responding.has(v.token)||!incoming.includes(v)||expiresAt(v)<=serverTime())return checkInbox()
  const kind=friendKind(v)
  if(!invitePrefs[kind===1?1:0])return checkInbox()
  if(!kind&&yes){
    incoming=incoming.filter(x=>x.token!==v.token);expandInbox(false);friendIntent=false
    connectRoom(v.token,v.nick);return
  }
  responding.add(v.token);inviteErrors.delete(v.token);checkInbox()
  try{
    if(kind===1){
      const reply=sendNote(v.nick,friendCode(yes?2:3,v.token.slice(6)))
      if(yes)await reply;else await reply.catch(()=>{})
      if(!identityActive(owner))return
      if(yes)rememberFriend(v)
    }
    if(incoming.some(x=>x.token===v.token)&&identityActive(owner))await cloudAPI.d.remove(v.ref)
    if(identityActive(owner))incoming=incoming.filter(x=>x.token!==v.token)
  }catch{if(identityActive(owner))inviteErrors.add(v.token)}
  finally{responding.delete(v.token);checkInbox()}
}






















// Only game nicknames and preset icons cross the invitation channel.
const friendLife=7*86400000
const friendKind=v=>/^f31e[1234][a-f0-9]{27}$/.test(v.token)?Number(v.token[4]):0
const friendIcon=v=>faces[parseInt(v.token[5],16)]||'👤'
const friendCode=(type,nonce)=>'f31e'+type+Math.max(0,faces.indexOf(myFace().value)).toString(16)+nonce
const pendingKey=nick=>recordKey('coinsFriendV1.'+nick.toLowerCase())
let pendingFriends=new Map()
function pendingFor(nick){const k=pendingKey(nick);try{return JSON.parse(localStorage.getItem(k))||pendingFriends.get(k)}catch{return pendingFriends.get(k)}}
function markPending(nick,value){
  const k=pendingKey(nick)
  if(value)pendingFriends.set(k,value);else pendingFriends.delete(k)
  try{if(value)localStorage.setItem(k,JSON.stringify(value));else localStorage.removeItem(k)}catch{}
}
function rememberFriend(v){
  const id=v.nick.toLowerCase()
  if(v.at<=(progress.removed?.[id]||0))return
  progress.friends[id]={nick:v.nick,at:Math.max(v.at,Math.floor(serverTime())),face:friendIcon(v)}
  markPending(v.nick,null);saveProgress();syncCoins()
  if($('#palList')&&mode==='info')renderFriends()
}
function sendNote(to,token){
  const {d,db}=cloudAPI,nick=profile.identity.nick
  return d.set(d.ref(db,'challenges/'+to.toLowerCase()+'/'+nick.toLowerCase()),{nick,token,at:d.serverTimestamp()})
}
function receiveFriendReply(v){
  const pending=pendingFor(v.nick)
  if(!pending||pending.nonce!==v.token.slice(6)||pending.at+friendLife<serverTime())return
  if(friendKind(v)===2)rememberFriend(v);else markPending(v.nick,null)
  cloudAPI.d.remove(v.ref).catch(()=>{})
}


















function signedFor(destination){
  if(!profile?.google||!cloudUser){
    dialog('info',destination==='list'?words[206]:social[0],signInMessages[localeCode],[words[19],()=>{friendIntent=destination;googleMenu()}],home)
    return false
  }
  if(!profile.identity){friendIntent=destination;readIdentity(profile,true);return false}
  friendIntent=false;return true
}
function friendsMenu(){
  if(!signedFor('list'))return
  dialog('info','🤝 '+social[1],'<span id="palList"></span>',[social[0],onlineMenu],home)
  renderFriends();checkInbox()
}
function renderFriends(){
  const list=$('#palList');if(!list)return
  list.replaceChildren()
  const entries=Object.values(progress.friends).sort((a,b)=>a.nick.localeCompare(b.nick,localeCode))
  if(!entries.length){list.textContent=social[1]+' · 0';return}
  for(const f of entries){
    const b=document.createElement('button');b.type='button';b.dir='auto';b.textContent=f.face+' @'+f.nick+'  ›'
    b.onclick=()=>palProfile(f.nick,friendsMenu);list.append(b)
  }
}

const removeLabel={"ru":"Удалить из друзей","en":"Remove friend","uz":"Do‘stlardan olib tashlash","uk":"Видалити з друзів","he":"הסרה מהחברים","ar":"إزالة من الأصدقاء","fr":"Retirer des amis","de":"Aus Freundesliste entfernen","es":"Eliminar de amigos","it":"Rimuovi dagli amici","pt":"Remover dos amigos","tr":"Arkadaşlıktan çıkar","zh":"删除好友","ja":"フレンドから削除","ko":"친구 삭제","hi":"दोस्तों से हटाएँ","kk":"Достардан шығару","ky":"Достордон чыгаруу","tg":"Аз рӯйхати дӯстон хориҷ кардан","az":"Dostluqdan çıxar","hy":"Հեռացնել ընկերներից","ka":"მეგობრებიდან წაშლა","be":"Выдаліць з сяброў","pl":"Usuń ze znajomych","nl":"Vriend verwijderen","sv":"Ta bort vän","no":"Fjern venn","fi":"Poista kavereista","da":"Fjern ven","el":"Αφαίρεση φίλου","cs":"Odebrat z přátel","sk":"Odstrániť z priateľov","hu":"Törlés a barátok közül","ro":"Elimină din lista de prieteni","bg":"Премахни от приятели","sr":"Уклони из пријатеља","hr":"Ukloni iz prijatelja","lt":"Pašalinti iš draugų","lv":"Noņemt no draugiem","et":"Eemalda sõprade hulgast","th":"ลบเพื่อน","vi":"Hủy kết bạn","id":"Hapus teman","ms":"Alih keluar rakan","fa":"حذف از دوستان","ur":"دوستوں سے ہٹائیں","bn":"বন্ধুতালিকা থেকে সরান","sw":"Ondoa rafiki","mn":"Найзаас хасах","is":"Fjarlægja vin"}[localeCode]
accountStyle.textContent+=`
#modal #actions button.removePal{background:linear-gradient(#cd425a,#9c213e);color:white;border-color:#ffb7b1;box-shadow:0 3px #691a33;text-shadow:0 1px #691a33}
#modal #actions button.removePal:disabled{opacity:.6}
#palStatus bdi{display:block;color:#ffe789;font-size:1.12em;overflow-wrap:anywhere}
`
function refreshPalList(){
  if(mode!=='info')return
  if($('#palList'))renderFriends()
  const id=$('#palStatus')?.dataset.friend
  if(id&&!progress.friends[id]&&profile?.identity)friendsMenu()
}
function forgetPal(nick,at){
  const id=nick.toLowerCase()
  const update={removed:{[id]:at}}
  progress=mergeProgress(progress,update)
  if((pendingFor(nick)?.at||0)<=at)markPending(nick,null)
  incoming=incoming.filter(v=>!(friendKind(v)===1&&v.nick.toLowerCase()===id&&v.at<=at))
  saveProgress();refreshPalList();syncCoins()
}
function receiveRemoval(v){
  const id=v.nick.toLowerCase()
  if(v.at>(progress.removed?.[id]||0))forgetPal(v.nick,v.at)
  cloudAPI.d.remove(v.ref).catch(()=>{})
}
function confirmRemoval(owner,friend,back){
  const id=friend.nick.toLowerCase()
  if(!identityActive(owner)||progress.friends[id]?.at!==friend.at)return friendsMenu()
  const cancel=()=>{if(identityActive(owner))palProfile(friend.nick,back)}
  const suffix=({ar:'؟',fa:'؟',ur:'؟',el:';',zh:'？',ja:'？',fr:' ?',hy:'։'})[localeCode]||'?'
  const title=(localeCode==='es'?'¿':'')+removeLabel+suffix
  dialog('info',title,'<span id="palStatus"><bdi></bdi></span>',[words[215],cancel],[removeLabel,confirm])
  const status=$('#palStatus');status.dataset.friend=id
  status.firstElementChild.textContent=friend.face+' @'+friend.nick
  const button=$('#actions button:last-child');button.classList.add('removePal')
  function confirm(){
    if(button.disabled||!identityActive(owner)||progress.friends[id]?.at!==friend.at)return
    button.disabled=true
    const at=Math.max(friend.at,Math.floor(serverTime()))
    sendNote(friend.nick,'f31e40'+tokenHex().slice(6)).catch(()=>cloudMessage(words[70]))
    forgetPal(friend.nick,at)
  }
}
function palProfile(nick,back){
  if(!profile?.identity||!gameNick(nick))return
  const owner=profile,friend=progress.friends[nick.toLowerCase()]
  const wait=pendingFor(nick),sent=wait&&wait.at+friendLife>serverTime()
  const invite=[words[211],()=>{if(identityActive(owner))connectRoom('',nick)}]
  const actions=friend?[invite,[removeLabel,()=>confirmRemoval(owner,friend,back)]]:sent?[[social[2],request]]:[[social[2],request],invite]
  dialog('info',(friend?.face||'👤')+' @'+nick,'<span id="palStatus" role="status"></span>',...actions,[words[42],back],home)
  const note=$('#palStatus'),add=$('#actions button')
  if(friend){
    note.dataset.friend=nick.toLowerCase()
    note.textContent=social[7]+' '+new Date(friend.at).toLocaleDateString(localeCode)
    $('#actions').children[1].classList.add('removePal')
  }
  else if(sent){note.textContent='✓ '+social[4];add.disabled=true}
  async function request(){
    if(!identityActive(owner)||add.disabled)return
    if(add.nextElementSibling)add.nextElementSibling.disabled=true
    const nonce=tokenHex().slice(6);add.disabled=true;note.textContent=words[214]
    markPending(nick,{nonce,at:serverTime()})
    try{await sendNote(nick,friendCode(1,nonce));note.textContent='✓ '+social[4];if(note.isConnected&&mode==='info'&&$('#palStatus')===note)palProfile(nick,back)}
    catch{if(identityActive(owner))markPending(nick,null);note.textContent=words[223];add.disabled=false;if(add.nextElementSibling)add.nextElementSibling.disabled=false}
  }
}
function onlineMenu(){
  if(!signedFor('search'))return
  const owner=profile,me=owner.identity.nick
  dialog('info',social[0],'<b id="myNick" dir="auto"></b><input id="joinCode" dir="auto" class="roomField" maxlength="17" autocomplete="off"><span id="joinStatus" role="status"></span>',[words[249],search],[words[208],duoGuide],home)
  const input=$('#joinCode'),note=$('#joinStatus'),button=$('#actions button')
  $('#myNick').textContent='@'+me;input.placeholder='@'+words[23];input.setAttribute('aria-label',words[23]);input.focus()
  input.onkeydown=e=>{if(e.key==='Enter'&&!e.repeat&&!e.isComposing){e.stopPropagation();search()}}
  async function search(){
    const nick=input.value.trim().replace(/^@/,'').normalize('NFC'),id=nick.toLowerCase()
    if(button.disabled||!identityActive(owner))return
    if(!gameNick(nick)){note.textContent=words[212];return}
    if(id===me.toLowerCase()){note.textContent=words[213];return}
    if(progress.friends[id])return palProfile(progress.friends[id].nick,onlineMenu)
    const {d,db}=cloudAPI;button.disabled=true;note.textContent='…'
    try{
      const handle=await d.get(d.ref(db,'handles/'+id))
      if(!handle.exists()){note.textContent=social[5];return}
    }catch(error){
      // Some projects permit addressed invitations but keep handle lookups private.
      if(!/permission[ _-]?denied/i.test(String(error))){note.textContent=words[65];return}
    }finally{button.disabled=false}
    if(identityActive(owner)&&input.isConnected&&mode==='info'&&$('#joinCode')===input)palProfile(nick,onlineMenu)
  }
  checkInbox()
}




















function clearChallenge(r){
  r.stopReply?.();r.stopReply=null
  if(r.sent){r.sent=false;cloudAPI.d.remove(r.challenge).catch(()=>{})}
}
async function showInvite(r){
  const {d,db}=cloudAPI
  const nick=profile.identity.nick
  const ref=r.challenge=d.ref(db,'challenges/'+r.other.toLowerCase()+'/'+nick.toLowerCase())
  dialog('info',(words[200]),("<span id=\"waitingNick\">"+words[214]+"</span>"), [(words[215]),returnToMenu])
  r.timeout=setTimeout(()=>failRoom(r,(words[216])),15000)
  try{
    await d.set(ref,{nick,token:r.number,at:d.serverTimestamp()})
    if(room!==r){d.remove(ref).catch(()=>{});return}
    if(r.phase!=='waiting'){d.remove(ref).catch(()=>{});return}
    r.sent=true
    clearTimeout(r.timeout)
    $('#waitingNick').textContent=(words[217])+r.other+(words[218])
    r.stopReply=d.onValue(ref,s=>{
      if(room===r && r.phase==='waiting'&&!s.exists()){
        r.sent=false;leaveRoom();dialog('info',(words[219]),(words[220]), [(words[221]),onlineMenu],home)
      }
    })
    r.timeout=setTimeout(()=>failRoom(r,(words[222])),90000)
  }catch{failRoom(r,(words[223]))}
}
function duoGuide(){
  dialog('info',(words[208]),("<span id=\"duoGuide\"><b>"+words[224]+"</b><br>"+words[225]+"<br><br><b>"+words[226]+"</b><br>"+words[227]+"<br><br><b>"+words[228]+"</b> "+words[229]+"</span>"), [(words[42]),helpMenu],home)
}
function helpMenu(){dialog('info',(words[230]),(words[231]+"<br>"+words[232]),[(words[208]),duoGuide],[(words[233]),()=>dialog('info',(words[234]),guide(),[(words[42]),helpMenu],home)],home)}
function failRoom(r,message) {
  if(!r || room!==r) return
  const finished = mode==='end'
  leaveRoom()
  if(finished) {
    $('#actions').firstElementChild.remove()
    return
  }
  dialog('info',(words[235]),message,[(words[236]),onlineMenu],home)
}
function loadNetwork() {
  if (window.Peer) return Promise.resolve()
  return new Promise((resolve,reject)=>{
    const tag=document.createElement('script')
    tag.src='https://cdn.jsdelivr.net/npm/peerjs@1.5.5/dist/peerjs.min.js'
    tag.onload=()=>window.Peer ? resolve() : reject()
    tag.onerror=reject
    document.head.appendChild(tag)
  })
}
async function connectRoom(code,other) {
  botLevel=0
  leaveRoom()
  unlock()
  const r=room={other,host:!code,id:code,phase:'loading',dir:0,lastSend:0,original:{names,colors:colors.slice()}}
  dialog('info',code?(words[237]):(words[238]),(words[239]),home)
  const unavailable=(words[240])
  r.timeout=setTimeout(()=>failRoom(r,unavailable),25000)
  try {
    await loadNetwork()
    if(room!==r)return
    r.number=code || 'a'+tokenHex().slice(1)
    r.id='coins-pair-'+r.number
    const peer=r.peer=r.host ? new window.Peer(r.id,{secure:true,debug:0}) : new window.Peer({secure:true,debug:0})
    peer.on('error',()=>{if(!r.link?.open)failRoom(r,unavailable)})
    peer.on('disconnected',()=>{if(!r.link?.open)failRoom(r,unavailable)})
    peer.on('connection',link=>{
      if(room!==r||!r.host||r.link||link.label!=='coins-v1'){link.close();return}
      bindLink(r,link)
    })
    peer.on('open',()=>{
      if(room!==r)return
      if(r.host){
        clearTimeout(r.timeout)
        r.phase='waiting'
        showInvite(r)
      } else bindLink(r,peer.connect(r.id,{label:'coins-v1',reliable:true,serialization:'json'}))
    })
  } catch {failRoom(r,(words[241]))}
}
function sendRoom(msg) {
  const r=room
  if(!r?.link?.open)return
  try {r.link.send(msg)} catch {failRoom(r,(words[242]))}
}
function bindLink(r,link) {
  r.link=link
  const lost=()=>failRoom(r,(words[243]))
  link.on('error',lost)
  link.on('close',lost)
  link.on('open',()=>{
    if(room!==r)return
    clearTimeout(r.timeout)
    r.lastSeen=Date.now()
    r.pulse=setInterval(()=>{
      if(room!==r)return
      if(Date.now()-r.lastSeen>30000)lost()
      else sendRoom({type:'ping'})
    },3000)
    r.phase='ready'
    clearChallenge(r)
    if(!r.host)sendRoom({type:'accepted',avatar:publicFace()})
  })
  link.on('data',data=>{
    if(room!==r || !data || typeof data.type!=='string')return
    r.lastSeen=Date.now()
    receiveRoom(r,data)
  })
}
function onlineStart(r) {
  r.phase='playing'
  r.dir=0
  r.lastSend=0
  r.ready=false
  r.otherReady=false
  limitSeconds=0
  const self=profile?.identity?.nick||(words[152])
  names=r.host?[self,r.other]:[r.other,self]
  colors.splice(0,2,'#0958bd','#a22668')
  paintPlayers()
  match()
}
function hostStart() {
  if(!room?.host)return
  onlineStart(room)
  sendRoom({type:'start',avatar:publicFace()})
  syncRoom()
}
function syncRoom(end=false) {
  sendRoom({type:end?'end':'state', time,elapsed,nextFestival,theme:festivals.indexOf(festival),
    players:players.map(p=>[p.x,p.score,p.lives,p.freeze,p.loot.slice()]),
    items:items.map(o=>[o.k,Math.round(o.x),Math.round(o.y)])})
}
function applyState(m) {
  if(!Array.isArray(m.players)||m.players.length!==2||!Array.isArray(m.items)||m.items.length>150)return false
  if(![m.time,m.elapsed,m.nextFestival,m.theme].every(Number.isFinite))return false
  const kind=k=>Number.isInteger(k)&&k>=0&&k<=8
  if(!m.players.every(a=>Array.isArray(a)&&a.length===5&&a.slice(0,4).every(Number.isFinite)&&Number.isSafeInteger(a[2])&&a[2]>=0&&Array.isArray(a[4])&&a[4].length<=15&&a[4].every(kind)))return false
  if(!m.items.every(a=>Array.isArray(a)&&a.length===3&&kind(a[0])&&a.every(Number.isFinite)))return false
  time=m.time; elapsed=m.elapsed; nextFestival=m.nextFestival; festival=festivals[m.theme]||null
  m.players.forEach(([x,score,lives,freeze,loot],i)=>Object.assign(players[i],{x,score:Math.max(0,score),lives,freeze,loot}))
  items=m.items.map(([k,x,y])=>({k,x,y}))
  return true
}

accountStyle.textContent+=`
#inviteTray{position:absolute;right:max(2cqw,12px);bottom:max(2cqw,14px,env(safe-area-inset-bottom));z-index:8;font:700 16px/1.25 'Trebuchet MS',Arial;color:white}
#inviteTray [hidden],#inviteTray[hidden]{display:none!important}
#inviteBell{position:relative;display:grid;place-items:center;width:clamp(48px,5.5cqw,68px);aspect-ratio:1;border:3px solid #ffe990;border-radius:50%;font-size:clamp(24px,3cqw,34px);padding:0;background:linear-gradient(#2471ba,#073772);box-shadow:0 4px #082f60,0 6px 9px #06244e55,inset 0 2px #7ccaff}
#inviteBell b{position:absolute;top:-6px;right:-6px;min-width:24px;padding:2px 5px;border:2px solid #fff5cb;background:#e93752;border-radius:20px;font:bold 14px/1.2 Arial}
#inviteBox{position:absolute;bottom:calc(100% + 13px);right:0;width:min(340px,92cqw);max-height:calc(min(90dvh,55cqw) - 80px);display:flex;flex-direction:column;border-radius:20px;border:3px solid #ffdf72;box-shadow:0 5px #133765,0 10px 24px #08234666;background:linear-gradient(#17579e,#092d63);overflow:hidden}
#inviteHead{display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:19px;color:#ffe77b;background:#092d63aa;padding:8px 12px;text-align:start}
#inviteHead button{border:1px solid #91ceff;border-radius:50%;width:34px;height:34px;flex:none;padding:0;font-size:16px}
#inviteList{padding:14px;overflow:auto;overscroll-behavior:contain;scrollbar-color:#ffce40 #0c346d;text-align:center;color:#d7f4ff}
.inviteRow{display:grid;grid-template-columns:1fr 1fr;gap:7px 9px;text-align:start;padding:10px 0 14px}
.inviteRow:first-child{padding-top:0}.inviteRow:last-child{padding-bottom:4px}.inviteRow+.inviteRow{border-top:1px solid #73beec66}
.inviteRow small,.inviteRow bdi{grid-column:1/-1;overflow-wrap:anywhere}.inviteRow bdi{font-size:18px;color:white}.inviteRow small{color:#99ecff;font-size:14px}
.inviteRow button{min-width:0;padding:9px 4px;border:2px solid #9fd9ff;font:bold 14px/1.14 Arial;overflow-wrap:anywhere;border-radius:1.5em;box-shadow:0 3px #062859}
.inviteRow button:first-of-type{background:linear-gradient(#ffec69,#ffaf08);border-color:#fff6b2;color:#753206;text-shadow:none;box-shadow:0 3px #b05909}
.inviteRow button:disabled{opacity:.6}
#modal #invitePrefs{display:grid;gap:2px;margin:12px auto 0;max-width:430px;background:#062653a8;border:1px solid #72caff75;border-radius:16px;padding:3px 12px;text-align:start}
#modal #invitePrefs label{display:flex;align-items:center;justify-content:space-between;min-height:44px;gap:12px;font:bold clamp(14px,1.5cqw,18px)/1.2 Arial;cursor:pointer}
#modal #invitePrefs label+label{border-top:1px solid #88bfff44}
#modal #invitePrefs input{appearance:none;flex:none;cursor:pointer;width:48px;height:27px;display:block;margin:0;padding:2px;border-radius:18px;border:2px solid #a2bdd8;background:#41597c;transition:background .15s}
#modal #invitePrefs input:checked{background:#029581;border-color:#8affda}
#modal #invitePrefs input:before{content:'';display:block;width:19px;height:19px;background:white;border-radius:50%;box-shadow:0 2px 3px #06224977;transition:transform .15s}
#modal #invitePrefs input:checked:before{transform:translateX(21px)}
#modal[dir=rtl] #invitePrefs input:checked:before{transform:translateX(-21px)}
#modal #invitePrefs input:focus-visible{outline:3px solid #ffdb50;outline-offset:2px}
@media(orientation:portrait) and (max-width:1100px){#inviteBox{max-height:65dvh}#inviteTray{right:4vw;bottom:max(3vh,env(safe-area-inset-bottom))}}
`
checkInbox()

function onlinePause(stopped) {
  room.dir=0
  if(stopped)dialog('pause',(words[181]),results(),[(words[185]),pause],home)
  else show('play')
}
function requestRematch() {
  if(!room)return returnToMenu()
  room.ready=true
  sendRoom({type:'again'})
  if(room.otherReady && room.host)return hostStart()
  $('#actions').firstElementChild.textContent=(words[244])
  $('#actions').firstElementChild.disabled=true
}
function receiveRoom(r,m) {
  if(r.phase==='ready' && m.type===(r.host?'accepted':'start') && validFace(m.avatar))r.peerFace=makeFace(m.avatar)
  if(m.type==='accepted' && r.host && r.phase==='ready')return hostStart()
  if(m.type==='start'&&!r.host&&(r.phase==='ready'||(r.phase==='done'&&r.ready)))return onlineStart(r)
  if(m.type==='again'&&r.phase==='done'){
    r.otherReady=true
    if(r.host&&r.ready)hostStart()
    return
  }
  if(r.phase!=='playing')return
  if(m.type==='pause'&&typeof m.stop==='boolean'){
    if(r.host)sendRoom(m)
    if((mode==='pause')!==m.stop)onlinePause(m.stop)
    return
  }
  if(r.host){
    if(m.type==='move'&&mode==='play'&&[-1,0,1].includes(m.dir)){
      r.dir=m.dir
      targets[1]=Number.isFinite(m.x)?Math.max(552,Math.min(948,m.x)):null
    }
    return
  }
  if(m.type==='catch'&&Number.isInteger(m.k)&&m.k>=0&&m.k<=8&&Number.isFinite(m.x)){
    beep(m.k);celebrate({x:m.x},m.k,Number.isSafeInteger(m.points)?m.points:0)
  }
  if((m.type==='state'||m.type==='end')&&applyState(m)&&m.type==='end')finishRound()
}
function localDir() {
  return Number(!!(keys.KeyD||keys.ArrowRight))-Number(!!(keys.KeyA||keys.ArrowLeft))
}
function networkFrame(now,delta) {
  if(!room||room.phase!=='playing'||mode!=='play')return
  if(!room.host){
    for(const p of fx){p.t-=delta;p.x+=p.vx*delta;p.y+=p.vy*delta;if(!p.msg)p.vy+=440*delta}
    fx=fx.filter(p=>p.t>0)
  }
  if(now-room.lastSend<32)return
  room.lastSend=now
  if(room.host)syncRoom()
  else sendRoom({type:'move',dir:localDir(),x:targets[1]})
}

window.onpagehide=leaveRoom
const fullscreenBtn = document.createElement("button");

fullscreenBtn.innerHTML = "⛶";
fullscreenBtn.title = (words[245]);
fullscreenBtn.style.fontSize = "28px";
fullscreenBtn.style.cursor = "pointer";

document.querySelector("nav").appendChild(fullscreenBtn);

async function toggleFullscreen() {
    if (!document.fullscreenElement) {
        await document.querySelector("main").requestFullscreen();
    } else {
        await document.exitFullscreen();
    }
}

fullscreenBtn.onclick = toggleFullscreen;

document.addEventListener("fullscreenchange", () => {
    const game = document.querySelector("main");

    if (document.fullscreenElement) {
        fullscreenBtn.innerHTML = "✕";
        game.style.width = "100vw";
        game.style.height = "100vh";
        game.style.borderRadius = "0";
    } else {
        fullscreenBtn.innerHTML = "⛶";
        game.style.width = "";
        game.style.height = "";
        game.style.borderRadius = "";
    }
});

document.addEventListener("keydown", (event) => {
    if (event.code === "KeyF" &&
        event.target.tagName !== "INPUT" &&
        !event.repeat) {
        toggleFullscreen();
    }
});
if(location.protocol==='https:')prepareCoins()
// The picker works without a Google account, external translation service or API key.
const globe=document.createElement('button')
globe.textContent='🌐'
globe.id='languageGlobe'
globe.title=words[247]
globe.setAttribute('aria-label',words[247])
globe.onclick=chooseLanguage
settingsButton.before(globe)
for(const [id,index] of Object.entries({start:246,duo:174,friends:206,records:84,events:11,help:230,accountName:16}))document.getElementById(id).textContent=words[index]
$('#account').setAttribute('aria-label',words[16])
$('main').setAttribute('aria-label',words[255])
$('canvas').setAttribute('aria-label',words[251])
$('nav').setAttribute('aria-label',words[252])
$('#sound').title=words[253]
document.querySelectorAll('#pad span').forEach((e,i)=>e.textContent='← '+words[[250,154,155][i]]+' →')
for (const el of document.querySelectorAll('#modal, #menu button, #level')) el.dir=rtlGame?'rtl':'ltr'
for (const el of document.querySelectorAll('#menuNick b, #account span')) el.dir='auto'
accountStyle.textContent+=`
#modal article{box-sizing:border-box;max-height:90dvh;overflow:auto}
#modal article:has(#languages){width:min(90vw,540px);padding:clamp(12px,2vw,24px);border-radius:22px}
#languages{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;max-height:38dvh;overflow:auto;padding:6px;overscroll-behavior:contain}
#languages button,#languageSearch,#modal article:has(#languages) #actions button{font:bold clamp(14px,1.4vw,18px) Arial;padding:10px;margin:0;border-radius:14px;min-height:44px;overflow-wrap:anywhere}
#languages button[aria-pressed=true]{color:#623400;background:linear-gradient(#fff78d,#ffb20a);text-shadow:none}
#languageSearch{box-sizing:border-box;width:96%;border:2px solid #51dbff;color:#143872;margin-bottom:9px}
#modal article:has(#languages) #actions{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}
#modal article:has(#languages) h2{font-size:clamp(22px,3vw,32px)}
#modal article:has(#languages) p{margin:10px auto}
html:not(:lang(ru)) #menu .modes button.play{white-space:normal;line-height:1.16}
@media(orientation:landscape){html:not(:lang(ru)) #menu .modes{max-width:94%;align-items:stretch}html:not(:lang(ru)) #menu .modes button.play{font-size:2cqw;padding:1.1cqw 1.35cqw}}
@media(orientation:portrait){nav:has(#languageGlobe:not([hidden])) button{width:9vw;min-width:32px;height:9vw;font-size:4.5vw}#account.googleAvatar + #menuNick{max-width:32vw}}


#modal #cropEditor:empty,#modal article:has(#cropStage) :is(#faceGrid,#facePreview){display:none}
#cropHelp{display:block;font-size:clamp(14px,2vw,17px);margin-bottom:9px;color:#dafaff}
#cropStage{display:block;position:relative;width:min(100%,320px,45dvh);aspect-ratio:1;margin:auto;border-radius:18px;box-shadow:0 0 0 2px #609ed8}
#modal #cropStage canvas{width:100%;height:100%;border-radius:inherit;touch-action:none}
#cropStage>canvas{cursor:grab}
#cropStage>canvas:active{cursor:grabbing}
#cropStage>canvas:focus-visible{outline:3px solid #fff}
#cropBadge{position:absolute;right:3px;bottom:3px;width:20%;aspect-ratio:1;border:3px solid #ffdb50;background:#153f75;box-shadow:0 2px 6px #061732;border-radius:50%;pointer-events:none}
#cropBar{display:flex;align-items:center;gap:7px;width:min(100%,350px);margin:13px auto 5px}
#modal #cropBar button{display:grid;place-items:center;flex:none;margin:0;width:36px;height:36px;min-width:0;min-height:0;padding:0;font:bold 22px/1 Arial;border-radius:50%;border:2px solid #80cfff;box-shadow:0 2px #062658}
#modal #cropBar button:disabled{opacity:.47;cursor:default}
#modal #cropBar input{flex:1;min-width:0;margin:0;padding:0;accent-color:#ffcc24;cursor:pointer;touch-action:pan-y}
#cropBar output{font:bold 15px Arial;color:#ffea81;width:3.3em;text-align:center;font-variant-numeric:tabular-nums}
@media(max-height:520px) and (orientation:landscape){#modal article:has(#cropStage){width:min(90vw,700px);padding:10px 14px}#modal #cropEditor:has(#cropStage){display:grid;grid-template-columns:42% 58%;align-items:center}#cropStage{grid-area:1/1/3/2;width:min(94%,43dvh)}#cropHelp{align-self:end}#cropBar{align-self:start;margin:3px auto}}
#modal article:has(#faceGrid){width:min(92vw,480px);padding:16px 20px;border-radius:26px}
#modal article:has(#faceGrid) h2{font-size:clamp(21px,3vw,32px);margin:0}
#modal article:has(#faceGrid) p{margin:10px auto}
#modal #facePreview,#modal #facePlayers button,#modal #faceGrid button{display:grid;place-items:center;box-sizing:border-box;border-radius:50%;background:linear-gradient(#2264a0,#092b63);border:2px solid #78d6ff;padding:0;margin:0;aspect-ratio:1;overflow:hidden;line-height:1;text-shadow:none}
#modal #facePreview{width:76px;height:76px;font-size:48px;margin:0 auto 12px;border:4px solid #ffdb53;box-shadow:0 3px 0 #d77b19}
#facePreview img,#facePlayers img{width:100%;height:100%;object-fit:cover}
#faceGrid{display:grid;grid-template-columns:repeat(5,1fr);gap:7px;max-width:326px;margin:auto}
#modal #faceGrid button{width:100%;font-size:clamp(20px,6.5vw,32px);min-width:0}
#modal #faceGrid button[aria-pressed=true],#modal #faceGrid button:hover{border-color:#fff89a;background:linear-gradient(#ffed78,#ff9606);box-shadow:0 2px 0 #aa4a0e}
#modal article:is(:has(#faceGrid),:has(#avatarSettings)) #actions{display:flex;flex-wrap:wrap;justify-content:center;gap:9px}
#modal article:is(:has(#faceGrid),:has(#avatarSettings)) #actions button{margin:0;padding:10px 15px;font-size:clamp(14px,1.6vw,18px);line-height:1.15;white-space:normal}
#facePlayers{display:flex;justify-content:space-around;margin:6px 0}
#modal #facePlayers button{width:46px;height:46px;font-size:28px;border-color:#ffe57c}
#modal #shareFace:not([hidden]){display:block;font-size:16px;margin:12px auto 0}
#modal #shareFace input{width:18px;height:18px;padding:0;margin:0;vertical-align:middle;accent-color:#ffcc22}
#modal #faceFile,#modal #shareFace[hidden]{display:none}
#faceNote{display:block;color:#ffe77b;font-size:15px}
#account.faceChosen span{background:#113975}
@media(max-height:530px) and (orientation:landscape){#modal #facePreview{width:48px;height:48px;font-size:32px}#faceGrid{max-width:235px;gap:4px}#modal #faceGrid button{font-size:23px}}
`
renderAccount()

const bank=document.createElement('span');bank.id='coinBank';bank.dir='ltr'
$('#menu').append(bank);showBalance()
const networkButton=document.createElement('button')
networkButton.className='play';networkButton.id='networkPlay';networkButton.textContent=social[0]
networkButton.onclick=onlineMenu;$('#friends').before(networkButton)
$('#friends').onclick=friendsMenu
accountStyle.textContent+=`
#coinBank{position:absolute;top:calc(2.7cqw + max(44px,5.5cqw));left:2cqw;padding:.34em .8em;border:2px solid #ffe377;border-radius:2em;box-shadow:0 3px #053164;background:linear-gradient(#175495,#092957);color:#fff280;font:bold clamp(14px,1.8cqw,26px) Arial;text-shadow:0 2px #6c3906;white-space:nowrap}
#menu #networkPlay{background:linear-gradient(#79d9ff,#1670e7);color:white;border-color:#fff6bc;box-shadow:0 .5cqw #0b4192,0 .8cqw #17225855;text-shadow:0 .1em #144288}
#modal #palList{display:grid;gap:10px;max-height:40dvh;overflow:auto;padding:6px}
#modal #palList button{margin:0;font-size:clamp(16px,2cqw,24px);padding:.55em 1em;overflow-wrap:anywhere}
#modal article:has(#palStatus) #actions,#modal article:has(#palList) #actions,#modal article:has(#joinCode) #actions{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}
#modal article:is(:has(#palStatus),:has(#palList),:has(#joinCode)) #actions button{margin:0;font-size:clamp(15px,2cqw,24px);padding:.6em .9em}
@media (orientation:landscape),(min-width:1101px){
 html body #menu .modes:has(#networkPlay){max-width:96%;align-items:stretch;justify-content:center;gap:.84cqw;flex-wrap:nowrap}
 html body #menu .modes:has(#networkPlay) button.play{white-space:normal;font-size:1.85cqw;line-height:1.08;padding:1.25cqw 1.28cqw;min-width:0;overflow-wrap:anywhere}
}
@media(orientation:portrait) and (max-width:1100px){
 #coinBank{top:calc(4vw + max(44px,11vw));left:3vw;font-size:clamp(13px,3.6vw,21px)}
 html body #menu .modes:has(#networkPlay){display:grid;grid-template-columns:1fr 1fr;gap:1.55dvh 2vw;width:90%;align-items:stretch}
 html body #menu .modes:has(#networkPlay) button.play{min-width:0;white-space:normal;font-size:min(4.3vw,3dvh);line-height:1.08;padding:1.35dvh .9vw;overflow-wrap:anywhere}
 #menu .modes #versusAI{grid-column:1/-1;justify-self:center;width:80%}
}
`

function setGameLanguage(code){
  if(code===localeCode)return returnToMenu()
  try{localStorage.setItem('coinsLanguage',code)}catch{ $('#languageError').textContent='Allow site storage to save the language.';return }
  location.reload()
}
function chooseLanguage(){
  const randomLanguage=()=>{
    const choices=languageList.filter(([code])=>code!==localeCode)
    setGameLanguage(choices[Math.floor(Math.random()*choices.length)][0])
  }
  dialog('info','🌐 '+words[247],'<input type="search" autocomplete="off" id="languageSearch"><span id="languages" dir="ltr"></span><span role="status" id="languageError"></span>', ['🎲 '+words[248],randomLanguage],home)
  const search=$('#languageSearch'),list=$('#languages')
  search.placeholder='🔎 '+words[249]
  search.setAttribute('aria-label',words[249])
  let localNames,englishNames
  try{localNames=new Intl.DisplayNames([localeCode],{type:'language'});englishNames=new Intl.DisplayNames(['en'],{type:'language'})}catch{}
  for(const [code,name] of languageList){
    const b=document.createElement('button')
    b.textContent=(code===localeCode?'✓ ':'')+name
    b.type='button';b.lang=code;b.dir='auto';b.setAttribute('aria-pressed',String(code===localeCode))
    b.dataset.search=[name,code,localNames?.of(code),englishNames?.of(code)].join(' ').toLowerCase()
    b.onclick=()=>setGameLanguage(code);list.append(b)
  }
  search.oninput=()=>{for(const b of list.children)b.hidden=!b.dataset.search.includes(search.value.trim().toLowerCase())}
}
