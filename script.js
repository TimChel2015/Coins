// Language packs: Russian, Uzbek and English, plus 47 core menus.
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
const menuPacks = [
  ["uk","Українська","Мова","Один","Удвох","З друзями","Проти ШІ","Мої рекорди","Події","Як грати","Налаштування","Акаунт","У меню","Назад","Без ліміту","Таймер","Пауза","Продовжити","Грати знову","Почати","ЛОВИ","СКАРБИ!"],
  ["he","עברית","שפה","יחיד","זוג","עם חברים","נגד המחשב","השיאים שלי","אירועים","איך משחקים","הגדרות","חשבון","לתפריט","חזרה","ללא הגבלה","ספירה לאחור","השהיה","המשך","משחק חדש","התחלה","תפסו","אוצרות!"],
  ["ar","العربية","اللغة","فردي","لاعبان","مع الأصدقاء","ضد الحاسوب","أرقامي","الفعاليات","طريقة اللعب","الإعدادات","الحساب","القائمة","رجوع","بلا حدود","عد تنازلي","إيقاف مؤقت","متابعة","العب مجددًا","ابدأ","اجمع","الكنوز!"],
  ["fr","Français","Langue","Solo","Duo","Entre amis","Contre l’IA","Mes records","Événements","Règles","Réglages","Compte","Menu","Retour","Illimité","Minuteur","Pause","Reprendre","Rejouer","Jouer","ATTRAPE","LES TRÉSORS !"],
  ["de","Deutsch","Sprache","Solo","Zu zweit","Mit Freunden","Gegen KI","Rekorde","Events","Spielregeln","Einstellungen","Konto","Menü","Zurück","Unbegrenzt","Countdown","Pause","Weiter","Nochmal","Start","FANG","SCHÄTZE!"],
  ["es","Español","Idioma","Solo","Dos jugadores","Con amigos","Contra IA","Mis récords","Eventos","Cómo jugar","Ajustes","Cuenta","Menú","Atrás","Sin límite","Cuenta atrás","Pausa","Continuar","Otra partida","Jugar","ATRAPA","TESOROS!"],
  ["it","Italiano","Lingua","Singolo","In due","Con amici","Contro IA","Record","Eventi","Come giocare","Impostazioni","Account","Menu","Indietro","Illimitato","Conto alla rovescia","Pausa","Continua","Rigioca","Inizia","PRENDI","I TESORI!"],
  ["pt","Português","Idioma","Solo","Em dupla","Com amigos","Contra IA","Recordes","Eventos","Como jogar","Configurações","Conta","Menu","Voltar","Sem limite","Contagem regressiva","Pausa","Continuar","Jogar de novo","Jogar","PEGUE","TESOUROS!"],
  ["tr","Türkçe","Dil","Tek kişi","İki kişi","Arkadaşlarla","Yapay zekâ","Rekorlarım","Etkinlikler","Nasıl oynanır","Ayarlar","Hesap","Menü","Geri","Sınırsız","Geri sayım","Duraklat","Devam","Tekrar oyna","Başla","HAZİNE","YAKALA!"],
  ["zh","中文","语言","单人","双人","和朋友玩","挑战电脑","我的纪录","活动","玩法","设置","账号","主菜单","返回","不限时","倒计时","暂停","继续","再玩一次","开始","接住","宝藏！"],
  ["ja","日本語","言語","ひとり","ふたり","友達と遊ぶ","AI対戦","記録","イベント","遊び方","設定","アカウント","メニュー","戻る","無制限","タイマー","一時停止","再開","もう一度","開始","お宝を","キャッチ！"],
  ["ko","한국어","언어","혼자","둘이서","친구와 함께","AI 대전","내 기록","이벤트","게임 방법","설정","계정","메뉴","뒤로","무제한","카운트다운","일시 정지","계속","다시 하기","시작","보물을","잡아라!"],
  ["hi","हिन्दी","भाषा","अकेले","दो खिलाड़ी","दोस्तों के साथ","AI से खेलें","मेरे रिकॉर्ड","इवेंट","कैसे खेलें","सेटिंग्स","खाता","मेनू","वापस","असीमित","उलटी गिनती","विराम","जारी रखें","फिर खेलें","शुरू करें","खज़ाना","पकड़ो!"],
  ["kk","Қазақша","Тіл","Жалғыз","Екеу","Достармен","ЖИ-мен","Рекордтар","Оқиғалар","Ереже","Баптаулар","Тіркелгі","Мәзір","Артқа","Шектеусіз","Кері санау","Үзіліс","Жалғастыру","Қайта ойнау","Бастау","ҚАЗЫНА","ЖИНА!"],
  ["ky","Кыргызча","Тил","Жалгыз","Экөө","Достор менен","ЖИ менен","Рекорддор","Окуялар","Эреже","Жөндөөлөр","Аккаунт","Меню","Артка","Чексиз","Артка саноо","Тыным","Улантуу","Кайра ойноо","Баштоо","КАЗЫНА","ТОПТО!"],
  ["tg","Тоҷикӣ","Забон","Танҳо","Дунафарӣ","Бо дӯстон","Бо компютер","Рекордҳо","Рӯйдодҳо","Қоидаҳо","Танзимот","Ҳисоб","Меню","Бозгашт","Бемаҳдуд","Ҳисоби баръакс","Таваққуф","Идома","Боз бозӣ кун","Оғоз","ГАНҶ","ҶАМЪ КУН!"],
  ["az","Azərbaycanca","Dil","Tək","İki nəfər","Dostlarla","Süni zəka","Rekordlarım","Hadisələr","Qaydalar","Ayarlar","Hesab","Menyu","Geri","Limitsiz","Geri sayım","Fasilə","Davam","Yenidən oyna","Başla","XƏZİNƏ","TOPLA!"],
  ["hy","Հայերեն","Լեզու","Մենակ","Երկուսով","Ընկերներով","ԱԲ-ի դեմ","Ռեկորդներ","Իրադարձություններ","Կանոններ","Կարգավորումներ","Հաշիվ","Մենյու","Հետ","Անսահման","Հետհաշվարկ","Դադար","Շարունակել","Կրկին խաղալ","Սկսել","ԲՌՆԻՐ","ԳԱՆՁԵՐԸ"],
  ["ka","ქართული","ენა","ერთი","ორი","მეგობრებთან","AI-სთან","რეკორდები","მოვლენები","წესები","პარამეტრები","ანგარიში","მენიუ","უკან","ულიმიტო","უკუთვლა","პაუზა","გაგრძელება","თავიდან","დაწყება","დაიჭირე","განძი!"],
  ["be","Беларуская","Мова","Адзін","Удваіх","З сябрамі","Супраць ШІ","Рэкорды","Падзеі","Як гуляць","Налады","Акаўнт","Меню","Назад","Без ліміту","Адлік","Паўза","Працягнуць","Гуляць зноў","Пачаць","ЛАВІ","СКАРБЫ!"],
  ["pl","Polski","Język","Solo","We dwoje","Ze znajomymi","Przeciw AI","Rekordy","Wydarzenia","Jak grać","Ustawienia","Konto","Menu","Wstecz","Bez limitu","Odliczanie","Pauza","Wznów","Zagraj ponownie","Start","ŁAP","SKARBY!"],
  ["nl","Nederlands","Taal","Solo","Samen","Met vrienden","Tegen AI","Records","Evenementen","Spelregels","Instellingen","Account","Menu","Terug","Onbeperkt","Aftellen","Pauze","Verder","Opnieuw","Start","VANG","SCHATTEN!"],
  ["sv","Svenska","Språk","En spelare","Två spelare","Med vänner","Mot AI","Rekord","Händelser","Spelregler","Inställningar","Konto","Meny","Tillbaka","Obegränsat","Nedräkning","Paus","Fortsätt","Spela igen","Starta","FÅNGA","SKATTER!"],
  ["no","Norsk","Språk","Alene","To spillere","Med venner","Mot KI","Rekorder","Hendelser","Spilleregler","Innstillinger","Konto","Meny","Tilbake","Ubegrenset","Nedtelling","Pause","Fortsett","Spill igjen","Start","FANG","SKATTER!"],
  ["fi","Suomi","Kieli","Yksin","Kaksin","Kavereiden kanssa","Tekoäly","Ennätykset","Tapahtumat","Ohjeet","Asetukset","Tili","Valikko","Takaisin","Rajaton","Ajastin","Tauko","Jatka","Uudestaan","Aloita","NAPPAA","AARTEET!"],
  ["da","Dansk","Sprog","Alene","To spillere","Med venner","Mod AI","Rekorder","Begivenheder","Sådan spiller du","Indstillinger","Konto","Menu","Tilbage","Ubegrænset","Nedtælling","Pause","Fortsæt","Spil igen","Start","FANG","SKATTE!"],
  ["el","Ελληνικά","Γλώσσα","Μόνος","Δύο παίκτες","Με φίλους","Με AI","Ρεκόρ","Εκδηλώσεις","Οδηγίες","Ρυθμίσεις","Λογαριασμός","Μενού","Πίσω","Χωρίς όριο","Αντίστροφη μέτρηση","Παύση","Συνέχεια","Ξανά","Έναρξη","ΠΙΑΣΕ","ΘΗΣΑΥΡΟΥΣ!"],
  ["cs","Čeština","Jazyk","Sám","Ve dvou","S přáteli","Proti AI","Rekordy","Události","Jak hrát","Nastavení","Účet","Menu","Zpět","Bez limitu","Odpočet","Pauza","Pokračovat","Hrát znovu","Start","CHYTEJ","POKLADY!"],
  ["sk","Slovenčina","Jazyk","Sám","Dvaja","S priateľmi","Proti AI","Rekordy","Udalosti","Ako hrať","Nastavenia","Účet","Menu","Späť","Bez limitu","Odpočet","Pauza","Pokračovať","Hrať znova","Štart","CHYTAJ","POKLADY!"],
  ["hu","Magyar","Nyelv","Egyedül","Ketten","Barátokkal","MI ellen","Rekordok","Események","Szabályok","Beállítások","Fiók","Menü","Vissza","Korlátlan","Visszaszámlálás","Szünet","Folytatás","Újra","Indítás","KAPD EL","A KINCSET!"],
  ["ro","Română","Limbă","Solo","În doi","Cu prieteni","Contra AI","Recorduri","Evenimente","Reguli","Setări","Cont","Meniu","Înapoi","Fără limită","Cronometru","Pauză","Continuă","Joacă iar","Start","PRINDE","COMORI!"],
  ["bg","Български","Език","Сам","За двама","С приятели","Срещу ИИ","Рекорди","Събития","Как се играе","Настройки","Профил","Меню","Назад","Без лимит","Обратно броене","Пауза","Продължи","Играй пак","Старт","ЛОВИ","СЪКРОВИЩА!"],
  ["sr","Српски","Језик","Сам","У двоје","С пријатељима","Против ВИ","Рекорди","Догађаји","Упутство","Подешавања","Налог","Мени","Назад","Без лимита","Одбројавање","Пауза","Настави","Играј поново","Почни","ХВАТАЈ","БЛАГО!"],
  ["hr","Hrvatski","Jezik","Sam","U dvoje","S prijateljima","Protiv AI","Rekordi","Događaji","Pravila","Postavke","Račun","Izbornik","Natrag","Bez limita","Odbrojavanje","Pauza","Nastavi","Igraj opet","Počni","HVATAJ","BLAGO!"],
  ["lt","Lietuvių","Kalba","Vienas","Dviese","Su draugais","Prieš DI","Rekordai","Įvykiai","Taisyklės","Nustatymai","Paskyra","Meniu","Atgal","Be ribų","Laikmatis","Pauzė","Tęsti","Žaisti vėl","Pradėti","GAUDYK","LOBIUS!"],
  ["lv","Latviešu","Valoda","Viens","Divatā","Ar draugiem","Pret MI","Rekordi","Notikumi","Noteikumi","Iestatījumi","Konts","Izvēlne","Atpakaļ","Bez limita","Taimeris","Pauze","Turpināt","Spēlēt vēl","Sākt","ĶER","DĀRGUMUS!"],
  ["et","Eesti","Keel","Üksi","Kahekesi","Sõpradega","AI vastu","Rekordid","Sündmused","Reeglid","Seaded","Konto","Menüü","Tagasi","Piiramatu","Taimer","Paus","Jätka","Mängi uuesti","Alusta","PÜÜA","AARDEID!"],
  ["th","ไทย","ภาษา","คนเดียว","สองคน","กับเพื่อน","สู้กับ AI","สถิติ","กิจกรรม","วิธีเล่น","ตั้งค่า","บัญชี","เมนู","กลับ","ไม่จำกัด","นับถอยหลัง","หยุด","เล่นต่อ","เล่นอีกครั้ง","เริ่ม","รับ","สมบัติ!"],
  ["vi","Tiếng Việt","Ngôn ngữ","Một người","Hai người","Cùng bạn","Đấu AI","Kỷ lục","Sự kiện","Cách chơi","Cài đặt","Tài khoản","Menu","Quay lại","Không giới hạn","Đếm ngược","Tạm dừng","Tiếp tục","Chơi lại","Bắt đầu","HỨNG","KHO BÁU!"],
  ["id","Bahasa Indonesia","Bahasa","Sendiri","Berdua","Bersama teman","Lawan AI","Rekor","Acara","Cara main","Pengaturan","Akun","Menu","Kembali","Tanpa batas","Hitung mundur","Jeda","Lanjut","Main lagi","Mulai","TANGKAP","HARTA!"],
  ["ms","Bahasa Melayu","Bahasa","Solo","Berdua","Dengan rakan","Lawan AI","Rekod","Acara","Cara bermain","Tetapan","Akaun","Menu","Kembali","Tanpa had","Kira detik","Jeda","Teruskan","Main lagi","Mula","TANGKAP","HARTA!"],
  ["fa","فارسی","زبان","تک‌نفره","دونفره","با دوستان","با رایانه","رکوردها","رویدادها","راهنما","تنظیمات","حساب","منو","بازگشت","نامحدود","شمارش معکوس","مکث","ادامه","دوباره","شروع","گنج‌ها را","بگیر!"],
  ["ur","اردو","زبان","اکیلے","دو کھلاڑی","دوستوں کے ساتھ","کمپیوٹر سے","ریکارڈ","تقریبات","طریقہ","ترتیبات","اکاؤنٹ","مینو","واپس","لامحدود","الٹی گنتی","وقفہ","جاری رکھیں","دوبارہ","شروع","خزانہ","پکڑو!"],
  ["bn","বাংলা","ভাষা","একা","দুজন","বন্ধুদের সাথে","AI-এর সাথে","রেকর্ড","ইভেন্ট","নিয়ম","সেটিংস","অ্যাকাউন্ট","মেনু","ফিরুন","সীমাহীন","কাউন্টডাউন","বিরতি","চালান","আবার খেলুন","শুরু","ধন","ধরো!"],
  ["sw","Kiswahili","Lugha","Peke yako","Wawili","Na marafiki","Dhidi ya AI","Rekodi","Matukio","Maelekezo","Mipangilio","Akaunti","Menyu","Rudi","Bila kikomo","Kipima muda","Sitisha","Endelea","Cheza tena","Anza","DAKA","HAZINA!"],
  ["mn","Монгол","Хэл","Ганцаараа","Хоёулаа","Найзуудтай","AI-тай","Амжилт","Үйл явдал","Заавар","Тохиргоо","Бүртгэл","Цэс","Буцах","Хязгааргүй","Тоолуур","Түр зогсох","Үргэлжлүүлэх","Дахин тоглох","Эхлэх","ЭРДЭНЭС","ЦУГЛУУЛ!"],
  ["is","Íslenska","Tungumál","Einn","Tveir","Með vinum","Gegn AI","Met","Viðburðir","Reglur","Stillingar","Aðgangur","Valmynd","Til baka","Ótakmarkað","Niðurtalning","Hlé","Halda áfram","Spila aftur","Byrja","GRÍPTU","FJÁRSJÓÐ!"]
]
const languageList=[['ru','Русский'],['uz','O‘zbekcha'],['en','English'],...menuPacks.map(([code,name])=>[code,name])]
let localeCode='ru'
try {localeCode=localStorage.getItem('coinsLanguage')||'ru'}catch{}
if(!languageList.some(([key])=>key===localeCode))localeCode='ru'
const menuPack=menuPacks.find(row=>row[0]===localeCode)
const words=phrases.map(row=>row[localeCode==='ru'?0:localeCode==='uz'?1:2])
if(menuPack){
  const menuKeys=[247,246,174,206,133,49,11,230,17,16,82,42,142,143,181,185,83,147,197,198]
  menuKeys.forEach((key,i)=>words[key]=menuPack[i+2])
  words[84]='🏆 '+words[49]; words[142]='∞ '+words[142]; words[179]=words[147]
  words[255]=words[197]+' '+words[198]
}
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
  c.font = '1000 ' + size + 'px Arial';
  c.textAlign = 'center';
  c.lineJoin = 'round';
  c.lineWidth = w;
  c.strokeStyle = s;
  c.strokeText(str, x, y, size>=80?850:2000);
  c.fillStyle = f;
  c.fillText(str, x, y, size>=80?850:2000)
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

function basket(x, y, emblem = true) {
  at(x, y, 1, () => {
    oval(0, 30, 59, 7, '#934b303d'); path('M-48 -16 L-38 22 Q0 35 38 22 L48 -16Z', grad(-16, 29, '#ffdd73', '#dd7620', '#9c4216'), '#743212', 4)
    for(let i = -3; i <= 3; i++)path('M' + i*12 + ' -13 l' + (-i*1.8) + ' 36', 'transparent', '#914210', 3)
    for(let j = 0; j < 3; j++)at(0, j*11-7, 1, () => path('M-41 0 Q0 11 41 0', 'transparent', '#ffba44', 5))
    oval(0, -15, 51, 12, '#713010', '#813208', 6); oval(0, -15, 51, 12, '#58211b', '#ffbd3f', 5); if(emblem)at(0, 9, .55, () => sprite(0))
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
function renderAccount(){
  const google=profile?.google && cloudUser && profile.id==='google-'+cloudUser.uid
  accountButton.classList.toggle('googleAvatar',!!google)
  const label=google?(words[15]):(words[16])
  accountButton.setAttribute('aria-label',label)
  accountButton.title=label
  accountLabel.textContent=profile?.name || (words[16])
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
  if(friendIntent)queueMicrotask(()=>{if(identityActive(p))onlineMenu()})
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
// Google sign-in and private top five. Local profiles remain independent.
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
  if(profile){
    dialog('info',(words[15]),("<b id=\"profileTitle\"></b><br>"+words[48]+" ")+(best[0]?.[0] || 0)+(" 🪙<br>"+words[51]),
      [(words[19]),googleMenu],[(words[49]),()=>$('#records').onclick()], [(words[33]),()=>switchProfile(null)],home)
    $('#profileTitle').textContent=profile.name
    return
  }
  dialog('info',(words[16]),(words[52]+"<br>"+words[53]),
    [(words[19]),googleMenu],[(words[54]),()=>profileForm(false)],[(words[55]),()=>profileForm(true)],home)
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
        if($('#inviteSender') || $('#waitingNick') || $('#joinCode') || $('#googleDetails') || $('#cloudStatus') || $('#identityField') || $('#identityLoading'))show('menu')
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
  if(best.length || profile){
    dialog('info',(words[59]),(words[60]),
      [(words[61]),()=>loginCoins(true)],[(words[62]),()=>loginCoins(false)],home)
  }else loginCoins(false)
}
async function loginCoins(copy){
  if(pendingGoogle)return
  pendingGoogle=true
  const {a,auth}=cloudAPI
  const local=copy?{name:profile?.name,best:[...best],ages:{...ages}}:null
  try{
    const provider=new a.GoogleAuthProvider()
    provider.setCustomParameters({prompt:'select_account'})
    const result=auth.currentUser || (await a.signInWithPopup(auth,provider)).user
    cloudUser=result
    if(mode==='info')useCoins(result,local)
  }catch(err){
    if(mode==='info')dialog('info',(words[63]),err.code==='auth/popup-blocked'?(words[64]):(words[65]), [(words[32]),()=>loginCoins(copy)],home)
  }finally{pendingGoogle=false}
}
async function logoutCoins(){
  try{await cloudAPI.a.signOut(cloudAPI.auth);cloudUser=null;if(mode==='info')switchProfile(null)}catch{cloudMessage((words[66]))}
}
function useCoins(user,local){
  if(profile?.google)return
  switchProfile({name:local?.name||(words[67]),id:'google-'+user.uid,google:true})
  if(local){
    best=uniqueRecords([...best,...local.best]); ages={...local.ages,...ages};storeRecords()
  }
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
  return {name,best:rows,ages:history}
}
let syncSeq=0
async function syncCoins(refresh=false){
  if(!profile?.google||!cloudAPI||!cloudUser||profile.id!=='google-'+cloudUser.uid)return
  const seq=++syncSeq, active=profile, {d,db}=cloudAPI
  const record=d.ref(db,'players/'+cloudUser.uid)
  const local={name:profile.name,best:[...best],ages:{...ages}}
  cloudMessage((words[68]))
  try{
    const result=await d.runTransaction(record,value=>JSON.stringify(combineCoins(value,local)),{applyLocally:false})
    if(seq!==syncSeq||active!==profile)return
    const merged=combineCoins(result.snapshot.val(),local)
    best=merged.best; ages=merged.ages; profile.name=profile.identity?.nick || merged.name
    renderAccount()
    storeRecords()
    cloudMessage((words[69]))
    if(refresh && mode==='info' && $('#cloudStatus'))accountMenu()
  }catch{if(active===profile)cloudMessage((words[70]))}
}
window.addEventListener('online',()=>syncCoins())
window.addEventListener('focus',()=>{if(mode==='menu'&&profile?.google)syncCoins()})
accountButton.onclick = accountMenu
function profileForm(create) {
  dialog('info',create?(words[55]):(words[71]),
    ("<span class=\"accountForm\"><label>"+words[23]+"<input id=\"playerName\" maxlength=\"16\" autocomplete=\"off\" placeholder=\""+words[256]+"\"></label>")+
    ("<label>"+words[72]+"<input id=\"playerPin\" type=\"password\" inputmode=\"numeric\" maxlength=\"8\" autocomplete=\"off\" placeholder=\""+words[257]+"\"></label></span>")+
    ("<span id=\"accountNotice\" role=\"status\">"+words[73]+"</span>"),
    [create?(words[74]):(words[71]),()=>authenticate(create)], [(words[42]),accountMenu],home)
  $('#playerPin').onkeydown = e=>{
    if(e.key==='Enter'&&!e.repeat)authenticate(create)
  }
  $('#playerName').onkeydown = e=>{if(e.key==='Enter')$('#playerPin').focus()}
}
async function pinHash(pin,salt) {
  const key = await crypto.subtle.importKey('raw',new TextEncoder().encode(pin),'PBKDF2',false,['deriveBits'])
  const bits = await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',iterations:600000,salt:new Uint8Array(salt)},key,256)
  return Array.from(new Uint8Array(bits)).join('-')
}
async function authenticate(create) {
  const notice = $('#accountNotice'), button = $('#actions').firstElementChild
  if(button.disabled)return
  const name = $('#playerName').value.trim().normalize('NFC')
  const pin = $('#playerPin').value
  if (name.length<2||name.length>16) {notice.textContent=(words[75]);return}
  if(!/^[0-9]{4,8}$/.test(pin)){notice.textContent=(words[76]);return}
  const key='coinsProfile:v1:'+name.toLowerCase()
  button.disabled=true
  notice.textContent=(words[77])
  try {
    const existing=JSON.parse(localStorage.getItem(key)||'null')
    if(create&&existing){notice.textContent=(words[78]);return}
    if(!create&&!existing){notice.textContent=(words[79]);return}
    const salt=existing?.salt || Array.from(crypto.getRandomValues(new Uint8Array(16)))
    const hash=await pinHash(pin,salt)
    if(!notice.isConnected || mode!=='info')return
    if(existing&&hash!==existing.hash){notice.textContent=(words[80]);return}
    const entry=existing || {name,id:salt.join('-'),hash,salt}
    if(create) localStorage.setItem(key,JSON.stringify(entry))
    $('#playerPin').value=''
    switchProfile({name:entry.name,id:entry.id})
    $('#modal p').replaceChildren()
  }catch {notice.textContent=(words[81])}
  finally {button.disabled=false}
}
function loadRecords() {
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
  if(m==='menu')queueMicrotask(checkInbox)
}

function dialog(m, h, p, ...buttons) {
  show(m);
  $('h2').textContent = h;
  $('p').innerHTML = p;
  $('#actions').replaceChildren();
  if(h===words[17] && !p.includes('identityLoading'))buttons.unshift(['🌐 '+words[247],chooseLanguage])
  buttons.forEach(([name, fn], i) => {
    let b = document.createElement('button'); b.textContent = name; b.onclick = fn; if(!i || fn === setMinutes)b.className = 'play'; $('#actions').append(b)
  })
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
  const pinField = $('#playerPin')
  if(pinField) pinField.value = ''
  if(room) leaveRoom()
  if (mode === 'pause' && !dual) saveSoloScore()
  show('menu')
}

let home = [(words[82]), returnToMenu], again = [(words[83]), start]
$('#records').onclick = () => dialog('info', (words[84]), table(), home)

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
  drops.map(([k, chance, tier, color, name, effect]) => '<tr><td>' + name + '</td><td style="color:' + color + '">● ' + tier + '</td><td>' + String(chance).replace('.', ',') + '%</td><td>' + effect + '</td></tr>').join('') +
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
  if(profile?.identity)$('#nick1').value=profile.identity.nick
  if (!window.matchMedia?.('(any-pointer: coarse)').matches) $('#nick1').focus()
}

function safeName(i) {
  return names[i].replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

function results() {
  return players.map((player,i)=>'<span class="playerDot" style="background:'+colors[i]+'"></span> '+safeName(i)+' — '+player.score+' 🪙').join('<br>')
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
    const markup = '<b>' + safeName(player.side) + '</b>🪙 ' + player.score +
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
  if(room) {
    room.phase='done'
    if(room.host)syncRoom(true)
  }
  const duration = (words[189]+" ") + clockText(Math.floor(elapsed)) + '<br>'
  const [first, second] = players
  if (dual) {
    const winner = first.score > second.score ? names[0] : names[1]
    const title = first.score === second.score ? (words[190]) : '🏆 ' + winner + '!'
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
  for(let [str, y, size] of [[(words[197]), 152, 102], [(words[198]), 242, 83]]) {
    label(str, 500, y + 9, size, '#10366c', '#10366c', 17);
    label(str, 500, y, size, 'white', '#125092', 15);
    label(str, 500, y, size, grad(y-size*.74, y, '#fffba8', '#ffdb24', '#ff8e09'), '#fffde5', 5)
  }
  at(500, 516, 1.38, () => {
    basket(0, 0, false)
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
      basket(0,0,false)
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
      if(dual){
        oval(0,7,17,15,color,'white',2)
        label(String(i+1),0,14,20,inkFor(color),color,1)
      }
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
let stopInbox,stopClock,clockOffset=0,incoming=[],promptToken='',promptTimer,friendIntent=false
const serverTime=()=>Date.now()+clockOffset
function clearInbox(){
  stopInbox?.();stopClock?.();stopInbox=stopClock=null
  incoming=[];clearTimeout(promptTimer);promptToken='';nickBadge.replaceChildren()
}
function listenForFriends(p){
  clearInbox()
  const nick=p.identity.nick
  const badge=document.createElement('b');badge.textContent='@'+nick;nickBadge.append(badge)
  const {d,db}=cloudAPI
  stopClock=d.onValue(d.ref(db,'.info/serverTimeOffset'),s=>{clockOffset=Number(s.val())||0})
  stopInbox=d.onValue(d.ref(db,'challenges/'+nick.toLowerCase()),snapshot=>{
    if(!identityActive(p))return
    incoming=[]
    snapshot.forEach(child=>{
      const v=child.val()
      if(v.at+90000>serverTime())incoming.push({...v,ref:child.ref})
    })
    if(promptToken&&!incoming.some(v=>v.token===promptToken))closePrompt()
    else checkInbox()
  },()=>cloudMessage((words[199])))
}
function closePrompt(){
  clearTimeout(promptTimer);promptToken=''
  if(mode==='info' && $('#inviteSender'))show('menu')
}
function checkInbox(){
  if((mode!=='menu' && !(mode==='info' && $('#joinCode')))||room||promptToken||!profile?.identity)return
  const item=incoming.find(v=>v.at+90000>serverTime())
  if(!item)return
  promptToken=item.token
  const reply=yes=>{
    if(promptToken!==item.token)return
    clearTimeout(promptTimer);promptToken=''
    incoming=incoming.filter(v=>v.token!==item.token)
    if(yes&&item.at+90000>serverTime())connectRoom(item.token,item.nick)
    else {cloudAPI.d.remove(item.ref).catch(()=>{});show('menu')}
  }
  dialog('info',(words[200]),("<b id=\"inviteSender\"></b> "+words[201]+"<br>"+words[202]+"<br>"+words[203]), [(words[204]),()=>reply(true)],[(words[205]),()=>reply(false)])
  $('#inviteSender').textContent='@'+item.nick
  promptTimer=setTimeout(closePrompt,Math.max(0,item.at+90000-serverTime()))
}
function onlineMenu(){
  if(!profile?.google){
    dialog('info',(words[206]),(words[207]), [(words[19]),()=>{friendIntent=true;googleMenu()}],[(words[208]),duoGuide],home)
    return
  }
  if(!profile.identity){friendIntent=true;readIdentity(profile,true);return}
  friendIntent=false
  if(incoming.some(v=>v.at+90000>serverTime()) && mode==='menu'){checkInbox();return}
  dialog('info',(words[206]),(words[209]+" <b id=\"myNick\"></b><br>"+words[210]+"<input id=\"joinCode\" class=\"roomField\" maxlength=\"17\" placeholder=\"@"+words[23]+"\" aria-label=\""+words[254]+"\" autocomplete=\"off\"><span id=\"joinStatus\" role=\"status\"></span>"), [(words[211]),invite],[(words[208]),duoGuide],home)
  const input=$('#joinCode'),me=profile.identity.nick
  $('#myNick').textContent='@'+me
  input.onkeydown=e=>{if(e.key==='Enter'&&!e.repeat&&!e.isComposing){e.stopPropagation();invite()}}
  function invite(){
    const nick=input.value.trim().replace(/^@/,'').normalize('NFC')
    const note=$('#joinStatus')
    if(!/^[а-яА-ЯёЁa-zA-Z0-9_]{2,16}$/.test(nick)){note.textContent=(words[212]);return}
    if(nick.toLowerCase()===me.toLowerCase()){note.textContent=(words[213]);return}
    connectRoom('',nick)
  }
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
    r.number=code || Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('')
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
    if(!r.host)sendRoom({type:'accepted'})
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
  sendRoom({type:'start'})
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
$('#friends').onclick=onlineMenu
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
if(rtlGame)$('#modal').dir='rtl'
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
