const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/debug-cinema-DSfUrukg.js","assets/title-DeO5HfXX.js","assets/save-DGdbUBD6.js","assets/main-22j1a9-9.js"])))=>i.map(i=>d[i]);
const ih="modulepreload",rh=function(n){return"/glebas/"+n},Nc={},cr=function(e,t,i){let r=Promise.resolve();if(t&&t.length>0){let s=function(c){return Promise.all(c.map(u=>Promise.resolve(u).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");r=s(t.map(c=>{if(c=rh(c),c in Nc)return;Nc[c]=!0;const u=c.endsWith(".css"),d=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${d}`))return;const f=document.createElement("link");if(f.rel=u?"stylesheet":ih,u||(f.as="script"),f.crossOrigin="",f.href=c,l&&f.setAttribute("nonce",l),document.head.appendChild(f),u)return new Promise((h,v)=>{f.addEventListener("load",h),f.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${c}`)))})}))}function a(s){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=s,window.dispatchEvent(o),!o.defaultPrevented)throw s}return r.then(s=>{for(const o of s||[])o.status==="rejected"&&a(o.reason);return e().catch(a)})};function cf(n,e){for(const t of n.querySelectorAll("button, img"))t.draggable=!1;for(const t of["contextmenu","dragstart","selectstart"])n.addEventListener(t,i=>i.preventDefault(),{capture:!0,signal:e})}function uf(n,e,t){const i=new Set;function r(){i.size&&(i.clear(),e(!1))}function a(s){i.delete(s.pointerId)&&!i.size&&e(!1)}n.addEventListener("touchstart",s=>{s.cancelable&&s.preventDefault()},{passive:!1,signal:t}),n.addEventListener("pointerdown",s=>{if(s.button!==0)return;s.preventDefault();const o=i.size>0;i.add(s.pointerId);try{n.setPointerCapture(s.pointerId)}catch{}o||e(!0)},{passive:!1,signal:t});for(const s of["pointerup","pointercancel"])window.addEventListener(s,a,{capture:!0,signal:t});n.addEventListener("lostpointercapture",a,{signal:t}),window.addEventListener("blur",r,{signal:t}),window.addEventListener("pagehide",r,{signal:t}),document.addEventListener("visibilitychange",()=>{document.hidden&&r()},{signal:t})}const ah=["Глеб","Лера","Алиса","Аня","Ваня","Вожатая","Лера","Экскурсовод"],sh=ah.slice(0,7).map((n,e)=>({type:"facesets",name:"camp-"+e,src:"demo/camp/portrait-"+e+".png"})),vS="camp room lake field station carriage canyon terminal dressing stage studio sunset".split(" "),_S=["Сосновый мыс","Мансарда № 7","Озеро","Стадион","Сортавала","Вагон № 4","Рускеала","Санкт-Петербург","Гримёрная","Актовый зал","Мастерская","За околицей"],xS=["Капитан Глебас","Гарри Месси","Платформа 9¾","Мороженое не выжило","Звезда подиума","Глиняный Глебас","Карельские воспоминания"],oh=["Первые пять минут","Соседи по мансарде","Капитан Глебас","Футбол на мётлах","Магический экспресс","Мраморная тропа","Звезда подиума","Тихая вода","Волшебная ботаника","Последний вечер","Обратный билет","До встречи"];function Ct(n,e,t,i,r=[],a="walk",s=""){return{ch:n,bg:e,title:t,lines:i,points:r,kind:a,photo:s}}const lh=[Ct(1,0,"Заезд • знакомство","2Слышите? Мы ещё автобуса не видим за поворотом, а уже совсем тихо.|3Это ты на левое ухо слушаешь. В правое мне уже десять минут шуршат пакетом.|0Это карта. Я ищу наш корпус.|1Глеб, ты держишь её лесом вниз. Давайте лучше спросим.",[[117,204,"Ваня","4Седьмой? Я оттуда! Ваня. Давайте помогу с сумками.|3Аня. А это моя сестра Лера. Осторожно с боковым карманом, там печенье.|4Теперь у меня самая ответственная должность в отряде.",4],[276,239,"Вожатая","5Добро пожаловать! В этом году у нас смена по мотивам книг о Гарри Поттере. До отбоя успеете освоить пару заклинаний.|5К воде идём только вместе с вожатыми. У сосны с фонарём собираемся перед выходом. Вот расписание, одно на комнату.|0Одно? Тогда спрячу в самое надёжное место.",5],[203,169,"Указатель","2Налево домики, прямо спуск к пристани, направо столовая. А где у нас тут школа магии?|1Похоже, везде. Смотри, даже на кухне объявление про зелье дня.|0Компот из сухофруктов. Дайте два."]],"walk","Первые пять минут"),Ct(1,0,"Куда делся листок?","1А во сколько сегодня озеро?|0Секундочку. В правом кармане билет. В левом тоже билет. Странно.|1Глеб, мы здесь буквально пять минут.|0Зато я уже знаю, где столовая.",[[303,201,"Столовая","0У окна только меню и чья-то кепка.|2Кепка твоя.|0Уже две находки за день!"],[185,248,"Следы","3Здесь мы ставили рюкзаки. Помнишь, ты доставал карту и ветер дунул?|1Что-то белое полетело в сторону крыльца."],[100,185,"Крыльцо","4Нашёл! Расписание застряло под ступенькой. Тут на обороте место для пожеланий.|1Пишу первое. Пожалуйста, не терять."]]),Ct(1,0,"Найти седьмой домик","4Видите два фонаря? Под левым крыльцо. Мы наверху, под самой крышей.",[[89,182,"Домик № 7","3Считаем ступеньки. Раз, два…|0Семь! Как номер домика.|3Вообще-то четырнадцать. Ты через одну шагаешь."]]),Ct(2,1,"Разобрать вещи","2Пахнет стружкой и немного яблоками. Чур, мне кровать у окна.|1А кто занял тумбочку целиком?",[[37,256,"Рюкзак","0Книги вниз, полотенце сверху. Так. А второй кроссовок?|4Ты им дверь подпёр, пока я нёс сумки."],[189,247,"Слон","1Здесь на ухе бирочка. Семён, хранитель седьмого домика.|0Семён, вот тебе расписание. Храни как зеницу ока.|3Смотри, хоботом прижал."],[335,256,"Подушка","2Подушки полосатые, как тельняшки. Будем спать будто в каюте.|1Только давайте без качки. Меня ещё после автобуса качает."]],"walk","Семён и его комната"),Ct(2,1,"Собраться на пляж","1Я положила в общую сумку крем. Кто за чем идёт?",[[81,258,"Алиса","2Беру фотоаппарат. Хочу поймать момент, когда кто-нибудь первый зайдёт в холодную воду.|0Могу заранее показать выражение лица.",2],[303,258,"Аня","3Собрала полотенца. Ваня, а на озере правда остров в форме кита?|4С нашего берега похож. С другого на картошку.",3],[356,252,"Сумка","1Вода, панамы, запасные носки. Вроде всё.|0И пакет для мокрых вещей! Я даже знаю, где он. Внутри другого пакета."]]),Ct(3,0,"Тропинка к озеру","5Все в сборе? По дорожке мимо домиков и к воде.",[[208,170,"К причалу","4Последние десять метров слышно, как вода лижет сваи. Я по этому звуку дорогу нахожу."]]),Ct(3,2,"Заплыв у берега","5Плаваем только у берега, внутри буйков. Я рядом с причалом.|2Раз, два… Аня уже в воде!|3Я решила не ждать до трёх.",[[128,160,"Буй","0Ноги поначалу не поняли, что уже июль.|1А теперь попробуй меня догнать!"],[248,124,"Волна","2Смотрите, под нами целая стайка!|4Мальки. Если замереть, они опять вернутся."],[205,186,"К берегу","1Я бы сейчас завернулась в два полотенца и просто сидела на солнышке.|0А если сидеть, но с видом на весь берег?"]],"swim","Первый заплыв"),Ct(3,2,"Капитан Глебас","0Лер, прокатить тебя? Я уже спросил у вожатой.|5Жилеты застегните. Гребите сразу двумя вёслами и держитесь внутри буйков.|1Мы куда вообще плывём?|0Осматриваем местность на 360 градусов.|2Вы уже третий круг нарезаете!|1Смотри на звёздочки. Соберём все и назад к причалу.",[],"boat"),Ct(3,2,"Посреди озера","1Давай минутку не грести. Слышишь, с того берега кукушка?|0И с нашего ей отвечают.|1Это Ваня. Я видела, как он сложил руки рупором.|0Тогда посидим, пока не надоест. Ему.",[],"drift","Там, где тихо"),Ct(4,0,"Сбор у сосны","5На стадионе сегодня нужен инвентарь из кладовой. Угадайте какой.|4Мячи?|5И пять мётел.",[[283,204,"На поле","3Я в защите. Алиса, следи за правым краем.|2Это там, где растёт черника? Отлично."]]),Ct(4,3,"Футбол на мётлах","0Я разработал тактику.|3Это просто футбол с мётлами.|0Именно поэтому никто не ожидает моей тактики.|5Играем по земле. Бьём метлой в правые ворота. Ближе к мячу и жмите действие!|4А если ничья?|5Значит, поле подметут обе команды.",[],"football","Кубок чистого поля"),Ct(5,1,"Утро • билет и вещи","3У кого будильник ещё на пять утра?|4Это не будильник. За окном так поёт какая-то очень целеустремлённая птица.",[[185,248,"Билеты","1Семён, ты лучший. Даже уголки не помял.|0Мы тебе привезём что-нибудь из Карелии.|3Глеб, мы уже в Карелии."],[326,257,"Толстовка","1Повяжу на плечи. У скал бывает прохладно.|2И возьми резинку для волос. Вчера на всех фото у меня вместо лица чёлка."]]),Ct(5,4,"На станции","4Слышите гудок? Сейчас из-за поворота покажется нос.|2Я думала, такие паровозы только в музее. А этот дышит!",[],"steam"),Ct(5,4,"Посадка","5Проверяем билеты. Четвёртый вагон. Пересчитайте соседей на всякий случай.",[[80,239,"Проводник","7Ваши места слева. Чемоданы под скамью, а волшебные палочки держите при себе.|0А если пока нет палочки?|7Поищите хорошенько.",5],[306,227,"Вагон 4","1Кто у окна?|3Давай до первой остановки я, а потом поменяемся."]]),Ct(5,5,"Стук колёс","4Когда поезд трогается, смотри на соседний. Сначала кажется, что он поехал назад.|1А сосны совсем близко. Кажется, протянешь руку и сорвёшь шишку.|2Смотрите, записка под салфеткой. «Вагон потерянных вещей».",[],"ride","Магический экспресс"),Ct(5,5,"Волшебные находки","2Четыре пропажи. В письме есть подсказка. Осталось понять, где само письмо.",[[54,104,"Письмо","3«Ищите ту, что не спит по ночам».|0Вожатая?|1Кажется, речь о сове."],[308,59,"Сова","4Деревянная! У неё одно крыло на пружинке.|0Это чтобы махать вслед на станциях."],[238,182,"Палочка","1На ней написано «Собственность буфета».|2Глеб, это очень волшебная палочка для размешивания чая."],[127,218,"Лягушка","0Вот почему она не прыгала. Шоколадная!|3Быстро на блюдце. Ещё пара минут и она станет горячим шоколадом."]],"find"),Ct(5,6,"Прибытие в Рускеалу","7До смотровой идём вместе. На мостках держимся внутри ограждения.|2Можно я пойду последней? Хочу снять, как все по очереди видят воду.",[],"view"),Ct(6,6,"Четыре кадра","1Договоримся, каждый выбирает по одному виду. А на последнем будем все.|0Тогда ставим таймер. Я в прошлый раз не успел добежать.",[[48,260,"Каньон","3Вода как будто подсвечена со дна. А над камнями совсем прозрачная.|1Я бы назвала этот цвет «глубоко и холодно»."],[151,257,"Мостик","4Здесь каждая доска по-своему звучит.|0Можно пройти туда и обратно, получится припев."],[248,265,"Лес","2Сверху ели похожи на маленькие кисточки. А в отражении целый второй лес.|1Сними так, чтобы было непонятно, где верх."],[332,259,"Все вместе","0Таймер на десять секунд. Никто не моргает!|3А можно хоть первые девять?|2Поздно. Зато все смеются."]],"photo"),Ct(6,6,"Киоск у выхода","4Кажется, мы трижды обошли стенд с картинками.|0Нельзя торопиться. Сначала надо выбрать основу, потом два вкуса и что-нибудь сверху.",[],"ice","Два шарика"),Ct(7,8,"За кулисами","1Мы вернулись полчаса назад, а у меня уже выход. Где мой красно-синий костюм?|2На вешалке у зеркала. Я подшила рукава, теперь можно спокойно поднимать руки.",[[59,211,"Алиса","2Давай пройдёмся до зеркала. На последнем шаге развернись к залу.|1А если забуду?|2Я буду в первом ряду и повернусь вместе с тобой.",2],[321,203,"Аня","3Заколки на месте. Не смотри на лампы, смотри на нас.|1Как я вас найду в темноте?|3Поверь, Глеба ты увидишь.",3]]),Ct(7,8,"Последний штрих","6К звёздам на куртке что-нибудь блестящее или поярче?",[],"accessory"),Ct(7,9,"Звезда подиума","5Молодой человек, выступление ещё не началось.|0Я уже определился.|4Опусти немножко, за твоей десяткой я сцену не вижу.|6На светлой отметке — поза. Раз, два…",[],"runway","Звезда подиума"),Ct(8,2,"Вечер на песке","2Здесь вечером совсем другой берег. Даже песок теперь розовый.|3Давайте найдём плоские камешки. Научимся пускать блинчики.",[[58,254,"Камни","4Покажи ладонь. Видишь, который тонкий? Его держи за самый край.|0У меня два прыжка! Если считать последний вниз."],[151,235,"Алиса","2Я пересмотрела фото с показа. На каждом Глеб держит табличку. На одном даже вверх ногами.|1Хорошо, что там не шестёрка.",2],[306,267,"Ваня","4А вы тоже иногда закрываете глаза, чтобы запомнить, как здесь звучит?|1Давай запишем минутку. Только не разговаривайте.|0…А уже можно?|3Теперь у нас есть запись голоса Глеба.",4]]),Ct(8,2,"Блинчики на воде","4Держи камень плоско. Попробуй попасть в светлую полоску, тогда он отскочит от воды несколько раз.|3По три броска. Считаем каждый круг на воде!|0Тогда давайте договоримся. Если от моей кепки тоже пойдут круги, мы их не считаем.",[],"stones","Считаем круги"),Ct(9,0,"К мастерской","5Урок ботаники сегодня в домике у сосен. Фартуки выдадим на месте.",[[98,191,"Мастерская","3А зачем на ботанике фартук?|5Потому что посадим то, что сами слепим."]]),Ct(9,10,"Создай мандрагору","5Разомните глину ладонями. Начнём с туловища. К каждому шву добавьте каплю воды.|2У моей вместо рук будут тоненькие веточки.|4А моя уже сидит. Немного набок, правда.|3Я слепила две маленькие, чтобы им не было скучно.",[],"clay","Глиняный Глебас"),Ct(10,11,"Длинная дорога","1Обратно можно через двор. А можно вокруг поля.|0Давай вокруг. Ужин ещё нескоро.|1Я знала, что ты так скажешь. Я уже взяла кофту.",[[105,227,"Полевые цветы","2У меня на первом кадре эти же цветы, только совсем закрытые. Тогда мы ещё не знали Ваню.|4Я знал про вас одно. У вас было печенье.",4],[199,176,"Поворот","3Видите крышу? Отсюда домик как игрушечный. И не скажешь, что туда влезло столько людей.|1И один очень большой слон.",3],[286,251,"Огонёк","0Знаешь, какой день мне больше всего понравился?|1Когда мы плыли кругами?|0Когда перестали грести. Я тогда впервые забыл посмотреть, который час.",1]],"walk","Длинная дорога"),Ct(10,11,"Прощальный костёр","5Передаём шишку по кругу. Каждый говорит, что увозит с собой.|2Пятьсот снимков. Но напечатаю тот, где все смазаны.|3Голос кукушки на телефоне.|4Между прочим, я репетировал.|1Я увезу этот свет. Он тут в десять вечера, как дома в шесть.|0А я знаю, что оставлю. Расписание. Пусть в следующую смену его тоже кто-нибудь найдёт.",[],"fire"),Ct(11,1,"Проверить комнату","3Под кроватями пусто. На полках тоже. Почему тогда сумка не застёгивается?",[[35,258,"Кроссовки","0Теперь оба здесь. Дверь, прости, побудь сама."],[188,248,"Семён","1Оставлю записку под лапой. «Если в первый вечер скучаешь по дому, обними Семёна».|2Добавь, что к утру он занимает всю подушку."],[330,256,"Горшок","0Заверну в полотенце, чтобы не стукался.|3А дырочку для воздуха?|0Он же из глины… Ладно, оставлю."]]),Ct(11,0,"Последний взгляд","4Все на месте? Раз, два, три, четыре…|2Ты себя посчитай.|4Пять. Вот теперь можно ехать.",[],"view"),Ct(11,5,"Лес за окном","1Если смотреть назад, между соснами ещё видно озеро.|0Уже поле.|1А вот теперь можно и поспать. Разбуди, когда появятся первые дома.",[],"home"),Ct(12,7,"Санкт-Петербург","3Слышите? Объявляют наш поезд. Как странно, что теперь это прибытие.|4Давайте сразу договоримся, кто кому отправляет фотографии.",[[91,237,"Ваня","4Я создал беседу. Назвал «Седьмой домик».|0Семёна добавил?|4Пока поставил на аватарку.",4],[262,257,"Алиса","2Тебе на память. Снимок ещё с озера. Видишь маленькую точку на берегу?|1Ты?|2Моя кепка. А я бегу за ней за краем кадра.",2]]),Ct(12,7,"До встречи","3Вон наши! Я подержу дверь, пока вы с чемоданами.|1Ну что, в следующий раз опять поедем?|0Конечно. Только мандрагору дома оставлю.",[],"bye","До встречи"),Ct(12,7,"Воспоминания","",[],"credits")],ff=lh.map((n,e)=>({id:"camp-"+e,group:n.ch+" · "+oh[n.ch-1],label:n.title,step:e})),yS={0:[[95,184,"Домик","",void 0],[199,170,"Озеро",""],[298,202,"Поле",""],[151,257,"Мастерская",""],[250,256,"Луг",""]],1:[[92,258,"Аня","3В детстве мы с Лерой строили дома из диванных подушек. Крыша всегда падала первой.|0Тут крыша крепкая. Что строим?|3Нужен секретный штаб. Сюда будем складывать то, что хочется забрать с собой. Только без жуков.",3],[189,248,"Семён","0Семён, если ты заколдованный волшебник, моргни два раза.|1У него пуговицы вместо глаз.|0Очень сильное заклинание."],[292,257,"Чей блокнот?","2Ой, ты нашёл! Я сюда записываю слова, которые потом напомнят мне целый день.|0И какое сегодня?|2«Шорох». Ты всю дорогу шелестел картой, потом сосны, теперь вот эти бумажки под крышей.",2]],2:[[52,255,"Причал","1У меня в детстве был кораблик из ореховой скорлупы. Мачта из зубочистки, парус из листочка.|0Куда доплыл?|1До другой стороны ванны. Между прочим, без единого поворота на месте."],[149,233,"Стрекоза","2Не шевелись. На кепку села стрекоза. У неё крылья точно такие, как окна у нас на лестнице.|0Тяжёлая?|2Тебе виднее.|0Я теперь за неё переживаю. Вдруг я чихну?",2],[328,264,"Эхо","4Я вчера крикнул «ау» и в ответ услышал «тише». Думал, тут какое-то особенное эхо.|3Это я на том берегу книжку читала.",4]],3:[[80,169,"Левая штанга","4Посмотри на сетку. Квадратик внизу я сам починил. Дед показал, как вязать такой узел.|0Держит?|4Вчера я на него сел. Меня держит.",4],[191,156,"Центр","0У нас в школе здесь всегда была лужа. И если мяч в ней останавливался, обе команды одновременно просили замену.|1На кого?|0На человека в сапогах."],[312,189,"Болельщики","3Пробуем кричалку. Я начинаю, а ты придумываешь рифму. «На траве блестит роса…»|0«Вратарь увидел комара!»|3Ладно. Давай ты будешь хлопать.",3]],10:[[65,252,"Глина","5Потрогай вот этот кусочек. Как думаешь, почему он весь в отпечатках?|0Его пытались размять?|5Каждый оставил по одному пальцу. После смены будет общая табличка на дверь.",5],[188,227,"Кисточки","1Я каждый раз беру самую тоненькую, а рисую в итоге мизинцем.|0Можно сделать маленькие звёзды обратной стороной.|1Кисточки?|0А ты чем собиралась?"],[313,262,"Черепки","2Это не мусор, я собираю мозаику. Из этого синего будет озеро, из зелёных лес.|0А коричневый?|2Твоя кепка. Она у меня в кадр попала на всех пейзажах.",2]],11:[[110,214,"Колокольчики","3Вон тот белый цветок похож на крохотный абажур. Представь, каково тут ночью, если ты размером с муравья.|0Можно целую улицу осветить.",3],[190,263,"Следы шин","0Вот эти две полоски идут до самого поворота. А между ними тропинка.|1Это кто-то идёт за машиной?|0Может, собака. Смотри, отпечатки лап."],[308,234,"Дальний дом","4Раньше я думал, что это уже соседняя деревня. И однажды пошёл туда с вожатыми.|1И что там?|4Угадайте, откуда у нас каждое утро тёплые булочки.",4]]},MS=[1,2,3,10,11],df=["gleb","lera","marat","dyoma","polina","denis","tatyana","svetlana","yura"],ch=df.map(n=>"summer-"+n),nl="demo/turkey/family/",hf=df.flatMap((n,e)=>{const t=ch[e];return[{type:"characters",name:t,src:nl+n+".png",meta:{columns:6}},{type:"facesets",name:t,src:nl+n+"-face.png"}]});hf.push({type:"facesets",name:"summer-lera-night",src:nl+"lera-night-face.png"});function uh(n){let e=n>>>0;return function(){e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const zs="0123456789BCDFGHJKMNPQRSTVWXYZ",Is=9,fh=n=>{const e=globalThis.crypto;if(!e?.getRandomValues)throw new Error("room-code: no crypto.getRandomValues available");return e.getRandomValues(new Uint8Array(n))},dh=256-256%zs.length;function SS(n=fh){let e="";for(;e.length<Is;)for(const t of n(Is))if(!(t>=dh)&&(e+=zs[t%zs.length],e.length===Is))break;return e}function pf(n){if(n.length!==Is)return!1;for(const e of n)if(!zs.includes(e))return!1;return!0}function bS(n){const e=n.toUpperCase().replace(/[\s\-.]/g,"").replace(/O/g,"0").replace(/[IL]/g,"1");return pf(e)?e:null}function ES(n){return`${n.slice(0,3)}-${n.slice(3,6)}-${n.slice(6,9)}`}const TS=1,hh=4*1024*1024,il=24,ph=200,mh=120,gh=32,vh=64,_h=200,rl=4,sc=8,xh=4,wS=["top","middle","bottom"],AS=["window","dim","transparent"],yt=n=>({ok:!1,error:n}),Pa=n=>typeof n=="object"&&n!==null&&!Array.isArray(n),rn=n=>typeof n=="number"&&Number.isInteger(n)&&n>=0,na=(n,e)=>typeof n=="string"&&n.length>0&&n.length<=e&&!/[\u0000-\u001f\u007f]/.test(n),Uc=n=>typeof n=="string"&&/^[A-Za-z0-9_-]{16,128}$/.test(n),yh=(n,e,t)=>typeof n=="string"&&n.length>=e&&n.length<=t&&/^[A-Za-z0-9_-]+$/.test(n),Mh=n=>n==="item"||n==="weapon"||n==="armor";function Sh(n){if(!Pa(n))return"directive must be an object";switch(n.kind){case"message":return typeof n.text!="string"?"message: bad text":n.pos!==void 0&&n.pos!=="top"&&n.pos!=="middle"&&n.pos!=="bottom"?"message: bad pos":n.background!==void 0&&n.background!=="window"&&n.background!=="dim"&&n.background!=="transparent"?"message: bad background":null;case"choices":if(!Array.isArray(n.options)||n.options.length===0)return"choices: bad options";for(const e of n.options)if(typeof e!="string")return"choices: bad option";return null;case"numberInput":return rn(n.digits)&&n.digits>0?null:"numberInput: bad digits";case"nameInput":return rn(n.maxLen)&&n.maxLen>0?null:"nameInput: bad maxLen";case"shop":{if(!Array.isArray(n.goods))return"shop: goods must be an array";for(const e of n.goods)if(!Pa(e)||!Mh(e.itemType)||!rn(e.id)||!rn(e.price))return"shop: bad good";return null}case"selectItem":return n.itemType!==void 0&&!rn(n.itemType)?"selectItem: bad itemType":null;case"scrollText":return typeof n.text!="string"?"scrollText: bad text":n.speed!==void 0&&(typeof n.speed!="number"||!Number.isFinite(n.speed))?"scrollText: bad speed":n.noFast!==void 0&&typeof n.noFast!="boolean"?"scrollText: bad noFast":null;case"battleJoin":return rn(n.troopId)?na(n.from,il)?null:"battleJoin: bad from":"battleJoin: bad troopId";case"battleCmd":{if(!rn(n.round))return"battleCmd: bad round";if(typeof n.canEscape!="boolean")return"battleCmd: bad canEscape";if(!Array.isArray(n.yours)||n.yours.length>sc)return"battleCmd: bad yours";for(const e of n.yours){if(!Pa(e)||!rn(e.idx)||typeof e.name!="string")return"battleCmd: bad ally";if(typeof e.hp!="number"||typeof e.mhp!="number")return"battleCmd: bad ally hp";if(typeof e.mp!="number"||typeof e.mmp!="number")return"battleCmd: bad ally mp";if(!Array.isArray(e.states)||!Array.isArray(e.skills))return"battleCmd: bad ally lists";if(typeof e.canAct!="boolean")return"battleCmd: bad canAct"}if(!Array.isArray(n.allies))return"battleCmd: bad allies";if(!Array.isArray(n.enemies)||n.enemies.length===0)return"battleCmd: bad enemies";for(const e of n.enemies){if(!Pa(e)||!rn(e.i)||typeof e.name!="string")return"battleCmd: bad enemy";if(typeof e.hp!="number"||typeof e.mhp!="number"||typeof e.alive!="boolean")return"battleCmd: bad enemy state"}return null}default:return"unknown directive kind"}}const bh=["kicked","banned","room-closed","idle","replaced"],Eh=["proto-mismatch","bad-code","room-not-found","room-full","not-in-room","already-in-room","chat-disabled","not-allowed","rate-limited","malformed","auth-failed","internal"],Th=["join","leave","emote","say"];function wh(n,e){if(n.length>e)return yt("message too large");let t;try{t=JSON.parse(n)}catch{return yt("not JSON")}return Pa(t)?typeof t.t!="string"?yt("missing message type"):{ok:!0,msg:t}:yt("root must be an object")}function RS(n){const e=wh(n,hh);if(!e.ok)return e;const t=e.msg;switch(t.t){case"welcome":if(!rn(t.proto))return yt("welcome: bad proto");if(!rn(t.playerId))return yt("welcome: bad playerId");if(typeof t.roomCode!="string"||!pf(t.roomCode))return yt("welcome: bad roomCode");if(!Uc(t.resumeToken))return yt("welcome: bad resumeToken");if(!rn(t.tick))return yt("welcome: bad tick");break;case"snapshot":if(!rn(t.tick))return yt("snapshot: bad tick");if(!("world"in t))return yt("snapshot: missing world");break;case"delta":if(!rn(t.tick))return yt("delta: bad tick");if(t.ack!==void 0&&!rn(t.ack))return yt("delta: bad ack");if(!("changes"in t))return yt("delta: missing changes");break;case"directive":{if(!rn(t.id))return yt("directive: bad id");const i=Sh(t.directive);if(i)return yt(`directive: ${i}`);break}case"presence":if(!rn(t.tick))return yt("presence: bad tick");if(!Th.includes(t.kind))return yt("presence: bad kind");if(!rn(t.playerId))return yt("presence: bad playerId");if(t.kind==="join"&&!na(t.name,il))return yt("presence: join needs name");if(t.kind==="emote"&&!na(t.emote,gh))return yt("presence: emote needs emote");if(t.kind==="say"){const i=t.text!==void 0,r=t.preset!==void 0;if(i===r)return yt("presence: say needs exactly one of text/preset");if(i&&!na(t.text,ph))return yt("presence: bad text");if(r&&!rn(t.preset))return yt("presence: bad preset")}break;case"kick":if(!bh.includes(t.code))return yt("kick: bad code");break;case"error":if(!Eh.includes(t.code))return yt("error: bad code");if(t.fatal!==void 0&&typeof t.fatal!="boolean")return yt("error: bad fatal");break;case"custom":if(!rn(t.from))return yt("custom: bad from");if(!("data"in t))return yt("custom: missing data");break;case"report":if(!rn(t.from))return yt("report: bad from");if(!rn(t.target))return yt("report: bad target");if(t.name!==void 0&&!na(t.name,il))return yt("report: bad name");if(t.reason!==void 0&&!na(t.reason,mh))return yt("report: bad reason");break;case"challenge":if(!yh(t.nonce,16,128))return yt("challenge: bad nonce");break;case"handoff":if(!rn(t.mapId))return yt("handoff: bad mapId");if(!Uc(t.token))return yt("handoff: bad token");if(t.url!==void 0&&!(typeof t.url=="string"&&t.url.length>=6&&t.url.length<=512))return yt("handoff: bad url");break;default:return yt(`unknown server message type "${t.t}"`)}return{ok:!0,msg:t}}function Ah(n,e){return new Promise(t=>n.tickTimers.push({left:Math.max(1,e|0),resolve:t}))}function CS(n,e,t){const i=Math.max(1,e|0);return new Promise(r=>n.tickTimers.push({left:i,total:i,step:t,resolve:r}))}function PS(n){const e=n.tickTimers;n.tickTimers=[];for(const t of e)t.resolve()}function IS(n){if(!n.tickTimers.length)return;const e=n.tickTimers;n.tickTimers=[];const t=[];for(const i of e)i.left--,i.step&&i.step((i.total-i.left)/i.total),i.left<=0?t.push(i):n.tickTimers.push(i);t.forEach(i=>i.resolve())}const oc=0;function Rh(){return{nextId:1,pending:new Map,send:null,localEcho:!1,dropped:0}}function Ch(n,e){return e&&e.playerId!=null?[e.playerId]:[oc]}function Ph(n){const e=[n.roster?n.roster.local:oc];if(n.roster)for(const t of n.roster.players.keys())e.push(t);return e}function Ih(n,e){for(const t of e)n.blocking.add(t)}function mf(n,e){for(const t of e)n.blocking.delete(t)}function gf(n){switch(n.kind){case"message":return{kind:"message",done:!0};case"choices":return n.cancelable?{kind:"choices",canceled:!0}:{kind:"choices",choice:0};case"numberInput":return{kind:"numberInput",value:n.initial??0};case"nameInput":return{kind:"nameInput",value:n.initial??""};case"shop":return{kind:"shop",transactions:[]};case"selectItem":return{kind:"selectItem",id:0};case"scrollText":return{kind:"scrollText",done:!0};case"battleJoin":return{kind:"battleJoin",party:[]};case"battleCmd":return{kind:"battleCmd",cmds:[]}}}function ho(n,e,t){return $s(n,e,t,0)}function $s(n,e,t,i){const r=n.directives;if(!r.send)return Promise.resolve(gf(t));const a=r.nextId++,s=new Promise(o=>{r.pending.set(a,{id:a,playerId:e,directive:t,resolve:o}),r.send(e,{t:"directive",id:a,directive:t})});return i>0&&Ah(n,i).then(()=>Lh(n,a)),s}function Lh(n,e){const t=n.directives,i=t.pending.get(e);return i?(t.pending.delete(e),i.resolve(gf(i.directive)),!0):!1}function Dh(n,e){if(!e||typeof e!="object")return"reply: not an object";if(e.kind!==n.kind)return"reply: kind mismatch";switch(n.kind){case"message":return e.done===!0?null:"message: done must be true";case"choices":{const t=e;if(t.canceled===!0)return n.cancelable?null:"choices: not cancelable";const i=t.choice;return typeof i!="number"||!Number.isInteger(i)||i<0||i>=n.options.length?"choices: choice out of range":null}case"numberInput":{const t=e.value;return typeof t!="number"||!Number.isInteger(t)||t<0?"numberInput: bad value":String(t).length>n.digits?"numberInput: too many digits":null}case"nameInput":{const t=e.value;return typeof t!="string"?"nameInput: bad value":t.length>Math.min(n.maxLen,vh)?"nameInput: too long":null}case"shop":{const t=e.transactions;if(!Array.isArray(t))return"shop: bad transactions";if(t.length>_h)return"shop: too many transactions";for(const i of t){if(!i||typeof i!="object")return"shop: bad line";if(i.op!=="buy"&&i.op!=="sell")return"shop: bad op";if(i.itemType!=="item"&&i.itemType!=="weapon"&&i.itemType!=="armor")return"shop: bad itemType";if(!Number.isInteger(i.id)||i.id<0)return"shop: bad id";if(!Number.isInteger(i.count)||i.count<1)return"shop: bad count"}return null}case"selectItem":{const t=e.id;return typeof t!="number"||!Number.isInteger(t)||t<0?"selectItem: bad id":null}case"scrollText":return e.done===!0?null:"scrollText: done must be true";case"battleJoin":{const t=e.party;if(!Array.isArray(t))return"battleJoin: bad party";if(t.length>xh)return"battleJoin: too many battlers";for(const i of t){if(!i||typeof i!="object")return"battleJoin: bad battler";if(!Number.isInteger(i.actorId)||i.actorId<1)return"battleJoin: bad actorId";if(!Number.isInteger(i.level)||i.level<1||i.level>99)return"battleJoin: bad level"}return null}case"battleCmd":{const t=e.cmds;if(!Array.isArray(t))return"battleCmd: bad cmds";if(t.length>Math.min(n.yours.length,sc))return"battleCmd: too many cmds";for(const i of t){if(!i||typeof i!="object")return"battleCmd: bad cmd";if(i.type!=="attack"&&i.type!=="skill"&&i.type!=="item"&&i.type!=="guard"&&i.type!=="escape")return"battleCmd: bad cmd type"}return null}}}function LS(n,e,t,i){const r=n.directives,a=r.pending.get(t);return!a||a.playerId!==e||Dh(a.directive,i)!=null?(r.dropped++,!1):(r.pending.delete(t),a.resolve(i),!0)}function DS(n){async function e(t,i){const r=Ch(n,t);if(r.length===1)return ho(n,r[0],i);const a=await Promise.all(r.map(o=>ho(n,o,i))),s=t&&t.playerId!=null?r.indexOf(t.playerId):0;return a[s<0?0:s]}return{get localEcho(){return n.directives.localEcho},async message(t,i){const{to:r,...a}=i;if(r==="all"){const s=t&&t.playerId!=null?t.playerId:oc;for(const o of Ph(n))o!==s&&ho(n,o,{kind:"message",...a})}await e(t,{kind:"message",...a})},async choices(t,i){const r=await e(t,{kind:"choices",...i});return r.kind==="choices"&&"choice"in r?r.choice:-1},async numberInput(t,i){const r=await e(t,{kind:"numberInput",...i});return r.kind==="numberInput"?r.value:i.initial??0},async nameInput(t,i){const r=await e(t,{kind:"nameInput",...i});return r.kind==="nameInput"?r.value:i.initial??""},async shop(t,i){const r=await e(t,{kind:"shop",...i});return r.kind==="shop"?r.transactions:[]},async selectItem(t,i){const r=await e(t,{kind:"selectItem",...i});return r.kind==="selectItem"?r.id:0},async scrollText(t,i){await e(t,{kind:"scrollText",...i})}}}const Nh=1800,Uh=8;function Fh(){return{nextId:1,parties:new Map,byPid:new Map,invites:new Map,dirty:!1}}function ir(n,e){const t=n.party.byPid.get(e);return t==null?null:n.party.parties.get(t)??null}function al(n,e){if(e===n.roster.local){const i=n.g,r=i&&i.player;return r?{mapId:i.mapId,x:r.x,y:r.y}:null}const t=n.roster.players.get(e);return t?{mapId:t.mapId,x:t.x,y:t.y}:null}function ns(n,e){return e===n.roster.local||n.roster.players.has(e)}async function NS(n,e,t,i){const r=n.party;if(e===t||!ns(n,t)||!ns(n,e)||r.invites.has(e)||r.byPid.has(t))return"invalid";const a=ir(n,e);if(a&&a.members.length>=rl)return"invalid";r.invites.set(e,{to:t});const s=await $s(n,t,{kind:"choices",prompt:i+" wants to team up! Join their party?",options:["Join!","Not now"],cancelable:!0},Nh);if(r.invites.delete(e),!(s.kind==="choices"&&"choice"in s&&s.choice===0)||r.byPid.has(t)||!ns(n,t)||!ns(n,e))return"declined";const l=ir(n,e);return l&&l.members.length>=rl?"declined":(Oh(n,e,t),"accepted")}function Oh(n,e,t){const i=n.party;let r=ir(n,e);r||(r={id:i.nextId++,leader:e,members:[e]},i.parties.set(r.id,r),i.byPid.set(e,r.id)),r.members.push(t),i.byPid.set(t,r.id),i.dirty=!0}function US(n,e){const t=n.party,i=ir(n,e);if(!i)return!1;if(i.members=i.members.filter(r=>r!==e),t.byPid.delete(e),i.leader===e&&i.members.length&&(i.leader=i.members[0]),i.members.length<=1){for(const r of i.members)t.byPid.delete(r);t.parties.delete(i.id)}return t.dirty=!0,!0}function Bh(n,e){const t=ir(n,e),i=al(n,e);if(!t||!i)return[e];const r=[e];for(const a of t.members){if(a===e)continue;const s=al(n,a);!s||s.mapId!==i.mapId||Math.max(Math.abs(s.x-i.x),Math.abs(s.y-i.y))>Uh||r.push(a)}return r}function FS(n,e){const t=ir(n,e);if(!t||t.leader!==e)return 0;const i=al(n,e);if(!i)return 0;let r=0;for(const a of t.members){if(a===e)continue;const s=n.roster.players.get(a);s&&(s.mapId=i.mapId,s.x=s.tx=i.x,s.y=s.ty=i.y,s.rx=s.prx=i.x,s.ry=s.pry=i.y,s.moving=!1,r++)}return r}function OS(n){const e=[];for(const t of n.party.parties.values())e.push({id:t.id,leader:t.leader,members:t.members.slice()});return e}function BS(n){const e=n.party.dirty;return n.party.dirty=!1,e}function kS(n,e){const t=n.roster.local,i=ir(n,t),r=new Set(i?i.members.filter(l=>l!==t):[]),a=n.party;a.parties.clear(),a.byPid.clear();for(const l of e||[]){if(!l||!Array.isArray(l.members))continue;const c={id:Number(l.id)||0,leader:Number(l.leader)||0,members:l.members.map(u=>Number(u)||0)};a.parties.set(c.id,c);for(const u of c.members)a.byPid.set(u,c.id);c.id>=a.nextId&&(a.nextId=c.id+1)}const s=ir(n,t),o=s?s.members.filter(l=>l!==t&&!r.has(l)):[];return{joined:!i&&!!s,left:!!i&&!s,newMates:o}}const kh=rl,zh=300,Vh=1800;function Gh(){return{nextId:1,active:null,outbox:[]}}function zS(n,e,t,i){if(n.coopBattle.active)return null;const r=Bh(n,e).slice(0,kh);if(r.length<=1)return null;const a=Math.max(1,Math.floor(sc/r.length)),s={id:n.coopBattle.nextId++,troopId:t,trigger:e,round:0,done:!1,participants:r.map(o=>({pid:o,name:i(o),slots:a,loadout:[],withdrawn:!1}))};return n.coopBattle.active=s,Ih(n,vf(s)),s}function vf(n){return n.participants.filter(e=>e.pid!==n.trigger&&!e.withdrawn).map(e=>e.pid)}function VS(n){return n.participants.filter(e=>!e.withdrawn)}async function GS(n,e,t){await Promise.all(e.participants.filter(i=>i.pid!==e.trigger).map(async i=>{const r=await $s(n,i.pid,{kind:"battleJoin",troopId:e.troopId,from:t||"A friend"},zh),a=r.kind==="battleJoin"?r.party:[];i.loadout=a.slice(0,i.slots)}));for(const i of e.participants)i.pid===e.trigger||i.withdrawn||i.loadout.length||(i.withdrawn=!0,mf(n,[i.pid]))}async function HS(n,e,t){const i=new Map;return await Promise.all(t.map(async r=>{const a=e.participants.find(o=>o.pid===r.pid);if(!a||a.withdrawn){i.set(r.pid,[]);return}const s=await $s(n,r.pid,r.view,Vh);i.set(r.pid,s.kind==="battleCmd"?s.cmds.slice(0,r.view.yours.length):[])})),i}function WS(n,e,t){for(const i of e)i!==n.roster.local&&n.coopBattle.outbox.push({pid:i,ev:t})}function XS(n){if(!n.coopBattle.outbox.length)return Hh;const e=n.coopBattle.outbox;return n.coopBattle.outbox=[],e}const Hh=[];function qS(n,e){e.done=!0,mf(n,vf(e)),n.coopBattle.active===e&&(n.coopBattle.active=null)}const _f=1<<28,xf=1<<29,yf=1<<30,Wh=_f|xf|yf,lc=(1<<28)-1;function hi(n){return(n|0)&lc}function Xh(n){const e=n|0;return{h:(e&_f)!==0,v:(e&xf)!==0,r:(e&yf)!==0}}function qh(n){return((n|0)&Wh)!==0}function Yh(n,e){const t=e/2;let i=1,r=0,a=0,s=1;if(n.r){const c=0*i+1*a,u=0*r+1*s,d=-1*i+0*a,f=-1*r+0*s;i=c,r=u,a=d,s=f}n.h&&(i=-i,r=-r),n.v&&(a=-a,s=-s);const o=t-(i*t+a*t),l=t-(r*t+s*t);return[i,r,a,s,o,l]}const Fa=1,Oa=2,Ba=4,ka=8,Mf=16,Sf=32,bf=64,Ef=128,Kh={interior:[2,4],inner:[2,0],hedge:[2,2],vedge:[0,4],outer:[0,0]},Zh={interior:[1,4],inner:[3,0],hedge:[1,2],vedge:[3,4],outer:[1,0]},$h={interior:[2,3],inner:[2,1],hedge:[2,5],vedge:[0,3],outer:[0,1]},Jh={interior:[1,3],inner:[3,1],hedge:[1,5],vedge:[3,3],outer:[1,1]};function is(n,e,t){return n&&e?t?"interior":"inner":n?"hedge":e?"vedge":"outer"}function Qh(n){const e=!!(n&Fa),t=!!(n&Oa),i=!!(n&Ba),r=!!(n&ka),a=!!(n&Mf),s=!!(n&Sf),o=!!(n&bf),l=!!(n&Ef),c=(u,d)=>({cx:u[d][0],cy:u[d][1]});return[c(Kh,is(r,e,l)),c(Zh,is(t,e,a)),c($h,is(r,i,o)),c(Jh,is(t,i,s))]}function Tf(n){let e=0;return n(0,-1)&&(e|=Fa),n(1,0)&&(e|=Oa),n(0,1)&&(e|=Ba),n(-1,0)&&(e|=ka),e&Fa&&e&Oa&&n(1,-1)&&(e|=Mf),e&Ba&&e&Oa&&n(1,1)&&(e|=Sf),e&Ba&&e&ka&&n(-1,1)&&(e|=bf),e&Fa&&e&ka&&n(-1,-1)&&(e|=Ef),e}function jh(n){let e=0;return n(0,-1)&&(e|=Fa),n(1,0)&&(e|=Oa),n(0,1)&&(e|=Ba),n(-1,0)&&(e|=ka),e}function Fc(n){const e=n(0,-1),t=n(1,0),i=n(0,1),r=n(-1,0),a=n(-1,-1),s=n(1,-1),o=n(1,1),l=n(-1,1);let c=0;return e&&r&&a&&(c|=1),e&&t&&s&&(c|=2),i&&t&&o&&(c|=4),i&&r&&l&&(c|=8),c}function ep(n){const e=n&15;return{tx:e%4,ty:e/4|0}}function Oc(n,e=4){const t=n&15;return{tx:t%e,ty:t/e|0}}function tp(n,e,t=0,i=2){switch(n){case"edge16":return ep(jh(e));case"corner16":return Oc(Fc(e),4);case"a3":return Oc(Fc(e)&3,2);case"a1":case"blob47":case"a4":default:{const r=Qh(Tf(e)),a=n==="a1"?t*i*2:0;return{tx:0,ty:0,corners:[{cx:r[0].cx+a,cy:r[0].cy},{cx:r[1].cx+a,cy:r[1].cy},{cx:r[2].cx+a,cy:r[2].cy},{cx:r[3].cx+a,cy:r[3].cy}]}}}}function wf(n){switch(n){case"edge16":return{cols:4,rows:4};case"corner16":return{cols:4,rows:4};case"a3":return{cols:2,rows:2};case"a4":return{cols:2,rows:3};case"a1":case"blob47":default:return{cols:2,rows:3}}}function np(n,e){if(!n.length)return 0;let t=0;for(const a of n)t+=Math.max(0,a)||0;if(t<=0)return 0;let i=0;const r=Math.max(0,Math.min(1,e))*t;for(let a=0;a<n.length;a++)if(i+=Math.max(0,n[a])||0,r<i)return a;return n.length-1}function ip(n,e,t=0){let i=n*374761393+e*668265263+t*2147483647|0;return i=(i^i>>>13)*1274126177,i=i^i>>>16,(i>>>0)%1e5/1e5}const cc=1e6;function uc(n){return typeof n=="number"&&(n&lc)>=cc}function Af(n){return cc+n}function rp(n){return(n&lc)-cc}function ap(n,e){const t=rp(e),i=n&&n.find(r=>r.id===t);return i?i.pass!==!1:!1}const Ya=new Map;function sp(n){const e=n?Math.max(1,Math.floor(n.frames)||1):1,t=n?Math.max(1,Number(n.fps)||4):0;return{frames:e,fps:t}}function op(n,e,t){const i=[e,...t?.variants||[]],r=i.map((o,l)=>l===0?1:t?.variantWeights?.[l-1]??1),{frames:a,fps:s}=sp(t?.anim);Ya.set(n,{block:e,blocks:i,weights:r,kind:t?.kind,frames:a,fps:s,cache:new Map})}function lp(){Ya.clear()}function cp(n){const e=Ya.get(n);return!e||e.frames<=1||e.fps<=0?null:{frames:e.frames,fps:e.fps}}function up(){for(const n of Ya.values())if(n.frames>1&&n.fps>0)return!0;return!1}function fp(n,e,t,i){return(((n&1023)*32+(e&31))*32+(t&31))*256+(i&255)}function dp(n,e,t,i){const r=n.blocks[e]||n.block,a=wf(n.kind),s=n.kind==="a1"?a.cols*n.frames:a.cols,o=document.createElement("canvas");o.width=i,o.height=i;const l=o.getContext("2d");if(t.corners){const c=r.width/(s*2),u=r.height/(a.rows*2),d=i/2,f=[[0,0],[d,0],[0,d],[d,d]];for(let h=0;h<4;h++){const v=t.corners[h];l.drawImage(r,v.cx*c,v.cy*u,c,u,f[h][0],f[h][1],d,d)}}else{const c=r.width/s,u=r.height/a.rows;l.drawImage(r,t.tx*c,t.ty*u,c,u,0,0,i,i)}return o}function hp(n,e,t,i,r,a){const s=Ya.get(n);if(!s)return null;const o=s.frames>1?i%s.frames:0,l=tp(s.kind,e,o,wf(s.kind).cols),c=s.blocks.length>1?np(s.weights,ip(r,a,n)):0,u=l.corners?Tf(e):l.ty*8+l.tx,d=fp(u,o,c,t|0),f=s.cache.get(d);if(f)return f;const h=dp(s,c,l,t);return s.cache.set(d,h),h}const rr={BUSH:1,LADDER:2,COUNTER:4,DAMAGE:8};function pp(n,e,t){const i=new Map,r=new Map,a=n&&n.tileProps;a&&t.forEach((s,o)=>{const l=s&&s.key!=null&&a[s.key];l&&(l.flag&&i.set(o,Number(l.flag)|0),l.terrain&&r.set(o,Number(l.terrain)|0))});for(const s of e||[]){const o=s&&s.props;if(!o)continue;const l=Af(s.id);o.flag&&i.set(l,Number(o.flag)|0),o.terrainTag&&r.set(l,Number(o.terrainTag)|0)}return{flagById:i,terrainById:r}}function mp(n,e){let t=0,i=!1;if(e.flagById.size||e.terrainById.size)for(const r of n)for(let a=0;a<r.length;a++){const s=r[a];if(!s)continue;const o=hi(s),l=e.flagById.get(o);l&&(t|=l),!i&&e.terrainById.has(o)&&(i=!0)}return{presentFlags:t,terrainPresent:i}}function gp(n,e,t){let i=0;for(const r of n){const a=r[e];a&&(i|=t.flagById.get(hi(a))||0)}return i}function vp(n,e,t){for(const i of n){const r=i[e];if(!r)continue;const a=t.terrainById.get(hi(r));if(a)return a}return 0}function Rf(n,e){return(n%e+e)%e}const Cf=[["empty",!1],["grass",!0],["flowers",!0],["tallgrass",!0],["dirt",!0],["sand",!0],["path",!0],["water",!1],["deepwater",!1],["stonefloor",!0],["woodfloor",!0],["carpet",!0],["cavefloor",!0],["bridge",!0],["stairs",!0],["tree",!1],["pine",!1],["bush",!1],["rock",!1],["fence",!1],["cliff",!1],["wall_brick",!1],["wall_wood",!1],["wall_stone",!1],["roof_red",!1],["roof_blue",!1],["door",!0],["window",!1],["table",!1],["chair",!0],["bed",!1],["shelf",!1],["counter",!1],["pot",!1],["barrel",!1],["cavewall",!1],["lava",!1],["mushroom",!0],["snow",!0],["ice",!0],["swamp",!1],["crystalfloor",!0],["checkered",!0],["brickfloor",!0],["snowtree",!1],["cactus",!1],["deadtree",!1],["crystals",!1],["pillar",!1],["crate",!1],["chest",!1],["statue",!1],["flowerpot",!1],["lava_rock",!1],["bookshelf",!1],["torch",!1],["waterlily",!0],["cobweb",!0]];Cf.map(n=>n[0]);Cf.map(n=>n[1]);const _p=[[0,1],[-1,0],[1,0],[0,-1],[-1,1],[1,1],[-1,-1],[1,-1]];function xp(){return{local:0,players:new Map}}function po(n){switch(n){case"left":case 1:return 1;case"right":case 2:return 2;case"up":case 3:return 3;case"down":case 0:default:return 0}}function yp(n,e={}){const t=n.proj&&n.proj.system||{},i=e.mapId!=null?e.mapId:Number(t.startMapId)||0,r=t.multiplayer,a=r&&r.spawns?r.spawns[i]:void 0;return{mapId:i,x:e.x!=null?e.x:a&&a.x!=null?Number(a.x):Number(t.startX)||0,y:e.y!=null?e.y:a&&a.y!=null?Number(a.y):Number(t.startY)||0,dir:e.dir!=null?po(e.dir):a&&a.dir!=null?po(a.dir):po(t.startDir),charset:e.charset!=null?e.charset:""}}function Mp(n,e,t,i={}){const r=yp(n,i),a={id:e,name:t||"",charset:r.charset,mapId:r.mapId,x:r.x,y:r.y,rx:r.x,ry:r.y,prx:r.x,pry:r.y,tx:r.x,ty:r.y,dir:r.dir,moving:!1,animT:0,emote:null,say:null};return n.roster.players.set(e,a),a}function YS(n,e){return n.roster.players.delete(e)}function KS(n,e){return n.roster.players.get(e)}function ZS(n,e){const t=n.roster.players;if(t.size===0)return Sp;const i=[];for(const r of t.values())r.mapId===e&&i.push(r);return i}const Sp=[];function $S(n,e,t=.085){const i=n.roster.players;if(i.size!==0)for(const r of i.values()){if(!r.moving||r.mapId!==e)continue;const[a,s]=_p[r.dir]||[0,0],o=r.x+a,l=r.y+s;a>0?r.rx=Math.min(o,r.rx+t):a<0&&(r.rx=Math.max(o,r.rx-t)),s>0?r.ry=Math.min(l,r.ry+t):s<0&&(r.ry=Math.max(l,r.ry-t)),r.animT=(r.animT||0)+1}}function bp(n,e,t){const i=n.g&&n.g.player||{};return{id:n.roster.local,name:e,charset:t,mapId:n.g?n.g.mapId:0,x:i.x||0,y:i.y||0,rx:i.rx==null?i.x||0:i.rx,ry:i.ry==null?i.y||0:i.ry,dir:i.dir||0,moving:!!i.moving,animT:i.animT||0}}function Ep(n){return{id:n.id,name:n.name,charset:n.charset,mapId:n.mapId,x:n.x,y:n.y,rx:n.rx,ry:n.ry,dir:n.dir,moving:n.moving,animT:n.animT}}function JS(n,e,t){const i=[bp(n,e,t)];for(const r of n.roster.players.values())i.push(Ep(r));return i}function QS(n,e,t,i){const r=new Set;let a=null;for(const s of t){if(s.id===e){a=s,i&&i(s);continue}r.add(s.id);let o=n.roster.players.get(s.id);o?(o.prx=o.rx,o.pry=o.ry):o=Mp(n,s.id,s.name,{mapId:s.mapId,x:s.x,y:s.y,dir:s.dir,charset:s.charset}),o.name=s.name,o.charset=s.charset,o.mapId=s.mapId,o.x=s.x,o.y=s.y,o.rx=s.rx,o.ry=s.ry,o.dir=s.dir,o.moving=s.moving,o.animT=s.animT}for(const s of Array.from(n.roster.players.keys()))r.has(s)||n.roster.players.delete(s);return a}function Tp(){return{switches:{},vars:{},selfSw:{},pSwitches:{},topicsUsed:{},quests:{},party:[],inv:{item:{},weapon:{},armor:{}},gold:0,wallet:{},mapId:0,steps:0,encSteps:0,timeOfDay:12,player:null}}function wp(n=null,e={}){let t=Math.random;const i={proj:n,g:Tp(),map:null,evRTs:[],blocking:new Set,directives:Rh(),roster:xp(),party:Fh(),coopBattle:Gh(),parallels:new Map,commonParallels:new Map,tick:0,cameraZoom:1,questRuntime:null,tickTimers:[],lastTimeBand:"",forcedEncounterArmed:!1,zone:{map:null,hasZones:!1,passGrid:null,inside:new Set,weatherApplied:null,weatherBaseline:null,soundActive:!1},pictures:new Map,tint:[0,0,0,0],tintTween:null,timer:{running:!1,frames:0,common:0},scroll:{x:0,y:0},scrollTween:null,rngSeed:null,seedRnd(r){r==null?(i.rngSeed=null,t=Math.random):(i.rngSeed=r>>>0,t=uh(r>>>0))},rnd(r){return Math.floor(t()*r)},rndf(){return t()}};return e.seed!=null&&i.seedRnd(e.seed),i}const et=wp(null),A={proj:null,stage:null,canvas:null,g2d:null,uiLayer:null,fader:null,SCREEN_W:0,SCREEN_H:0,scene:"boot",menuOpen:!1,playtestMode:!1,cameraZoom:1,shakePower:0,shakeSpeed:0,shakeDuration:0,shakeTimer:0,flashColor:"#ffffff",flashOpacity:.5,flashDuration:0,flashTimer:0,Input:null,richText:null,showMessage:null,setMsgSpeed:null,runEpoch:0,pendingGameOver:null,map:null,lowerBuf:null,upperBuf:null,hdActive:!1,evRTs:[],blockingRun:!1,parallels:new Map,commonParallels:new Map,globalT:0,loopLast:0,loopAcc:0,playerOptions:{},dashLatch:!1,dashPrev:!1},Ap=[["proj","proj"],["cameraZoom","cameraZoom"],["map","map"],["evRTs","evRTs"],["parallels","parallels"],["commonParallels","commonParallels"],["globalT","tick"]];for(const[n,e]of Ap)Object.defineProperty(A,n,{enumerable:!0,configurable:!0,get:()=>et[e],set:t=>{et[e]=t}});Object.defineProperty(A,"blockingRun",{enumerable:!0,configurable:!0,get:()=>et.blocking.size>0,set:n=>{n?et.blocking.add(0):et.blocking.clear()}});const Ei={},Ka=window,Za=Ka.RPGAtlasDeps,lt=Za.Assets,jS=Za.DataDefaults,wr=Za.Music,bt=Za.RA,_n=Za.Sfx,eb=Ka.createMessageSystem,tb=Ka.createInputSystem,Rp=Ka.RPGAtlasQuests,nb=Ka.RPGAtlasJournalView;function Ji(n,e,t){const i=document.createElement(n);return e&&(i.className=e),t!=null&&(i.innerHTML=t),i}function ib(n){return new Promise(e=>setTimeout(e,n))}function pi(n,e,t){return n<e?e:n>t?t:n}function rs(n){et.seedRnd(n)}if(typeof window<"u"){const n=window.RPGATLAS_RNG_SEED,e=typeof URLSearchParams=="function"&&typeof location<"u"?new URLSearchParams(location.search).get("rngseed"):null;n!=null?rs(Number(n)):e!=null&&e!==""&&rs(Number(e)),window.AtlasRng={seed:rs,unseed:()=>rs(null)}}function Pf(n){return et.rnd(n)}function rb(){return et.rndf()}function If(n,e,t){switch(t){case"==":return n===e;case"!=":return n!==e;case">":return n>e;case">=":return n>=e;case"<":return n<e;case"<=":return n<=e;default:throw new Error("Invalid comparator: "+t)}}function zr(n){return String(n??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}let fc=()=>null;function ab(n){fc=n}function Pn(n){const e=fc(),t=e&&e.system&&e.system.sounds||{};_n.play(t[n]||n)}function sb(n){const e=fc();return(e&&e.system&&e.system.music||{})[n]||n}const Ar=[];let Lf=()=>null;function ob(n){Lf=n}function ma(n){Ar.push(n)}function Lr(n){const e=Ar.indexOf(n);if(e>=0&&Ar.splice(e,1),n.el&&n.el.parentNode&&n.el.parentNode.removeChild(n.el),typeof n.onClose=="function"){const t=n.onClose;n.onClose=null,t()}}function lb(n,e){return e=e||{},new Promise(t=>{const i=Ji("div","win listwin "+(e.className||""));e.titleHtml!=null?i.appendChild(Ji("div","win-title",e.titleHtml)):e.title&&i.appendChild(Ji("div","win-title",zr(e.title)));const r=Ji("ul","menu-list"+(e.cols>1?" cols"+e.cols:""));i.appendChild(r);const a=Ji("div","win-help");n.some(b=>b.help)&&i.appendChild(a);let s=Math.max(0,Math.min(e.start||0,n.length-1)),o=!1;const l=b=>b&&typeof b.adjust=="function",c=b=>b.slider?"<span class='opt-bar'>"+zr(b.bar())+"</span><span class='opt-pct'>"+zr(b.pct())+"</span>":zr(b.get()),u=b=>"<span class='opt-label'>"+zr(b.label)+"</span><span class='opt-value'><span class='opt-arrow' data-d='-1'>◄</span><span class='opt-cur'>"+c(b)+"</span><span class='opt-arrow' data-d='1'>►</span></span>",d=n.map((b,S)=>{let T="";b.disabled&&(T+=" disabled"),b.nav&&(T+=" navrow"),b.divider&&(T+=" sep");const _=Ji("li",T.trim(),l(b)?u(b):b.html!=null?b.html:zr(b.label));return _.addEventListener("mouseenter",()=>{o||(s=S,f(!1))}),_.addEventListener("click",E=>{E.stopPropagation(),s=S,f(!1);const I=n[S];if(!l(I)){m();return}const P=E.target.closest(".opt-arrow");if(P){x(S,Number(P.dataset.d)||1);return}I.slider||x(S,1)}),_.addEventListener("mousedown",E=>{const I=n[S];if(!I||!I.slider||typeof I.seek!="function"||E.target.closest(".opt-arrow")||!E.target.closest(".opt-cur"))return;E.preventDefault(),s=S,f(!1),o=!0;let P=null;const V=k=>{const $=_.querySelector(".opt-bar"),K=$&&$.getBoundingClientRect();if(!K||K.width<=0)return;const te=Math.max(0,Math.min(1,(k-K.left)/K.width)),oe=Math.ceil(te*10)/10;oe!==P&&(P=oe,I.seek(te),v(S),Pn("cursor"))},X=k=>V(k.clientX),J=()=>{o=!1,document.removeEventListener("mousemove",X),document.removeEventListener("mouseup",J)};document.addEventListener("mousemove",X),document.addEventListener("mouseup",J),V(E.clientX)}),r.appendChild(_),_});i.addEventListener("contextmenu",b=>{b.preventDefault(),p()});function f(b){d.forEach((T,_)=>T.classList.toggle("sel",_===s)),a.parentNode&&(a.textContent=n[s]&&n[s].help||"");const S=d[s];b&&S&&S.scrollIntoView&&S.scrollIntoView({block:"nearest"})}function h(b){n.length&&(s=(s+b+n.length)%n.length,Pn("cursor"),f(!0))}function v(b){const S=n[b],T=d[b];if(!S||!T)return;const _=T.querySelector(".opt-cur");_&&(_.innerHTML=c(S))}function x(b,S){const T=n[b];!T||T.disabled||typeof T.adjust!="function"||(T.adjust(S),Pn("cursor"),v(b))}function m(){if(n.length){if(n[s].disabled){Pn("buzzer");return}Pn("ok"),C(s)}}function p(){e.cancellable!==!1&&(Pn("cancel"),C(-1))}function C(b){y.onClose=null,Lr(y),t(b)}const R=e.cols||1,y={el:i,onClose(){t(-1)},onKey(b,S){const T=n[s],_=l(T)&&!T.disabled,E=S&&_&&!T.slider;b==="up"?h(-R):b==="down"?h(R):b==="left"?_?E||x(s,-1):R>1&&h(-1):b==="right"?_?E||x(s,1):R>1&&h(1):b==="ok"?_?E||x(s,1):m():b==="cancel"&&p()}};Lf().appendChild(i),ma(y),f(!0)})}async function Cp(){const n=new Image;return n.src="demo/art/bus.png",await n.decode(),new Promise(e=>{const t=A.menuOpen,i=A.modalWorldPaused;A.menuOpen=!0,A.modalWorldPaused=!0;const r=document.createElement("section");r.className="win bus-journey",r.innerHTML='<h2>Поездка в торговый центр</h2><canvas width="704" height="340" aria-label="Автобус прибывает на остановку, Глеб и Лера садятся и едут в торговый центр"></canvas><p class="bus-caption"></p><button type="button">Пропустить поездку</button>';const a=r.querySelector("canvas"),s=a.getContext("2d"),o=r.querySelector(".bus-caption");s.imageSmoothingEnabled=!1;const l=lt.charsetIndex("asset:characters/gleb"),c=lt.charsetIndex("asset:characters/lera");let u=0,d=0,f=!1;const h=r.querySelector("button");function v(){f||(f=!0,cancelAnimationFrame(u),A.menuOpen=t,A.modalWorldPaused=i,Lr(x),e())}const x={el:r,onClose:v,onKey(R){R==="cancel"&&v()}};h.addEventListener("click",v);function m(R,y,b,S=1){const T=lt.T["asset:tilesets/"+R];T!=null&&s.drawImage(lt.tileCanvas(T),Math.round(y),Math.round(b),48*S,48*S)}function p(R,y){s.fillStyle="#a3aeb1",s.fillRect(0,0,704,100),s.fillStyle="#77906b",s.fillRect(0,100,704,240);const b=y?R*72%192:0;for(let S=-192;S<900;S+=192){for(let T=0;T<4;T++)for(let _=0;_<3;_++)m("house-red-"+T+"-"+_,S+T*48-b,38+_*48);m("tree-a",S+140-b,115)}for(let S=0;S<704;S+=48)m("paving-0.terrain",S,182),m("road-0.terrain",S,230),m("roadline.pass",S,278);if(y){const S=730-R*155%850;m("car-blue-0-0",S,277),m("car-blue-1-0",S+48,277)}else m("stop-0-0",90,90),m("stop-1-0",138,90),m("stop-0-1",90,138),m("stop-1-1",138,138)}function C(R){if(f)return;d||(d=R);const y=(R-d)/1e3,b=y>=3.7;p(y,b);const S=y<1.6?-260+Math.min(1,y/1.6)*510:b?250+Math.max(0,y-7.5)*200:250;if(s.drawImage(n,Math.round(S),164,288,192),y<3.7){const _=Math.max(0,Math.min(1,(y-1.6)/1.9));_<.97&&(s.drawImage(lt.charFrameCanvas(l,2,_>0?Math.floor(y*9)%4:4),120+_*170,178,64,64),s.drawImage(lt.charFrameCanvas(c,2,_>0?Math.floor(y*9+1)%4:4),73+_*217,178,64,64))}const T=y<1.6?"Автобус прибывает на остановку.":y<3.7?"Лера: Быстрее, а то двери закроются!":y<5.7?"Глеб: Успели! Теперь можно спокойно пообедать.":y<7.7?"Лера: Главное — не забыть, зачем мы едем.":"Автобус подъезжает к торговому центру.";if(o.textContent!==T&&(o.textContent=T),y>=9.3){v();return}u=requestAnimationFrame(C)}A.uiLayer.appendChild(r),ma(x),u=requestAnimationFrame(C)})}const G=et.g;function Df(n){let e=0;for(let t=2;t<=n;t++)e+=Math.floor(20*Math.pow(t-1,1.75)+30);return e}function Js(n){return bt.byId(A.proj.classes,n.classId)||A.proj.classes[0]}function cb(n){return bt.elementOfSkill(n)}function Nf(n){if(!n||!n.length)return[];const e=[];for(const t of n){const i=bt.byId(A.proj.states||[],t&&t.id!=null?t.id:t);i&&i.traits&&i.traits.length&&e.push(...i.traits)}return e}function ga(n){const e=Js(n),t=Nf(n.states);return t.length?{traits:[...e.traits||[],...t]}:e}function ub(n,e){return Math.max(0,Math.ceil((e.mp||0)*bt.traitRate(ga(n),"special","mpCost",1)))}function fb(n,e){return bt.traitRate(ga(n),"skill",e.type,1)}function db(n,e,t,i){const r=ga(n);let a=bt.traitRate(r,"element",e,1);if(a*=bt.traitRate(r,"special","damageTaken",1),i==="phys"?a*=bt.traitRate(r,"special","physDamage",1):i==="magic"&&(a*=bt.traitRate(r,"special","magicDamage",1)),t){a*=bt.traitRate(r,"special","guardDamage",.55);const s=bt.traitRate(r,"special","guardEffect",1);s>0&&s!==1&&(a/=s)}return a}function hb(n,e){const t=ga(n);if(!(t.traits||[]).length)return!1;const i=String(e.stype||e.type||"");if(bt.traitsOf(t,"skill","seal:"+e.id).length||i&&bt.traitsOf(t,"skill","sealType:"+i).length)return!0;const r=(t.traits||[]).filter(a=>a&&a.type==="skill"&&String(a.key).startsWith("addType:"));return!!(r.length&&i&&bt.typeList(A.proj,"skillTypes").some(s=>s.key===i)&&!r.some(s=>String(s.key)==="addType:"+i))}function mo(n,e,t){return bt.canEquip(Js(n),e,t)}function Pp(n){return bt.traitsOf(ga(n),"special","dualWield").length>0}function Ip(n){mo(n,"weapon",n.weaponId)||(n.weaponId=0),mo(n,"armor",n.armorId)||(n.armorId=0),n.weapon2Id&&(!Pp(n)||!mo(n,"weapon",n.weapon2Id))&&(n.weapon2Id=0)}function $n(n,e){const t=Js(n);let i=Math.floor((t.base[e]||0)+(t.growth[e]||0)*(n.level-1));n.paramPlus&&(i+=n.paramPlus[e]||0);const r=bt.byId(A.proj.weapons,n.weaponId),a=bt.byId(A.proj.armors,n.armorId),s=o=>(t.traits||[]).length&&bt.traitsOf(t,"equip","seal:"+o).length>0;if(r&&r.params&&!s("weapon")&&(i+=r.params[e]||0),a&&a.params&&!s("armor")&&(i+=a.params[e]||0),n.weapon2Id){const o=bt.byId(A.proj.weapons,n.weapon2Id);o&&o.params&&!s("weapon")&&(i+=o.params[e]||0)}return i=Math.floor(i*bt.traitRate(ga(n),"param",e,1)),Math.max(e==="luk"?0:1,i)}function pb(n){return{atk:$n(n,"atk"),def:$n(n,"def"),mat:$n(n,"mat"),mdf:$n(n,"mdf"),agi:$n(n,"agi"),mhp:$n(n,"mhp"),mmp:$n(n,"mmp"),hp:n.hp,mp:n.mp,level:n.level||1,luk:$n(n,"luk")}}function Bc(n){const e=Js(n),t=(e.learnings||[]).filter(r=>r.level<=n.level).map(r=>r.skillId);if(n.skills)for(const r of n.skills)t.includes(r)||t.push(r);for(const r of[...e.traits||[],...Nf(n.states)])if(r&&r.type==="skill"&&String(r.key).startsWith("add:")){const a=Number(String(r.key).slice(4))||0;a&&!t.includes(a)&&t.push(a)}const i=n.forgot;return t.filter(r=>!(i&&i.includes(r))).map(r=>bt.byId(A.proj.skills,r)).filter(Boolean)}function mb(n){const e=bt.byId(A.proj.actors,n);if(!e)return null;const t={actorId:n,name:e.name,classId:e.classId,charset:e.charset,level:e.level||1,exp:Df(e.level||1),weaponId:e.weaponId||0,armorId:e.armorId||0,weapon2Id:e.weapon2Id||0,hp:1,mp:1,row:e.row==="back"?"back":"front"};return Ip(t),t.hp=$n(t,"mhp"),t.mp=$n(t,"mmp"),t}function Lp(n,e,t){for(n.exp+=e;n.exp>=Df(n.level+1);){const i=Bc(n).map(r=>r.id);n.level++,n.hp=Math.min(n.hp+10,$n(n,"mhp")),t&&t(n.name+" reached level "+n.level+"!"),Pn("levelup");for(const r of Bc(n))!i.includes(r.id)&&t&&t(n.name+" learned "+r.name+"!")}}function Dp(n,e,t){const i=G.inv[n];i[e]=pi((i[e]||0)+t,0,99),i[e]||delete i[e]}function sl(n,e){return G.inv[n][e]||0}function Np(n){return n==="item"?A.proj.items:n==="weapon"?A.proj.weapons:A.proj.armors}function Up(n){const e=Number(n)||0;return e<=1?G.gold:G.wallet&&G.wallet[e]||0}function gb(n,e){const t=Number(n)||0;if(t<=1){G.gold=pi(G.gold+e,0,9999999);return}G.wallet||(G.wallet={}),G.wallet[t]=pi((G.wallet[t]||0)+e,0,9999999)}function vb(n){const e=Number(n)||0;if(e<=1)return A.proj.system.currency;const t=bt.typeList(A.proj,"currencyTypes").find(i=>i.id===e);return t?t.name:"?"}function _b(n){const e=new Map;for(const t of n||[])for(const i of t&&t.currencyRewards||[]){const r=Number(i&&i.currencyId)||0,a=Math.floor(Number(i&&i.amount)||0);r<1||a<=0||e.set(r,(e.get(r)||0)+a)}return[...e.entries()].map(([t,i])=>({currencyId:t,amount:i}))}let kc,li,Fp,Uf,ol,Op,Ff;function xb(){et.questRuntime=Rp.create({G,RA:bt,clamp:pi,gainExp:Lp,addInv:Dp,invCount:sl,dbFor:Np,refreshAllPages:(...n)=>Ei.refreshAllPages(...n),getProj:()=>A.proj,now:()=>Date.now()}),kc=et.questRuntime,{Quests:li,questState:Fp,objectiveDone:Uf,evaluateQuestFailures:ol,noteBattleFailure:Op,onEnemyKilled:Ff}=kc}function yb(n){const e=Number(n.value)||0,t=String(n.key||""),i=o=>{const l=bt.byId(A.proj.states||[],Number(o));return l?l.name:"State "+o},r=o=>{const l=bt.typeList(A.proj,"elements").find(c=>c.key===o);return l?l.name:o},a=o=>{const l=bt.byId(A.proj.skills||[],Number(o));return l?l.name:"Skill "+o};if(n.type==="param")return t.startsWith("debuff:")?t.slice(7).toUpperCase()+" debuff chance "+e+"%":t.toUpperCase()+" "+e+"%";if(n.type==="element")return t.startsWith("attack:")?"Attacks carry "+r(t.slice(7)):r(t)+" damage "+e+"%";if(n.type==="state")return t.startsWith("resist:")?"Immune to "+i(t.slice(7)):t.startsWith("attack:")?"Attacks inflict "+i(t.slice(7))+" "+e+"%":i(t)+" chance "+e+"%";if(n.type==="skill"){if(t.startsWith("add:"))return"Grants "+a(t.slice(4));if(t.startsWith("seal:"))return"Seals "+a(t.slice(5));if(t.startsWith("addType:")||t.startsWith("sealType:")){const o=t.slice(t.indexOf(":")+1),l=bt.typeList(A.proj,"skillTypes").find(c=>c.key===o);return(t.startsWith("addType:")?"Grants ":"Seals ")+(l?l.name:o)+" skills"}return t.replace(/^\w/,o=>o.toUpperCase())+" skill power "+e+"%"}if(n.type==="equip"){if(t.startsWith("lock:"))return"Locked "+t.slice(5)+" slot";if(t.startsWith("seal:"))return"Sealed "+t.slice(5)+" slot";const o=bt.byId(n.key==="armor"?A.proj.armors:A.proj.weapons,e);return"Can equip "+(o?o.name:n.key+" "+e)}if(n.key==="attackSkill")return"Attack casts "+a(e);const s=bt.TRAIT_SPECIALS.find(o=>o.v===n.key);return(s?s.l.replace(/ %$/,""):n.key)+": "+e+"%"}const Of=new Map;function Bp(n,e){Of.set(n,e)}function kp(n){return Of.get(n)}function zp(n){const e=n||{},t=e.inv||{},i=a=>Number(a&&typeof a=="object"?a.id:a),r=a=>(t.item&&t.item[a]||0)>0||(t.weapon&&t.weapon[a]||0)>0||(t.armor&&t.armor[a]||0)>0;return{$gameSwitches:{value:a=>!!(e.switches&&e.switches[a])},$gameVariables:{value:a=>e.vars&&e.vars[a]||0},$gameParty:{size:()=>e.party?e.party.length:0,gold:()=>Number(e.gold)||0,members:()=>e.party?e.party.map(a=>a&&a.actorId):[],hasItem:a=>r(i(a))}}}function Mb(n,e){try{new Function("$gameSwitches","$gameVariables","$gameParty",String(n||""))(e.$gameSwitches,e.$gameVariables,e.$gameParty)}catch(t){console.error("MZ script command error:",t)}}function Vp(n,e){try{return!!new Function("$gameSwitches","$gameVariables","$gameParty","return ("+String(n||"")+");")(e.$gameSwitches,e.$gameVariables,e.$gameParty)}catch(t){return console.error("MZ script condition error:",t),!1}}let En=null;function Sb(n){En=n}class zc{evRT;commonStack;dialogueStack;breakLoop=!1;jumpLabel=null;jumpSpins=0;hubDepth=0;origin;epoch;mapId;mapBound=!1;depth=0;constructor(e,t,i,r){this.evRT=e,this.commonStack=t||[],this.dialogueStack=i||[],this.origin=r||{playerId:0},this.epoch=A.runEpoch||0,this.mapId=G.mapId}get stale(){return(A.runEpoch||0)!==this.epoch?!0:this.mapBound&&G.mapId!==this.mapId}selfKey(e){return this.mapId+":"+(this.evRT?this.evRT.ev.id:0)+":"+e}async runList(e){const t=e||[];this.depth++;try{for(let i=0;i<t.length;i++){if(this.stale||(await this.exec(t[i]),this.stale)||this.breakLoop)return;if(this.jumpLabel!=null){const r=t.findIndex(a=>a&&a.t==="label"&&String(a.name)===this.jumpLabel);if(r<0)return;this.jumpLabel=null,i=r}}}finally{this.depth--,this.depth===0&&A.pendingGameOver===this&&!this.stale&&(A.pendingGameOver=null,En&&En.gameOver&&await En.gameOver())}}async exec(e){const t=kp(e.t);t&&await t(e,{interp:this,state:G,services:En})}async callCommonEvent(e){const t=bt.byId(A.proj.commonEvents||[],Number(e));if(!t||!t.commands.length)return!1;if(this.commonStack.includes(t.id))return console.warn("Skipped recursive common event call:",t.id),!1;this.commonStack.push(t.id);try{await this.runList(t.commands)}finally{this.commonStack.pop(),this.jumpLabel=null}return!0}async callDialogue(e,t){const i=bt.byId(A.proj.dialogues||[],Number(e));if(!i||!Array.isArray(i.nodes)||!i.nodes.length)return!1;if(this.dialogueStack.includes(i.id))return console.warn("Skipped recursive dialogue call:",i.id),!1;const r=new Map(i.nodes.map(o=>[Number(o.id),o])),a=new Map((i.speakers||[]).map(o=>[Number(o.id),o])),s=Number(t)||Number(i.startNodeId)||Number(i.nodes[0].id)||0;this.dialogueStack.push(i.id);try{await this.walkDialogue(i,r,a,s)}finally{this.dialogueStack.pop()}return!0}async walkDialogue(e,t,i,r){let a=r,s=0;for(;a&&s++<1e3&&!this.stale;){const o=t.get(a);if(!o)break;if(o.condition&&!this.testCond(o.condition)){a=Number(o.nextId)||0;continue}if(o.kind==="choice"){const l=i.get(Number(o.speakerId));o.voice&&await this.exec({t:"se",name:o.voice}),o.text&&await En.presentation.message(this.origin,{text:o.text,speaker:l?l.name:"",portrait:o.portrait||l&&l.portrait||""});const u=(Array.isArray(o.options)?o.options:[]).filter(f=>this.testCond(f.condition));if(!u.length){a=Number(o.nextId)||0;continue}const d=await En.presentation.choices(this.origin,{options:u.map(f=>f.text||"Choice")});a=Number((u[d]||{}).nextId)||Number(o.nextId)||0}else if(o.kind==="hub")a=await this.runDialogueHub(e,o,t,i);else if(o.kind==="cutscene")await this.runList(Array.isArray(o.commands)?o.commands:[]),a=Number(o.nextId)||0;else{const l=i.get(Number(o.speakerId));o.voice&&await this.exec({t:"se",name:o.voice}),await En.presentation.message(this.origin,{text:o.text||"",speaker:l?l.name:"",portrait:o.portrait||l&&l.portrait||""}),a=Number(o.nextId)||0}}s>=1e3&&console.warn("Stopped dialogue after 1000 nodes:",e.id)}async runDialogueHub(e,t,i,r){const a=()=>Number(t.nextId)||0;if((this.hubDepth||0)>=8)return a();const s=t.exitText==null?"Leave":String(t.exitText),o=r.get(Number(t.speakerId));this.hubDepth=(this.hubDepth||0)+1;try{for(let l=0;l<200;l++){if(this.stale)return a();const c=this.gatherTopics(e,t);if(!c.length)return a();t.voice&&await this.exec({t:"se",name:t.voice}),t.text&&await En.presentation.message(this.origin,{text:t.text,speaker:o?o.name:"",portrait:t.portrait||o&&o.portrait||""});const u=c.map(v=>v.topic.text||"Topic");s&&u.push(s);const d=await En.presentation.choices(this.origin,{options:u}),f=c[d];if(!f)return a();f.topic.once&&(this.topicStore()[this.topicKey(f.dialogue.id,f.topic.id)]=!0);const h=Number(f.topic.nextId)||0;h&&(f.dialogue===e?await this.walkDialogue(e,i,r,h):await this.callDialogue(f.dialogue.id,h))}return console.warn("Stopped dialogue hub after 200 rounds:",e.id),a()}finally{this.hubDepth--}}gatherTopics(e,t){const i=[e];for(const s of Array.isArray(t.includeIds)?t.includeIds:[]){const o=bt.byId(A.proj.dialogues||[],Number(s));o&&o!==e&&!i.includes(o)&&i.push(o)}const r=[];for(const s of i)for(const o of Array.isArray(s.topics)?s.topics:[])!o||typeof o!="object"||o.once&&this.topicStore()[this.topicKey(s.id,o.id)]||this.testCond(o.condition)&&r.push({topic:o,dialogue:s});r.sort((s,o)=>(Number(o.topic.priority)||0)-(Number(s.topic.priority)||0));const a=Number(t.maxTopics)||0;return a>0?r.slice(0,a):r}topicKey(e,t){return(Number(e)||0)+":"+(Number(t)||0)}topicStore(){return G.topicsUsed||(G.topicsUsed={}),G.topicsUsed}testCond(e,t=0){if(!e)return!0;const i=(r,a,s)=>If(r,a,s);switch(e.kind){case"all":case"any":{const r=Array.isArray(e.conds)?e.conds:[];return!r.length||t>=16?!0:e.kind==="all"?r.every(a=>this.testCond(a,t+1)):r.some(a=>this.testCond(a,t+1))}case"switch":if(e.scope==="player"){const r=this.origin&&this.origin.playerId||0,a=G.pSwitches&&G.pSwitches[r];return!!(a&&a[e.id])==(e.val!==!1)}return!!G.switches[e.id]==(e.val!==!1);case"var":return i(G.vars[e.id]||0,Number(e.valVarId)>=1?G.vars[e.valVarId]||0:e.val,e.cmp||">=");case"selfsw":return!!G.selfSw[this.selfKey(e.key)];case"quest":return li.status(e.questId)===(e.status||"active");case"item":return e.count!=null?i(sl(e.itemKind||"item",e.id),e.count,e.cmp||">="):sl(e.itemKind||"item",e.id)>0;case"gold":return i(Up(e.currencyId),e.val,e.cmp||">=");case"region":{const r=A.map,a=G.player;return!r||!a||!r.regions?(Number(e.id)||0)===0:(r.regions[a.y*r.width+a.x]||0)===(Number(e.id)||0)}case"time":{const r=((Number(G.timeOfDay)||0)%24+24)%24,a=Number(e.from)||0,s=Number(e.to)||0;return a===s?!0:a<s?r>=a&&r<s:r>=a||r<s}case"mzScript":return Vp(e.code,zp(G));case"actor":{const r=G.party.find(a=>a.actorId===e.actorId);if(!r)return!1;if(e.check==="inParty")return!0;if(e.check==="weapon"){const a=Number(e.itemId)||0,s=Number(r.weapon2Id)||0;return a===0?!r.weaponId&&!s:r.weaponId===a||s===a}return e.check==="armor"?r.armorId===e.itemId:!0}case"online":return!!(En&&En.mpOnline&&En.mpOnline())==(e.val!==!1);case"playerCount":{const r=En&&En.mpPlayerCount?En.mpPlayerCount():1;return i(r,e.val,e.cmp||">=")}default:return!0}}}function Vs(n){switch(n.type){case"rect":return{x1:n.x,y1:n.y,x2:n.x+n.w,y2:n.y+n.h};case"ellipse":return{x1:n.cx-n.rx,y1:n.cy-n.ry,x2:n.cx+n.rx,y2:n.cy+n.ry};case"point":return{x1:n.x,y1:n.y,x2:n.x+1,y2:n.y+1};case"poly":{const e=n.pts||[];if(!e.length)return{x1:0,y1:0,x2:0,y2:0};let t=1/0,i=1/0,r=-1/0,a=-1/0;for(const s of e)s.x<t&&(t=s.x),s.y<i&&(i=s.y),s.x>r&&(r=s.x),s.y>a&&(a=s.y);return{x1:t,y1:i,x2:r,y2:a}}}}function Gp(n,e,t){return e>=n.x1&&e<=n.x2&&t>=n.y1&&t<=n.y2}function Hp(n,e,t){let i=!1;const r=n.length;if(r<3)return!1;for(let a=0,s=r-1;a<r;s=a++){const o=n[a].x,l=n[a].y,c=n[s].x,u=n[s].y;l>t!=u>t&&e<(c-o)*(t-l)/(u-l)+o&&(i=!i)}return i}function Bf(n,e,t){if(!Gp(Vs(n),e,t))return!1;switch(n.type){case"rect":return e>=n.x&&e<=n.x+n.w&&t>=n.y&&t<=n.y+n.h;case"ellipse":{if(n.rx<=0||n.ry<=0)return!1;const i=(e-n.cx)/n.rx,r=(t-n.cy)/n.ry;return i*i+r*r<=1}case"point":return e>=n.x&&e<n.x+1&&t>=n.y&&t<n.y+1;case"poly":return Hp(n.pts||[],e,t)}}function kf(n,e,t){return Bf(n,e+.5,t+.5)}function Wp(n,e,t){const i=e+.5,r=t+.5;if(Bf(n,i,r))return 0;if(n.type==="poly"){const a=n.pts||[];if(a.length<2)return Vc(i,r,Vs(n));let s=1/0;for(let o=0,l=a.length-1;o<a.length;l=o++)s=Math.min(s,Xp(i,r,a[l].x,a[l].y,a[o].x,a[o].y));return s}return Vc(i,r,Vs(n))}function Vc(n,e,t){const i=Math.max(t.x1-n,0,n-t.x2),r=Math.max(t.y1-e,0,e-t.y2);return Math.sqrt(i*i+r*r)}function Xp(n,e,t,i,r,a){const s=r-t,o=a-i,l=n-t,c=e-i,u=s*s+o*o,d=u<=0?0:Math.max(0,Math.min(1,(l*s+c*o)/u)),f=t+d*s,h=i+d*o,v=n-f,x=e-h;return Math.sqrt(v*v+x*x)}function $a(n,e,t){if(!n||!n.length)return[];const i=[];for(const r of n)r&&r.shape&&kf(r.shape,e,t)&&i.push(r);return i}const qp={setSwitch(n,e){G.switches[n]=!!e,ol()},getSwitch(n){return!!G.switches[n]},setVar(n,e){G.vars[n]=e,ol()},getVar(n){return G.vars[n]||0},addGold(n){G.gold=pi(G.gold+n,0,9999999)},party(){return G.party},quest(n){return li.get(n)},questStatus(n){return li.status(n)},startQuest(n){return li.start(n)},advanceQuestObjective(n,e,t){return li.advanceObjective(n,e,t)},setQuestObjective(n,e,t){return li.setObjective(n,e,t)},completeQuest(n){return li.complete(n)},failQuest(n){return li.fail(n)},abandonQuest(n){return li.abandon(n)},callCommonEvent(n){return new zc(null).callCommonEvent(n)},callDialogue(n){return new zc(null).callDialogue(n)},state(){return G},setCameraZoom(n){A.cameraZoom=pi(Number(n)||1,.25,4)},getCameraZoom(){return A.cameraZoom},setTimeOfDay(n){G.timeOfDay=pi(Number(n)||0,0,24)},getTimeOfDay(){return G.timeOfDay==null?12:G.timeOfDay},zonesAt(n,e){return $a(A.map&&A.map.zones,Math.floor(n),Math.floor(e))}},fn={hooks:{mapLoad:[],update:[],render:[],playerJoin:[],playerLeave:[],custom:[]},textProcessors:[],commands:{},transition:null,status:[],pluginId(n){return String(n&&(n.pluginId||n.key||n.name||"plugin."+n.id)||"").trim()},fire(n,e){const t=this.hooks[n];for(let i=t.length-1;i>=0;i--)try{t[i](e)}catch(r){console.error("Plugin hook '"+n+"' failed and was disabled:",r),t.splice(i,1)}},fireRender(n,e){const t=this.hooks.render;for(let i=t.length-1;i>=0;i--)try{t[i](n,e)}catch(r){console.error("Plugin render hook failed and was disabled:",r),t.splice(i,1)}},runAll(){const n={get project(){return A.proj},get map(){return A.map},get player(){return G.player},get scene(){return A.scene},Assets:lt,Sfx:_n,Music:wr,get SCREEN_W(){return A.SCREEN_W},get SCREEN_H(){return A.SCREEN_H},TILE:lt.TILE,get fader(){return A.fader},get stage(){return A.stage},get uiLayer(){return A.uiLayer},onMapLoad:i=>fn.hooks.mapLoad.push(i),onUpdate:i=>fn.hooks.update.push(i),onRender:i=>fn.hooks.render.push(i),onMessageText:i=>fn.textProcessors.push(i),registerCommand:(i,r)=>{fn.commands[i]=r,Bp(i,async(a,s)=>{try{await r(a,s.interp)}catch(o){console.error("Plugin command '"+i+"' failed:",o)}})},setTransition:i=>{fn.transition=i},startBattle:(i,r)=>Ei.Battle.run(i,r!==!1),zonesAt:(i,r)=>$a(A.map&&A.map.zones,Math.floor(i),Math.floor(r)),mp:{onPlayerJoin:i=>fn.hooks.playerJoin.push(i),onPlayerLeave:i=>fn.hooks.playerLeave.push(i),onCustom:i=>fn.hooks.custom.push(i),sendCustom:i=>{const r=Ei.mp;r&&r.sendCustom(i)},isOnline:()=>{const i=Ei.mp;return!!(i&&i.isOnline())},players:()=>{const i=Ei.mp;return i?i.players():[]},self:()=>{const i=Ei.mp;return i?i.self():{id:0,name:""}}}};fn.atlas=fn.dw=n,fn.status=[];const e=new Set,t=new Set;for(const i of A.proj.plugins||[]){const r=fn.pluginId(i),a={id:i.id,pluginId:r,name:i.name||r||"?",status:"pending",errors:[]};if(fn.status.push(a),!i.on){a.status="disabled";continue}if(!r){a.status="skipped",a.errors.push("Missing plugin ID."),console.warn("Plugin '"+(i.name||"?")+"' skipped: missing plugin ID.");continue}if(e.has(r)){a.status="skipped",a.errors.push("Duplicate plugin ID: "+r),console.warn("Plugin '"+(i.name||r)+"' skipped: duplicate plugin ID '"+r+"'.");continue}e.add(r);const s=(i.dependencies||[]).filter(o=>!t.has(o));if(s.length){a.status="skipped",a.errors.push("Missing dependencies: "+s.join(", ")),console.warn("Plugin '"+(i.name||r)+"' skipped: missing dependencies "+s.join(", ")+".");continue}try{new Function("atlas","game","dw",i.code)(n,qp,n),a.status="loaded",t.add(r)}catch(o){console.error("Plugin '"+(i.name||"?")+"' failed:",o),a.status="failed",a.errors.push(o&&o.message?o.message:String(o))}}typeof window<"u"&&(window.AtlasPluginStatus=fn.status)}};Ei.Plugins=fn;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const dc="185",Yp=0,Gc=1,Kp=2,Ls=1,Zp=2,Ia=3,ar=0,Fn=1,In=2,mi=0,oa=1,Hc=2,Wc=3,Xc=4,La=5,ui=100,$p=101,Jp=102,Qp=103,jp=104,em=200,Da=201,tm=202,nm=203,ll=204,Mr=205,im=206,rm=207,am=208,sm=209,om=210,lm=211,cm=212,um=213,fm=214,cl=0,ul=1,fl=2,sr=3,dl=4,hl=5,pl=6,ml=7,zf=0,dm=1,hm=2,gi=0,Vf=1,Gf=2,Hf=3,Wf=4,Xf=5,qf=6,Yf=7,Kf=300,Rr=301,fa=302,go=303,vo=304,Qs=306,gl=1e3,cn=1001,vl=1002,$t=1003,pm=1004,as=1005,on=1006,_o=1007,Sr=1008,xn=1009,Zf=1010,$f=1011,Ga=1012,hc=1013,Vn=1014,wi=1015,zi=1016,pc=1017,mc=1018,Ha=1020,Jf=35902,Qf=35899,jf=1021,ed=1022,Tn=1023,jn=1026,br=1027,td=1028,gc=1029,Cr=1030,vc=1031,_c=1033,Ds=33776,Ns=33777,Us=33778,Fs=33779,_l=35840,xl=35841,yl=35842,Ml=35843,Sl=36196,bl=37492,El=37496,Tl=37488,wl=37489,Gs=37490,Al=37491,Rl=37808,Cl=37809,Pl=37810,Il=37811,Ll=37812,Dl=37813,Nl=37814,Ul=37815,Fl=37816,Ol=37817,Bl=37818,kl=37819,zl=37820,Vl=37821,Gl=36492,Hl=36494,Wl=36495,Xl=36283,ql=36284,Hs=36285,Yl=36286,mm=3200,qc=0,gm=1,Nn="",Jn="srgb",Wa="srgb-linear",Ws="linear",zt="srgb",Vr=7680,Yc=519,vm=512,_m=513,xm=514,xc=515,ym=516,Mm=517,yc=518,Sm=519,Kl=35044,bm=35048,Qi="300 es",Ai=2e3,Xs=2001;function Em(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function qs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Tm(){const n=qs("canvas");return n.style.display="block",n}const Kc={};function Ys(...n){const e="THREE."+n.shift();console.log(e,...n)}function nd(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function je(...n){n=nd(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function It(...n){n=nd(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function la(...n){const e=n.join(" ");e in Kc||(Kc[e]=!0,je(...n))}function wm(n,e,t){return new Promise(function(i,r){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}const Am={[cl]:ul,[fl]:pl,[dl]:ml,[sr]:hl,[ul]:cl,[pl]:fl,[ml]:dl,[hl]:sr};class Dr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}}const Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xo=Math.PI/180,Zl=180/Math.PI;function tr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]).toLowerCase()}function At(n,e,t){return Math.max(e,Math.min(t,n))}function Rm(n,e){return(n%e+e)%e}function yo(n,e,t){return(1-t)*n+t*e}function Ti(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Wt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}class Ut{static{Ut.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(At(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(At(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class va{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3],f=a[s+0],h=a[s+1],v=a[s+2],x=a[s+3];if(d!==x||l!==f||c!==h||u!==v){let m=l*f+c*h+u*v+d*x;m<0&&(f=-f,h=-h,v=-v,x=-x,m=-m);let p=1-o;if(m<.9995){const C=Math.acos(m),R=Math.sin(C);p=Math.sin(p*C)/R,o=Math.sin(o*C)/R,l=l*p+f*o,c=c*p+h*o,u=u*p+v*o,d=d*p+x*o}else{l=l*p+f*o,c=c*p+h*o,u=u*p+v*o,d=d*p+x*o;const C=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=C,c*=C,u*=C,d*=C}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,a,s){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=a[s],f=a[s+1],h=a[s+2],v=a[s+3];return e[t]=o*v+u*d+l*h-c*f,e[t+1]=l*v+u*f+c*d-o*h,e[t+2]=c*v+u*h+o*f-l*d,e[t+3]=u*v-o*d-l*f-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),d=o(a/2),f=l(i/2),h=l(r/2),v=l(a/2);switch(s){case"XYZ":this._x=f*u*d+c*h*v,this._y=c*h*d-f*u*v,this._z=c*u*v+f*h*d,this._w=c*u*d-f*h*v;break;case"YXZ":this._x=f*u*d+c*h*v,this._y=c*h*d-f*u*v,this._z=c*u*v-f*h*d,this._w=c*u*d+f*h*v;break;case"ZXY":this._x=f*u*d-c*h*v,this._y=c*h*d+f*u*v,this._z=c*u*v+f*h*d,this._w=c*u*d-f*h*v;break;case"ZYX":this._x=f*u*d-c*h*v,this._y=c*h*d+f*u*v,this._z=c*u*v-f*h*d,this._w=c*u*d+f*h*v;break;case"YZX":this._x=f*u*d+c*h*v,this._y=c*h*d+f*u*v,this._z=c*u*v-f*h*d,this._w=c*u*d-f*h*v;break;case"XZY":this._x=f*u*d-c*h*v,this._y=c*h*d-f*u*v,this._z=c*u*v+f*h*d,this._w=c*u*d+f*h*v;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=i+o+d;if(f>0){const h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-l)*h,this._y=(a-c)*h,this._z=(s-r)*h}else if(i>o&&i>d){const h=2*Math.sqrt(1+i-o-d);this._w=(u-l)/h,this._x=.25*h,this._y=(r+s)/h,this._z=(a+c)/h}else if(o>d){const h=2*Math.sqrt(1+o-i-d);this._w=(a-c)/h,this._x=(r+s)/h,this._y=.25*h,this._z=(l+u)/h}else{const h=2*Math.sqrt(1+d-i-o);this._w=(s-r)/h,this._x=(a+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(At(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+s*o+r*c-a*l,this._y=r*u+s*l+a*o-i*c,this._z=a*u+s*c+i*l-r*o,this._w=s*u-i*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,a=-a,s=-s,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Y{static{Y.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*i),u=2*(o*t-a*r),d=2*(a*i-s*t);return this.x=t+l*c+s*d-o*u,this.y=i+l*u+o*c-a*d,this.z=r+l*d+a*u-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(At(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-i*l,this.z=i*o-r*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Mo.copy(this).projectOnVector(e),this.sub(Mo)}reflect(e){return this.sub(Mo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(At(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Mo=new Y,Zc=new va;class at{static{at.prototype.isMatrix3=!0}constructor(e,t,i,r,a,s,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c)}set(e,t,i,r,a,s,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=a,u[5]=l,u[6]=i,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],h=i[5],v=i[8],x=r[0],m=r[3],p=r[6],C=r[1],R=r[4],y=r[7],b=r[2],S=r[5],T=r[8];return a[0]=s*x+o*C+l*b,a[3]=s*m+o*R+l*S,a[6]=s*p+o*y+l*T,a[1]=c*x+u*C+d*b,a[4]=c*m+u*R+d*S,a[7]=c*p+u*y+d*T,a[2]=f*x+h*C+v*b,a[5]=f*m+h*R+v*S,a[8]=f*p+h*y+v*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*s*u-t*o*c-i*a*u+i*o*l+r*a*c-r*s*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*s-o*c,f=o*l-u*a,h=c*a-s*l,v=t*d+i*f+r*h;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/v;return e[0]=d*x,e[1]=(r*c-u*i)*x,e[2]=(o*i-r*s)*x,e[3]=f*x,e[4]=(u*t-r*l)*x,e[5]=(r*a-o*t)*x,e[6]=h*x,e[7]=(i*l-c*t)*x,e[8]=(s*t-i*a)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){const l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return la("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(So.makeScale(e,t)),this}rotate(e){return la("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(So.makeRotation(-e)),this}translate(e,t){return la("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(So.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const So=new at,$c=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jc=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cm(){const n={enabled:!0,workingColorSpace:Wa,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===zt&&(r.r=Oi(r.r),r.g=Oi(r.g),r.b=Oi(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===zt&&(r.r=ca(r.r),r.g=ca(r.g),r.b=ca(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Nn?Ws:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,a){return la("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,a)},toWorkingColorSpace:function(r,a){return la("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Wa]:{primaries:e,whitePoint:i,transfer:Ws,toXYZ:$c,fromXYZ:Jc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jn},outputColorSpaceConfig:{drawingBufferColorSpace:Jn}},[Jn]:{primaries:e,whitePoint:i,transfer:zt,toXYZ:$c,fromXYZ:Jc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jn}}}),n}const Et=Cm();function Oi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ca(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Gr;class Pm{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Gr===void 0&&(Gr=qs("canvas")),Gr.width=e.width,Gr.height=e.height;const r=Gr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Gr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=qs("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=Oi(a[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Oi(t[i]/255)*255):t[i]=Oi(t[i]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Im=0;class Mc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=tr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(bo(r[s].image)):a.push(bo(r[s]))}else a=bo(r);i.url=a}return t||(e.images[this.uuid]=i),i}}function bo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Pm.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}let Lm=0;const Eo=new Y;class wn extends Dr{constructor(e=wn.DEFAULT_IMAGE,t=wn.DEFAULT_MAPPING,i=cn,r=cn,a=on,s=Sr,o=Tn,l=xn,c=wn.DEFAULT_ANISOTROPY,u=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=tr(),this.name="",this.source=new Mc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Eo).x}get height(){return this.source.getSize(Eo).y}get depth(){return this.source.getSize(Eo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gl:e.x=e.x-Math.floor(e.x);break;case cn:e.x=e.x<0?0:1;break;case vl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gl:e.y=e.y-Math.floor(e.y);break;case cn:e.y=e.y<0?0:1;break;case vl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=Kf;wn.DEFAULT_ANISOTROPY=1;class ln{static{ln.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a;const l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],h=l[5],v=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-x)<.01&&Math.abs(v-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+x)<.1&&Math.abs(v+m)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const R=(c+1)/2,y=(h+1)/2,b=(p+1)/2,S=(u+f)/4,T=(d+x)/4,_=(v+m)/4;return R>y&&R>b?R<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(R),r=S/i,a=T/i):y>b?y<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(y),i=S/r,a=_/r):b<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(b),i=T/a,r=_/a),this.set(i,r,a,t),this}let C=Math.sqrt((m-v)*(m-v)+(d-x)*(d-x)+(f-u)*(f-u));return Math.abs(C)<.001&&(C=1),this.x=(m-v)/C,this.y=(d-x)/C,this.z=(f-u)/C,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this.w=At(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this.w=At(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(At(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Dm extends Dr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ln(0,0,e,t),this.scissorTest=!1,this.viewport=new ln(0,0,e,t),this.textures=[];const r={width:e,height:t,depth:i.depth},a=new wn(r),s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Mc(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Un extends Dm{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class id extends wn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=$t,this.minFilter=$t,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Nm extends wn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=$t,this.minFilter=$t,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qt{static{Qt.prototype.isMatrix4=!0}constructor(e,t,i,r,a,s,o,l,c,u,d,f,h,v,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c,u,d,f,h,v,x,m)}set(e,t,i,r,a,s,o,l,c,u,d,f,h,v,x,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=a,p[5]=s,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=f,p[3]=h,p[7]=v,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Hr.setFromMatrixColumn(e,0).length(),a=1/Hr.setFromMatrixColumn(e,1).length(),s=1/Hr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){const f=s*u,h=s*d,v=o*u,x=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=h+v*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=v+h*c,t[10]=s*l}else if(e.order==="YXZ"){const f=l*u,h=l*d,v=c*u,x=c*d;t[0]=f+x*o,t[4]=v*o-h,t[8]=s*c,t[1]=s*d,t[5]=s*u,t[9]=-o,t[2]=h*o-v,t[6]=x+f*o,t[10]=s*l}else if(e.order==="ZXY"){const f=l*u,h=l*d,v=c*u,x=c*d;t[0]=f-x*o,t[4]=-s*d,t[8]=v+h*o,t[1]=h+v*o,t[5]=s*u,t[9]=x-f*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){const f=s*u,h=s*d,v=o*u,x=o*d;t[0]=l*u,t[4]=v*c-h,t[8]=f*c+x,t[1]=l*d,t[5]=x*c+f,t[9]=h*c-v,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){const f=s*l,h=s*c,v=o*l,x=o*c;t[0]=l*u,t[4]=x-f*d,t[8]=v*d+h,t[1]=d,t[5]=s*u,t[9]=-o*u,t[2]=-c*u,t[6]=h*d+v,t[10]=f-x*d}else if(e.order==="XZY"){const f=s*l,h=s*c,v=o*l,x=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+x,t[5]=s*u,t[9]=h*d-v,t[2]=v*d-h,t[6]=o*u,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Um,e,Fm)}lookAt(e,t,i){const r=this.elements;return kn.subVectors(e,t),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),Xi.crossVectors(i,kn),Xi.lengthSq()===0&&(Math.abs(i.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),Xi.crossVectors(i,kn)),Xi.normalize(),ss.crossVectors(kn,Xi),r[0]=Xi.x,r[4]=ss.x,r[8]=kn.x,r[1]=Xi.y,r[5]=ss.y,r[9]=kn.y,r[2]=Xi.z,r[6]=ss.z,r[10]=kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],h=i[13],v=i[2],x=i[6],m=i[10],p=i[14],C=i[3],R=i[7],y=i[11],b=i[15],S=r[0],T=r[4],_=r[8],E=r[12],I=r[1],P=r[5],V=r[9],X=r[13],J=r[2],k=r[6],$=r[10],K=r[14],te=r[3],oe=r[7],ue=r[11],le=r[15];return a[0]=s*S+o*I+l*J+c*te,a[4]=s*T+o*P+l*k+c*oe,a[8]=s*_+o*V+l*$+c*ue,a[12]=s*E+o*X+l*K+c*le,a[1]=u*S+d*I+f*J+h*te,a[5]=u*T+d*P+f*k+h*oe,a[9]=u*_+d*V+f*$+h*ue,a[13]=u*E+d*X+f*K+h*le,a[2]=v*S+x*I+m*J+p*te,a[6]=v*T+x*P+m*k+p*oe,a[10]=v*_+x*V+m*$+p*ue,a[14]=v*E+x*X+m*K+p*le,a[3]=C*S+R*I+y*J+b*te,a[7]=C*T+R*P+y*k+b*oe,a[11]=C*_+R*V+y*$+b*ue,a[15]=C*E+R*X+y*K+b*le,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],h=e[14],v=e[3],x=e[7],m=e[11],p=e[15],C=l*h-c*f,R=o*h-c*d,y=o*f-l*d,b=s*h-c*u,S=s*f-l*u,T=s*d-o*u;return t*(x*C-m*R+p*y)-i*(v*C-m*b+p*S)+r*(v*R-x*b+p*T)-a*(v*y-x*S+m*T)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],a=e[1],s=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(s*u-o*c)-i*(a*u-o*l)+r*(a*c-s*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],h=e[11],v=e[12],x=e[13],m=e[14],p=e[15],C=t*o-i*s,R=t*l-r*s,y=t*c-a*s,b=i*l-r*o,S=i*c-a*o,T=r*c-a*l,_=u*x-d*v,E=u*m-f*v,I=u*p-h*v,P=d*m-f*x,V=d*p-h*x,X=f*p-h*m,J=C*X-R*V+y*P+b*I-S*E+T*_;if(J===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/J;return e[0]=(o*X-l*V+c*P)*k,e[1]=(r*V-i*X-a*P)*k,e[2]=(x*T-m*S+p*b)*k,e[3]=(f*S-d*T-h*b)*k,e[4]=(l*I-s*X-c*E)*k,e[5]=(t*X-r*I+a*E)*k,e[6]=(m*y-v*T-p*R)*k,e[7]=(u*T-f*y+h*R)*k,e[8]=(s*V-o*I+c*_)*k,e[9]=(i*I-t*V-a*_)*k,e[10]=(v*S-x*y+p*C)*k,e[11]=(d*y-u*S-h*C)*k,e[12]=(o*E-s*P-l*_)*k,e[13]=(t*P-i*E+r*_)*k,e[14]=(x*R-v*b-m*C)*k,e[15]=(u*b-d*R+f*C)*k,this}scale(e){const t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,l=e.z,c=a*s,u=a*o;return this.set(c*s+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*s,0,c*l-r*o,u*l+r*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,u=s+s,d=o+o,f=a*c,h=a*u,v=a*d,x=s*u,m=s*d,p=o*d,C=l*c,R=l*u,y=l*d,b=i.x,S=i.y,T=i.z;return r[0]=(1-(x+p))*b,r[1]=(h+y)*b,r[2]=(v-R)*b,r[3]=0,r[4]=(h-y)*S,r[5]=(1-(f+p))*S,r[6]=(m+C)*S,r[7]=0,r[8]=(v+R)*T,r[9]=(m-C)*T,r[10]=(1-(f+x))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let s=Hr.set(r[0],r[1],r[2]).length();const o=Hr.set(r[4],r[5],r[6]).length(),l=Hr.set(r[8],r[9],r[10]).length();a<0&&(s=-s),ai.copy(this);const c=1/s,u=1/o,d=1/l;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=u,ai.elements[5]*=u,ai.elements[6]*=u,ai.elements[8]*=d,ai.elements[9]*=d,ai.elements[10]*=d,t.setFromRotationMatrix(ai),i.x=s,i.y=o,i.z=l,this}makePerspective(e,t,i,r,a,s,o=Ai,l=!1){const c=this.elements,u=2*a/(t-e),d=2*a/(i-r),f=(t+e)/(t-e),h=(i+r)/(i-r);let v,x;if(l)v=a/(s-a),x=s*a/(s-a);else if(o===Ai)v=-(s+a)/(s-a),x=-2*s*a/(s-a);else if(o===Xs)v=-s/(s-a),x=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=Ai,l=!1){const c=this.elements,u=2/(t-e),d=2/(i-r),f=-(t+e)/(t-e),h=-(i+r)/(i-r);let v,x;if(l)v=1/(s-a),x=s/(s-a);else if(o===Ai)v=-2/(s-a),x=-(s+a)/(s-a);else if(o===Xs)v=-1/(s-a),x=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Hr=new Y,ai=new Qt,Um=new Y(0,0,0),Fm=new Y(1,1,1),Xi=new Y,ss=new Y,kn=new Y,Qc=new Qt,jc=new va;class Pr{constructor(e=0,t=0,i=0,r=Pr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],u=r[9],d=r[2],f=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(At(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-At(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(At(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-At(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(At(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-At(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,h),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Qc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jc.setFromEuler(this),this.setFromQuaternion(jc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pr.DEFAULT_ORDER="XYZ";class rd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Om=0;const eu=new Y,Wr=new va,Ii=new Qt,os=new Y,ba=new Y,Bm=new Y,km=new va,tu=new Y(1,0,0),nu=new Y(0,1,0),iu=new Y(0,0,1),ru={type:"added"},zm={type:"removed"},Xr={type:"childadded",child:null},To={type:"childremoved",child:null};class Gn extends Dr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Gn.DEFAULT_UP.clone();const e=new Y,t=new Pr,i=new va,r=new Y(1,1,1);function a(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Qt},normalMatrix:{value:new at}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=Gn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.premultiply(Wr),this}rotateX(e){return this.rotateOnAxis(tu,e)}rotateY(e){return this.rotateOnAxis(nu,e)}rotateZ(e){return this.rotateOnAxis(iu,e)}translateOnAxis(e,t){return eu.copy(e).applyQuaternion(this.quaternion),this.position.add(eu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tu,e)}translateY(e){return this.translateOnAxis(nu,e)}translateZ(e){return this.translateOnAxis(iu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?os.copy(e):os.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(ba,os,this.up):Ii.lookAt(os,ba,this.up),this.quaternion.setFromRotationMatrix(Ii),r&&(Ii.extractRotation(r.matrixWorld),Wr.setFromRotationMatrix(Ii),this.quaternion.premultiply(Wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(It("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ru),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null):It("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zm),To.child=e,this.dispatchEvent(To),To.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ru),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,e,Bm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,km,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*r,a[13]+=i-a[1]*t-a[5]*i-a[9]*r,a[14]+=r-a[2]*t-a[6]*i-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];a(e.shapes,d)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){const o=s(e.geometries),l=s(e.materials),c=s(e.textures),u=s(e.images),d=s(e.shapes),f=s(e.skeletons),h=s(e.animations),v=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),h.length>0&&(i.animations=h),v.length>0&&(i.nodes=v)}return i.object=r,i;function s(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Gn.DEFAULT_UP=new Y(0,1,0);Gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Si extends Gn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Vm={type:"move"};class wo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,v=.005;c.inputState.pinching&&f>h+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=h-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vm)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Si;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},ls={h:0,s:0,l:0};function Ao(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Dt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Et.workingColorSpace){return this.r=e,this.g=t,this.b=i,Et.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Et.workingColorSpace){if(e=Rm(e,1),t=At(t,0,1),i=At(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=Ao(s,a,e+1/3),this.g=Ao(s,a,e),this.b=Ao(s,a,e-1/3)}return Et.colorSpaceToWorking(this,r),this}setStyle(e,t=Jn){function i(a){a!==void 0&&parseFloat(a)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jn){const i=ad[e.toLowerCase()];return i!==void 0?this.setHex(i,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}copyLinearToSRGB(e){return this.r=ca(e.r),this.g=ca(e.g),this.b=ca(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jn){return Et.workingToColorSpace(bn.copy(this),e),Math.round(At(bn.r*255,0,255))*65536+Math.round(At(bn.g*255,0,255))*256+Math.round(At(bn.b*255,0,255))}getHexString(e=Jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.workingToColorSpace(bn.copy(this),t);const i=bn.r,r=bn.g,a=bn.b,s=Math.max(i,r,a),o=Math.min(i,r,a);let l,c;const u=(o+s)/2;if(o===s)l=0,c=0;else{const d=s-o;switch(c=u<=.5?d/(s+o):d/(2-s-o),s){case i:l=(r-a)/d+(r<a?6:0);break;case r:l=(a-i)/d+2;break;case a:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Et.workingColorSpace){return Et.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=Jn){Et.workingToColorSpace(bn.copy(this),e);const t=bn.r,i=bn.g,r=bn.b;return e!==Jn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL(ls);const i=yo(qi.h,ls.h,t),r=yo(qi.s,ls.s,t),a=yo(qi.l,ls.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const bn=new Dt;Dt.NAMES=ad;class au extends Gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pr,this.environmentIntensity=1,this.environmentRotation=new Pr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const si=new Y,Li=new Y,Ro=new Y,Di=new Y,qr=new Y,Yr=new Y,su=new Y,Co=new Y,Po=new Y,Io=new Y,Lo=new ln,Do=new ln,No=new ln;class fi{constructor(e=new Y,t=new Y,i=new Y){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),si.subVectors(e,t),r.cross(si);const a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){si.subVectors(r,t),Li.subVectors(i,t),Ro.subVectors(e,t);const s=si.dot(si),o=si.dot(Li),l=si.dot(Ro),c=Li.dot(Li),u=Li.dot(Ro),d=s*c-o*o;if(d===0)return a.set(0,0,0),null;const f=1/d,h=(c*l-o*u)*f,v=(s*u-o*l)*f;return a.set(1-h-v,v,h)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,i,r,a,s,o,l){return this.getBarycoord(e,t,i,r,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Di.x),l.addScaledVector(s,Di.y),l.addScaledVector(o,Di.z),l)}static getInterpolatedAttribute(e,t,i,r,a,s){return Lo.setScalar(0),Do.setScalar(0),No.setScalar(0),Lo.fromBufferAttribute(e,t),Do.fromBufferAttribute(e,i),No.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Lo,a.x),s.addScaledVector(Do,a.y),s.addScaledVector(No,a.z),s}static isFrontFacing(e,t,i,r){return si.subVectors(i,t),Li.subVectors(e,t),si.cross(Li).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),si.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return fi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return fi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return fi.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return fi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return fi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,a=this.c;let s,o;qr.subVectors(r,i),Yr.subVectors(a,i),Co.subVectors(e,i);const l=qr.dot(Co),c=Yr.dot(Co);if(l<=0&&c<=0)return t.copy(i);Po.subVectors(e,r);const u=qr.dot(Po),d=Yr.dot(Po);if(u>=0&&d<=u)return t.copy(r);const f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return s=l/(l-u),t.copy(i).addScaledVector(qr,s);Io.subVectors(e,a);const h=qr.dot(Io),v=Yr.dot(Io);if(v>=0&&h<=v)return t.copy(a);const x=h*c-l*v;if(x<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(i).addScaledVector(Yr,o);const m=u*v-h*d;if(m<=0&&d-u>=0&&h-v>=0)return su.subVectors(a,r),o=(d-u)/(d-u+(h-v)),t.copy(r).addScaledVector(su,o);const p=1/(m+x+f);return s=x*p,o=f*p,t.copy(i).addScaledVector(qr,s).addScaledVector(Yr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ja{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,oi):oi.fromBufferAttribute(a,s),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),cs.copy(i.boundingBox)),cs.applyMatrix4(e.matrixWorld),this.union(cs)}const r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ea),us.subVectors(this.max,Ea),Kr.subVectors(e.a,Ea),Zr.subVectors(e.b,Ea),$r.subVectors(e.c,Ea),Yi.subVectors(Zr,Kr),Ki.subVectors($r,Zr),ur.subVectors(Kr,$r);let t=[0,-Yi.z,Yi.y,0,-Ki.z,Ki.y,0,-ur.z,ur.y,Yi.z,0,-Yi.x,Ki.z,0,-Ki.x,ur.z,0,-ur.x,-Yi.y,Yi.x,0,-Ki.y,Ki.x,0,-ur.y,ur.x,0];return!Uo(t,Kr,Zr,$r,us)||(t=[1,0,0,0,1,0,0,0,1],!Uo(t,Kr,Zr,$r,us))?!1:(fs.crossVectors(Yi,Ki),t=[fs.x,fs.y,fs.z],Uo(t,Kr,Zr,$r,us))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ni=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],oi=new Y,cs=new Ja,Kr=new Y,Zr=new Y,$r=new Y,Yi=new Y,Ki=new Y,ur=new Y,Ea=new Y,us=new Y,fs=new Y,fr=new Y;function Uo(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){fr.fromArray(n,a);const o=r.x*Math.abs(fr.x)+r.y*Math.abs(fr.y)+r.z*Math.abs(fr.z),l=e.dot(fr),c=t.dot(fr),u=i.dot(fr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const un=new Y,ds=new Ut;let Gm=0;class ei extends Dr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Kl,this.updateRanges=[],this.gpuType=wi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ds.fromBufferAttribute(this,t),ds.applyMatrix3(e),this.setXY(t,ds.x,ds.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyMatrix3(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ti(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Wt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ti(t,this.array)),t}setX(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ti(t,this.array)),t}setY(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ti(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ti(t,this.array)),t}setW(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),i=Wt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),i=Wt(i,this.array),r=Wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),i=Wt(i,this.array),r=Wt(r,this.array),a=Wt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Kl&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class sd extends ei{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class od extends ei{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Bi extends ei{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Hm=new Ja,Ta=new Y,Fo=new Y;class ua{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Hm.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ta.subVectors(e,this.center);const t=Ta.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ta,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ta.copy(e.center).add(Fo)),this.expandByPoint(Ta.copy(e.center).sub(Fo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Wm=0;const Kn=new Qt,Oo=new Gn,Jr=new Y,zn=new Ja,wa=new Ja,vn=new Y;class ti extends Dr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Em(e)?od:sd)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new at().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,i){return Kn.makeTranslation(e,t,i),this.applyMatrix4(Kn),this}scale(e,t,i){return Kn.makeScale(e,t,i),this.applyMatrix4(Kn),this}lookAt(e){return Oo.lookAt(e),Oo.updateMatrix(),this.applyMatrix4(Oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jr).negate(),this.translate(Jr.x,Jr.y,Jr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,a=e.length;r<a;r++){const s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Bi(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ja);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){It("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const a=t[i];zn.setFromBufferAttribute(a),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&It('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ua);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){It("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){const i=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){const o=t[a];wa.setFromBufferAttribute(o),this.morphTargetsRelative?(vn.addVectors(zn.min,wa.min),zn.expandByPoint(vn),vn.addVectors(zn.max,wa.max),zn.expandByPoint(vn)):(zn.expandByPoint(wa.min),zn.expandByPoint(wa.max))}zn.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)vn.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(vn));if(t)for(let a=0,s=t.length;a<s;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)vn.fromBufferAttribute(o,c),l&&(Jr.fromBufferAttribute(e,c),vn.add(Jr)),r=Math.max(r,i.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&It('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){It("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,a=t.uv;let s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new ei(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));const o=[],l=[];for(let _=0;_<i.count;_++)o[_]=new Y,l[_]=new Y;const c=new Y,u=new Y,d=new Y,f=new Ut,h=new Ut,v=new Ut,x=new Y,m=new Y;function p(_,E,I){c.fromBufferAttribute(i,_),u.fromBufferAttribute(i,E),d.fromBufferAttribute(i,I),f.fromBufferAttribute(a,_),h.fromBufferAttribute(a,E),v.fromBufferAttribute(a,I),u.sub(c),d.sub(c),h.sub(f),v.sub(f);const P=1/(h.x*v.y-v.x*h.y);isFinite(P)&&(x.copy(u).multiplyScalar(v.y).addScaledVector(d,-h.y).multiplyScalar(P),m.copy(d).multiplyScalar(h.x).addScaledVector(u,-v.x).multiplyScalar(P),o[_].add(x),o[E].add(x),o[I].add(x),l[_].add(m),l[E].add(m),l[I].add(m))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let _=0,E=C.length;_<E;++_){const I=C[_],P=I.start,V=I.count;for(let X=P,J=P+V;X<J;X+=3)p(e.getX(X+0),e.getX(X+1),e.getX(X+2))}const R=new Y,y=new Y,b=new Y,S=new Y;function T(_){b.fromBufferAttribute(r,_),S.copy(b);const E=o[_];R.copy(E),R.sub(b.multiplyScalar(b.dot(E))).normalize(),y.crossVectors(S,E);const P=y.dot(l[_])<0?-1:1;s.setXYZW(_,R.x,R.y,R.z,P)}for(let _=0,E=C.length;_<E;++_){const I=C[_],P=I.start,V=I.count;for(let X=P,J=P+V;X<J;X+=3)T(e.getX(X+0)),T(e.getX(X+1)),T(e.getX(X+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ei(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,h=i.count;f<h;f++)i.setXYZ(f,0,0,0);const r=new Y,a=new Y,s=new Y,o=new Y,l=new Y,c=new Y,u=new Y,d=new Y;if(e)for(let f=0,h=e.count;f<h;f+=3){const v=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,x),s.fromBufferAttribute(t,m),u.subVectors(s,a),d.subVectors(r,a),u.cross(d),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,h=t.count;f<h;f+=3)r.fromBufferAttribute(t,f+0),a.fromBufferAttribute(t,f+1),s.fromBufferAttribute(t,f+2),u.subVectors(s,a),d.subVectors(r,a),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)vn.fromBufferAttribute(e,t),vn.normalize(),e.setXYZ(t,vn.x,vn.y,vn.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u);let h=0,v=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?h=l[x]*o.data.stride+o.offset:h=l[x]*u;for(let p=0;p<u;p++)f[v++]=c[h++]}return new ei(f,u,d)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ti,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let u=0,d=c.length;u<d;u++){const f=c[u],h=e(f,i);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let o=0,l=s.length;o<l;o++){const c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){const h=c[d];u.push(h.toJSON(e.data))}u.length>0&&(r[l]=u,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const a=e.morphAttributes;for(const c in a){const u=[],d=a[c];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let c=0,u=s.length;c<u;c++){const d=s[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ou{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Kl,this.updateRanges=[],this.version=0,this.uuid=tr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=tr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=tr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Rn=new Y;class ji{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Ti(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Wt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ti(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ti(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ti(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ti(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Wt(t,this.array),i=Wt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Wt(t,this.array),i=Wt(i,this.array),r=Wt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=Wt(t,this.array),i=Wt(i,this.array),r=Wt(r,this.array),a=Wt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){Ys("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new ei(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ji(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ys("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let Xm=0;class js extends Dr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=tr(),this.name="",this.type="Material",this.blending=oa,this.side=ar,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ll,this.blendDst=Mr,this.blendEquation=ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vr,this.stencilZFail=Vr,this.stencilZPass=Vr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==oa&&(i.blending=this.blending),this.side!==ar&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ll&&(i.blendSrc=this.blendSrc),this.blendDst!==Mr&&(i.blendDst=this.blendDst),this.blendEquation!==ui&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==sr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Vr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Vr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){const s=[];for(const o in a){const l=a[o];delete l.metadata,s.push(l)}return s}if(t){const a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Dt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ut().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ut().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ui=new Y,Bo=new Y,hs=new Y,Zi=new Y,ko=new Y,ps=new Y,zo=new Y;class qm{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Bo.copy(e).add(t).multiplyScalar(.5),hs.copy(t).sub(e).normalize(),Zi.copy(this.origin).sub(Bo);const a=e.distanceTo(t)*.5,s=-this.direction.dot(hs),o=Zi.dot(this.direction),l=-Zi.dot(hs),c=Zi.lengthSq(),u=Math.abs(1-s*s);let d,f,h,v;if(u>0)if(d=s*l-o,f=s*o-l,v=a*u,d>=0)if(f>=-v)if(f<=v){const x=1/u;d*=x,f*=x,h=d*(d+s*f+2*o)+f*(s*d+f+2*l)+c}else f=a,d=Math.max(0,-(s*f+o)),h=-d*d+f*(f+2*l)+c;else f=-a,d=Math.max(0,-(s*f+o)),h=-d*d+f*(f+2*l)+c;else f<=-v?(d=Math.max(0,-(-s*a+o)),f=d>0?-a:Math.min(Math.max(-a,-l),a),h=-d*d+f*(f+2*l)+c):f<=v?(d=0,f=Math.min(Math.max(-a,-l),a),h=f*(f+2*l)+c):(d=Math.max(0,-(s*a+o)),f=d>0?a:Math.min(Math.max(-a,-l),a),h=-d*d+f*(f+2*l)+c);else f=s>0?-a:a,d=Math.max(0,-(s*f+o)),h=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Bo).addScaledVector(hs,f),h}intersectSphere(e,t){Ui.subVectors(e.center,this.origin);const i=Ui.dot(this.direction),r=Ui.dot(Ui)-i*i,a=e.radius*e.radius;if(r>a)return null;const s=Math.sqrt(a-r),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(a=(e.min.y-f.y)*u,s=(e.max.y-f.y)*u):(a=(e.max.y-f.y)*u,s=(e.min.y-f.y)*u),i>s||a>r||((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,i,r,a){ko.subVectors(t,e),ps.subVectors(i,e),zo.crossVectors(ko,ps);let s=this.direction.dot(zo),o;if(s>0){if(r)return null;o=1}else if(s<0)o=-1,s=-s;else return null;Zi.subVectors(this.origin,e);const l=o*this.direction.dot(ps.crossVectors(Zi,ps));if(l<0)return null;const c=o*this.direction.dot(ko.cross(Zi));if(c<0||l+c>s)return null;const u=-o*Zi.dot(zo);return u<0?null:this.at(u/s,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ld extends js{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pr,this.combine=zf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const lu=new Qt,dr=new qm,ms=new ua,cu=new Y,gs=new Y,vs=new Y,_s=new Y,Vo=new Y,xs=new Y,uu=new Y,ys=new Y;class Ln extends Gn{constructor(e=new ti,t=new ld){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(a&&o){xs.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const u=o[l],d=a[l];u!==0&&(Vo.fromBufferAttribute(d,e),s?xs.addScaledVector(Vo,u):xs.addScaledVector(Vo.sub(t),u))}t.add(xs)}return t}raycast(e,t){const i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ms.copy(i.boundingSphere),ms.applyMatrix4(a),dr.copy(e.ray).recast(e.near),!(ms.containsPoint(dr.origin)===!1&&(dr.intersectSphere(ms,cu)===null||dr.origin.distanceToSquared(cu)>(e.far-e.near)**2))&&(lu.copy(a).invert(),dr.copy(e.ray).applyMatrix4(lu),!(i.boundingBox!==null&&dr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,dr)))}_computeIntersections(e,t,i){let r;const a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,d=a.attributes.normal,f=a.groups,h=a.drawRange;if(o!==null)if(Array.isArray(s))for(let v=0,x=f.length;v<x;v++){const m=f[v],p=s[m.materialIndex],C=Math.max(m.start,h.start),R=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let y=C,b=R;y<b;y+=3){const S=o.getX(y),T=o.getX(y+1),_=o.getX(y+2);r=Ms(this,p,e,i,c,u,d,S,T,_),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const v=Math.max(0,h.start),x=Math.min(o.count,h.start+h.count);for(let m=v,p=x;m<p;m+=3){const C=o.getX(m),R=o.getX(m+1),y=o.getX(m+2);r=Ms(this,s,e,i,c,u,d,C,R,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(s))for(let v=0,x=f.length;v<x;v++){const m=f[v],p=s[m.materialIndex],C=Math.max(m.start,h.start),R=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let y=C,b=R;y<b;y+=3){const S=y,T=y+1,_=y+2;r=Ms(this,p,e,i,c,u,d,S,T,_),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const v=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let m=v,p=x;m<p;m+=3){const C=m,R=m+1,y=m+2;r=Ms(this,s,e,i,c,u,d,C,R,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Ym(n,e,t,i,r,a,s,o){let l;if(e.side===Fn?l=i.intersectTriangle(s,a,r,!0,o):l=i.intersectTriangle(r,a,s,e.side===ar,o),l===null)return null;ys.copy(o),ys.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ys);return c<t.near||c>t.far?null:{distance:c,point:ys.clone(),object:n}}function Ms(n,e,t,i,r,a,s,o,l,c){n.getVertexPosition(o,gs),n.getVertexPosition(l,vs),n.getVertexPosition(c,_s);const u=Ym(n,e,t,i,gs,vs,_s,uu);if(u){const d=new Y;fi.getBarycoord(uu,gs,vs,_s,d),r&&(u.uv=fi.getInterpolatedAttribute(r,o,l,c,d,new Ut)),a&&(u.uv1=fi.getInterpolatedAttribute(a,o,l,c,d,new Ut)),s&&(u.normal=fi.getInterpolatedAttribute(s,o,l,c,d,new Y),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new Y,materialIndex:0};fi.getNormal(gs,vs,_s,f.normal),u.face=f,u.barycoord=d}return u}class cd extends wn{constructor(e=null,t=1,i=1,r,a,s,o,l,c=$t,u=$t,d,f){super(null,s,o,l,c,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Go=new Y,Km=new Y,Zm=new at;class mr{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Go.subVectors(i,t).cross(Km.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(Go),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Zm.getNormalMatrix(e),r=this.coplanarPoint(Go).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const hr=new ua,$m=new Ut(.5,.5),Ss=new Y;class ud{constructor(e=new mr,t=new mr,i=new mr,r=new mr,a=new mr,s=new mr){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ai,i=!1){const r=this.planes,a=e.elements,s=a[0],o=a[1],l=a[2],c=a[3],u=a[4],d=a[5],f=a[6],h=a[7],v=a[8],x=a[9],m=a[10],p=a[11],C=a[12],R=a[13],y=a[14],b=a[15];if(r[0].setComponents(c-s,h-u,p-v,b-C).normalize(),r[1].setComponents(c+s,h+u,p+v,b+C).normalize(),r[2].setComponents(c+o,h+d,p+x,b+R).normalize(),r[3].setComponents(c-o,h-d,p-x,b-R).normalize(),i)r[4].setComponents(l,f,m,y).normalize(),r[5].setComponents(c-l,h-f,p-m,b-y).normalize();else if(r[4].setComponents(c-l,h-f,p-m,b-y).normalize(),t===Ai)r[5].setComponents(c+l,h+f,p+m,b+y).normalize();else if(t===Xs)r[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hr)}intersectsSprite(e){hr.center.set(0,0,0);const t=$m.distanceTo(e.center);return hr.radius=.7071067811865476+t,hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(hr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Ss.x=r.normal.x>0?e.max.x:e.min.x,Ss.y=r.normal.y>0?e.max.y:e.min.y,Ss.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ss)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class fd extends wn{constructor(e=[],t=Rr,i,r,a,s,o,l,c,u){super(e,t,i,r,a,s,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Jm extends wn{constructor(e,t,i,r,a,s,o,l,c){super(e,t,i,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ki extends wn{constructor(e,t,i=Vn,r,a,s,o=$t,l=$t,c,u=jn,d=1){if(u!==jn&&u!==br)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,r,a,s,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Mc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Qm extends ki{constructor(e,t=Vn,i=Rr,r,a,s=$t,o=$t,l,c=jn){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,r,a,s,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class dd extends wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Qa extends ti{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};const o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);const l=[],c=[],u=[],d=[];let f=0,h=0;v("z","y","x",-1,-1,i,t,e,s,a,0),v("z","y","x",1,-1,i,t,-e,s,a,1),v("x","z","y",1,1,e,i,t,r,s,2),v("x","z","y",1,-1,e,i,-t,r,s,3),v("x","y","z",1,-1,e,t,i,r,a,4),v("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new Bi(c,3)),this.setAttribute("normal",new Bi(u,3)),this.setAttribute("uv",new Bi(d,2));function v(x,m,p,C,R,y,b,S,T,_,E){const I=y/T,P=b/_,V=y/2,X=b/2,J=S/2,k=T+1,$=_+1;let K=0,te=0;const oe=new Y;for(let ue=0;ue<$;ue++){const le=ue*P-X;for(let Ce=0;Ce<k;Ce++){const Tt=Ce*I-V;oe[x]=Tt*C,oe[m]=le*R,oe[p]=J,c.push(oe.x,oe.y,oe.z),oe[x]=0,oe[m]=0,oe[p]=S>0?1:-1,u.push(oe.x,oe.y,oe.z),d.push(Ce/T),d.push(1-ue/_),K+=1}}for(let ue=0;ue<_;ue++)for(let le=0;le<T;le++){const Ce=f+le+k*ue,Tt=f+le+k*(ue+1),Lt=f+(le+1)+k*(ue+1),it=f+(le+1)+k*ue;l.push(Ce,Tt,it),l.push(Tt,Lt,it),te+=6}o.addGroup(h,te,E),h+=te,f+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qa(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class eo extends ti{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const a=e/2,s=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,d=e/o,f=t/l,h=[],v=[],x=[],m=[];for(let p=0;p<u;p++){const C=p*f-s;for(let R=0;R<c;R++){const y=R*d-a;v.push(y,-C,0),x.push(0,0,1),m.push(R/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let C=0;C<o;C++){const R=C+c*p,y=C+c*(p+1),b=C+1+c*(p+1),S=C+1+c*p;h.push(R,y,S),h.push(y,b,S)}this.setIndex(h),this.setAttribute("position",new Bi(v,3)),this.setAttribute("normal",new Bi(x,3)),this.setAttribute("uv",new Bi(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new eo(e.width,e.height,e.widthSegments,e.heightSegments)}}function da(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(fu(r))r.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(fu(r[0])){const a=[];for(let s=0,o=r.length;s<o;s++)a[s]=r[s].clone();e[t][i]=a}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Cn(n){const e={};for(let t=0;t<n.length;t++){const i=da(n[t]);for(const r in i)e[r]=i[r]}return e}function fu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function jm(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function hd(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}const e0={clone:da,merge:Cn};var t0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ri extends js{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=t0,this.fragmentShader=n0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=da(e.uniforms),this.uniformsGroups=jm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Dt().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ut().fromArray(r.value);break;case"v3":this.uniforms[i].value=new Y().fromArray(r.value);break;case"v4":this.uniforms[i].value=new ln().fromArray(r.value);break;case"m3":this.uniforms[i].value=new at().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Qt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class gr extends Ri{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class i0 extends js{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class r0 extends js{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const bs=new Y,Es=new va,xi=new Y;class Sc extends Gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bs,Es,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bs,Es,xi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(bs,Es,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bs,Es,xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const $i=new Y,du=new Ut,hu=new Ut;class ci extends Sc{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Zl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(xo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zl*2*Math.atan(Math.tan(xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($i.x,$i.y).multiplyScalar(-e/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($i.x,$i.y).multiplyScalar(-e/$i.z)}getViewSize(e,t){return this.getViewBounds(e,du,hu),t.subVectors(hu,du)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(xo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r;const s=this.view;if(this.view!==null&&this.view.enabled){const l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class pd extends Sc{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let a=i-e,s=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Qr=-90,jr=1;class a0 extends Gn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ci(Qr,jr,e,t);r.layers=this.layers,this.add(r);const a=new ci(Qr,jr,e,t);a.layers=this.layers,this.add(a);const s=new ci(Qr,jr,e,t);s.layers=this.layers,this.add(s);const o=new ci(Qr,jr,e,t);o.layers=this.layers,this.add(o);const l=new ci(Qr,jr,e,t);l.layers=this.layers,this.add(l);const c=new ci(Qr,jr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,l]=t;for(const c of t)this.remove(c);if(e===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Xs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,s,o,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,h),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class s0 extends ci{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class md{static{md.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){const a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=r,this}}function pu(n,e,t,i){const r=o0(i);switch(t){case jf:return n*e;case td:return n*e/r.components*r.byteLength;case gc:return n*e/r.components*r.byteLength;case Cr:return n*e*2/r.components*r.byteLength;case vc:return n*e*2/r.components*r.byteLength;case ed:return n*e*3/r.components*r.byteLength;case Tn:return n*e*4/r.components*r.byteLength;case _c:return n*e*4/r.components*r.byteLength;case Ds:case Ns:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Us:case Fs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xl:case Ml:return Math.max(n,16)*Math.max(e,8)/4;case _l:case yl:return Math.max(n,8)*Math.max(e,8)/2;case Sl:case bl:case Tl:case wl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case El:case Gs:case Al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Il:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case kl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case zl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Vl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Gl:case Hl:case Wl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Xl:case ql:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Hs:case Yl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function o0(n){switch(n){case xn:case Zf:return{byteLength:1,components:1};case Ga:case $f:case zi:return{byteLength:2,components:1};case pc:case mc:return{byteLength:2,components:4};case Vn:case hc:case wi:return{byteLength:4,components:1};case Jf:case Qf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:dc}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=dc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function gd(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function l0(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),o.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const u=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,u);else{d.sort((h,v)=>h.start-v.start);let f=0;for(let h=1;h<d.length;h++){const v=d[f],x=d[h];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++f,d[f]=x)}d.length=f+1;for(let h=0,v=d.length;h<v;h++){const x=d[h];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:a,update:s}}var c0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,u0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,f0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,d0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,p0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,m0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,g0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,v0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,_0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,x0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,y0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,S0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,b0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,P0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,I0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,L0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,D0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,N0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,U0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,O0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,k0="gl_FragColor = linearToOutputTexel( gl_FragColor );",z0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,V0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,H0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,W0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,q0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,K0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,J0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Q0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,j0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,eg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,tg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ng=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ig=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ag=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,og=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,cg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ug=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fg=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_g=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,xg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Eg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,wg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ag=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Rg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ig=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Dg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ug=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Og=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,kg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,qg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Yg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Kg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Zg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$g=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Jg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,jg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ev=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,iv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,rv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,lv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const cv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,gv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,vv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,_v=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,xv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Sv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ev=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Av=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Rv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Pv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Iv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Nv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Uv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ov=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Bv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,kv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Gv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,gt={alphahash_fragment:c0,alphahash_pars_fragment:u0,alphamap_fragment:f0,alphamap_pars_fragment:d0,alphatest_fragment:h0,alphatest_pars_fragment:p0,aomap_fragment:m0,aomap_pars_fragment:g0,batching_pars_vertex:v0,batching_vertex:_0,begin_vertex:x0,beginnormal_vertex:y0,bsdfs:M0,iridescence_fragment:S0,bumpmap_pars_fragment:b0,clipping_planes_fragment:E0,clipping_planes_pars_fragment:T0,clipping_planes_pars_vertex:w0,clipping_planes_vertex:A0,color_fragment:R0,color_pars_fragment:C0,color_pars_vertex:P0,color_vertex:I0,common:L0,cube_uv_reflection_fragment:D0,defaultnormal_vertex:N0,displacementmap_pars_vertex:U0,displacementmap_vertex:F0,emissivemap_fragment:O0,emissivemap_pars_fragment:B0,colorspace_fragment:k0,colorspace_pars_fragment:z0,envmap_fragment:V0,envmap_common_pars_fragment:G0,envmap_pars_fragment:H0,envmap_pars_vertex:W0,envmap_physical_pars_fragment:tg,envmap_vertex:X0,fog_vertex:q0,fog_pars_vertex:Y0,fog_fragment:K0,fog_pars_fragment:Z0,gradientmap_pars_fragment:$0,lightmap_pars_fragment:J0,lights_lambert_fragment:Q0,lights_lambert_pars_fragment:j0,lights_pars_begin:eg,lights_toon_fragment:ng,lights_toon_pars_fragment:ig,lights_phong_fragment:rg,lights_phong_pars_fragment:ag,lights_physical_fragment:sg,lights_physical_pars_fragment:og,lights_fragment_begin:lg,lights_fragment_maps:cg,lights_fragment_end:ug,lightprobes_pars_fragment:fg,logdepthbuf_fragment:dg,logdepthbuf_pars_fragment:hg,logdepthbuf_pars_vertex:pg,logdepthbuf_vertex:mg,map_fragment:gg,map_pars_fragment:vg,map_particle_fragment:_g,map_particle_pars_fragment:xg,metalnessmap_fragment:yg,metalnessmap_pars_fragment:Mg,morphinstance_vertex:Sg,morphcolor_vertex:bg,morphnormal_vertex:Eg,morphtarget_pars_vertex:Tg,morphtarget_vertex:wg,normal_fragment_begin:Ag,normal_fragment_maps:Rg,normal_pars_fragment:Cg,normal_pars_vertex:Pg,normal_vertex:Ig,normalmap_pars_fragment:Lg,clearcoat_normal_fragment_begin:Dg,clearcoat_normal_fragment_maps:Ng,clearcoat_pars_fragment:Ug,iridescence_pars_fragment:Fg,opaque_fragment:Og,packing:Bg,premultiplied_alpha_fragment:kg,project_vertex:zg,dithering_fragment:Vg,dithering_pars_fragment:Gg,roughnessmap_fragment:Hg,roughnessmap_pars_fragment:Wg,shadowmap_pars_fragment:Xg,shadowmap_pars_vertex:qg,shadowmap_vertex:Yg,shadowmask_pars_fragment:Kg,skinbase_vertex:Zg,skinning_pars_vertex:$g,skinning_vertex:Jg,skinnormal_vertex:Qg,specularmap_fragment:jg,specularmap_pars_fragment:ev,tonemapping_fragment:tv,tonemapping_pars_fragment:nv,transmission_fragment:iv,transmission_pars_fragment:rv,uv_pars_fragment:av,uv_pars_vertex:sv,uv_vertex:ov,worldpos_vertex:lv,background_vert:cv,background_frag:uv,backgroundCube_vert:fv,backgroundCube_frag:dv,cube_vert:hv,cube_frag:pv,depth_vert:mv,depth_frag:gv,distance_vert:vv,distance_frag:_v,equirect_vert:xv,equirect_frag:yv,linedashed_vert:Mv,linedashed_frag:Sv,meshbasic_vert:bv,meshbasic_frag:Ev,meshlambert_vert:Tv,meshlambert_frag:wv,meshmatcap_vert:Av,meshmatcap_frag:Rv,meshnormal_vert:Cv,meshnormal_frag:Pv,meshphong_vert:Iv,meshphong_frag:Lv,meshphysical_vert:Dv,meshphysical_frag:Nv,meshtoon_vert:Uv,meshtoon_frag:Fv,points_vert:Ov,points_frag:Bv,shadow_vert:kv,shadow_frag:zv,sprite_vert:Vv,sprite_frag:Gv},Ae={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new Y},probesMax:{value:new Y},probesResolution:{value:new Y}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},bi={basic:{uniforms:Cn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:Cn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Dt(0)},envMapIntensity:{value:1}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:Cn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:Cn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:Cn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Dt(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:Cn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:Cn([Ae.points,Ae.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:Cn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:Cn([Ae.common,Ae.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:Cn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:Cn([Ae.sprite,Ae.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distance:{uniforms:Cn([Ae.common,Ae.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distance_vert,fragmentShader:gt.distance_frag},shadow:{uniforms:Cn([Ae.lights,Ae.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};bi.physical={uniforms:Cn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};const Ts={r:0,b:0,g:0},Hv=new Qt,vd=new at;vd.set(-1,0,0,0,1,0,0,0,1);function Wv(n,e,t,i,r,a){const s=new Dt(0);let o=r===!0?0:1,l,c,u=null,d=0,f=null;function h(C){let R=C.isScene===!0?C.background:null;if(R&&R.isTexture){const y=C.backgroundBlurriness>0;R=e.get(R,y)}return R}function v(C){let R=!1;const y=h(C);y===null?m(s,o):y&&y.isColor&&(m(y,1),R=!0);const b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||R)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(C,R){const y=h(R);y&&(y.isCubeTexture||y.mapping===Qs)?(c===void 0&&(c=new Ln(new Qa(1,1,1),new Ri({name:"BackgroundCubeMaterial",uniforms:da(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Hv.makeRotationFromEuler(R.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(vd),c.material.toneMapped=Et.getTransfer(y.colorSpace)!==zt,(u!==y||d!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ln(new eo(2,2),new Ri({name:"BackgroundMaterial",uniforms:da(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:ar,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.toneMapped=Et.getTransfer(y.colorSpace)!==zt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function m(C,R){C.getRGB(Ts,hd(n)),t.buffers.color.setClear(Ts.r,Ts.g,Ts.b,R,a)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(C,R=1){s.set(C),o=R,m(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,m(s,o)},render:v,addToRenderList:x,dispose:p}}function Xv(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let a=r,s=!1;function o(P,V,X,J,k){let $=!1;const K=d(P,J,X,V);a!==K&&(a=K,c(a.object)),$=h(P,J,X,k),$&&v(P,J,X,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),($||s)&&(s=!1,y(P,V,X,J),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function u(P){return n.deleteVertexArray(P)}function d(P,V,X,J){const k=J.wireframe===!0;let $=i[V.id];$===void 0&&($={},i[V.id]=$);const K=P.isInstancedMesh===!0?P.id:0;let te=$[K];te===void 0&&(te={},$[K]=te);let oe=te[X.id];oe===void 0&&(oe={},te[X.id]=oe);let ue=oe[k];return ue===void 0&&(ue=f(l()),oe[k]=ue),ue}function f(P){const V=[],X=[],J=[];for(let k=0;k<t;k++)V[k]=0,X[k]=0,J[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:X,attributeDivisors:J,object:P,attributes:{},index:null}}function h(P,V,X,J){const k=a.attributes,$=V.attributes;let K=0;const te=X.getAttributes();for(const oe in te)if(te[oe].location>=0){const le=k[oe];let Ce=$[oe];if(Ce===void 0&&(oe==="instanceMatrix"&&P.instanceMatrix&&(Ce=P.instanceMatrix),oe==="instanceColor"&&P.instanceColor&&(Ce=P.instanceColor)),le===void 0||le.attribute!==Ce||Ce&&le.data!==Ce.data)return!0;K++}return a.attributesNum!==K||a.index!==J}function v(P,V,X,J){const k={},$=V.attributes;let K=0;const te=X.getAttributes();for(const oe in te)if(te[oe].location>=0){let le=$[oe];le===void 0&&(oe==="instanceMatrix"&&P.instanceMatrix&&(le=P.instanceMatrix),oe==="instanceColor"&&P.instanceColor&&(le=P.instanceColor));const Ce={};Ce.attribute=le,le&&le.data&&(Ce.data=le.data),k[oe]=Ce,K++}a.attributes=k,a.attributesNum=K,a.index=J}function x(){const P=a.newAttributes;for(let V=0,X=P.length;V<X;V++)P[V]=0}function m(P){p(P,0)}function p(P,V){const X=a.newAttributes,J=a.enabledAttributes,k=a.attributeDivisors;X[P]=1,J[P]===0&&(n.enableVertexAttribArray(P),J[P]=1),k[P]!==V&&(n.vertexAttribDivisor(P,V),k[P]=V)}function C(){const P=a.newAttributes,V=a.enabledAttributes;for(let X=0,J=V.length;X<J;X++)V[X]!==P[X]&&(n.disableVertexAttribArray(X),V[X]=0)}function R(P,V,X,J,k,$,K){K===!0?n.vertexAttribIPointer(P,V,X,k,$):n.vertexAttribPointer(P,V,X,J,k,$)}function y(P,V,X,J){x();const k=J.attributes,$=X.getAttributes(),K=V.defaultAttributeValues;for(const te in $){const oe=$[te];if(oe.location>=0){let ue=k[te];if(ue===void 0&&(te==="instanceMatrix"&&P.instanceMatrix&&(ue=P.instanceMatrix),te==="instanceColor"&&P.instanceColor&&(ue=P.instanceColor)),ue!==void 0){const le=ue.normalized,Ce=ue.itemSize,Tt=e.get(ue);if(Tt===void 0)continue;const Lt=Tt.buffer,it=Tt.type,ne=Tt.bytesPerElement,de=it===n.INT||it===n.UNSIGNED_INT||ue.gpuType===hc;if(ue.isInterleavedBufferAttribute){const fe=ue.data,Je=fe.stride,Ye=ue.offset;if(fe.isInstancedInterleavedBuffer){for(let He=0;He<oe.locationSize;He++)p(oe.location+He,fe.meshPerAttribute);P.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let He=0;He<oe.locationSize;He++)m(oe.location+He);n.bindBuffer(n.ARRAY_BUFFER,Lt);for(let He=0;He<oe.locationSize;He++)R(oe.location+He,Ce/oe.locationSize,it,le,Je*ne,(Ye+Ce/oe.locationSize*He)*ne,de)}else{if(ue.isInstancedBufferAttribute){for(let fe=0;fe<oe.locationSize;fe++)p(oe.location+fe,ue.meshPerAttribute);P.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let fe=0;fe<oe.locationSize;fe++)m(oe.location+fe);n.bindBuffer(n.ARRAY_BUFFER,Lt);for(let fe=0;fe<oe.locationSize;fe++)R(oe.location+fe,Ce/oe.locationSize,it,le,Ce*ne,Ce/oe.locationSize*fe*ne,de)}}else if(K!==void 0){const le=K[te];if(le!==void 0)switch(le.length){case 2:n.vertexAttrib2fv(oe.location,le);break;case 3:n.vertexAttrib3fv(oe.location,le);break;case 4:n.vertexAttrib4fv(oe.location,le);break;default:n.vertexAttrib1fv(oe.location,le)}}}}C()}function b(){E();for(const P in i){const V=i[P];for(const X in V){const J=V[X];for(const k in J){const $=J[k];for(const K in $)u($[K].object),delete $[K];delete J[k]}}delete i[P]}}function S(P){if(i[P.id]===void 0)return;const V=i[P.id];for(const X in V){const J=V[X];for(const k in J){const $=J[k];for(const K in $)u($[K].object),delete $[K];delete J[k]}}delete i[P.id]}function T(P){for(const V in i){const X=i[V];for(const J in X){const k=X[J];if(k[P.id]===void 0)continue;const $=k[P.id];for(const K in $)u($[K].object),delete $[K];delete k[P.id]}}}function _(P){for(const V in i){const X=i[V],J=P.isInstancedMesh===!0?P.id:0,k=X[J];if(k!==void 0){for(const $ in k){const K=k[$];for(const te in K)u(K[te].object),delete K[te];delete k[$]}delete X[J],Object.keys(X).length===0&&delete i[V]}}}function E(){I(),s=!0,a!==r&&(a=r,c(a.object))}function I(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:E,resetDefaultState:I,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:_,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:C}}function qv(n,e,t){let i;function r(l){i=l}function a(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function s(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let h=0;h<u;h++)f+=c[h];t.update(f,i,1)}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o}function Yv(n,e,t,i){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(T){return!(T!==Tn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const _=T===zi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==xn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==wi&&!_)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(je("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&f===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),C=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),R=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:C,maxVaryings:R,maxFragmentUniforms:y,maxSamples:b,samples:S}}function Kv(n){const e=this;let t=null,i=0,r=!1,a=!1;const s=new mr,o=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const h=d.length!==0||f||i!==0||r;return r=f,i=d.length,h},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,h){const v=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!r||v===null||v.length===0||a&&!m)a?u(null):c();else{const C=a?0:i,R=C*4;let y=p.clippingState||null;l.value=y,y=u(v,f,R,h);for(let b=0;b!==R;++b)y[b]=t[b];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=C}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,h,v){const x=d!==null?d.length:0;let m=null;if(x!==0){if(m=l.value,v!==!0||m===null){const p=h+x*4,C=f.matrixWorldInverse;o.getNormalMatrix(C),(m===null||m.length<p)&&(m=new Float32Array(p));for(let R=0,y=h;R!==x;++R,y+=4)s.copy(d[R]).applyMatrix4(C,o),s.normal.toArray(m,y),m[y+3]=s.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}const er=4,mu=[.125,.215,.35,.446,.526,.582],vr=20,Zv=256,Aa=new pd,gu=new Dt;let Ho=null,Wo=0,Xo=0,qo=!1;const $v=new Y;class vu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,r=100,a={}){const{size:s=256,position:o=$v}=a;Ho=this._renderer.getRenderTarget(),Wo=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel(),qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Ho,Wo,Xo),this._renderer.xr.enabled=qo,e.scissorTest=!1,ea(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Rr||e.mapping===fa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ho=this._renderer.getRenderTarget(),Wo=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel(),qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:on,minFilter:on,generateMipmaps:!1,type:zi,format:Tn,colorSpace:Wa,depthBuffer:!1},r=_u(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_u(e,t,i);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Jv(a)),this._blurMaterial=jv(a,e,t),this._ggxMaterial=Qv(a,e,t)}return r}_compileMaterial(e){const t=new Ln(new ti,e);this._renderer.compile(t,Aa)}_sceneToCubeUV(e,t,i,r,a){const l=new ci(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,h=d.toneMapping;d.getClearColor(gu),d.toneMapping=gi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ln(new Qa,new ld({name:"PMREM.Background",side:Fn,depthWrite:!1,depthTest:!1})));const x=this._backgroundBox,m=x.material;let p=!1;const C=e.background;C?C.isColor&&(m.color.copy(C),e.background=null,p=!0):(m.color.copy(gu),p=!0);for(let R=0;R<6;R++){const y=R%3;y===0?(l.up.set(0,c[R],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+u[R],a.y,a.z)):y===1?(l.up.set(0,0,c[R]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+u[R],a.z)):(l.up.set(0,c[R],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+u[R]));const b=this._cubeSize;ea(r,y*b,R>2?b:0,b,b),d.setRenderTarget(r),p&&d.render(x,l),d.render(e,l)}d.toneMapping=h,d.autoClear=f,e.background=C}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Rr||e.mapping===fa;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=yu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xu());const a=r?this._cubemapMaterial:this._equirectMaterial,s=this._lodMeshes[0];s.material=a;const o=a.uniforms;o.envMap.value=e;const l=this._cubeSize;ea(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(s,Aa)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodMeshes.length;for(let a=1;a<r;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=i}_applyGGXFilter(e,t,i){const r=this._renderer,a=this._pingPongRenderTarget,s=this._ggxMaterial,o=this._lodMeshes[i];o.material=s;const l=s.uniforms,c=i/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-u*u),f=0+c*1.25,h=d*f,{_lodMax:v}=this,x=this._sizeLods[i],m=3*x*(i>v-er?i-v+er:0),p=4*(this._cubeSize-x);l.envMap.value=e.texture,l.roughness.value=h,l.mipInt.value=v-t,ea(a,m,p,3*x,2*x),r.setRenderTarget(a),r.render(o,Aa),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=v-i,ea(e,m,p,3*x,2*x),r.setRenderTarget(e),r.render(o,Aa)}_blur(e,t,i,r,a){const s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,o){const l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&It("blur direction must be either latitudinal or longitudinal!");const u=3,d=this._lodMeshes[r];d.material=c;const f=c.uniforms,h=this._sizeLods[i]-1,v=isFinite(a)?Math.PI/(2*h):2*Math.PI/(2*vr-1),x=a/v,m=isFinite(a)?1+Math.floor(u*x):vr;m>vr&&je(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vr}`);const p=[];let C=0;for(let T=0;T<vr;++T){const _=T/x,E=Math.exp(-_*_/2);p.push(E),T===0?C+=E:T<m&&(C+=2*E)}for(let T=0;T<p.length;T++)p[T]=p[T]/C;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=s==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:R}=this;f.dTheta.value=v,f.mipInt.value=R-i;const y=this._sizeLods[r],b=3*y*(r>R-er?r-R+er:0),S=4*(this._cubeSize-y);ea(t,b,S,3*y,2*y),l.setRenderTarget(t),l.render(d,Aa)}}function Jv(n){const e=[],t=[],i=[];let r=n;const a=n-er+1+mu.length;for(let s=0;s<a;s++){const o=Math.pow(2,r);e.push(o);let l=1/o;s>n-er?l=mu[s-n+er-1]:s===0&&(l=0),t.push(l);const c=1/(o-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],h=6,v=6,x=3,m=2,p=1,C=new Float32Array(x*v*h),R=new Float32Array(m*v*h),y=new Float32Array(p*v*h);for(let S=0;S<h;S++){const T=S%3*2/3-1,_=S>2?0:-1,E=[T,_,0,T+2/3,_,0,T+2/3,_+1,0,T,_,0,T+2/3,_+1,0,T,_+1,0];C.set(E,x*v*S),R.set(f,m*v*S);const I=[S,S,S,S,S,S];y.set(I,p*v*S)}const b=new ti;b.setAttribute("position",new ei(C,x)),b.setAttribute("uv",new ei(R,m)),b.setAttribute("faceIndex",new ei(y,p)),i.push(new Ln(b,null)),r>er&&r--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function _u(n,e,t){const i=new Un(n,e,t);return i.texture.mapping=Qs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ea(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Qv(n,e,t){return new Ri({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Zv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:to(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function jv(n,e,t){const i=new Float32Array(vr),r=new Y(0,1,0);return new Ri({name:"SphericalGaussianBlur",defines:{n:vr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:to(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function xu(){return new Ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:to(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function yu(){return new Ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:to(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function to(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}class _d extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new fd(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Qa(5,5,5),a=new Ri({name:"CubemapFromEquirect",uniforms:da(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Fn,blending:mi});a.uniforms.tEquirect.value=t;const s=new Ln(r,a),o=t.minFilter;return t.minFilter===Sr&&(t.minFilter=on),new a0(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}}function e_(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,h=!1){return f==null?null:h?s(f):a(f)}function a(f){if(f&&f.isTexture){const h=f.mapping;if(h===go||h===vo)if(e.has(f)){const v=e.get(f).texture;return o(v,f.mapping)}else{const v=f.image;if(v&&v.height>0){const x=new _d(v.height);return x.fromEquirectangularTexture(n,f),e.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function s(f){if(f&&f.isTexture){const h=f.mapping,v=h===go||h===vo,x=h===Rr||h===fa;if(v||x){let m=t.get(f);const p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new vu(n)),m=v?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{const C=f.image;return v&&C&&C.height>0||x&&C&&l(C)?(i===null&&(i=new vu(n)),m=v?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function o(f,h){return h===go?f.mapping=Rr:h===vo&&(f.mapping=fa),f}function l(f){let h=0;const v=6;for(let x=0;x<v;x++)f[x]!==void 0&&h++;return h===v}function c(f){const h=f.target;h.removeEventListener("dispose",c);const v=e.get(h);v!==void 0&&(e.delete(h),v.dispose())}function u(f){const h=f.target;h.removeEventListener("dispose",u);const v=t.get(h);v!==void 0&&(t.delete(h),v.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function t_(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&la("WebGLRenderer: "+i+" extension not supported."),r}}}function n_(n,e,t,i){const r={},a=new WeakMap;function s(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const v in f.attributes)e.remove(f.attributes[v]);f.removeEventListener("dispose",s),delete r[f.id];const h=a.get(f);h&&(e.remove(h),a.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return r[f.id]===!0||(f.addEventListener("dispose",s),r[f.id]=!0,t.memory.geometries++),f}function l(d){const f=d.attributes;for(const h in f)e.update(f[h],n.ARRAY_BUFFER)}function c(d){const f=[],h=d.index,v=d.attributes.position;let x=0;if(v===void 0)return;if(h!==null){const C=h.array;x=h.version;for(let R=0,y=C.length;R<y;R+=3){const b=C[R+0],S=C[R+1],T=C[R+2];f.push(b,S,S,T,T,b)}}else{const C=v.array;x=v.version;for(let R=0,y=C.length/3-1;R<y;R+=3){const b=R+0,S=R+1,T=R+2;f.push(b,S,S,T,T,b)}}const m=new(v.count>=65535?od:sd)(f,1);m.version=x;const p=a.get(d);p&&e.remove(p),a.set(d,m)}function u(d){const f=a.get(d);if(f){const h=d.index;h!==null&&f.version<h.version&&c(d)}else c(d);return a.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function i_(n,e,t){let i;function r(d){i=d}let a,s;function o(d){a=d.type,s=d.bytesPerElement}function l(d,f){n.drawElements(i,f,a,d*s),t.update(f,i,1)}function c(d,f,h){h!==0&&(n.drawElementsInstanced(i,f,a,d*s,h),t.update(f,i,h))}function u(d,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,a,d,0,h);let x=0;for(let m=0;m<h;m++)x+=f[m];t.update(x,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function r_(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,o){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:It("WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function a_(n,e,t){const i=new WeakMap,r=new ln;function a(s,o,l){const c=s.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let f=i.get(o);if(f===void 0||f.count!==d){let E=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();const h=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],C=o.morphAttributes.color||[];let R=0;h===!0&&(R=1),v===!0&&(R=2),x===!0&&(R=3);let y=o.attributes.position.count*R,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const S=new Float32Array(y*b*4*d),T=new id(S,y,b,d);T.type=wi,T.needsUpdate=!0;const _=R*4;for(let I=0;I<d;I++){const P=m[I],V=p[I],X=C[I],J=y*b*4*I;for(let k=0;k<P.count;k++){const $=k*_;h===!0&&(r.fromBufferAttribute(P,k),S[J+$+0]=r.x,S[J+$+1]=r.y,S[J+$+2]=r.z,S[J+$+3]=0),v===!0&&(r.fromBufferAttribute(V,k),S[J+$+4]=r.x,S[J+$+5]=r.y,S[J+$+6]=r.z,S[J+$+7]=0),x===!0&&(r.fromBufferAttribute(X,k),S[J+$+8]=r.x,S[J+$+9]=r.y,S[J+$+10]=r.z,S[J+$+11]=X.itemSize===4?r.w:1)}}f={count:d,texture:T,size:new Ut(y,b)},i.set(o,f),o.addEventListener("dispose",E)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let h=0;for(let x=0;x<c.length;x++)h+=c[x];const v=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:a}}function s_(n,e,t,i,r){let a=new WeakMap;function s(c){const u=r.render.frame,d=c.geometry,f=e.get(c,d);if(a.get(f)!==u&&(e.update(f),a.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),a.set(c,u))),c.isSkinnedMesh){const h=c.skeleton;a.get(h)!==u&&(h.update(),a.set(h,u))}return f}function o(){a=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:s,dispose:o}}const o_={[Vf]:"LINEAR_TONE_MAPPING",[Gf]:"REINHARD_TONE_MAPPING",[Hf]:"CINEON_TONE_MAPPING",[Wf]:"ACES_FILMIC_TONE_MAPPING",[qf]:"AGX_TONE_MAPPING",[Yf]:"NEUTRAL_TONE_MAPPING",[Xf]:"CUSTOM_TONE_MAPPING"};function l_(n,e,t,i,r,a){const s=new Un(e,t,{type:n,depthBuffer:r,stencilBuffer:a,samples:i?4:0,depthTexture:r?new ki(e,t):void 0}),o=new Un(e,t,{type:zi,depthBuffer:!1,stencilBuffer:!1}),l=new ti;l.setAttribute("position",new Bi([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Bi([0,2,0,0,2,0],2));const c=new gr({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Ln(l,c),d=new pd(-1,1,1,-1,0,1);let f=null,h=null,v=!1,x,m=null,p=[],C=!1;this.setSize=function(R,y){s.setSize(R,y),o.setSize(R,y);for(let b=0;b<p.length;b++){const S=p[b];S.setSize&&S.setSize(R,y)}},this.setEffects=function(R){p=R,C=p.length>0&&p[0].isRenderPass===!0;const y=s.width,b=s.height;for(let S=0;S<p.length;S++){const T=p[S];T.setSize&&T.setSize(y,b)}},this.begin=function(R,y){if(v||R.toneMapping===gi&&p.length===0)return!1;if(m=y,y!==null){const b=y.width,S=y.height;(s.width!==b||s.height!==S)&&this.setSize(b,S)}return C===!1&&R.setRenderTarget(s),x=R.toneMapping,R.toneMapping=gi,!0},this.hasRenderPass=function(){return C},this.end=function(R,y){R.toneMapping=x,v=!0;let b=s,S=o;for(let T=0;T<p.length;T++){const _=p[T];if(_.enabled!==!1&&(_.render(R,S,b,y),_.needsSwap!==!1)){const E=b;b=S,S=E}}if(f!==R.outputColorSpace||h!==R.toneMapping){f=R.outputColorSpace,h=R.toneMapping,c.defines={},Et.getTransfer(f)===zt&&(c.defines.SRGB_TRANSFER="");const T=o_[h];T&&(c.defines[T]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=b.texture,R.setRenderTarget(m),R.render(u,d),m=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){s.depthTexture&&s.depthTexture.dispose(),s.dispose(),o.dispose(),l.dispose(),c.dispose()}}const xd=new wn,$l=new ki(1,1),yd=new id,Md=new Nm,Sd=new fd,Mu=[],Su=[],bu=new Float32Array(16),Eu=new Float32Array(9),Tu=new Float32Array(4);function _a(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let a=Mu[r];if(a===void 0&&(a=new Float32Array(r),Mu[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function mn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function gn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function no(n,e){let t=Su[e];t===void 0&&(t=new Int32Array(e),Su[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function c_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function u_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;n.uniform2fv(this.addr,e),gn(t,e)}}function f_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mn(t,e))return;n.uniform3fv(this.addr,e),gn(t,e)}}function d_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;n.uniform4fv(this.addr,e),gn(t,e)}}function h_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(mn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,i))return;Tu.set(i),n.uniformMatrix2fv(this.addr,!1,Tu),gn(t,i)}}function p_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(mn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,i))return;Eu.set(i),n.uniformMatrix3fv(this.addr,!1,Eu),gn(t,i)}}function m_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(mn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,i))return;bu.set(i),n.uniformMatrix4fv(this.addr,!1,bu),gn(t,i)}}function g_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function v_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;n.uniform2iv(this.addr,e),gn(t,e)}}function __(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;n.uniform3iv(this.addr,e),gn(t,e)}}function x_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;n.uniform4iv(this.addr,e),gn(t,e)}}function y_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function M_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;n.uniform2uiv(this.addr,e),gn(t,e)}}function S_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;n.uniform3uiv(this.addr,e),gn(t,e)}}function b_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;n.uniform4uiv(this.addr,e),gn(t,e)}}function E_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a;this.type===n.SAMPLER_2D_SHADOW?($l.compareFunction=t.isReversedDepthBuffer()?yc:xc,a=$l):a=xd,t.setTexture2D(e||a,r)}function T_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Md,r)}function w_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Sd,r)}function A_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||yd,r)}function R_(n){switch(n){case 5126:return c_;case 35664:return u_;case 35665:return f_;case 35666:return d_;case 35674:return h_;case 35675:return p_;case 35676:return m_;case 5124:case 35670:return g_;case 35667:case 35671:return v_;case 35668:case 35672:return __;case 35669:case 35673:return x_;case 5125:return y_;case 36294:return M_;case 36295:return S_;case 36296:return b_;case 35678:case 36198:case 36298:case 36306:case 35682:return E_;case 35679:case 36299:case 36307:return T_;case 35680:case 36300:case 36308:case 36293:return w_;case 36289:case 36303:case 36311:case 36292:return A_}}function C_(n,e){n.uniform1fv(this.addr,e)}function P_(n,e){const t=_a(e,this.size,2);n.uniform2fv(this.addr,t)}function I_(n,e){const t=_a(e,this.size,3);n.uniform3fv(this.addr,t)}function L_(n,e){const t=_a(e,this.size,4);n.uniform4fv(this.addr,t)}function D_(n,e){const t=_a(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function N_(n,e){const t=_a(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function U_(n,e){const t=_a(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function F_(n,e){n.uniform1iv(this.addr,e)}function O_(n,e){n.uniform2iv(this.addr,e)}function B_(n,e){n.uniform3iv(this.addr,e)}function k_(n,e){n.uniform4iv(this.addr,e)}function z_(n,e){n.uniform1uiv(this.addr,e)}function V_(n,e){n.uniform2uiv(this.addr,e)}function G_(n,e){n.uniform3uiv(this.addr,e)}function H_(n,e){n.uniform4uiv(this.addr,e)}function W_(n,e,t){const i=this.cache,r=e.length,a=no(t,r);mn(i,a)||(n.uniform1iv(this.addr,a),gn(i,a));let s;this.type===n.SAMPLER_2D_SHADOW?s=$l:s=xd;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||s,a[o])}function X_(n,e,t){const i=this.cache,r=e.length,a=no(t,r);mn(i,a)||(n.uniform1iv(this.addr,a),gn(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Md,a[s])}function q_(n,e,t){const i=this.cache,r=e.length,a=no(t,r);mn(i,a)||(n.uniform1iv(this.addr,a),gn(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||Sd,a[s])}function Y_(n,e,t){const i=this.cache,r=e.length,a=no(t,r);mn(i,a)||(n.uniform1iv(this.addr,a),gn(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||yd,a[s])}function K_(n){switch(n){case 5126:return C_;case 35664:return P_;case 35665:return I_;case 35666:return L_;case 35674:return D_;case 35675:return N_;case 35676:return U_;case 5124:case 35670:return F_;case 35667:case 35671:return O_;case 35668:case 35672:return B_;case 35669:case 35673:return k_;case 5125:return z_;case 36294:return V_;case 36295:return G_;case 36296:return H_;case 35678:case 36198:case 36298:case 36306:case 35682:return W_;case 35679:case 36299:case 36307:return X_;case 35680:case 36300:case 36308:case 36293:return q_;case 36289:case 36303:case 36311:case 36292:return Y_}}class Z_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=R_(t.type)}}class $_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=K_(t.type)}}class J_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let a=0,s=r.length;a!==s;++a){const o=r[a];o.setValue(e,t[o.id],i)}}}const Yo=/(\w+)(\])?(\[|\.)?/g;function wu(n,e){n.seq.push(e),n.map[e.id]=e}function Q_(n,e,t){const i=n.name,r=i.length;for(Yo.lastIndex=0;;){const a=Yo.exec(i),s=Yo.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===r){wu(t,c===void 0?new Z_(o,n,e):new $_(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new J_(o),wu(t,d)),t=d}}}class Os{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const o=e.getActiveUniform(t,s),l=e.getUniformLocation(t,o.name);Q_(o,l,this)}const r=[],a=[];for(const s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){const a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){const o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,a=e.length;r!==a;++r){const s=e[r];s.id in t&&i.push(s)}return i}}function Au(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const j_=37297;let ex=0;function tx(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){const o=s+1;i.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return i.join(`
`)}const Ru=new at;function nx(n){Et._getMatrix(Ru,Et.workingColorSpace,n);const e=`mat3( ${Ru.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(n)){case Ws:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Cu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";const s=/ERROR: 0:(\d+)/.exec(a);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+a+`

`+tx(n.getShaderSource(e),o)}else return a}function ix(n,e){const t=nx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const rx={[Vf]:"Linear",[Gf]:"Reinhard",[Hf]:"Cineon",[Wf]:"ACESFilmic",[qf]:"AgX",[Yf]:"Neutral",[Xf]:"Custom"};function ax(n,e){const t=rx[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ws=new Y;function sx(){Et.getLuminanceCoefficients(ws);const n=ws.x.toFixed(4),e=ws.y.toFixed(4),t=ws.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ox(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Na).join(`
`)}function lx(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function cx(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const a=n.getActiveAttrib(e,r),s=a.name;let o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:n.getAttribLocation(e,s),locationSize:o}}return t}function Na(n){return n!==""}function Pu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Iu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const ux=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jl(n){return n.replace(ux,dx)}const fx=new Map;function dx(n,e){let t=gt[e];if(t===void 0){const i=fx.get(e);if(i!==void 0)t=gt[i],je('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Jl(t)}const hx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lu(n){return n.replace(hx,px)}function px(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Du(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const mx={[Ls]:"SHADOWMAP_TYPE_PCF",[Ia]:"SHADOWMAP_TYPE_VSM"};function gx(n){return mx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const vx={[Rr]:"ENVMAP_TYPE_CUBE",[fa]:"ENVMAP_TYPE_CUBE",[Qs]:"ENVMAP_TYPE_CUBE_UV"};function _x(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":vx[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const xx={[fa]:"ENVMAP_MODE_REFRACTION"};function yx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":xx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Mx={[zf]:"ENVMAP_BLENDING_MULTIPLY",[dm]:"ENVMAP_BLENDING_MIX",[hm]:"ENVMAP_BLENDING_ADD"};function Sx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Mx[n.combine]||"ENVMAP_BLENDING_NONE"}function bx(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Ex(n,e,t,i){const r=n.getContext(),a=t.defines;let s=t.vertexShader,o=t.fragmentShader;const l=gx(t),c=_x(t),u=yx(t),d=Sx(t),f=bx(t),h=ox(t),v=lx(a),x=r.createProgram();let m,p,C=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Na).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Na).join(`
`),p.length>0&&(p+=`
`)):(m=[Du(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Na).join(`
`),p=[Du(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gi?"#define TONE_MAPPING":"",t.toneMapping!==gi?gt.tonemapping_pars_fragment:"",t.toneMapping!==gi?ax("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,ix("linearToOutputTexel",t.outputColorSpace),sx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Na).join(`
`)),s=Jl(s),s=Pu(s,t),s=Iu(s,t),o=Jl(o),o=Pu(o,t),o=Iu(o,t),s=Lu(s),o=Lu(o),t.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Qi?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qi?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const R=C+m+s,y=C+p+o,b=Au(r,r.VERTEX_SHADER,R),S=Au(r,r.FRAGMENT_SHADER,y);r.attachShader(x,b),r.attachShader(x,S),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function T(P){if(n.debug.checkShaderErrors){const V=r.getProgramInfoLog(x)||"",X=r.getShaderInfoLog(b)||"",J=r.getShaderInfoLog(S)||"",k=V.trim(),$=X.trim(),K=J.trim();let te=!0,oe=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(te=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,b,S);else{const ue=Cu(r,b,"vertex"),le=Cu(r,S,"fragment");It("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+k+`
`+ue+`
`+le)}else k!==""?je("WebGLProgram: Program Info Log:",k):($===""||K==="")&&(oe=!1);oe&&(P.diagnostics={runnable:te,programLog:k,vertexShader:{log:$,prefix:m},fragmentShader:{log:K,prefix:p}})}r.deleteShader(b),r.deleteShader(S),_=new Os(r,x),E=cx(r,x)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(x,j_)),I},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ex++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=S,this}let Tx=0;class wx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Ax(e),t.set(e,i)),i}}class Ax{constructor(e){this.id=Tx++,this.code=e,this.usedTimes=0}}function Rx(n){return n===Cr||n===Gs||n===Hs}function Cx(n,e,t,i,r,a){const s=new rd,o=new wx,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer;let f=i.precision;const h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return l.add(_),_===0?"uv":`uv${_}`}function x(_,E,I,P,V,X){const J=P.fog,k=V.geometry,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,K=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,te=e.get(_.envMap||$,K),oe=te&&te.mapping===Qs?te.image.height:null,ue=h[_.type];_.precision!==null&&(f=i.getMaxPrecision(_.precision),f!==_.precision&&je("WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));const le=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Ce=le!==void 0?le.length:0;let Tt=0;k.morphAttributes.position!==void 0&&(Tt=1),k.morphAttributes.normal!==void 0&&(Tt=2),k.morphAttributes.color!==void 0&&(Tt=3);let Lt,it,ne,de;if(ue){const Ue=bi[ue];Lt=Ue.vertexShader,it=Ue.fragmentShader}else{Lt=_.vertexShader,it=_.fragmentShader;const Ue=o.getVertexShaderStage(_),Kt=o.getFragmentShaderStage(_);o.update(_,Ue,Kt),ne=Ue.id,de=Kt.id}const fe=n.getRenderTarget(),Je=n.state.buffers.depth.getReversed(),Ye=V.isInstancedMesh===!0,He=V.isBatchedMesh===!0,Ie=!!_.map,pt=!!_.matcap,_t=!!te,xt=!!_.aoMap,ht=!!_.lightMap,Ft=!!_.bumpMap&&_.wireframe===!1,qt=!!_.normalMap,jt=!!_.displacementMap,Yt=!!_.emissiveMap,Ot=!!_.metalnessMap,en=!!_.roughnessMap,F=_.anisotropy>0,yn=_.clearcoat>0,Pt=_.dispersion>0,w=_.iridescence>0,g=_.sheen>0,L=_.transmission>0,W=F&&!!_.anisotropyMap,Q=yn&&!!_.clearcoatMap,me=yn&&!!_.clearcoatNormalMap,ve=yn&&!!_.clearcoatRoughnessMap,ee=w&&!!_.iridescenceMap,ie=w&&!!_.iridescenceThicknessMap,xe=g&&!!_.sheenColorMap,be=g&&!!_.sheenRoughnessMap,_e=!!_.specularMap,ye=!!_.specularColorMap,ke=!!_.specularIntensityMap,qe=L&&!!_.transmissionMap,ot=L&&!!_.thicknessMap,U=!!_.gradientMap,Me=!!_.alphaMap,re=_.alphaTest>0,ge=!!_.alphaHash,Re=!!_.extensions;let se=gi;_.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(se=n.toneMapping);const Ne={shaderID:ue,shaderType:_.type,shaderName:_.name,vertexShader:Lt,fragmentShader:it,defines:_.defines,customVertexShaderID:ne,customFragmentShaderID:de,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:He,batchingColor:He&&V._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&V.instanceColor!==null,instancingMorph:Ye&&V.morphTexture!==null,outputColorSpace:fe===null?n.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Et.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ie,matcap:pt,envMap:_t,envMapMode:_t&&te.mapping,envMapCubeUVHeight:oe,aoMap:xt,lightMap:ht,bumpMap:Ft,normalMap:qt,displacementMap:jt,emissiveMap:Yt,normalMapObjectSpace:qt&&_.normalMapType===gm,normalMapTangentSpace:qt&&_.normalMapType===qc,packedNormalMap:qt&&_.normalMapType===qc&&Rx(_.normalMap.format),metalnessMap:Ot,roughnessMap:en,anisotropy:F,anisotropyMap:W,clearcoat:yn,clearcoatMap:Q,clearcoatNormalMap:me,clearcoatRoughnessMap:ve,dispersion:Pt,iridescence:w,iridescenceMap:ee,iridescenceThicknessMap:ie,sheen:g,sheenColorMap:xe,sheenRoughnessMap:be,specularMap:_e,specularColorMap:ye,specularIntensityMap:ke,transmission:L,transmissionMap:qe,thicknessMap:ot,gradientMap:U,opaque:_.transparent===!1&&_.blending===oa&&_.alphaToCoverage===!1,alphaMap:Me,alphaTest:re,alphaHash:ge,combine:_.combine,mapUv:Ie&&v(_.map.channel),aoMapUv:xt&&v(_.aoMap.channel),lightMapUv:ht&&v(_.lightMap.channel),bumpMapUv:Ft&&v(_.bumpMap.channel),normalMapUv:qt&&v(_.normalMap.channel),displacementMapUv:jt&&v(_.displacementMap.channel),emissiveMapUv:Yt&&v(_.emissiveMap.channel),metalnessMapUv:Ot&&v(_.metalnessMap.channel),roughnessMapUv:en&&v(_.roughnessMap.channel),anisotropyMapUv:W&&v(_.anisotropyMap.channel),clearcoatMapUv:Q&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:me&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ee&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:be&&v(_.sheenRoughnessMap.channel),specularMapUv:_e&&v(_.specularMap.channel),specularColorMapUv:ye&&v(_.specularColorMap.channel),specularIntensityMapUv:ke&&v(_.specularIntensityMap.channel),transmissionMapUv:qe&&v(_.transmissionMap.channel),thicknessMapUv:ot&&v(_.thicknessMap.channel),alphaMapUv:Me&&v(_.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(qt||F),vertexNormals:!!k.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!k.attributes.uv&&(Ie||Me),fog:!!J,useFog:_.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||k.attributes.normal===void 0&&qt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Je,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Ce,morphTextureStride:Tt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:X.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:se,decodeVideoTexture:Ie&&_.map.isVideoTexture===!0&&Et.getTransfer(_.map.colorSpace)===zt,decodeVideoTextureEmissive:Yt&&_.emissiveMap.isVideoTexture===!0&&Et.getTransfer(_.emissiveMap.colorSpace)===zt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===In,flipSided:_.side===Fn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Re&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&_.extensions.multiDraw===!0||He)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function m(_){const E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(const I in _.defines)E.push(I),E.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(p(E,_),C(E,_),E.push(n.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function p(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapCubeUVHeight),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.morphAttributeCount),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function C(_,E){s.disableAll(),E.instancing&&s.enable(0),E.instancingColor&&s.enable(1),E.instancingMorph&&s.enable(2),E.matcap&&s.enable(3),E.envMap&&s.enable(4),E.normalMapObjectSpace&&s.enable(5),E.normalMapTangentSpace&&s.enable(6),E.clearcoat&&s.enable(7),E.iridescence&&s.enable(8),E.alphaTest&&s.enable(9),E.vertexColors&&s.enable(10),E.vertexAlphas&&s.enable(11),E.vertexUv1s&&s.enable(12),E.vertexUv2s&&s.enable(13),E.vertexUv3s&&s.enable(14),E.vertexTangents&&s.enable(15),E.anisotropy&&s.enable(16),E.alphaHash&&s.enable(17),E.batching&&s.enable(18),E.dispersion&&s.enable(19),E.batchingColor&&s.enable(20),E.gradientMap&&s.enable(21),E.packedNormalMap&&s.enable(22),E.vertexNormals&&s.enable(23),_.push(s.mask),s.disableAll(),E.fog&&s.enable(0),E.useFog&&s.enable(1),E.flatShading&&s.enable(2),E.logarithmicDepthBuffer&&s.enable(3),E.reversedDepthBuffer&&s.enable(4),E.skinning&&s.enable(5),E.morphTargets&&s.enable(6),E.morphNormals&&s.enable(7),E.morphColors&&s.enable(8),E.premultipliedAlpha&&s.enable(9),E.shadowMapEnabled&&s.enable(10),E.doubleSided&&s.enable(11),E.flipSided&&s.enable(12),E.useDepthPacking&&s.enable(13),E.dithering&&s.enable(14),E.transmission&&s.enable(15),E.sheen&&s.enable(16),E.opaque&&s.enable(17),E.pointsUvs&&s.enable(18),E.decodeVideoTexture&&s.enable(19),E.decodeVideoTextureEmissive&&s.enable(20),E.alphaToCoverage&&s.enable(21),E.numLightProbeGrids>0&&s.enable(22),E.hasPositionAttribute&&s.enable(23),_.push(s.mask)}function R(_){const E=h[_.type];let I;if(E){const P=bi[E];I=e0.clone(P.uniforms)}else I=_.uniforms;return I}function y(_,E){let I=u.get(E);return I!==void 0?++I.usedTimes:(I=new Ex(n,E,_,r),c.push(I),u.set(E,I)),I}function b(_){if(--_.usedTimes===0){const E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function S(_){o.remove(_)}function T(){o.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:R,acquireProgram:y,releaseProgram:b,releaseShaderCache:S,programs:c,dispose:T}}function Px(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function i(s){n.delete(s)}function r(s,o,l){n.get(s)[o]=l}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:a}}function Ix(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Nu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Uu(){const n=[];let e=0;const t=[],i=[],r=[];function a(){e=0,t.length=0,i.length=0,r.length=0}function s(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function o(f,h,v,x,m,p){let C=n[e];return C===void 0?(C={id:f.id,object:f,geometry:h,material:v,materialVariant:s(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:p},n[e]=C):(C.id=f.id,C.object=f,C.geometry=h,C.material=v,C.materialVariant=s(f),C.groupOrder=x,C.renderOrder=f.renderOrder,C.z=m,C.group=p),e++,C}function l(f,h,v,x,m,p){const C=o(f,h,v,x,m,p);v.transmission>0?i.push(C):v.transparent===!0?r.push(C):t.push(C)}function c(f,h,v,x,m,p){const C=o(f,h,v,x,m,p);v.transmission>0?i.unshift(C):v.transparent===!0?r.unshift(C):t.unshift(C)}function u(f,h,v){t.length>1&&t.sort(f||Ix),i.length>1&&i.sort(h||Nu),r.length>1&&r.sort(h||Nu),v&&(t.reverse(),i.reverse(),r.reverse())}function d(){for(let f=e,h=n.length;f<h;f++){const v=n[f];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:l,unshift:c,finish:d,sort:u}}function Lx(){let n=new WeakMap;function e(i,r){const a=n.get(i);let s;return a===void 0?(s=new Uu,n.set(i,[s])):r>=a.length?(s=new Uu,a.push(s)):s=a[r],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function Dx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Y,color:new Dt};break;case"SpotLight":t={position:new Y,direction:new Y,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":t={color:new Dt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return n[e.id]=t,t}}}function Nx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Ux=0;function Fx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ox(n){const e=new Dx,t=Nx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Y);const r=new Y,a=new Qt,s=new Qt;function o(c){let u=0,d=0,f=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let h=0,v=0,x=0,m=0,p=0,C=0,R=0,y=0,b=0,S=0,T=0;c.sort(Fx);for(let E=0,I=c.length;E<I;E++){const P=c[E],V=P.color,X=P.intensity,J=P.distance;let k=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Cr?k=P.shadow.map.texture:k=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=V.r*X,d+=V.g*X,f+=V.b*X;else if(P.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(P.sh.coefficients[$],X);T++}else if(P.isDirectionalLight){const $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const K=P.shadow,te=t.get(P);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,i.directionalShadow[h]=te,i.directionalShadowMap[h]=k,i.directionalShadowMatrix[h]=P.shadow.matrix,C++}i.directional[h]=$,h++}else if(P.isSpotLight){const $=e.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(V).multiplyScalar(X),$.distance=J,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,i.spot[x]=$;const K=P.shadow;if(P.map&&(i.spotLightMap[b]=P.map,b++,K.updateMatrices(P),P.castShadow&&S++),i.spotLightMatrix[x]=K.matrix,P.castShadow){const te=t.get(P);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,i.spotShadow[x]=te,i.spotShadowMap[x]=k,y++}x++}else if(P.isRectAreaLight){const $=e.get(P);$.color.copy(V).multiplyScalar(X),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=$,m++}else if(P.isPointLight){const $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),$.distance=P.distance,$.decay=P.decay,P.castShadow){const K=P.shadow,te=t.get(P);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,te.shadowCameraNear=K.camera.near,te.shadowCameraFar=K.camera.far,i.pointShadow[v]=te,i.pointShadowMap[v]=k,i.pointShadowMatrix[v]=P.shadow.matrix,R++}i.point[v]=$,v++}else if(P.isHemisphereLight){const $=e.get(P);$.skyColor.copy(P.color).multiplyScalar(X),$.groundColor.copy(P.groundColor).multiplyScalar(X),i.hemi[p]=$,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;const _=i.hash;(_.directionalLength!==h||_.pointLength!==v||_.spotLength!==x||_.rectAreaLength!==m||_.hemiLength!==p||_.numDirectionalShadows!==C||_.numPointShadows!==R||_.numSpotShadows!==y||_.numSpotMaps!==b||_.numLightProbes!==T)&&(i.directional.length=h,i.spot.length=x,i.rectArea.length=m,i.point.length=v,i.hemi.length=p,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.pointShadow.length=R,i.pointShadowMap.length=R,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=C,i.pointShadowMatrix.length=R,i.spotLightMatrix.length=y+b-S,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=T,_.directionalLength=h,_.pointLength=v,_.spotLength=x,_.rectAreaLength=m,_.hemiLength=p,_.numDirectionalShadows=C,_.numPointShadows=R,_.numSpotShadows=y,_.numSpotMaps=b,_.numLightProbes=T,i.version=Ux++)}function l(c,u){let d=0,f=0,h=0,v=0,x=0;const m=u.matrixWorldInverse;for(let p=0,C=c.length;p<C;p++){const R=c[p];if(R.isDirectionalLight){const y=i.directional[d];y.direction.setFromMatrixPosition(R.matrixWorld),r.setFromMatrixPosition(R.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),d++}else if(R.isSpotLight){const y=i.spot[h];y.position.setFromMatrixPosition(R.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(R.matrixWorld),r.setFromMatrixPosition(R.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),h++}else if(R.isRectAreaLight){const y=i.rectArea[v];y.position.setFromMatrixPosition(R.matrixWorld),y.position.applyMatrix4(m),s.identity(),a.copy(R.matrixWorld),a.premultiply(m),s.extractRotation(a),y.halfWidth.set(R.width*.5,0,0),y.halfHeight.set(0,R.height*.5,0),y.halfWidth.applyMatrix4(s),y.halfHeight.applyMatrix4(s),v++}else if(R.isPointLight){const y=i.point[f];y.position.setFromMatrixPosition(R.matrixWorld),y.position.applyMatrix4(m),f++}else if(R.isHemisphereLight){const y=i.hemi[x];y.direction.setFromMatrixPosition(R.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function Fu(n){const e=new Ox(n),t=[],i=[],r=[];function a(f){d.camera=f,t.length=0,i.length=0,r.length=0}function s(f){t.push(f)}function o(f){i.push(f)}function l(f){r.push(f)}function c(){e.setup(t)}function u(f){e.setupView(t,f)}const d={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:c,setupLightsView:u,pushLight:s,pushShadow:o,pushLightProbeGrid:l}}function Bx(n){let e=new WeakMap;function t(r,a=0){const s=e.get(r);let o;return s===void 0?(o=new Fu(n),e.set(r,[o])):a>=s.length?(o=new Fu(n),s.push(o)):o=s[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const kx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Vx=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],Gx=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],Ou=new Qt,Ra=new Y,Ko=new Y;function Hx(n,e,t){let i=new ud;const r=new Ut,a=new Ut,s=new ln,o=new i0,l=new r0,c={},u=t.maxTextureSize,d={[ar]:Fn,[Fn]:ar,[In]:In},f=new Ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:kx,fragmentShader:zx}),h=f.clone();h.defines.HORIZONTAL_PASS=1;const v=new ti;v.setAttribute("position",new ei(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ln(v,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ls;let p=this.type;this.render=function(S,T,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Zp&&(je("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Ls);const E=n.getRenderTarget(),I=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),V=n.state;V.setBlending(mi),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const X=p!==this.type;X&&T.traverse(function(J){J.material&&(Array.isArray(J.material)?J.material.forEach(k=>k.needsUpdate=!0):J.material.needsUpdate=!0)});for(let J=0,k=S.length;J<k;J++){const $=S[J],K=$.shadow;if(K===void 0){je("WebGLShadowMap:",$,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;r.copy(K.mapSize);const te=K.getFrameExtents();r.multiply(te),a.copy(K.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(a.x=Math.floor(u/te.x),r.x=a.x*te.x,K.mapSize.x=a.x),r.y>u&&(a.y=Math.floor(u/te.y),r.y=a.y*te.y,K.mapSize.y=a.y));const oe=n.state.buffers.depth.getReversed();if(K.camera._reversedDepth=oe,K.map===null||X===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===Ia){if($.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new Un(r.x,r.y,{format:Cr,type:zi,minFilter:on,magFilter:on,generateMipmaps:!1}),K.map.texture.name=$.name+".shadowMap",K.map.depthTexture=new ki(r.x,r.y,wi),K.map.depthTexture.name=$.name+".shadowMapDepth",K.map.depthTexture.format=jn,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=$t,K.map.depthTexture.magFilter=$t}else $.isPointLight?(K.map=new _d(r.x),K.map.depthTexture=new Qm(r.x,Vn)):(K.map=new Un(r.x,r.y),K.map.depthTexture=new ki(r.x,r.y,Vn)),K.map.depthTexture.name=$.name+".shadowMap",K.map.depthTexture.format=jn,this.type===Ls?(K.map.depthTexture.compareFunction=oe?yc:xc,K.map.depthTexture.minFilter=on,K.map.depthTexture.magFilter=on):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=$t,K.map.depthTexture.magFilter=$t);K.camera.updateProjectionMatrix()}const ue=K.map.isWebGLCubeRenderTarget?6:1;for(let le=0;le<ue;le++){if(K.map.isWebGLCubeRenderTarget)n.setRenderTarget(K.map,le),n.clear();else{le===0&&(n.setRenderTarget(K.map),n.clear());const Ce=K.getViewport(le);s.set(a.x*Ce.x,a.y*Ce.y,a.x*Ce.z,a.y*Ce.w),V.viewport(s)}if($.isPointLight){const Ce=K.camera,Tt=K.matrix,Lt=$.distance||Ce.far;Lt!==Ce.far&&(Ce.far=Lt,Ce.updateProjectionMatrix()),Ra.setFromMatrixPosition($.matrixWorld),Ce.position.copy(Ra),Ko.copy(Ce.position),Ko.add(Vx[le]),Ce.up.copy(Gx[le]),Ce.lookAt(Ko),Ce.updateMatrixWorld(),Tt.makeTranslation(-Ra.x,-Ra.y,-Ra.z),Ou.multiplyMatrices(Ce.projectionMatrix,Ce.matrixWorldInverse),K._frustum.setFromProjectionMatrix(Ou,Ce.coordinateSystem,Ce.reversedDepth)}else K.updateMatrices($);i=K.getFrustum(),y(T,_,K.camera,$,this.type)}K.isPointLightShadow!==!0&&this.type===Ia&&C(K,_),K.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(E,I,P)};function C(S,T){const _=e.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,h.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Un(r.x,r.y,{format:Cr,type:zi})),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(T,null,_,f,x,null),h.uniforms.shadow_pass.value=S.mapPass.texture,h.uniforms.resolution.value=S.mapSize,h.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(T,null,_,h,x,null)}function R(S,T,_,E){let I=null;const P=_.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)I=P;else if(I=_.isPointLight===!0?l:o,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const V=I.uuid,X=T.uuid;let J=c[V];J===void 0&&(J={},c[V]=J);let k=J[X];k===void 0&&(k=I.clone(),J[X]=k,T.addEventListener("dispose",b)),I=k}if(I.visible=T.visible,I.wireframe=T.wireframe,E===Ia?I.side=T.shadowSide!==null?T.shadowSide:T.side:I.side=T.shadowSide!==null?T.shadowSide:d[T.side],I.alphaMap=T.alphaMap,I.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,I.map=T.map,I.clipShadows=T.clipShadows,I.clippingPlanes=T.clippingPlanes,I.clipIntersection=T.clipIntersection,I.displacementMap=T.displacementMap,I.displacementScale=T.displacementScale,I.displacementBias=T.displacementBias,I.wireframeLinewidth=T.wireframeLinewidth,I.linewidth=T.linewidth,_.isPointLight===!0&&I.isMeshDistanceMaterial===!0){const V=n.properties.get(I);V.light=_}return I}function y(S,T,_,E,I){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===Ia)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,S.matrixWorld);const X=e.update(S),J=S.material;if(Array.isArray(J)){const k=X.groups;for(let $=0,K=k.length;$<K;$++){const te=k[$],oe=J[te.materialIndex];if(oe&&oe.visible){const ue=R(S,oe,E,I);S.onBeforeShadow(n,S,T,_,X,ue,te),n.renderBufferDirect(_,null,X,ue,S,te),S.onAfterShadow(n,S,T,_,X,ue,te)}}}else if(J.visible){const k=R(S,J,E,I);S.onBeforeShadow(n,S,T,_,X,k,null),n.renderBufferDirect(_,null,X,k,S,null),S.onAfterShadow(n,S,T,_,X,k,null)}}const V=S.children;for(let X=0,J=V.length;X<J;X++)y(V[X],T,_,E,I)}function b(S){S.target.removeEventListener("dispose",b);for(const _ in c){const E=c[_],I=S.target.uuid;I in E&&(E[I].dispose(),delete E[I])}}}function Wx(n,e){function t(){let U=!1;const Me=new ln;let re=null;const ge=new ln(0,0,0,0);return{setMask:function(Re){re!==Re&&!U&&(n.colorMask(Re,Re,Re,Re),re=Re)},setLocked:function(Re){U=Re},setClear:function(Re,se,Ne,Ue,Kt){Kt===!0&&(Re*=Ue,se*=Ue,Ne*=Ue),Me.set(Re,se,Ne,Ue),ge.equals(Me)===!1&&(n.clearColor(Re,se,Ne,Ue),ge.copy(Me))},reset:function(){U=!1,re=null,ge.set(-1,0,0,0)}}}function i(){let U=!1,Me=!1,re=null,ge=null,Re=null;return{setReversed:function(se){if(Me!==se){const Ne=e.get("EXT_clip_control");se?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),Me=se;const Ue=Re;Re=null,this.setClear(Ue)}},getReversed:function(){return Me},setTest:function(se){se?fe(n.DEPTH_TEST):Je(n.DEPTH_TEST)},setMask:function(se){re!==se&&!U&&(n.depthMask(se),re=se)},setFunc:function(se){if(Me&&(se=Am[se]),ge!==se){switch(se){case cl:n.depthFunc(n.NEVER);break;case ul:n.depthFunc(n.ALWAYS);break;case fl:n.depthFunc(n.LESS);break;case sr:n.depthFunc(n.LEQUAL);break;case dl:n.depthFunc(n.EQUAL);break;case hl:n.depthFunc(n.GEQUAL);break;case pl:n.depthFunc(n.GREATER);break;case ml:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=se}},setLocked:function(se){U=se},setClear:function(se){Re!==se&&(Re=se,Me&&(se=1-se),n.clearDepth(se))},reset:function(){U=!1,re=null,ge=null,Re=null,Me=!1}}}function r(){let U=!1,Me=null,re=null,ge=null,Re=null,se=null,Ne=null,Ue=null,Kt=null;return{setTest:function(he){U||(he?fe(n.STENCIL_TEST):Je(n.STENCIL_TEST))},setMask:function(he){Me!==he&&!U&&(n.stencilMask(he),Me=he)},setFunc:function(he,Hn,Wn){(re!==he||ge!==Hn||Re!==Wn)&&(n.stencilFunc(he,Hn,Wn),re=he,ge=Hn,Re=Wn)},setOp:function(he,Hn,Wn){(se!==he||Ne!==Hn||Ue!==Wn)&&(n.stencilOp(he,Hn,Wn),se=he,Ne=Hn,Ue=Wn)},setLocked:function(he){U=he},setClear:function(he){Kt!==he&&(n.clearStencil(he),Kt=he)},reset:function(){U=!1,Me=null,re=null,ge=null,Re=null,se=null,Ne=null,Ue=null,Kt=null}}}const a=new t,s=new i,o=new r,l=new WeakMap,c=new WeakMap;let u={},d={},f={},h=new WeakMap,v=[],x=null,m=!1,p=null,C=null,R=null,y=null,b=null,S=null,T=null,_=new Dt(0,0,0),E=0,I=!1,P=null,V=null,X=null,J=null,k=null;const $=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,te=0;const oe=n.getParameter(n.VERSION);oe.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(oe)[1]),K=te>=1):oe.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(oe)[1]),K=te>=2);let ue=null,le={};const Ce=n.getParameter(n.SCISSOR_BOX),Tt=n.getParameter(n.VIEWPORT),Lt=new ln().fromArray(Ce),it=new ln().fromArray(Tt);function ne(U,Me,re,ge){const Re=new Uint8Array(4),se=n.createTexture();n.bindTexture(U,se),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ne=0;Ne<re;Ne++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(Me,0,n.RGBA,1,1,ge,0,n.RGBA,n.UNSIGNED_BYTE,Re):n.texImage2D(Me+Ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Re);return se}const de={};de[n.TEXTURE_2D]=ne(n.TEXTURE_2D,n.TEXTURE_2D,1),de[n.TEXTURE_CUBE_MAP]=ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[n.TEXTURE_2D_ARRAY]=ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),de[n.TEXTURE_3D]=ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),fe(n.DEPTH_TEST),s.setFunc(sr),Ft(!1),qt(Gc),fe(n.CULL_FACE),xt(mi);function fe(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function Je(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function Ye(U,Me){return f[U]!==Me?(n.bindFramebuffer(U,Me),f[U]=Me,U===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Me),U===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Me),!0):!1}function He(U,Me){let re=v,ge=!1;if(U){re=h.get(Me),re===void 0&&(re=[],h.set(Me,re));const Re=U.textures;if(re.length!==Re.length||re[0]!==n.COLOR_ATTACHMENT0){for(let se=0,Ne=Re.length;se<Ne;se++)re[se]=n.COLOR_ATTACHMENT0+se;re.length=Re.length,ge=!0}}else re[0]!==n.BACK&&(re[0]=n.BACK,ge=!0);ge&&n.drawBuffers(re)}function Ie(U){return x!==U?(n.useProgram(U),x=U,!0):!1}const pt={[ui]:n.FUNC_ADD,[$p]:n.FUNC_SUBTRACT,[Jp]:n.FUNC_REVERSE_SUBTRACT};pt[Qp]=n.MIN,pt[jp]=n.MAX;const _t={[em]:n.ZERO,[Da]:n.ONE,[tm]:n.SRC_COLOR,[ll]:n.SRC_ALPHA,[om]:n.SRC_ALPHA_SATURATE,[am]:n.DST_COLOR,[im]:n.DST_ALPHA,[nm]:n.ONE_MINUS_SRC_COLOR,[Mr]:n.ONE_MINUS_SRC_ALPHA,[sm]:n.ONE_MINUS_DST_COLOR,[rm]:n.ONE_MINUS_DST_ALPHA,[lm]:n.CONSTANT_COLOR,[cm]:n.ONE_MINUS_CONSTANT_COLOR,[um]:n.CONSTANT_ALPHA,[fm]:n.ONE_MINUS_CONSTANT_ALPHA};function xt(U,Me,re,ge,Re,se,Ne,Ue,Kt,he){if(U===mi){m===!0&&(Je(n.BLEND),m=!1);return}if(m===!1&&(fe(n.BLEND),m=!0),U!==La){if(U!==p||he!==I){if((C!==ui||b!==ui)&&(n.blendEquation(n.FUNC_ADD),C=ui,b=ui),he)switch(U){case oa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hc:n.blendFunc(n.ONE,n.ONE);break;case Wc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:It("WebGLState: Invalid blending: ",U);break}else switch(U){case oa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Wc:It("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xc:It("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:It("WebGLState: Invalid blending: ",U);break}R=null,y=null,S=null,T=null,_.set(0,0,0),E=0,p=U,I=he}return}Re=Re||Me,se=se||re,Ne=Ne||ge,(Me!==C||Re!==b)&&(n.blendEquationSeparate(pt[Me],pt[Re]),C=Me,b=Re),(re!==R||ge!==y||se!==S||Ne!==T)&&(n.blendFuncSeparate(_t[re],_t[ge],_t[se],_t[Ne]),R=re,y=ge,S=se,T=Ne),(Ue.equals(_)===!1||Kt!==E)&&(n.blendColor(Ue.r,Ue.g,Ue.b,Kt),_.copy(Ue),E=Kt),p=U,I=!1}function ht(U,Me){U.side===In?Je(n.CULL_FACE):fe(n.CULL_FACE);let re=U.side===Fn;Me&&(re=!re),Ft(re),U.blending===oa&&U.transparent===!1?xt(mi):xt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),s.setFunc(U.depthFunc),s.setTest(U.depthTest),s.setMask(U.depthWrite),a.setMask(U.colorWrite);const ge=U.stencilWrite;o.setTest(ge),ge&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Yt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?fe(n.SAMPLE_ALPHA_TO_COVERAGE):Je(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(U){P!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),P=U)}function qt(U){U!==Yp?(fe(n.CULL_FACE),U!==V&&(U===Gc?n.cullFace(n.BACK):U===Kp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Je(n.CULL_FACE),V=U}function jt(U){U!==X&&(K&&n.lineWidth(U),X=U)}function Yt(U,Me,re){U?(fe(n.POLYGON_OFFSET_FILL),(J!==Me||k!==re)&&(J=Me,k=re,s.getReversed()&&(Me=-Me),n.polygonOffset(Me,re))):Je(n.POLYGON_OFFSET_FILL)}function Ot(U){U?fe(n.SCISSOR_TEST):Je(n.SCISSOR_TEST)}function en(U){U===void 0&&(U=n.TEXTURE0+$-1),ue!==U&&(n.activeTexture(U),ue=U)}function F(U,Me,re){re===void 0&&(ue===null?re=n.TEXTURE0+$-1:re=ue);let ge=le[re];ge===void 0&&(ge={type:void 0,texture:void 0},le[re]=ge),(ge.type!==U||ge.texture!==Me)&&(ue!==re&&(n.activeTexture(re),ue=re),n.bindTexture(U,Me||de[U]),ge.type=U,ge.texture=Me)}function yn(){const U=le[ue];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Pt(){try{n.compressedTexImage2D(...arguments)}catch(U){It("WebGLState:",U)}}function w(){try{n.compressedTexImage3D(...arguments)}catch(U){It("WebGLState:",U)}}function g(){try{n.texSubImage2D(...arguments)}catch(U){It("WebGLState:",U)}}function L(){try{n.texSubImage3D(...arguments)}catch(U){It("WebGLState:",U)}}function W(){try{n.compressedTexSubImage2D(...arguments)}catch(U){It("WebGLState:",U)}}function Q(){try{n.compressedTexSubImage3D(...arguments)}catch(U){It("WebGLState:",U)}}function me(){try{n.texStorage2D(...arguments)}catch(U){It("WebGLState:",U)}}function ve(){try{n.texStorage3D(...arguments)}catch(U){It("WebGLState:",U)}}function ee(){try{n.texImage2D(...arguments)}catch(U){It("WebGLState:",U)}}function ie(){try{n.texImage3D(...arguments)}catch(U){It("WebGLState:",U)}}function xe(U){return d[U]!==void 0?d[U]:n.getParameter(U)}function be(U,Me){d[U]!==Me&&(n.pixelStorei(U,Me),d[U]=Me)}function _e(U){Lt.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Lt.copy(U))}function ye(U){it.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),it.copy(U))}function ke(U,Me){let re=c.get(Me);re===void 0&&(re=new WeakMap,c.set(Me,re));let ge=re.get(U);ge===void 0&&(ge=n.getUniformBlockIndex(Me,U.name),re.set(U,ge))}function qe(U,Me){const ge=c.get(Me).get(U);l.get(Me)!==ge&&(n.uniformBlockBinding(Me,ge,U.__bindingPointIndex),l.set(Me,ge))}function ot(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},ue=null,le={},f={},h=new WeakMap,v=[],x=null,m=!1,p=null,C=null,R=null,y=null,b=null,S=null,T=null,_=new Dt(0,0,0),E=0,I=!1,P=null,V=null,X=null,J=null,k=null,Lt.set(0,0,n.canvas.width,n.canvas.height),it.set(0,0,n.canvas.width,n.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:fe,disable:Je,bindFramebuffer:Ye,drawBuffers:He,useProgram:Ie,setBlending:xt,setMaterial:ht,setFlipSided:Ft,setCullFace:qt,setLineWidth:jt,setPolygonOffset:Yt,setScissorTest:Ot,activeTexture:en,bindTexture:F,unbindTexture:yn,compressedTexImage2D:Pt,compressedTexImage3D:w,texImage2D:ee,texImage3D:ie,pixelStorei:be,getParameter:xe,updateUBOMapping:ke,uniformBlockBinding:qe,texStorage2D:me,texStorage3D:ve,texSubImage2D:g,texSubImage3D:L,compressedTexSubImage2D:W,compressedTexSubImage3D:Q,scissor:_e,viewport:ye,reset:ot}}function Xx(n,e,t,i,r,a,s){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ut,u=new WeakMap,d=new Set;let f;const h=new WeakMap;let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(w,g){return v?new OffscreenCanvas(w,g):qs("canvas")}function m(w,g,L){let W=1;const Q=Pt(w);if((Q.width>L||Q.height>L)&&(W=L/Math.max(Q.width,Q.height)),W<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const me=Math.floor(W*Q.width),ve=Math.floor(W*Q.height);f===void 0&&(f=x(me,ve));const ee=g?x(me,ve):f;return ee.width=me,ee.height=ve,ee.getContext("2d").drawImage(w,0,0,me,ve),je("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+me+"x"+ve+")."),ee}else return"data"in w&&je("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),w;return w}function p(w){return w.generateMipmaps}function C(w){n.generateMipmap(w)}function R(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(w,g,L,W,Q,me=!1){if(w!==null){if(n[w]!==void 0)return n[w];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ve;W&&(ve=e.get("EXT_texture_norm16"),ve||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=g;if(g===n.RED&&(L===n.FLOAT&&(ee=n.R32F),L===n.HALF_FLOAT&&(ee=n.R16F),L===n.UNSIGNED_BYTE&&(ee=n.R8),L===n.UNSIGNED_SHORT&&ve&&(ee=ve.R16_EXT),L===n.SHORT&&ve&&(ee=ve.R16_SNORM_EXT)),g===n.RED_INTEGER&&(L===n.UNSIGNED_BYTE&&(ee=n.R8UI),L===n.UNSIGNED_SHORT&&(ee=n.R16UI),L===n.UNSIGNED_INT&&(ee=n.R32UI),L===n.BYTE&&(ee=n.R8I),L===n.SHORT&&(ee=n.R16I),L===n.INT&&(ee=n.R32I)),g===n.RG&&(L===n.FLOAT&&(ee=n.RG32F),L===n.HALF_FLOAT&&(ee=n.RG16F),L===n.UNSIGNED_BYTE&&(ee=n.RG8),L===n.UNSIGNED_SHORT&&ve&&(ee=ve.RG16_EXT),L===n.SHORT&&ve&&(ee=ve.RG16_SNORM_EXT)),g===n.RG_INTEGER&&(L===n.UNSIGNED_BYTE&&(ee=n.RG8UI),L===n.UNSIGNED_SHORT&&(ee=n.RG16UI),L===n.UNSIGNED_INT&&(ee=n.RG32UI),L===n.BYTE&&(ee=n.RG8I),L===n.SHORT&&(ee=n.RG16I),L===n.INT&&(ee=n.RG32I)),g===n.RGB_INTEGER&&(L===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),L===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),L===n.UNSIGNED_INT&&(ee=n.RGB32UI),L===n.BYTE&&(ee=n.RGB8I),L===n.SHORT&&(ee=n.RGB16I),L===n.INT&&(ee=n.RGB32I)),g===n.RGBA_INTEGER&&(L===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),L===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),L===n.UNSIGNED_INT&&(ee=n.RGBA32UI),L===n.BYTE&&(ee=n.RGBA8I),L===n.SHORT&&(ee=n.RGBA16I),L===n.INT&&(ee=n.RGBA32I)),g===n.RGB&&(L===n.UNSIGNED_SHORT&&ve&&(ee=ve.RGB16_EXT),L===n.SHORT&&ve&&(ee=ve.RGB16_SNORM_EXT),L===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),L===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),g===n.RGBA){const ie=me?Ws:Et.getTransfer(Q);L===n.FLOAT&&(ee=n.RGBA32F),L===n.HALF_FLOAT&&(ee=n.RGBA16F),L===n.UNSIGNED_BYTE&&(ee=ie===zt?n.SRGB8_ALPHA8:n.RGBA8),L===n.UNSIGNED_SHORT&&ve&&(ee=ve.RGBA16_EXT),L===n.SHORT&&ve&&(ee=ve.RGBA16_SNORM_EXT),L===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),L===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function b(w,g){let L;return w?g===null||g===Vn||g===Ha?L=n.DEPTH24_STENCIL8:g===wi?L=n.DEPTH32F_STENCIL8:g===Ga&&(L=n.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Vn||g===Ha?L=n.DEPTH_COMPONENT24:g===wi?L=n.DEPTH_COMPONENT32F:g===Ga&&(L=n.DEPTH_COMPONENT16),L}function S(w,g){return p(w)===!0||w.isFramebufferTexture&&w.minFilter!==$t&&w.minFilter!==on?Math.log2(Math.max(g.width,g.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?g.mipmaps.length:1}function T(w){const g=w.target;g.removeEventListener("dispose",T),E(g),g.isVideoTexture&&u.delete(g),g.isHTMLTexture&&d.delete(g)}function _(w){const g=w.target;g.removeEventListener("dispose",_),P(g)}function E(w){const g=i.get(w);if(g.__webglInit===void 0)return;const L=w.source,W=h.get(L);if(W){const Q=W[g.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&I(w),Object.keys(W).length===0&&h.delete(L)}i.remove(w)}function I(w){const g=i.get(w);n.deleteTexture(g.__webglTexture);const L=w.source,W=h.get(L);delete W[g.__cacheKey],s.memory.textures--}function P(w){const g=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(g.__webglFramebuffer[W]))for(let Q=0;Q<g.__webglFramebuffer[W].length;Q++)n.deleteFramebuffer(g.__webglFramebuffer[W][Q]);else n.deleteFramebuffer(g.__webglFramebuffer[W]);g.__webglDepthbuffer&&n.deleteRenderbuffer(g.__webglDepthbuffer[W])}else{if(Array.isArray(g.__webglFramebuffer))for(let W=0;W<g.__webglFramebuffer.length;W++)n.deleteFramebuffer(g.__webglFramebuffer[W]);else n.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&n.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&n.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let W=0;W<g.__webglColorRenderbuffer.length;W++)g.__webglColorRenderbuffer[W]&&n.deleteRenderbuffer(g.__webglColorRenderbuffer[W]);g.__webglDepthRenderbuffer&&n.deleteRenderbuffer(g.__webglDepthRenderbuffer)}const L=w.textures;for(let W=0,Q=L.length;W<Q;W++){const me=i.get(L[W]);me.__webglTexture&&(n.deleteTexture(me.__webglTexture),s.memory.textures--),i.remove(L[W])}i.remove(w)}let V=0;function X(){V=0}function J(){return V}function k(w){V=w}function $(){const w=V;return w>=r.maxTextures&&je("WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+r.maxTextures),V+=1,w}function K(w){const g=[];return g.push(w.wrapS),g.push(w.wrapT),g.push(w.wrapR||0),g.push(w.magFilter),g.push(w.minFilter),g.push(w.anisotropy),g.push(w.internalFormat),g.push(w.format),g.push(w.type),g.push(w.generateMipmaps),g.push(w.premultiplyAlpha),g.push(w.flipY),g.push(w.unpackAlignment),g.push(w.colorSpace),g.join()}function te(w,g){const L=i.get(w);if(w.isVideoTexture&&F(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&L.__version!==w.version){const W=w.image;if(W===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{Je(L,w,g);return}}else w.isExternalTexture&&(L.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,L.__webglTexture,n.TEXTURE0+g)}function oe(w,g){const L=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&L.__version!==w.version){Je(L,w,g);return}else w.isExternalTexture&&(L.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,L.__webglTexture,n.TEXTURE0+g)}function ue(w,g){const L=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&L.__version!==w.version){Je(L,w,g);return}t.bindTexture(n.TEXTURE_3D,L.__webglTexture,n.TEXTURE0+g)}function le(w,g){const L=i.get(w);if(w.isCubeDepthTexture!==!0&&w.version>0&&L.__version!==w.version){Ye(L,w,g);return}t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+g)}const Ce={[gl]:n.REPEAT,[cn]:n.CLAMP_TO_EDGE,[vl]:n.MIRRORED_REPEAT},Tt={[$t]:n.NEAREST,[pm]:n.NEAREST_MIPMAP_NEAREST,[as]:n.NEAREST_MIPMAP_LINEAR,[on]:n.LINEAR,[_o]:n.LINEAR_MIPMAP_NEAREST,[Sr]:n.LINEAR_MIPMAP_LINEAR},Lt={[vm]:n.NEVER,[Sm]:n.ALWAYS,[_m]:n.LESS,[xc]:n.LEQUAL,[xm]:n.EQUAL,[yc]:n.GEQUAL,[ym]:n.GREATER,[Mm]:n.NOTEQUAL};function it(w,g){if(g.type===wi&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===on||g.magFilter===_o||g.magFilter===as||g.magFilter===Sr||g.minFilter===on||g.minFilter===_o||g.minFilter===as||g.minFilter===Sr)&&je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,Ce[g.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,Ce[g.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,Ce[g.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,Tt[g.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,Tt[g.minFilter]),g.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,Lt[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===$t||g.minFilter!==as&&g.minFilter!==Sr||g.type===wi&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||i.get(g).__currentAnisotropy){const L=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,r.getMaxAnisotropy())),i.get(g).__currentAnisotropy=g.anisotropy}}}function ne(w,g){let L=!1;w.__webglInit===void 0&&(w.__webglInit=!0,g.addEventListener("dispose",T));const W=g.source;let Q=h.get(W);Q===void 0&&(Q={},h.set(W,Q));const me=K(g);if(me!==w.__cacheKey){Q[me]===void 0&&(Q[me]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,L=!0),Q[me].usedTimes++;const ve=Q[w.__cacheKey];ve!==void 0&&(Q[w.__cacheKey].usedTimes--,ve.usedTimes===0&&I(g)),w.__cacheKey=me,w.__webglTexture=Q[me].texture}return L}function de(w,g,L){return Math.floor(Math.floor(w/L)/g)}function fe(w,g,L,W){const me=w.updateRanges;if(me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,g.width,g.height,L,W,g.data);else{me.sort((be,_e)=>be.start-_e.start);let ve=0;for(let be=1;be<me.length;be++){const _e=me[ve],ye=me[be],ke=_e.start+_e.count,qe=de(ye.start,g.width,4),ot=de(_e.start,g.width,4);ye.start<=ke+1&&qe===ot&&de(ye.start+ye.count-1,g.width,4)===qe?_e.count=Math.max(_e.count,ye.start+ye.count-_e.start):(++ve,me[ve]=ye)}me.length=ve+1;const ee=t.getParameter(n.UNPACK_ROW_LENGTH),ie=t.getParameter(n.UNPACK_SKIP_PIXELS),xe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,g.width);for(let be=0,_e=me.length;be<_e;be++){const ye=me[be],ke=Math.floor(ye.start/4),qe=Math.ceil(ye.count/4),ot=ke%g.width,U=Math.floor(ke/g.width),Me=qe,re=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ot),t.pixelStorei(n.UNPACK_SKIP_ROWS,U),t.texSubImage2D(n.TEXTURE_2D,0,ot,U,Me,re,L,W,g.data)}w.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ee),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(n.UNPACK_SKIP_ROWS,xe)}}function Je(w,g,L){let W=n.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(W=n.TEXTURE_2D_ARRAY),g.isData3DTexture&&(W=n.TEXTURE_3D);const Q=ne(w,g),me=g.source;t.bindTexture(W,w.__webglTexture,n.TEXTURE0+L);const ve=i.get(me);if(me.version!==ve.__version||Q===!0){if(t.activeTexture(n.TEXTURE0+L),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){const re=Et.getPrimaries(Et.workingColorSpace),ge=g.colorSpace===Nn?null:Et.getPrimaries(g.colorSpace),Re=g.colorSpace===Nn||re===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(n.UNPACK_ALIGNMENT,g.unpackAlignment);let ie=m(g.image,!1,r.maxTextureSize);ie=yn(g,ie);const xe=a.convert(g.format,g.colorSpace),be=a.convert(g.type);let _e=y(g.internalFormat,xe,be,g.normalized,g.colorSpace,g.isVideoTexture);it(W,g);let ye;const ke=g.mipmaps,qe=g.isVideoTexture!==!0,ot=ve.__version===void 0||Q===!0,U=me.dataReady,Me=S(g,ie);if(g.isDepthTexture)_e=b(g.format===br,g.type),ot&&(qe?t.texStorage2D(n.TEXTURE_2D,1,_e,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,_e,ie.width,ie.height,0,xe,be,null));else if(g.isDataTexture)if(ke.length>0){qe&&ot&&t.texStorage2D(n.TEXTURE_2D,Me,_e,ke[0].width,ke[0].height);for(let re=0,ge=ke.length;re<ge;re++)ye=ke[re],qe?U&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,ye.width,ye.height,xe,be,ye.data):t.texImage2D(n.TEXTURE_2D,re,_e,ye.width,ye.height,0,xe,be,ye.data);g.generateMipmaps=!1}else qe?(ot&&t.texStorage2D(n.TEXTURE_2D,Me,_e,ie.width,ie.height),U&&fe(g,ie,xe,be)):t.texImage2D(n.TEXTURE_2D,0,_e,ie.width,ie.height,0,xe,be,ie.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){qe&&ot&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,_e,ke[0].width,ke[0].height,ie.depth);for(let re=0,ge=ke.length;re<ge;re++)if(ye=ke[re],g.format!==Tn)if(xe!==null)if(qe){if(U)if(g.layerUpdates.size>0){const Re=pu(ye.width,ye.height,g.format,g.type);for(const se of g.layerUpdates){const Ne=ye.data.subarray(se*Re/ye.data.BYTES_PER_ELEMENT,(se+1)*Re/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,se,ye.width,ye.height,1,xe,Ne)}g.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,ye.width,ye.height,ie.depth,xe,ye.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,_e,ye.width,ye.height,ie.depth,0,ye.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qe?U&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,ye.width,ye.height,ie.depth,xe,be,ye.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,_e,ye.width,ye.height,ie.depth,0,xe,be,ye.data)}else{qe&&ot&&t.texStorage2D(n.TEXTURE_2D,Me,_e,ke[0].width,ke[0].height);for(let re=0,ge=ke.length;re<ge;re++)ye=ke[re],g.format!==Tn?xe!==null?qe?U&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,ye.width,ye.height,xe,ye.data):t.compressedTexImage2D(n.TEXTURE_2D,re,_e,ye.width,ye.height,0,ye.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qe?U&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,ye.width,ye.height,xe,be,ye.data):t.texImage2D(n.TEXTURE_2D,re,_e,ye.width,ye.height,0,xe,be,ye.data)}else if(g.isDataArrayTexture)if(qe){if(ot&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,_e,ie.width,ie.height,ie.depth),U)if(g.layerUpdates.size>0){const re=pu(ie.width,ie.height,g.format,g.type);for(const ge of g.layerUpdates){const Re=ie.data.subarray(ge*re/ie.data.BYTES_PER_ELEMENT,(ge+1)*re/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ge,ie.width,ie.height,1,xe,be,Re)}g.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,xe,be,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,_e,ie.width,ie.height,ie.depth,0,xe,be,ie.data);else if(g.isData3DTexture)qe?(ot&&t.texStorage3D(n.TEXTURE_3D,Me,_e,ie.width,ie.height,ie.depth),U&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,xe,be,ie.data)):t.texImage3D(n.TEXTURE_3D,0,_e,ie.width,ie.height,ie.depth,0,xe,be,ie.data);else if(g.isFramebufferTexture){if(ot)if(qe)t.texStorage2D(n.TEXTURE_2D,Me,_e,ie.width,ie.height);else{let re=ie.width,ge=ie.height;for(let Re=0;Re<Me;Re++)t.texImage2D(n.TEXTURE_2D,Re,_e,re,ge,0,xe,be,null),re>>=1,ge>>=1}}else if(g.isHTMLTexture){if("texElementImage2D"in n){const re=n.canvas;if(re.hasAttribute("layoutsubtree")||re.setAttribute("layoutsubtree","true"),ie.parentNode!==re){re.appendChild(ie),d.add(g),re.onpaint=ge=>{const Re=ge.changedElements;for(const se of d)Re.includes(se.image)&&(se.needsUpdate=!0)},re.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ie);else{const Re=n.RGBA,se=n.RGBA,Ne=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Re,se,Ne,ie)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ke.length>0){if(qe&&ot){const re=Pt(ke[0]);t.texStorage2D(n.TEXTURE_2D,Me,_e,re.width,re.height)}for(let re=0,ge=ke.length;re<ge;re++)ye=ke[re],qe?U&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,xe,be,ye):t.texImage2D(n.TEXTURE_2D,re,_e,xe,be,ye);g.generateMipmaps=!1}else if(qe){if(ot){const re=Pt(ie);t.texStorage2D(n.TEXTURE_2D,Me,_e,re.width,re.height)}U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,be,ie)}else t.texImage2D(n.TEXTURE_2D,0,_e,xe,be,ie);p(g)&&C(W),ve.__version=me.version,g.onUpdate&&g.onUpdate(g)}w.__version=g.version}function Ye(w,g,L){if(g.image.length!==6)return;const W=ne(w,g),Q=g.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+L);const me=i.get(Q);if(Q.version!==me.__version||W===!0){t.activeTexture(n.TEXTURE0+L);const ve=Et.getPrimaries(Et.workingColorSpace),ee=g.colorSpace===Nn?null:Et.getPrimaries(g.colorSpace),ie=g.colorSpace===Nn||ve===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,g.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);const xe=g.isCompressedTexture||g.image[0].isCompressedTexture,be=g.image[0]&&g.image[0].isDataTexture,_e=[];for(let se=0;se<6;se++)!xe&&!be?_e[se]=m(g.image[se],!0,r.maxCubemapSize):_e[se]=be?g.image[se].image:g.image[se],_e[se]=yn(g,_e[se]);const ye=_e[0],ke=a.convert(g.format,g.colorSpace),qe=a.convert(g.type),ot=y(g.internalFormat,ke,qe,g.normalized,g.colorSpace),U=g.isVideoTexture!==!0,Me=me.__version===void 0||W===!0,re=Q.dataReady;let ge=S(g,ye);it(n.TEXTURE_CUBE_MAP,g);let Re;if(xe){U&&Me&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,ot,ye.width,ye.height);for(let se=0;se<6;se++){Re=_e[se].mipmaps;for(let Ne=0;Ne<Re.length;Ne++){const Ue=Re[Ne];g.format!==Tn?ke!==null?U?re&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ne,0,0,Ue.width,Ue.height,ke,Ue.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ne,ot,Ue.width,Ue.height,0,Ue.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ne,0,0,Ue.width,Ue.height,ke,qe,Ue.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ne,ot,Ue.width,Ue.height,0,ke,qe,Ue.data)}}}else{if(Re=g.mipmaps,U&&Me){Re.length>0&&ge++;const se=Pt(_e[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,ot,se.width,se.height)}for(let se=0;se<6;se++)if(be){U?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,_e[se].width,_e[se].height,ke,qe,_e[se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,ot,_e[se].width,_e[se].height,0,ke,qe,_e[se].data);for(let Ne=0;Ne<Re.length;Ne++){const Kt=Re[Ne].image[se].image;U?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ne+1,0,0,Kt.width,Kt.height,ke,qe,Kt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ne+1,ot,Kt.width,Kt.height,0,ke,qe,Kt.data)}}else{U?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,ke,qe,_e[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,ot,ke,qe,_e[se]);for(let Ne=0;Ne<Re.length;Ne++){const Ue=Re[Ne];U?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ne+1,0,0,ke,qe,Ue.image[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ne+1,ot,ke,qe,Ue.image[se])}}}p(g)&&C(n.TEXTURE_CUBE_MAP),me.__version=Q.version,g.onUpdate&&g.onUpdate(g)}w.__version=g.version}function He(w,g,L,W,Q,me){const ve=a.convert(L.format,L.colorSpace),ee=a.convert(L.type),ie=y(L.internalFormat,ve,ee,L.normalized,L.colorSpace),xe=i.get(g),be=i.get(L);if(be.__renderTarget=g,!xe.__hasExternalTextures){const _e=Math.max(1,g.width>>me),ye=Math.max(1,g.height>>me);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,me,ie,_e,ye,g.depth,0,ve,ee,null):t.texImage2D(Q,me,ie,_e,ye,0,ve,ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),en(g)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,W,Q,be.__webglTexture,0,Ot(g)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,W,Q,be.__webglTexture,me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ie(w,g,L){if(n.bindRenderbuffer(n.RENDERBUFFER,w),g.depthBuffer){const W=g.depthTexture,Q=W&&W.isDepthTexture?W.type:null,me=b(g.stencilBuffer,Q),ve=g.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;en(g)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ot(g),me,g.width,g.height):L?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ot(g),me,g.width,g.height):n.renderbufferStorage(n.RENDERBUFFER,me,g.width,g.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,w)}else{const W=g.textures;for(let Q=0;Q<W.length;Q++){const me=W[Q],ve=a.convert(me.format,me.colorSpace),ee=a.convert(me.type),ie=y(me.internalFormat,ve,ee,me.normalized,me.colorSpace);en(g)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ot(g),ie,g.width,g.height):L?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ot(g),ie,g.width,g.height):n.renderbufferStorage(n.RENDERBUFFER,ie,g.width,g.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function pt(w,g,L){const W=g.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Q=i.get(g.depthTexture);if(Q.__renderTarget=g,(!Q.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),W){if(Q.__webglInit===void 0&&(Q.__webglInit=!0,g.depthTexture.addEventListener("dispose",T)),Q.__webglTexture===void 0){Q.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),it(n.TEXTURE_CUBE_MAP,g.depthTexture);const xe=a.convert(g.depthTexture.format),be=a.convert(g.depthTexture.type);let _e;g.depthTexture.format===jn?_e=n.DEPTH_COMPONENT24:g.depthTexture.format===br&&(_e=n.DEPTH24_STENCIL8);for(let ye=0;ye<6;ye++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,_e,g.width,g.height,0,xe,be,null)}}else te(g.depthTexture,0);const me=Q.__webglTexture,ve=Ot(g),ee=W?n.TEXTURE_CUBE_MAP_POSITIVE_X+L:n.TEXTURE_2D,ie=g.depthTexture.format===br?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(g.depthTexture.format===jn)en(g)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,ee,me,0,ve):n.framebufferTexture2D(n.FRAMEBUFFER,ie,ee,me,0);else if(g.depthTexture.format===br)en(g)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,ee,me,0,ve):n.framebufferTexture2D(n.FRAMEBUFFER,ie,ee,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _t(w){const g=i.get(w),L=w.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==w.depthTexture){const W=w.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),W){const Q=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,W.removeEventListener("dispose",Q)};W.addEventListener("dispose",Q),g.__depthDisposeCallback=Q}g.__boundDepthTexture=W}if(w.depthTexture&&!g.__autoAllocateDepthBuffer)if(L)for(let W=0;W<6;W++)pt(g.__webglFramebuffer[W],w,W);else{const W=w.texture.mipmaps;W&&W.length>0?pt(g.__webglFramebuffer[0],w,0):pt(g.__webglFramebuffer,w,0)}else if(L){g.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(n.FRAMEBUFFER,g.__webglFramebuffer[W]),g.__webglDepthbuffer[W]===void 0)g.__webglDepthbuffer[W]=n.createRenderbuffer(),Ie(g.__webglDepthbuffer[W],w,!1);else{const Q=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=g.__webglDepthbuffer[W];n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,me)}}else{const W=w.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(n.FRAMEBUFFER,g.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=n.createRenderbuffer(),Ie(g.__webglDepthbuffer,w,!1);else{const Q=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=g.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,me)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function xt(w,g,L){const W=i.get(w);g!==void 0&&He(W.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),L!==void 0&&_t(w)}function ht(w){const g=w.texture,L=i.get(w),W=i.get(g);w.addEventListener("dispose",_);const Q=w.textures,me=w.isWebGLCubeRenderTarget===!0,ve=Q.length>1;if(ve||(W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture()),W.__version=g.version,s.memory.textures++),me){L.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(g.mipmaps&&g.mipmaps.length>0){L.__webglFramebuffer[ee]=[];for(let ie=0;ie<g.mipmaps.length;ie++)L.__webglFramebuffer[ee][ie]=n.createFramebuffer()}else L.__webglFramebuffer[ee]=n.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){L.__webglFramebuffer=[];for(let ee=0;ee<g.mipmaps.length;ee++)L.__webglFramebuffer[ee]=n.createFramebuffer()}else L.__webglFramebuffer=n.createFramebuffer();if(ve)for(let ee=0,ie=Q.length;ee<ie;ee++){const xe=i.get(Q[ee]);xe.__webglTexture===void 0&&(xe.__webglTexture=n.createTexture(),s.memory.textures++)}if(w.samples>0&&en(w)===!1){L.__webglMultisampledFramebuffer=n.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let ee=0;ee<Q.length;ee++){const ie=Q[ee];L.__webglColorRenderbuffer[ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,L.__webglColorRenderbuffer[ee]);const xe=a.convert(ie.format,ie.colorSpace),be=a.convert(ie.type),_e=y(ie.internalFormat,xe,be,ie.normalized,ie.colorSpace,w.isXRRenderTarget===!0),ye=Ot(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,ye,_e,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,L.__webglColorRenderbuffer[ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(L.__webglDepthRenderbuffer=n.createRenderbuffer(),Ie(L.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(me){t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture),it(n.TEXTURE_CUBE_MAP,g);for(let ee=0;ee<6;ee++)if(g.mipmaps&&g.mipmaps.length>0)for(let ie=0;ie<g.mipmaps.length;ie++)He(L.__webglFramebuffer[ee][ie],w,g,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ie);else He(L.__webglFramebuffer[ee],w,g,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);p(g)&&C(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let ee=0,ie=Q.length;ee<ie;ee++){const xe=Q[ee],be=i.get(xe);let _e=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(_e=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(_e,be.__webglTexture),it(_e,xe),He(L.__webglFramebuffer,w,xe,n.COLOR_ATTACHMENT0+ee,_e,0),p(xe)&&C(_e)}t.unbindTexture()}else{let ee=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ee=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,W.__webglTexture),it(ee,g),g.mipmaps&&g.mipmaps.length>0)for(let ie=0;ie<g.mipmaps.length;ie++)He(L.__webglFramebuffer[ie],w,g,n.COLOR_ATTACHMENT0,ee,ie);else He(L.__webglFramebuffer,w,g,n.COLOR_ATTACHMENT0,ee,0);p(g)&&C(ee),t.unbindTexture()}w.depthBuffer&&_t(w)}function Ft(w){const g=w.textures;for(let L=0,W=g.length;L<W;L++){const Q=g[L];if(p(Q)){const me=R(w),ve=i.get(Q).__webglTexture;t.bindTexture(me,ve),C(me),t.unbindTexture()}}}const qt=[],jt=[];function Yt(w){if(w.samples>0){if(en(w)===!1){const g=w.textures,L=w.width,W=w.height;let Q=n.COLOR_BUFFER_BIT;const me=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=i.get(w),ee=g.length>1;if(ee)for(let xe=0;xe<g.length;xe++)t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer);const ie=w.texture.mipmaps;ie&&ie.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let xe=0;xe<g.length;xe++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ve.__webglColorRenderbuffer[xe]);const be=i.get(g[xe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,be,0)}n.blitFramebuffer(0,0,L,W,0,0,L,W,Q,n.NEAREST),l===!0&&(qt.length=0,jt.length=0,qt.push(n.COLOR_ATTACHMENT0+xe),w.depthBuffer&&w.resolveDepthBuffer===!1&&(qt.push(me),jt.push(me),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,jt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,qt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ee)for(let xe=0;xe<g.length;xe++){t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,ve.__webglColorRenderbuffer[xe]);const be=i.get(g[xe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,be,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const g=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[g])}}}function Ot(w){return Math.min(r.maxSamples,w.samples)}function en(w){const g=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function F(w){const g=s.render.frame;u.get(w)!==g&&(u.set(w,g),w.update())}function yn(w,g){const L=w.colorSpace,W=w.format,Q=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||L!==Wa&&L!==Nn&&(Et.getTransfer(L)===zt?(W!==Tn||Q!==xn)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):It("WebGLTextures: Unsupported texture color space:",L)),g}function Pt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=X,this.getTextureUnits=J,this.setTextureUnits=k,this.setTexture2D=te,this.setTexture2DArray=oe,this.setTexture3D=ue,this.setTextureCube=le,this.rebindTextures=xt,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=Ft,this.updateMultisampleRenderTarget=Yt,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=He,this.useMultisampledRTT=en,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function qx(n,e){function t(i,r=Nn){let a;const s=Et.getTransfer(r);if(i===xn)return n.UNSIGNED_BYTE;if(i===pc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===mc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Jf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Qf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Zf)return n.BYTE;if(i===$f)return n.SHORT;if(i===Ga)return n.UNSIGNED_SHORT;if(i===hc)return n.INT;if(i===Vn)return n.UNSIGNED_INT;if(i===wi)return n.FLOAT;if(i===zi)return n.HALF_FLOAT;if(i===jf)return n.ALPHA;if(i===ed)return n.RGB;if(i===Tn)return n.RGBA;if(i===jn)return n.DEPTH_COMPONENT;if(i===br)return n.DEPTH_STENCIL;if(i===td)return n.RED;if(i===gc)return n.RED_INTEGER;if(i===Cr)return n.RG;if(i===vc)return n.RG_INTEGER;if(i===_c)return n.RGBA_INTEGER;if(i===Ds||i===Ns||i===Us||i===Fs)if(s===zt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Ds)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ns)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Us)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Ds)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ns)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Us)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fs)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_l||i===xl||i===yl||i===Ml)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===_l)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ml)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Sl||i===bl||i===El||i===Tl||i===wl||i===Gs||i===Al)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Sl||i===bl)return s===zt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===El)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Tl)return a.COMPRESSED_R11_EAC;if(i===wl)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Gs)return a.COMPRESSED_RG11_EAC;if(i===Al)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Rl||i===Cl||i===Pl||i===Il||i===Ll||i===Dl||i===Nl||i===Ul||i===Fl||i===Ol||i===Bl||i===kl||i===zl||i===Vl)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Rl)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Cl)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pl)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Il)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ll)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Dl)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nl)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ul)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fl)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ol)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bl)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===kl)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zl)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vl)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Gl||i===Hl||i===Wl)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Gl)return s===zt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xl||i===ql||i===Hs||i===Yl)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Xl)return a.COMPRESSED_RED_RGTC1_EXT;if(i===ql)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Hs)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ha?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Yx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Zx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new dd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Ri({vertexShader:Yx,fragmentShader:Kx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ln(new eo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $x extends Dr{constructor(e,t){super();const i=this;let r=null,a=1,s=null,o="local-floor",l=1,c=null,u=null,d=null,f=null,h=null,v=null;const x=typeof XRWebGLBinding<"u",m=new Zx,p={},C=t.getContextAttributes();let R=null,y=null;const b=[],S=[],T=new Ut;let _=null;const E=new ci;E.viewport=new ln;const I=new ci;I.viewport=new ln;const P=[E,I],V=new s0;let X=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let de=b[ne];return de===void 0&&(de=new wo,b[ne]=de),de.getTargetRaySpace()},this.getControllerGrip=function(ne){let de=b[ne];return de===void 0&&(de=new wo,b[ne]=de),de.getGripSpace()},this.getHand=function(ne){let de=b[ne];return de===void 0&&(de=new wo,b[ne]=de),de.getHandSpace()};function k(ne){const de=S.indexOf(ne.inputSource);if(de===-1)return;const fe=b[de];fe!==void 0&&(fe.update(ne.inputSource,ne.frame,c||s),fe.dispatchEvent({type:ne.type,data:ne.inputSource}))}function $(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",$),r.removeEventListener("inputsourceschange",K);for(let ne=0;ne<b.length;ne++){const de=S[ne];de!==null&&(S[ne]=null,b[ne].disconnect(de))}X=null,J=null,m.reset();for(const ne in p)delete p[ne];e.setRenderTarget(R),h=null,f=null,d=null,r=null,y=null,it.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){a=ne,i.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,i.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(ne){if(r=ne,r!==null){if(R=e.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",$),r.addEventListener("inputsourceschange",K),C.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,Je=null,Ye=null;C.depth&&(Ye=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=C.stencil?br:jn,Je=C.stencil?Ha:Vn);const He={colorFormat:t.RGBA8,depthFormat:Ye,scaleFactor:a};d=this.getBinding(),f=d.createProjectionLayer(He),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Un(f.textureWidth,f.textureHeight,{format:Tn,type:xn,depthTexture:new ki(f.textureWidth,f.textureHeight,Je,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const fe={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:a};h=new XRWebGLLayer(r,t,fe),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new Un(h.framebufferWidth,h.framebufferHeight,{format:Tn,type:xn,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),it.setContext(r),it.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(ne){for(let de=0;de<ne.removed.length;de++){const fe=ne.removed[de],Je=S.indexOf(fe);Je>=0&&(S[Je]=null,b[Je].disconnect(fe))}for(let de=0;de<ne.added.length;de++){const fe=ne.added[de];let Je=S.indexOf(fe);if(Je===-1){for(let He=0;He<b.length;He++)if(He>=S.length){S.push(fe),Je=He;break}else if(S[He]===null){S[He]=fe,Je=He;break}if(Je===-1)break}const Ye=b[Je];Ye&&Ye.connect(fe)}}const te=new Y,oe=new Y;function ue(ne,de,fe){te.setFromMatrixPosition(de.matrixWorld),oe.setFromMatrixPosition(fe.matrixWorld);const Je=te.distanceTo(oe),Ye=de.projectionMatrix.elements,He=fe.projectionMatrix.elements,Ie=Ye[14]/(Ye[10]-1),pt=Ye[14]/(Ye[10]+1),_t=(Ye[9]+1)/Ye[5],xt=(Ye[9]-1)/Ye[5],ht=(Ye[8]-1)/Ye[0],Ft=(He[8]+1)/He[0],qt=Ie*ht,jt=Ie*Ft,Yt=Je/(-ht+Ft),Ot=Yt*-ht;if(de.matrixWorld.decompose(ne.position,ne.quaternion,ne.scale),ne.translateX(Ot),ne.translateZ(Yt),ne.matrixWorld.compose(ne.position,ne.quaternion,ne.scale),ne.matrixWorldInverse.copy(ne.matrixWorld).invert(),Ye[10]===-1)ne.projectionMatrix.copy(de.projectionMatrix),ne.projectionMatrixInverse.copy(de.projectionMatrixInverse);else{const en=Ie+Yt,F=pt+Yt,yn=qt-Ot,Pt=jt+(Je-Ot),w=_t*pt/F*en,g=xt*pt/F*en;ne.projectionMatrix.makePerspective(yn,Pt,w,g,en,F),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert()}}function le(ne,de){de===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(de.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(r===null)return;let de=ne.near,fe=ne.far;m.texture!==null&&(m.depthNear>0&&(de=m.depthNear),m.depthFar>0&&(fe=m.depthFar)),V.near=I.near=E.near=de,V.far=I.far=E.far=fe,(X!==V.near||J!==V.far)&&(r.updateRenderState({depthNear:V.near,depthFar:V.far}),X=V.near,J=V.far),V.layers.mask=ne.layers.mask|6,E.layers.mask=V.layers.mask&-5,I.layers.mask=V.layers.mask&-3;const Je=ne.parent,Ye=V.cameras;le(V,Je);for(let He=0;He<Ye.length;He++)le(Ye[He],Je);Ye.length===2?ue(V,E,I):V.projectionMatrix.copy(E.projectionMatrix),Ce(ne,V,Je)};function Ce(ne,de,fe){fe===null?ne.matrix.copy(de.matrixWorld):(ne.matrix.copy(fe.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(de.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(de.projectionMatrix),ne.projectionMatrixInverse.copy(de.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=Zl*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(ne){l=ne,f!==null&&(f.fixedFoveation=ne),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=ne)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(ne){return p[ne]};let Tt=null;function Lt(ne,de){if(u=de.getViewerPose(c||s),v=de,u!==null){const fe=u.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let Je=!1;fe.length!==V.cameras.length&&(V.cameras.length=0,Je=!0);for(let pt=0;pt<fe.length;pt++){const _t=fe[pt];let xt=null;if(h!==null)xt=h.getViewport(_t);else{const Ft=d.getViewSubImage(f,_t);xt=Ft.viewport,pt===0&&(e.setRenderTargetTextures(y,Ft.colorTexture,Ft.depthStencilTexture),e.setRenderTarget(y))}let ht=P[pt];ht===void 0&&(ht=new ci,ht.layers.enable(pt),ht.viewport=new ln,P[pt]=ht),ht.matrix.fromArray(_t.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(_t.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(xt.x,xt.y,xt.width,xt.height),pt===0&&(V.matrix.copy(ht.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Je===!0&&V.cameras.push(ht)}const Ye=r.enabledFeatures;if(Ye&&Ye.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){d=i.getBinding();const pt=d.getDepthInformation(fe[0]);pt&&pt.isValid&&pt.texture&&m.init(pt,r.renderState)}if(Ye&&Ye.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let pt=0;pt<fe.length;pt++){const _t=fe[pt].camera;if(_t){let xt=p[_t];xt||(xt=new dd,p[_t]=xt);const ht=d.getCameraImage(_t);xt.sourceTexture=ht}}}}for(let fe=0;fe<b.length;fe++){const Je=S[fe],Ye=b[fe];Je!==null&&Ye!==void 0&&Ye.update(Je,de,c||s)}Tt&&Tt(ne,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),v=null}const it=new gd;it.setAnimationLoop(Lt),this.setAnimationLoop=function(ne){Tt=ne},this.dispose=function(){}}}const Jx=new Qt,bd=new at;bd.set(-1,0,0,0,1,0,0,0,1);function Qx(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,hd(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,C,R,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?a(m,p):p.isMeshLambertMaterial?(a(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(a(m,p),d(m,p)):p.isMeshPhongMaterial?(a(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(a(m,p),f(m,p),p.isMeshPhysicalMaterial&&h(m,p,y)):p.isMeshMatcapMaterial?(a(m,p),v(m,p)):p.isMeshDepthMaterial?a(m,p):p.isMeshDistanceMaterial?(a(m,p),x(m,p)):p.isMeshNormalMaterial?a(m,p):p.isLineBasicMaterial?(s(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,C,R):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Fn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Fn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const C=e.get(p),R=C.envMap,y=C.envMapRotation;R&&(m.envMap.value=R,m.envMapRotation.value.setFromMatrix4(Jx.makeRotationFromEuler(y)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(bd),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function s(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,C,R){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*C,m.scale.value=R*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,C){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Fn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=C.texture,m.transmissionSamplerSize.value.set(C.width,C.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const C=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(C.matrixWorld),m.nearDistance.value=C.shadow.camera.near,m.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function jx(n,e,t,i){let r={},a={},s=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){const S=b.program;i.uniformBlockBinding(y,S)}function c(y,b){let S=r[y.id];S===void 0&&(m(y),S=u(y),r[y.id]=S,y.addEventListener("dispose",C));const T=b.program;i.updateUBOMapping(y,T);const _=e.render.frame;a[y.id]!==_&&(f(y),a[y.id]=_)}function u(y){const b=d();y.__bindingPointIndex=b;const S=n.createBuffer(),T=y.__size,_=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,T,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,S),S}function d(){for(let y=0;y<o;y++)if(s.indexOf(y)===-1)return s.push(y),y;return It("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const b=r[y.id],S=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let _=0,E=S.length;_<E;_++){const I=S[_];if(Array.isArray(I))for(let P=0,V=I.length;P<V;P++)h(I[P],_,P,T);else h(I,_,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,b,S,T){if(x(y,b,S,T)===!0){const _=y.__offset,E=y.value;if(Array.isArray(E)){let I=0;for(let P=0;P<E.length;P++){const V=E[P],X=p(V);v(V,y.__data,I),typeof V!="number"&&typeof V!="boolean"&&!V.isMatrix3&&!ArrayBuffer.isView(V)&&(I+=X.storage/Float32Array.BYTES_PER_ELEMENT)}}else v(E,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,y.__data)}}function v(y,b,S){typeof y=="number"||typeof y=="boolean"?b[0]=y:y.isMatrix3?(b[0]=y.elements[0],b[1]=y.elements[1],b[2]=y.elements[2],b[3]=0,b[4]=y.elements[3],b[5]=y.elements[4],b[6]=y.elements[5],b[7]=0,b[8]=y.elements[6],b[9]=y.elements[7],b[10]=y.elements[8],b[11]=0):ArrayBuffer.isView(y)?b.set(new y.constructor(y.buffer,y.byteOffset,b.length)):y.toArray(b,S)}function x(y,b,S,T){const _=y.value,E=b+"_"+S;if(T[E]===void 0)return typeof _=="number"||typeof _=="boolean"?T[E]=_:ArrayBuffer.isView(_)?T[E]=_.slice():T[E]=_.clone(),!0;{const I=T[E];if(typeof _=="number"||typeof _=="boolean"){if(I!==_)return T[E]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(I.equals(_)===!1)return I.copy(_),!0}}return!1}function m(y){const b=y.uniforms;let S=0;const T=16;for(let E=0,I=b.length;E<I;E++){const P=Array.isArray(b[E])?b[E]:[b[E]];for(let V=0,X=P.length;V<X;V++){const J=P[V],k=Array.isArray(J.value)?J.value:[J.value];for(let $=0,K=k.length;$<K;$++){const te=k[$],oe=p(te),ue=S%T,le=ue%oe.boundary,Ce=ue+le;S+=le,Ce!==0&&T-Ce<oe.storage&&(S+=T-Ce),J.__data=new Float32Array(oe.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=S,S+=oe.storage}}}const _=S%T;return _>0&&(S+=T-_),y.__size=S,y.__cache={},this}function p(y){const b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):je("WebGLRenderer: Unsupported uniform value type.",y),b}function C(y){const b=y.target;b.removeEventListener("dispose",C);const S=s.indexOf(b.__bindingPointIndex);s.splice(S,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete a[b.id]}function R(){for(const y in r)n.deleteBuffer(r[y]);s=[],r={},a={}}return{bind:l,update:c,dispose:R}}const ey=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let yi=null;function ty(){return yi===null&&(yi=new cd(ey,16,16,Cr,zi),yi.name="DFG_LUT",yi.minFilter=on,yi.magFilter=on,yi.wrapS=cn,yi.wrapT=cn,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}class ny{constructor(e={}){const{canvas:t=Tm(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=xn}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=s;const x=h,m=new Set([_c,vc,gc]),p=new Set([xn,Vn,Ga,Ha,pc,mc]),C=new Uint32Array(4),R=new Int32Array(4),y=new Y;let b=null,S=null;const T=[],_=[];let E=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const I=this;let P=!1,V=null,X=null,J=null,k=null;this._outputColorSpace=Jn;let $=0,K=0,te=null,oe=-1,ue=null;const le=new ln,Ce=new ln;let Tt=null;const Lt=new Dt(0);let it=0,ne=t.width,de=t.height,fe=1,Je=null,Ye=null;const He=new ln(0,0,ne,de),Ie=new ln(0,0,ne,de);let pt=!1;const _t=new ud;let xt=!1,ht=!1;const Ft=new Qt,qt=new Y,jt=new ln,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ot=!1;function en(){return te===null?fe:1}let F=i;function yn(M,B){return t.getContext(M,B)}try{const M={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${dc}`),t.addEventListener("webglcontextlost",Kt,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",Hn,!1),F===null){const B="webgl2";if(F=yn(B,M),F===null)throw yn(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(M){throw It("WebGLRenderer: "+M.message),M}let Pt,w,g,L,W,Q,me,ve,ee,ie,xe,be,_e,ye,ke,qe,ot,U,Me,re,ge,Re,se;function Ne(){Pt=new t_(F),Pt.init(),ge=new qx(F,Pt),w=new Yv(F,Pt,e,ge),g=new Wx(F,Pt),w.reversedDepthBuffer&&f&&g.buffers.depth.setReversed(!0),X=F.createFramebuffer(),J=F.createFramebuffer(),k=F.createFramebuffer(),L=new r_(F),W=new Px,Q=new Xx(F,Pt,g,W,w,ge,L),me=new e_(I),ve=new l0(F),Re=new Xv(F,ve),ee=new n_(F,ve,L,Re),ie=new s_(F,ee,ve,Re,L),U=new a_(F,w,Q),ke=new Kv(W),xe=new Cx(I,me,Pt,w,Re,ke),be=new Qx(I,W),_e=new Lx,ye=new Bx(Pt),ot=new Wv(I,me,g,ie,v,l),qe=new Hx(I,ie,w),se=new jx(F,L,w,g),Me=new qv(F,Pt,L),re=new i_(F,Pt,L),L.programs=xe.programs,I.capabilities=w,I.extensions=Pt,I.properties=W,I.renderLists=_e,I.shadowMap=qe,I.state=g,I.info=L}Ne(),x!==xn&&(E=new l_(x,t.width,t.height,o,r,a));const Ue=new $x(I,F);this.xr=Ue,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const M=Pt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=Pt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(M){M!==void 0&&(fe=M,this.setSize(ne,de,!1))},this.getSize=function(M){return M.set(ne,de)},this.setSize=function(M,B,Z=!0){if(Ue.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}ne=M,de=B,t.width=Math.floor(M*fe),t.height=Math.floor(B*fe),Z===!0&&(t.style.width=M+"px",t.style.height=B+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,M,B)},this.getDrawingBufferSize=function(M){return M.set(ne*fe,de*fe).floor()},this.setDrawingBufferSize=function(M,B,Z){ne=M,de=B,fe=Z,t.width=Math.floor(M*Z),t.height=Math.floor(B*Z),this.setViewport(0,0,M,B)},this.setEffects=function(M){if(x===xn){It("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let B=0;B<M.length;B++)if(M[B].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(le)},this.getViewport=function(M){return M.copy(He)},this.setViewport=function(M,B,Z,H){M.isVector4?He.set(M.x,M.y,M.z,M.w):He.set(M,B,Z,H),g.viewport(le.copy(He).multiplyScalar(fe).round())},this.getScissor=function(M){return M.copy(Ie)},this.setScissor=function(M,B,Z,H){M.isVector4?Ie.set(M.x,M.y,M.z,M.w):Ie.set(M,B,Z,H),g.scissor(Ce.copy(Ie).multiplyScalar(fe).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(M){g.setScissorTest(pt=M)},this.setOpaqueSort=function(M){Je=M},this.setTransparentSort=function(M){Ye=M},this.getClearColor=function(M){return M.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor(...arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha(...arguments)},this.clear=function(M=!0,B=!0,Z=!0){let H=0;if(M){let q=!1;if(te!==null){const Ee=te.texture.format;q=m.has(Ee)}if(q){const Ee=te.texture.type,Le=p.has(Ee),Te=ot.getClearColor(),Be=ot.getClearAlpha(),ze=Te.r,rt=Te.g,dt=Te.b;Le?(C[0]=ze,C[1]=rt,C[2]=dt,C[3]=Be,F.clearBufferuiv(F.COLOR,0,C)):(R[0]=ze,R[1]=rt,R[2]=dt,R[3]=Be,F.clearBufferiv(F.COLOR,0,R))}else H|=F.COLOR_BUFFER_BIT}B&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),V=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Kt,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",Hn,!1),ot.dispose(),_e.dispose(),ye.dispose(),W.dispose(),me.dispose(),ie.dispose(),Re.dispose(),se.dispose(),xe.dispose(),Ue.dispose(),Ue.removeEventListener("sessionstart",An),Ue.removeEventListener("sessionend",ya),Ci.stop()};function Kt(M){M.preventDefault(),Ys("WebGLRenderer: Context Lost."),P=!0}function he(){Ys("WebGLRenderer: Context Restored."),P=!1;const M=L.autoReset,B=qe.enabled,Z=qe.autoUpdate,H=qe.needsUpdate,q=qe.type;Ne(),L.autoReset=M,qe.enabled=B,qe.autoUpdate=Z,qe.needsUpdate=H,qe.type=q}function Hn(M){It("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Wn(M){const B=M.target;B.removeEventListener("dispose",Wn),Vi(B)}function Vi(M){dn(M),W.remove(M)}function dn(M){const B=W.get(M).programs;B!==void 0&&(B.forEach(function(Z){xe.releaseProgram(Z)}),M.isShaderMaterial&&xe.releaseShaderCache(M))}this.renderBufferDirect=function(M,B,Z,H,q,Ee){B===null&&(B=Yt);const Le=q.isMesh&&q.matrixWorld.determinantAffine()<0,Te=uo(M,B,Z,H,q);g.setMaterial(H,Le);let Be=Z.index,ze=1;if(H.wireframe===!0){if(Be=ee.getWireframeAttribute(Z),Be===void 0)return;ze=2}const rt=Z.drawRange,dt=Z.attributes.position;let Fe=rt.start*ze,Mt=(rt.start+rt.count)*ze;Ee!==null&&(Fe=Math.max(Fe,Ee.start*ze),Mt=Math.min(Mt,(Ee.start+Ee.count)*ze)),Be!==null?(Fe=Math.max(Fe,0),Mt=Math.min(Mt,Be.count)):dt!=null&&(Fe=Math.max(Fe,0),Mt=Math.min(Mt,dt.count));const tn=Mt-Fe;if(tn<0||tn===1/0)return;Re.setup(q,H,Te,Z,Be);let Gt,Bt=Me;if(Be!==null&&(Gt=ve.get(Be),Bt=re,Bt.setIndex(Gt)),q.isMesh)H.wireframe===!0?(g.setLineWidth(H.wireframeLinewidth*en()),Bt.setMode(F.LINES)):Bt.setMode(F.TRIANGLES);else if(q.isLine){let sn=H.linewidth;sn===void 0&&(sn=1),g.setLineWidth(sn*en()),q.isLineSegments?Bt.setMode(F.LINES):q.isLineLoop?Bt.setMode(F.LINE_LOOP):Bt.setMode(F.LINE_STRIP)}else q.isPoints?Bt.setMode(F.POINTS):q.isSprite&&Bt.setMode(F.TRIANGLES);if(q.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))Bt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const sn=q._multiDrawStarts,Pe=q._multiDrawCounts,Mn=q._multiDrawCount,wt=Be?ve.get(Be).bytesPerElement:1,hn=W.get(H).currentProgram.getUniforms();for(let qn=0;qn<Mn;qn++)hn.setValue(F,"_gl_DrawID",qn),Bt.render(sn[qn]/wt,Pe[qn])}else if(q.isInstancedMesh)Bt.renderInstances(Fe,tn,q.count);else if(Z.isInstancedBufferGeometry){const sn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Pe=Math.min(Z.instanceCount,sn);Bt.renderInstances(Fe,tn,Pe)}else Bt.render(Fe,tn)};function Nr(M,B,Z){M.transparent===!0&&M.side===In&&M.forceSinglePass===!1?(M.side=Fn,M.needsUpdate=!0,Ur(M,B,Z),M.side=ar,M.needsUpdate=!0,Ur(M,B,Z),M.side=In):Ur(M,B,Z)}this.compile=function(M,B,Z=null){Z===null&&(Z=M),S=ye.get(Z),S.init(B),_.push(S),Z.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),M!==Z&&M.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),S.setupLights();const H=new Set;return M.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Ee=q.material;if(Ee)if(Array.isArray(Ee))for(let Le=0;Le<Ee.length;Le++){const Te=Ee[Le];Nr(Te,Z,q),H.add(Te)}else Nr(Ee,Z,q),H.add(Ee)}),S=_.pop(),H},this.compileAsync=function(M,B,Z=null){const H=this.compile(M,B,Z);return new Promise(q=>{function Ee(){if(H.forEach(function(Le){W.get(Le).currentProgram.isReady()&&H.delete(Le)}),H.size===0){q(M);return}setTimeout(Ee,10)}Pt.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Gi=null;function xa(M){Gi&&Gi(M)}function An(){Ci.stop()}function ya(){Ci.start()}const Ci=new gd;Ci.setAnimationLoop(xa),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(M){Gi=M,Ue.setAnimationLoop(M),M===null?Ci.stop():Ci.start()},Ue.addEventListener("sessionstart",An),Ue.addEventListener("sessionend",ya),this.render=function(M,B){if(B!==void 0&&B.isCamera!==!0){It("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;V!==null&&V.renderStart(M,B);const Z=Ue.enabled===!0&&Ue.isPresenting===!0,H=E!==null&&(te===null||Z)&&E.begin(I,te);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Ue.enabled===!0&&Ue.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(Ue.cameraAutoUpdate===!0&&Ue.updateCamera(B),B=Ue.getCamera()),M.isScene===!0&&M.onBeforeRender(I,M,B,te),S=ye.get(M,_.length),S.init(B),S.state.textureUnits=Q.getTextureUnits(),_.push(S),Ft.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),_t.setFromProjectionMatrix(Ft,Ai,B.reversedDepth),ht=this.localClippingEnabled,xt=ke.init(this.clippingPlanes,ht),b=_e.get(M,T.length),b.init(),T.push(b),Ue.enabled===!0&&Ue.isPresenting===!0){const Le=I.xr.getDepthSensingMesh();Le!==null&&lr(Le,B,-1/0,I.sortObjects)}lr(M,B,0,I.sortObjects),b.finish(),I.sortObjects===!0&&b.sort(Je,Ye,B.reversedDepth),Ot=Ue.enabled===!1||Ue.isPresenting===!1||Ue.hasDepthSensing()===!1,Ot&&ot.addToRenderList(b,M),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),xt===!0&&ke.beginShadows();const q=S.state.shadowsArray;if(qe.render(q,M,B),xt===!0&&ke.endShadows(),(H&&E.hasRenderPass())===!1){const Le=b.opaque,Te=b.transmissive;if(S.setupLights(),B.isArrayCamera){const Be=B.cameras;if(Te.length>0)for(let ze=0,rt=Be.length;ze<rt;ze++){const dt=Be[ze];Ma(Le,Te,M,dt)}Ot&&ot.render(M);for(let ze=0,rt=Be.length;ze<rt;ze++){const dt=Be[ze];vi(b,M,dt,dt.viewport)}}else Te.length>0&&Ma(Le,Te,M,B),Ot&&ot.render(M),vi(b,M,B)}te!==null&&K===0&&(Q.updateMultisampleRenderTarget(te),Q.updateRenderTargetMipmap(te)),H&&E.end(I),M.isScene===!0&&M.onAfterRender(I,M,B),Re.resetDefaultState(),oe=-1,ue=null,_.pop(),_.length>0?(S=_[_.length-1],Q.setTextureUnits(S.state.textureUnits),xt===!0&&ke.setGlobalState(I.clippingPlanes,S.state.camera)):S=null,T.pop(),T.length>0?b=T[T.length-1]:b=null,V!==null&&V.renderEnd()};function lr(M,B,Z,H){if(M.visible===!1)return;if(M.layers.test(B.layers)){if(M.isGroup)Z=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(B);else if(M.isLightProbeGrid)S.pushLightProbeGrid(M);else if(M.isLight)S.pushLight(M),M.castShadow&&S.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||_t.intersectsSprite(M)){H&&jt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ft);const Le=ie.update(M),Te=M.material;Te.visible&&b.push(M,Le,Te,Z,jt.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||_t.intersectsObject(M))){const Le=ie.update(M),Te=M.material;if(H&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),jt.copy(M.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),jt.copy(Le.boundingSphere.center)),jt.applyMatrix4(M.matrixWorld).applyMatrix4(Ft)),Array.isArray(Te)){const Be=Le.groups;for(let ze=0,rt=Be.length;ze<rt;ze++){const dt=Be[ze],Fe=Te[dt.materialIndex];Fe&&Fe.visible&&b.push(M,Le,Fe,Z,jt.z,dt)}}else Te.visible&&b.push(M,Le,Te,Z,jt.z,null)}}const Ee=M.children;for(let Le=0,Te=Ee.length;Le<Te;Le++)lr(Ee[Le],B,Z,H)}function vi(M,B,Z,H){const{opaque:q,transmissive:Ee,transparent:Le}=M;S.setupLightsView(Z),xt===!0&&ke.setGlobalState(I.clippingPlanes,Z),H&&g.viewport(le.copy(H)),q.length>0&&ri(q,B,Z),Ee.length>0&&ri(Ee,B,Z),Le.length>0&&ri(Le,B,Z),g.buffers.depth.setTest(!0),g.buffers.depth.setMask(!0),g.buffers.color.setMask(!0),g.setPolygonOffset(!1)}function Ma(M,B,Z,H){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[H.id]===void 0){const Fe=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[H.id]=new Un(1,1,{generateMipmaps:!0,type:Fe?zi:xn,minFilter:Sr,samples:Math.max(4,w.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Et.workingColorSpace})}const Ee=S.state.transmissionRenderTarget[H.id],Le=H.viewport||le;Ee.setSize(Le.z*I.transmissionResolutionScale,Le.w*I.transmissionResolutionScale);const Te=I.getRenderTarget(),Be=I.getActiveCubeFace(),ze=I.getActiveMipmapLevel();I.setRenderTarget(Ee),I.getClearColor(Lt),it=I.getClearAlpha(),it<1&&I.setClearColor(16777215,.5),I.clear(),Ot&&ot.render(Z);const rt=I.toneMapping;I.toneMapping=gi;const dt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),S.setupLightsView(H),xt===!0&&ke.setGlobalState(I.clippingPlanes,H),ri(M,Z,H),Q.updateMultisampleRenderTarget(Ee),Q.updateRenderTargetMipmap(Ee),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let Mt=0,tn=B.length;Mt<tn;Mt++){const Gt=B[Mt],{object:Bt,geometry:sn,material:Pe,group:Mn}=Gt;if(Pe.side===In&&Bt.layers.test(H.layers)){const wt=Pe.side;Pe.side=Fn,Pe.needsUpdate=!0,Hi(Bt,Z,H,sn,Pe,Mn),Pe.side=wt,Pe.needsUpdate=!0,Fe=!0}}Fe===!0&&(Q.updateMultisampleRenderTarget(Ee),Q.updateRenderTargetMipmap(Ee))}I.setRenderTarget(Te,Be,ze),I.setClearColor(Lt,it),dt!==void 0&&(H.viewport=dt),I.toneMapping=rt}function ri(M,B,Z){const H=B.isScene===!0?B.overrideMaterial:null;for(let q=0,Ee=M.length;q<Ee;q++){const Le=M[q],{object:Te,geometry:Be,group:ze}=Le;let rt=Le.material;rt.allowOverride===!0&&H!==null&&(rt=H),Te.layers.test(Z.layers)&&Hi(Te,B,Z,Be,rt,ze)}}function Hi(M,B,Z,H,q,Ee){M.onBeforeRender(I,B,Z,H,q,Ee),M.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),q.onBeforeRender(I,B,Z,H,M,Ee),q.transparent===!0&&q.side===In&&q.forceSinglePass===!1?(q.side=Fn,q.needsUpdate=!0,I.renderBufferDirect(Z,B,H,q,M,Ee),q.side=ar,q.needsUpdate=!0,I.renderBufferDirect(Z,B,H,q,M,Ee),q.side=In):I.renderBufferDirect(Z,B,H,q,M,Ee),M.onAfterRender(I,B,Z,H,q,Ee)}function Ur(M,B,Z){B.isScene!==!0&&(B=Yt);const H=W.get(M),q=S.state.lights,Ee=S.state.shadowsArray,Le=q.state.version,Te=xe.getParameters(M,q.state,Ee,B,Z,S.state.lightProbeGridArray),Be=xe.getProgramCacheKey(Te);let ze=H.programs;H.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?B.environment:null,H.fog=B.fog;const rt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;H.envMap=me.get(M.envMap||H.environment,rt),H.envMapRotation=H.environment!==null&&M.envMap===null?B.environmentRotation:M.envMapRotation,ze===void 0&&(M.addEventListener("dispose",Wn),ze=new Map,H.programs=ze);let dt=ze.get(Be);if(dt!==void 0){if(H.currentProgram===dt&&H.lightsStateVersion===Le)return es(M,Te),dt}else Te.uniforms=xe.getUniforms(M),V!==null&&M.isNodeMaterial&&V.build(M,Z,Te),M.onBeforeCompile(Te,I),dt=xe.acquireProgram(Te,Be),ze.set(Be,dt),H.uniforms=Te.uniforms;const Fe=H.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Fe.clippingPlanes=ke.uniform),es(M,Te),H.needsLights=fo(M),H.lightsStateVersion=Le,H.needsLights&&(Fe.ambientLightColor.value=q.state.ambient,Fe.lightProbe.value=q.state.probe,Fe.directionalLights.value=q.state.directional,Fe.directionalLightShadows.value=q.state.directionalShadow,Fe.spotLights.value=q.state.spot,Fe.spotLightShadows.value=q.state.spotShadow,Fe.rectAreaLights.value=q.state.rectArea,Fe.ltc_1.value=q.state.rectAreaLTC1,Fe.ltc_2.value=q.state.rectAreaLTC2,Fe.pointLights.value=q.state.point,Fe.pointLightShadows.value=q.state.pointShadow,Fe.hemisphereLights.value=q.state.hemi,Fe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Fe.spotLightMatrix.value=q.state.spotLightMatrix,Fe.spotLightMap.value=q.state.spotLightMap,Fe.pointShadowMatrix.value=q.state.pointShadowMatrix),H.lightProbeGrid=S.state.lightProbeGridArray.length>0,H.currentProgram=dt,H.uniformsList=null,dt}function Sa(M){if(M.uniformsList===null){const B=M.currentProgram.getUniforms();M.uniformsList=Os.seqWithValue(B.seq,M.uniforms)}return M.uniformsList}function es(M,B){const Z=W.get(M);Z.outputColorSpace=B.outputColorSpace,Z.batching=B.batching,Z.batchingColor=B.batchingColor,Z.instancing=B.instancing,Z.instancingColor=B.instancingColor,Z.instancingMorph=B.instancingMorph,Z.skinning=B.skinning,Z.morphTargets=B.morphTargets,Z.morphNormals=B.morphNormals,Z.morphColors=B.morphColors,Z.morphTargetsCount=B.morphTargetsCount,Z.numClippingPlanes=B.numClippingPlanes,Z.numIntersection=B.numClipIntersection,Z.vertexAlphas=B.vertexAlphas,Z.vertexTangents=B.vertexTangents,Z.toneMapping=B.toneMapping}function ts(M,B){if(M.length===0)return null;if(M.length===1)return M[0].texture!==null?M[0]:null;y.setFromMatrixPosition(B.matrixWorld);for(let Z=0,H=M.length;Z<H;Z++){const q=M[Z];if(q.texture!==null&&q.boundingBox.containsPoint(y))return q}return null}function uo(M,B,Z,H,q){B.isScene!==!0&&(B=Yt),Q.resetTextureUnits();const Ee=B.fog,Le=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?B.environment:null,Te=te===null?I.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Et.workingColorSpace,Be=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,ze=me.get(H.envMap||Le,Be),rt=H.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,dt=!!Z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Fe=!!Z.morphAttributes.position,Mt=!!Z.morphAttributes.normal,tn=!!Z.morphAttributes.color;let Gt=gi;H.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Gt=I.toneMapping);const Bt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,sn=Bt!==void 0?Bt.length:0,Pe=W.get(H),Mn=S.state.lights;if(xt===!0&&(ht===!0||M!==ue)){const N=M===ue&&H.id===oe;ke.setState(H,M,N)}let wt=!1;H.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==Mn.state.version||Pe.outputColorSpace!==Te||q.isBatchedMesh&&Pe.batching===!1||!q.isBatchedMesh&&Pe.batching===!0||q.isBatchedMesh&&Pe.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Pe.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Pe.instancing===!1||!q.isInstancedMesh&&Pe.instancing===!0||q.isSkinnedMesh&&Pe.skinning===!1||!q.isSkinnedMesh&&Pe.skinning===!0||q.isInstancedMesh&&Pe.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Pe.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Pe.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Pe.instancingMorph===!1&&q.morphTexture!==null||Pe.envMap!==ze||H.fog===!0&&Pe.fog!==Ee||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==ke.numPlanes||Pe.numIntersection!==ke.numIntersection)||Pe.vertexAlphas!==rt||Pe.vertexTangents!==dt||Pe.morphTargets!==Fe||Pe.morphNormals!==Mt||Pe.morphColors!==tn||Pe.toneMapping!==Gt||Pe.morphTargetsCount!==sn||!!Pe.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(wt=!0):(wt=!0,Pe.__version=H.version);let hn=Pe.currentProgram;wt===!0&&(hn=Ur(H,B,q),V&&H.isNodeMaterial&&V.onUpdateProgram(H,hn,Pe));let qn=!1,_i=!1,Wi=!1;const kt=hn.getUniforms(),D=Pe.uniforms;if(g.useProgram(hn.program)&&(qn=!0,_i=!0,Wi=!0),H.id!==oe&&(oe=H.id,_i=!0),Pe.needsLights){const N=ts(S.state.lightProbeGridArray,q);Pe.lightProbeGrid!==N&&(Pe.lightProbeGrid=N,_i=!0)}if(qn||ue!==M){g.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),kt.setValue(F,"projectionMatrix",M.projectionMatrix),kt.setValue(F,"viewMatrix",M.matrixWorldInverse);const O=kt.map.cameraPosition;O!==void 0&&O.setValue(F,qt.setFromMatrixPosition(M.matrixWorld)),w.logarithmicDepthBuffer&&kt.setValue(F,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&kt.setValue(F,"isOrthographic",M.isOrthographicCamera===!0),ue!==M&&(ue=M,_i=!0,Wi=!0)}if(Pe.needsLights&&(Mn.state.directionalShadowMap.length>0&&kt.setValue(F,"directionalShadowMap",Mn.state.directionalShadowMap,Q),Mn.state.spotShadowMap.length>0&&kt.setValue(F,"spotShadowMap",Mn.state.spotShadowMap,Q),Mn.state.pointShadowMap.length>0&&kt.setValue(F,"pointShadowMap",Mn.state.pointShadowMap,Q)),q.isSkinnedMesh){kt.setOptional(F,q,"bindMatrix"),kt.setOptional(F,q,"bindMatrixInverse");const N=q.skeleton;N&&(N.boneTexture===null&&N.computeBoneTexture(),kt.setValue(F,"boneTexture",N.boneTexture,Q))}q.isBatchedMesh&&(kt.setOptional(F,q,"batchingTexture"),kt.setValue(F,"batchingTexture",q._matricesTexture,Q),kt.setOptional(F,q,"batchingIdTexture"),kt.setValue(F,"batchingIdTexture",q._indirectTexture,Q),kt.setOptional(F,q,"batchingColorTexture"),q._colorsTexture!==null&&kt.setValue(F,"batchingColorTexture",q._colorsTexture,Q));const z=Z.morphAttributes;if((z.position!==void 0||z.normal!==void 0||z.color!==void 0)&&U.update(q,Z,hn),(_i||Pe.receiveShadow!==q.receiveShadow)&&(Pe.receiveShadow=q.receiveShadow,kt.setValue(F,"receiveShadow",q.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&B.environment!==null&&(D.envMapIntensity.value=B.environmentIntensity),D.dfgLUT!==void 0&&(D.dfgLUT.value=ty()),_i){if(kt.setValue(F,"toneMappingExposure",I.toneMappingExposure),Pe.needsLights&&Xn(D,Wi),Ee&&H.fog===!0&&be.refreshFogUniforms(D,Ee),be.refreshMaterialUniforms(D,H,fe,de,S.state.transmissionRenderTarget[M.id]),Pe.needsLights&&Pe.lightProbeGrid){const N=Pe.lightProbeGrid;D.probesSH.value=N.texture,D.probesMin.value.copy(N.boundingBox.min),D.probesMax.value.copy(N.boundingBox.max),D.probesResolution.value.copy(N.resolution)}Os.upload(F,Sa(Pe),D,Q)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Os.upload(F,Sa(Pe),D,Q),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&kt.setValue(F,"center",q.center),kt.setValue(F,"modelViewMatrix",q.modelViewMatrix),kt.setValue(F,"normalMatrix",q.normalMatrix),kt.setValue(F,"modelMatrix",q.matrixWorld),H.uniformsGroups!==void 0){const N=H.uniformsGroups;for(let O=0,j=N.length;O<j;O++){const pe=N[O];se.update(pe,hn),se.bind(pe,hn)}}return hn}function Xn(M,B){M.ambientLightColor.needsUpdate=B,M.lightProbe.needsUpdate=B,M.directionalLights.needsUpdate=B,M.directionalLightShadows.needsUpdate=B,M.pointLights.needsUpdate=B,M.pointLightShadows.needsUpdate=B,M.spotLights.needsUpdate=B,M.spotLightShadows.needsUpdate=B,M.rectAreaLights.needsUpdate=B,M.hemisphereLights.needsUpdate=B}function fo(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(M,B,Z){const H=W.get(M);H.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),W.get(M.texture).__webglTexture=B,W.get(M.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Z,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,B){const Z=W.get(M);Z.__webglFramebuffer=B,Z.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(M,B=0,Z=0){te=M,$=B,K=Z;let H=null,q=!1,Ee=!1;if(M){const Te=W.get(M);if(Te.__useDefaultFramebuffer!==void 0){g.bindFramebuffer(F.FRAMEBUFFER,Te.__webglFramebuffer),le.copy(M.viewport),Ce.copy(M.scissor),Tt=M.scissorTest,g.viewport(le),g.scissor(Ce),g.setScissorTest(Tt),oe=-1;return}else if(Te.__webglFramebuffer===void 0)Q.setupRenderTarget(M);else if(Te.__hasExternalTextures)Q.rebindTextures(M,W.get(M.texture).__webglTexture,W.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const rt=M.depthTexture;if(Te.__boundDepthTexture!==rt){if(rt!==null&&W.has(rt)&&(M.width!==rt.image.width||M.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Q.setupDepthRenderbuffer(M)}}const Be=M.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Ee=!0);const ze=W.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(ze[B])?H=ze[B][Z]:H=ze[B],q=!0):M.samples>0&&Q.useMultisampledRTT(M)===!1?H=W.get(M).__webglMultisampledFramebuffer:Array.isArray(ze)?H=ze[Z]:H=ze,le.copy(M.viewport),Ce.copy(M.scissor),Tt=M.scissorTest}else le.copy(He).multiplyScalar(fe).floor(),Ce.copy(Ie).multiplyScalar(fe).floor(),Tt=pt;if(Z!==0&&(H=X),g.bindFramebuffer(F.FRAMEBUFFER,H)&&g.drawBuffers(M,H),g.viewport(le),g.scissor(Ce),g.setScissorTest(Tt),q){const Te=W.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+B,Te.__webglTexture,Z)}else if(Ee){const Te=B;for(let Be=0;Be<M.textures.length;Be++){const ze=W.get(M.textures[Be]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Be,ze.__webglTexture,Z,Te)}}else if(M!==null&&Z!==0){const Te=W.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Te.__webglTexture,Z)}oe=-1},this.readRenderTargetPixels=function(M,B,Z,H,q,Ee,Le,Te=0){if(!(M&&M.isWebGLRenderTarget)){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=W.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Le!==void 0&&(Be=Be[Le]),Be){g.bindFramebuffer(F.FRAMEBUFFER,Be);try{const ze=M.textures[Te],rt=ze.format,dt=ze.type;if(M.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Te),!w.textureFormatReadable(rt)){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!w.textureTypeReadable(dt)){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=M.width-H&&Z>=0&&Z<=M.height-q&&F.readPixels(B,Z,H,q,ge.convert(rt),ge.convert(dt),Ee)}finally{const ze=te!==null?W.get(te).__webglFramebuffer:null;g.bindFramebuffer(F.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(M,B,Z,H,q,Ee,Le,Te=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=W.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Le!==void 0&&(Be=Be[Le]),Be)if(B>=0&&B<=M.width-H&&Z>=0&&Z<=M.height-q){g.bindFramebuffer(F.FRAMEBUFFER,Be);const ze=M.textures[Te],rt=ze.format,dt=ze.type;if(M.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Te),!w.textureFormatReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!w.textureTypeReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Fe=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Fe),F.bufferData(F.PIXEL_PACK_BUFFER,Ee.byteLength,F.STREAM_READ),F.readPixels(B,Z,H,q,ge.convert(rt),ge.convert(dt),0);const Mt=te!==null?W.get(te).__webglFramebuffer:null;g.bindFramebuffer(F.FRAMEBUFFER,Mt);const tn=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await wm(F,tn,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Fe),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Ee),F.deleteBuffer(Fe),F.deleteSync(tn),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,B=null,Z=0){const H=Math.pow(2,-Z),q=Math.floor(M.image.width*H),Ee=Math.floor(M.image.height*H),Le=B!==null?B.x:0,Te=B!==null?B.y:0;Q.setTexture2D(M,0),F.copyTexSubImage2D(F.TEXTURE_2D,Z,0,0,Le,Te,q,Ee),g.unbindTexture()},this.copyTextureToTexture=function(M,B,Z=null,H=null,q=0,Ee=0){let Le,Te,Be,ze,rt,dt,Fe,Mt,tn;const Gt=M.isCompressedTexture?M.mipmaps[Ee]:M.image;if(Z!==null)Le=Z.max.x-Z.min.x,Te=Z.max.y-Z.min.y,Be=Z.isBox3?Z.max.z-Z.min.z:1,ze=Z.min.x,rt=Z.min.y,dt=Z.isBox3?Z.min.z:0;else{const D=Math.pow(2,-q);Le=Math.floor(Gt.width*D),Te=Math.floor(Gt.height*D),M.isDataArrayTexture?Be=Gt.depth:M.isData3DTexture?Be=Math.floor(Gt.depth*D):Be=1,ze=0,rt=0,dt=0}H!==null?(Fe=H.x,Mt=H.y,tn=H.z):(Fe=0,Mt=0,tn=0);const Bt=ge.convert(B.format),sn=ge.convert(B.type);let Pe;B.isData3DTexture?(Q.setTexture3D(B,0),Pe=F.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Q.setTexture2DArray(B,0),Pe=F.TEXTURE_2D_ARRAY):(Q.setTexture2D(B,0),Pe=F.TEXTURE_2D),g.activeTexture(F.TEXTURE0),g.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,B.flipY),g.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),g.pixelStorei(F.UNPACK_ALIGNMENT,B.unpackAlignment);const Mn=g.getParameter(F.UNPACK_ROW_LENGTH),wt=g.getParameter(F.UNPACK_IMAGE_HEIGHT),hn=g.getParameter(F.UNPACK_SKIP_PIXELS),qn=g.getParameter(F.UNPACK_SKIP_ROWS),_i=g.getParameter(F.UNPACK_SKIP_IMAGES);g.pixelStorei(F.UNPACK_ROW_LENGTH,Gt.width),g.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Gt.height),g.pixelStorei(F.UNPACK_SKIP_PIXELS,ze),g.pixelStorei(F.UNPACK_SKIP_ROWS,rt),g.pixelStorei(F.UNPACK_SKIP_IMAGES,dt);const Wi=M.isDataArrayTexture||M.isData3DTexture,kt=B.isDataArrayTexture||B.isData3DTexture;if(M.isDepthTexture){const D=W.get(M),z=W.get(B),N=W.get(D.__renderTarget),O=W.get(z.__renderTarget);g.bindFramebuffer(F.READ_FRAMEBUFFER,N.__webglFramebuffer),g.bindFramebuffer(F.DRAW_FRAMEBUFFER,O.__webglFramebuffer);for(let j=0;j<Be;j++)Wi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,W.get(M).__webglTexture,q,dt+j),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,W.get(B).__webglTexture,Ee,tn+j)),F.blitFramebuffer(ze,rt,Le,Te,Fe,Mt,Le,Te,F.DEPTH_BUFFER_BIT,F.NEAREST);g.bindFramebuffer(F.READ_FRAMEBUFFER,null),g.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(q!==0||M.isRenderTargetTexture||W.has(M)){const D=W.get(M),z=W.get(B);g.bindFramebuffer(F.READ_FRAMEBUFFER,J),g.bindFramebuffer(F.DRAW_FRAMEBUFFER,k);for(let N=0;N<Be;N++)Wi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,D.__webglTexture,q,dt+N):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,D.__webglTexture,q),kt?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,z.__webglTexture,Ee,tn+N):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,z.__webglTexture,Ee),q!==0?F.blitFramebuffer(ze,rt,Le,Te,Fe,Mt,Le,Te,F.COLOR_BUFFER_BIT,F.NEAREST):kt?F.copyTexSubImage3D(Pe,Ee,Fe,Mt,tn+N,ze,rt,Le,Te):F.copyTexSubImage2D(Pe,Ee,Fe,Mt,ze,rt,Le,Te);g.bindFramebuffer(F.READ_FRAMEBUFFER,null),g.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else kt?M.isDataTexture||M.isData3DTexture?F.texSubImage3D(Pe,Ee,Fe,Mt,tn,Le,Te,Be,Bt,sn,Gt.data):B.isCompressedArrayTexture?F.compressedTexSubImage3D(Pe,Ee,Fe,Mt,tn,Le,Te,Be,Bt,Gt.data):F.texSubImage3D(Pe,Ee,Fe,Mt,tn,Le,Te,Be,Bt,sn,Gt):M.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Ee,Fe,Mt,Le,Te,Bt,sn,Gt.data):M.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Ee,Fe,Mt,Gt.width,Gt.height,Bt,Gt.data):F.texSubImage2D(F.TEXTURE_2D,Ee,Fe,Mt,Le,Te,Bt,sn,Gt);g.pixelStorei(F.UNPACK_ROW_LENGTH,Mn),g.pixelStorei(F.UNPACK_IMAGE_HEIGHT,wt),g.pixelStorei(F.UNPACK_SKIP_PIXELS,hn),g.pixelStorei(F.UNPACK_SKIP_ROWS,qn),g.pixelStorei(F.UNPACK_SKIP_IMAGES,_i),Ee===0&&B.generateMipmaps&&F.generateMipmap(Pe),g.unbindTexture()},this.initRenderTarget=function(M){W.get(M).__webglFramebuffer===void 0&&Q.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Q.setTextureCube(M,0):M.isData3DTexture?Q.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Q.setTexture2DArray(M,0):Q.setTexture2D(M,0),g.unbindTexture()},this.resetState=function(){$=0,K=0,te=null,g.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}}Et.enabled=!1;function iy(){const n=window.Assets&&window.Assets.TILE||48,e=n*21,t=Math.PI/4,i=.62,r=.48,a=.5,s=1.18,o=.72,l=16,c=4,u=256,d=6,f=u*3,h=u*2*c,v=3,x=window.Assets&&window.Assets.T||{},m=D=>(D|0)&(1<<28)-1,p=new Set([x.water,x.deepwater,x.swamp].filter(D=>D!=null)),C=new Set([x.water,x.deepwater,x.swamp,x.ice,x.crystalfloor,x.crystals].filter(D=>D!=null)),R=new Set([x.window,x.lava,x.lava_rock,x.crystals,x.crystalfloor,x.torch].filter(D=>D!=null)),y=`layout(location=0) in vec3 aPos;
layout(location=1) in vec2 aUV;
layout(location=2) in float aTint;
uniform mat4 uMVP;
out vec2 vUV; out float vTint; out vec3 vWorld;
void main() {
  gl_Position = uMVP * vec4(aPos, 1.0);
  vUV = aUV; vTint = aTint; vWorld = aPos;
}`,b=`precision mediump float;
in vec2 vUV; in float vTint; in vec3 vWorld;
uniform sampler2D uTex;
uniform vec3 uEye;
uniform float uAmbient;
uniform int uLightCount;
uniform vec4 uLightPos[`+l+`];
uniform vec3 uLightCol[`+l+`];
uniform vec4 uFog;
uniform vec2 uFogRange;
out vec4 outColor;
#ifdef SHADOWS
uniform sampler2D uShadowMap;
uniform mat4 uSunMVP;
uniform float uShadowStrength;
uniform vec2 uShadowTexel;
float shadowVis() {
  vec4 sc = uSunMVP * vec4(vWorld, 1.0);
  vec3 p = sc.xyz / sc.w * 0.5 + 0.5;
  if (p.x < 0.0 || p.x > 1.0 || p.y < 0.0 || p.y > 1.0 || p.z > 1.0) return 1.0;
  float vis = 0.0;
  for (int dy = -1; dy <= 1; dy++) {
    for (int dx = -1; dx <= 1; dx++) {
      float d = texture(uShadowMap, p.xy + vec2(float(dx), float(dy)) * uShadowTexel).r;
      vis += (p.z - 0.0018) <= d ? 1.0 : 0.0;
    }
  }
  return vis / 9.0;
}
#endif
#ifdef POINT_SHADOWS
uniform sampler2D uPLMap;
uniform int uPLCount;
uniform float uPLStrength;
float plLinZ(float s, float f) {
  float d = s * 2.0 - 1.0;
  return 2.0 * `+d.toFixed(1)+" * f / (f + "+d.toFixed(1)+" - d * (f - "+d.toFixed(1)+`));
}
float plVis(int i) {
  vec3 d = vWorld - uLightPos[i].xyz;
  float range = max(uLightPos[i].w, `+(d*2).toFixed(1)+`);
  vec3 a = abs(d);
  float zv; vec2 uv; float face;
  if (a.x >= a.y && a.x >= a.z) {
    zv = a.x;
    uv = d.x > 0.0 ? vec2(-d.z, d.y) : vec2(d.z, d.y);
    face = d.x > 0.0 ? 0.0 : 1.0;
  } else if (a.y >= a.x && a.y >= a.z) {
    zv = a.y;
    uv = d.y > 0.0 ? vec2(d.x, d.z) : vec2(d.x, -d.z);
    face = d.y > 0.0 ? 2.0 : 3.0;
  } else {
    zv = a.z;
    uv = d.z > 0.0 ? vec2(d.x, d.y) : vec2(-d.x, d.y);
    face = d.z > 0.0 ? 4.0 : 5.0;
  }
  if (zv >= range) return 1.0;
  uv = uv / zv * 0.5 + 0.5;
  float col = face >= 3.0 ? face - 3.0 : face;
  float row = float(i) * 2.0 + (face >= 3.0 ? 1.0 : 0.0);
  float bias = 3.0 + zv * 0.05;
  float vis = 0.0;
  for (int ty = 0; ty < 2; ty++) {
    for (int tx = 0; tx < 2; tx++) {
      vec2 t = uv + (vec2(float(tx), float(ty)) - 0.5) * `+(2/u).toFixed(6)+`;
      t = clamp(t, `+(1.5/u).toFixed(6)+", "+(1-1.5/u).toFixed(6)+`);
      vec2 at = vec2((col + t.x) / 3.0, (row + t.y) / `+(c*2).toFixed(1)+`);
      vis += (zv - bias) <= plLinZ(textureLod(uPLMap, at, 0.0).r, range) ? 1.0 : 0.0;
    }
  }
  return vis * 0.25;
}
#endif
#ifdef CLIPY
uniform vec2 uClipY;
#endif
#ifdef MATERIALS
uniform sampler2D uMatMap;
uniform sampler2D uEmisMap;
uniform float uGlow;
#endif
#ifdef DAYNIGHT
uniform vec3 uAmbTint;
#endif
void main() {
#ifdef CLIPY
  if (uClipY.x > 0.5 && vWorld.y < uClipY.y) discard;
#endif
  vec4 c = texture(uTex, vUV);
  if (c.a < 0.25) discard;
  vec3 rgb = c.rgb * vTint;
  if (uAmbient >= 0.0) {
    vec3 lit = vec3(uAmbient);
#ifdef DAYNIGHT
    lit *= uAmbTint;
#endif
#ifdef MATERIALS
    vec3 N = normalize(texture(uMatMap, vUV).rgb * 2.0 - 1.0);
    float specM = texture(uMatMap, vUV).a;
    vec3 V = normalize(uEye - vWorld);
    vec3 spec = vec3(0.0);
#endif
    for (int i = 0; i < `+l+`; i++) {
      if (i >= uLightCount) break;
      float f = max(0.0, 1.0 - distance(vWorld, uLightPos[i].xyz) / uLightPos[i].w);
#ifdef POINT_SHADOWS
      if (i < uPLCount && f > 0.0) f *= sqrt(mix(1.0, plVis(i), uPLStrength));
#endif
#ifdef MATERIALS
      vec3 Ld = normalize(uLightPos[i].xyz - vWorld);
      f *= sqrt(mix(0.45, 1.0, clamp(dot(N, Ld), 0.0, 1.0)));
      spec += uLightCol[i] * (f * specM * pow(max(dot(N, normalize(Ld + V)), 0.0), 48.0));
#endif
      lit += f * f * uLightCol[i];
    }
    rgb *= lit;
#ifdef MATERIALS
    rgb += spec * 0.9;
    rgb += texture(uEmisMap, vUV).rgb * uGlow;
#endif
  }
#ifdef SHADOWS
  rgb *= 1.0 - uShadowStrength * (1.0 - shadowVis());
#endif
  if (uFog.a > 0.0) {
    float f = clamp((distance(vWorld, uEye) - uFogRange.x) / (uFogRange.y - uFogRange.x), 0.0, 1.0);
    rgb = mix(rgb, uFog.rgb * c.a, f);
  }
  outColor = vec4(rgb, c.a);
}`,S=`layout(location=0) in vec3 aPos;
layout(location=1) in vec2 aUV;
uniform mat4 uDepthMVP;
out vec2 vUV;
void main() {
  gl_Position = uDepthMVP * vec4(aPos, 1.0);
  vUV = aUV;
}`,T=`precision mediump float;
in vec2 vUV;
uniform sampler2D uTex;
out vec4 outColor;
void main() {
  if (texture(uTex, vUV).a < 0.25) discard;
  outColor = vec4(1.0);
}`,_=`layout(location=0) in vec3 aPos;
layout(location=1) in vec2 aUV;
layout(location=2) in float aTint;
uniform mat4 uMVP;
out vec2 vUV; out float vFoam; out vec3 vWorld;
void main() {
  gl_Position = uMVP * vec4(aPos, 1.0);
  vUV = aUV; vFoam = aTint; vWorld = aPos;
}`,E=`precision mediump float;
in vec2 vUV; in float vFoam; in vec3 vWorld;
uniform sampler2D uTex;
uniform sampler2D uReflect;
uniform vec2 uScreen;
uniform vec2 uChunkPx;
uniform float uTime;
uniform vec3 uEye;
uniform vec3 uSunDir;
uniform float uAmbient;
uniform int uLightCount;
uniform vec4 uLightPos[`+l+`];
uniform vec3 uLightCol[`+l+`];
uniform vec4 uFog;
uniform vec2 uFogRange;
#ifdef DAYNIGHT
uniform vec3 uAmbTint;
#endif
out vec4 outColor;
vec3 waveN(vec2 p, float t) {
  vec2 d = vec2(cos(p.x * 0.130 + t * 1.7) * 0.286, 0.0);
  d.y += cos(p.y * 0.087 + t * 1.3) * 0.226;
  vec2 dir = vec2(0.6, 0.8);
  d += dir * (cos(dot(p, dir) * 0.176 + t * 2.3) * 0.246);
  return normalize(vec3(-d.x, 1.0, -d.y));
}
void main() {
  vec3 n = waveN(vWorld.xz, uTime);
  vec3 refr = texture(uTex, vUV + n.xz * 5.0 / uChunkPx).rgb;
  vec2 suv = clamp(gl_FragCoord.xy / uScreen + n.xz * 0.02, 0.001, 0.999);
  vec3 refl = texture(uReflect, suv).rgb;
  vec3 V = normalize(uEye - vWorld);
  float fres = 0.08 + 0.55 * pow(1.0 - max(dot(V, n), 0.0), 3.0);
  vec3 rgb = mix(refr * vec3(0.78, 0.92, 1.0), refl, fres);
  rgb += vec3(0.5) * pow(max(dot(n, normalize(V + uSunDir)), 0.0), 90.0);
  float foam = vFoam * (0.55 + 0.45 * sin(uTime * 2.0 + (vWorld.x + vWorld.z) * 0.21));
  rgb = mix(rgb, vec3(0.92, 0.96, 1.0), clamp(foam, 0.0, 1.0) * 0.7);
  if (uAmbient >= 0.0) {
    vec3 lit = vec3(uAmbient);
#ifdef DAYNIGHT
    lit *= uAmbTint;
#endif
    for (int i = 0; i < `+l+`; i++) {
      if (i >= uLightCount) break;
      float f = max(0.0, 1.0 - distance(vWorld, uLightPos[i].xyz) / uLightPos[i].w);
      lit += f * f * uLightCol[i];
    }
    rgb *= lit;
  }
  if (uFog.a > 0.0) {
    float f = clamp((distance(vWorld, uEye) - uFogRange.x) / (uFogRange.y - uFogRange.x), 0.0, 1.0);
    rgb = mix(rgb, uFog.rgb, f);
  }
  outColor = vec4(rgb, 1.0);
}`,I=`layout(location=0) in vec3 aSeed;
layout(location=1) in vec2 aCorner;
layout(location=2) in float aId;
uniform mat4 uMVP;
uniform float uTime;
uniform vec4 uArea;
uniform float uWCount, uWMode;
out vec2 vUV; out float vA;
void main() {
  if (aId >= uWCount) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); vUV = vec2(0.0); vA = 0.0; return; }
  const float H = 380.0;
  vec3 p; vec2 sz; float a;
  float px = uArea.x + (aSeed.x * 2.0 - 1.0) * uArea.z;
  float pz = uArea.y + (fract(aSeed.x * 7.31 + aSeed.y * 3.7) * 2.0 - 1.0) * uArea.w;
  if (uWMode < 0.5) {
    float y = H - mod(aSeed.y * H + uTime * (620.0 + aSeed.z * 260.0), H + 30.0);
    p = vec3(px + (H - y) * 0.12, y, pz);
    sz = vec2(1.4, 16.0); a = 0.38;
  } else if (uWMode < 1.5) {
    float y = H - mod(aSeed.y * H + uTime * (42.0 + aSeed.z * 34.0), H + 12.0);
    p = vec3(px + sin(uTime * 0.9 + aSeed.z * 6.28) * 14.0, y, pz);
    sz = vec2(3.0, 3.0); a = 0.8;
  } else {
    float y = 16.0 + aSeed.y * 110.0 + sin(uTime * 0.5 + aSeed.z * 6.28) * 9.0;
    p = vec3(px + sin(uTime * 0.23 + aSeed.z * 12.6) * 22.0, y, pz + cos(uTime * 0.31 + aSeed.x * 9.4) * 18.0);
    sz = vec2(2.6, 2.6); a = 0.3 * (0.55 + 0.45 * sin(uTime * 1.7 + aSeed.z * 17.0));
  }
  vec3 world = p + vec3(aCorner.x * sz.x, aCorner.y * sz.y, 0.0);
  gl_Position = uMVP * vec4(world, 1.0);
  vUV = aCorner + 0.5; vA = a;
}`,P=`precision mediump float;
in vec2 vUV; in float vA;
uniform highp float uWMode;
out vec4 outColor;
void main() {
  float d; vec3 col;
  if (uWMode < 0.5) {
    d = (1.0 - abs(vUV.x - 0.5) * 2.0) * (1.0 - abs(vUV.y - 0.5) * 1.6);
    col = vec3(0.62, 0.72, 0.92);
  } else {
    float r = length(vUV - 0.5) * 2.0;
    d = clamp(1.0 - r, 0.0, 1.0);
    if (uWMode < 1.5) { col = vec3(0.96); d = smoothstep(0.0, 0.7, d); }
    else { col = vec3(1.0, 0.95, 0.7); d *= d; }
  }
  float alpha = clamp(d, 0.0, 1.0) * vA;
  outColor = vec4(col * alpha, alpha);
}`,V=`precision mediump float;
in vec2 vUV; in float vFoam; in vec3 vWorld;
uniform sampler2D uTex;
out vec4 outColor;
void main() {
  float a = texture(uTex, vUV).a * 0.34;
  outColor = vec4(0.04 * a, 0.04 * a, 0.09 * a, a);
}`,X=`layout(location=0) in vec2 aPos;
out vec2 vUV;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
  vUV = aPos * 0.5 + 0.5;
}`,J=`precision mediump float;
in vec2 vUV; uniform sampler2D uTex; uniform float uThreshold;
out vec4 outColor;
void main() {
  vec3 c = texture(uTex, vUV).rgb;
  outColor = vec4(max(c - uThreshold, 0.0) / (1.0 - min(uThreshold, 0.99)), 1.0);
}`,k=`precision mediump float;
in vec2 vUV; uniform sampler2D uTex; uniform vec2 uDir;
out vec4 outColor;
void main() {
  const float w[5] = float[](0.227027, 0.1945946, 0.1216216, 0.054054, 0.016216);
  vec3 c = texture(uTex, vUV).rgb * w[0];
  for (int i = 1; i < 5; i++) {
    c += texture(uTex, vUV + uDir * float(i)).rgb * w[i];
    c += texture(uTex, vUV - uDir * float(i)).rgb * w[i];
  }
  outColor = vec4(c, 1.0);
}`,$=`precision highp float;
in vec2 vUV;
uniform sampler2D uScene, uBlurScene, uBlurBright, uDepth, uAO;
uniform float uBloom, uDof, uFocusDist, uFocusRange;
uniform vec2 uNearFar;
uniform float uSsao, uAces, uVignette, uGradeOn;
uniform mat3 uGradeM;
uniform vec3 uGradeB;
out vec4 outColor;
vec3 aces(vec3 x) {
  return clamp(x * (2.51 * x + 0.03) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}
void main() {
  vec3 col = texture(uScene, vUV).rgb;
  if (uDof > 0.0) {
    float d = texture(uDepth, vUV).r * 2.0 - 1.0;
    float z = 2.0 * uNearFar.x * uNearFar.y / (uNearFar.y + uNearFar.x - d * (uNearFar.y - uNearFar.x));
    float coc = clamp((abs(z - uFocusDist) - `+(n*3).toFixed(1)+`) / uFocusRange, 0.0, 1.0) * uDof;
    col = mix(col, texture(uBlurScene, vUV).rgb, coc);
  }
  if (uSsao > 0.0) col *= mix(1.0, texture(uAO, vUV).r, uSsao);
  if (uBloom > 0.0) col += texture(uBlurBright, vUV).rgb * uBloom;
  if (uAces > 0.5) col = aces(col * 1.25);
  if (uGradeOn > 0.5) col = clamp(uGradeM * col + uGradeB, 0.0, 1.0);
  if (uVignette > 0.0) {
    vec2 q = vUV - 0.5;
    col *= 1.0 - uVignette * smoothstep(0.15, 0.5, dot(q, q));
  }
  outColor = vec4(col, 1.0);
}`,K=`precision highp float;
in vec2 vUV;
uniform sampler2D uDepth;
uniform vec2 uNearFar;
uniform vec2 uInvSize;
uniform float uProjScale;
out vec4 outColor;
float lin(float s) {
  float d = s * 2.0 - 1.0;
  return 2.0 * uNearFar.x * uNearFar.y / (uNearFar.y + uNearFar.x - d * (uNearFar.y - uNearFar.x));
}
void main() {
  float z0 = lin(texture(uDepth, vUV).r);
  float rp = clamp(30.0 * uProjScale / z0 * 0.5, 2.0, 24.0);
  const vec2 taps[8] = vec2[](
    vec2(1.0, 0.0), vec2(0.5257, 0.8507), vec2(-0.4045, 0.6545), vec2(-0.9511, -0.3090),
    vec2(-0.2245, -0.6909), vec2(0.4635, -0.6373), vec2(0.7290, 0.2367), vec2(-0.0784, 0.2412));
  float occ = 0.0;
  for (int i = 0; i < 8; i++) {
    float zi = lin(texture(uDepth, vUV + taps[i] * rp * uInvSize).r);
    float d = z0 - zi;
    occ += clamp(d / 24.0, 0.0, 1.0) * clamp(1.0 - d / 260.0, 0.0, 1.0);
  }
  outColor = vec4(vec3(1.0 - occ / 8.0 * 0.9), 1.0);
}`,te=`precision highp float;
in vec2 vUV;
uniform sampler2D uTex;
uniform vec2 uInvSize;
out vec4 outColor;
float luma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }
void main() {
  vec3 cM = texture(uTex, vUV).rgb;
  float lM = luma(cM);
  float lNW = luma(texture(uTex, vUV + vec2(-1.0, -1.0) * uInvSize).rgb);
  float lNE = luma(texture(uTex, vUV + vec2(1.0, -1.0) * uInvSize).rgb);
  float lSW = luma(texture(uTex, vUV + vec2(-1.0, 1.0) * uInvSize).rgb);
  float lSE = luma(texture(uTex, vUV + vec2(1.0, 1.0) * uInvSize).rgb);
  float lMin = min(lM, min(min(lNW, lNE), min(lSW, lSE)));
  float lMax = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
  if (lMax - lMin < max(0.0312, lMax * 0.125)) { outColor = vec4(cM, 1.0); return; }
  vec2 dir = vec2(-((lNW + lNE) - (lSW + lSE)), (lNW + lSW) - (lNE + lSE));
  float dirReduce = max((lNW + lNE + lSW + lSE) * 0.03125, 0.0078125);
  float rcpDirMin = 1.0 / (min(abs(dir.x), abs(dir.y)) + dirReduce);
  dir = clamp(dir * rcpDirMin, -8.0, 8.0) * uInvSize;
  vec3 a = 0.5 * (texture(uTex, vUV + dir * (1.0 / 3.0 - 0.5)).rgb + texture(uTex, vUV + dir * (2.0 / 3.0 - 0.5)).rgb);
  vec3 b = a * 0.5 + 0.25 * (texture(uTex, vUV + dir * -0.5).rgb + texture(uTex, vUV + dir * 0.5).rgb);
  float lB = luma(b);
  outColor = vec4((lB < lMin || lB > lMax) ? a : b, 1.0);
}`;function oe(D,z,N,O){const j=1/Math.tan(D/2),pe=1/(N-O);return[j/z,0,0,0,0,j,0,0,0,0,(O+N)*pe,-1,0,0,2*O*N*pe,0]}function ue(D,z,N,O,j,pe){let we=D-O,ae=z-j,Se=N-pe;const tt=Math.hypot(we,ae,Se);we/=tt,ae/=tt,Se/=tt;let $e=Se,We=0,mt=-we;const vt=Math.hypot($e,We,mt);$e/=vt,We/=vt,mt/=vt;const Nt=ae*mt-Se*We,ct=Se*$e-we*mt,Ve=we*We-ae*$e;return[$e,Nt,we,0,We,ct,ae,0,mt,Ve,Se,0,-($e*D+We*z+mt*N),-(Nt*D+ct*z+Ve*N),-(we*D+ae*z+Se*N),1]}function le(D,z){const N=new Array(16);for(let O=0;O<4;O++)for(let j=0;j<4;j++)N[O*4+j]=D[j]*z[O*4]+D[4+j]*z[O*4+1]+D[8+j]*z[O*4+2]+D[12+j]*z[O*4+3];return N}function Ce(D){const z=parseInt(String(D||"").replace("#",""),16)||0;return[(z>>16&255)/255,(z>>8&255)/255,(z&255)/255]}function Tt(D,z,N,O,j,pe){return[2/(z-D),0,0,0,0,2/(O-N),0,0,0,0,-2/(pe-j),0,-(z+D)/(z-D),-(O+N)/(O-N),-(pe+j)/(pe-j),1]}let Lt=null,it=null,ne=null,de=null,fe=0,Je=0;const Ye=new Float32Array(l*4),He=new Float32Array(l*3),Ie={uMVP:{value:new Qt},uEye:{value:new Float32Array(3)},uAmbient:{value:.45},uLightCount:{value:0},uLightPos:{value:Ye},uLightCol:{value:He},uFog:{value:new Float32Array(4)},uFogRange:{value:new Float32Array([1,2])},uAmbTint:{value:new Float32Array([1,1,1])},uSunMVP:{value:new Qt},uShadowMap:{value:null},uShadowStrength:{value:0},uShadowTexel:{value:new Float32Array(2)},uPLMap:{value:null},uPLCount:{value:0},uPLStrength:{value:0},uClipY:{value:new Float32Array(2)},uReflect:{value:null},uScreen:{value:new Float32Array([1,1])},uTime:{value:0},uSunDir:{value:new Float32Array([.33,.82,-.47])},uGlow:{value:0}},pt={value:new Qt},_t=new Sc,xt=new au,ht=new Si,Ft=new Si,qt=new Si,jt=new Si,Yt=new Si,Ot=new Si;xt.add(ht,Ft,qt,jt,Yt,Ot),[xt,ht,Ft,qt,jt,Yt,Ot].forEach(D=>D.matrixAutoUpdate=!1);function en(D,z){const N=new gr({vertexShader:y,fragmentShader:b,uniforms:z?{...Ie,uTex:{value:D},uMatMap:{value:z.mat},uEmisMap:{value:z.emis}}:{...Ie,uTex:{value:D}}});return he.shadows>0&&(N.defines.SHADOWS=1),he.pointShadows>0&&(N.defines.POINT_SHADOWS=1),he.water>0&&(N.defines.CLIPY=1),he.dayNight&&(N.defines.DAYNIGHT=1),z&&(N.defines.MATERIALS=1),N.glslVersion=Qi,N.blending=La,N.blendEquation=ui,N.blendSrc=Da,N.blendDst=Mr,N.depthTest=!0,N.depthWrite=!0,N.depthFunc=sr,N.transparent=!1,N.side=In,N}function F(D,z,N){const O=new gr({vertexShader:_,fragmentShader:E,uniforms:{...Ie,uTex:{value:D},uChunkPx:{value:new Float32Array([z,N])}}});return O.glslVersion=Qi,he.dayNight&&(O.defines.DAYNIGHT=1),O.blending=La,O.blendEquation=ui,O.blendSrc=Da,O.blendDst=Mr,O.depthTest=!0,O.depthWrite=!0,O.depthFunc=sr,O.transparent=!1,O.side=In,O}function yn(D,z){const N=new gr({vertexShader:X,fragmentShader:D,uniforms:z});return N.glslVersion=Qi,N.blending=mi,N.depthTest=!1,N.depthWrite=!1,N.side=In,N}function Pt(D){const z=new Jm(D);return z.flipY=!1,z.premultiplyAlpha=!0,z.magFilter=$t,z.minFilter=$t,z.wrapS=cn,z.wrapT=cn,z.generateMipmaps=!1,z.colorSpace=Nn,z}function w(D,z=!1){const N=new ti,O=new ou(new Float32Array(D),6);z&&O.setUsage(bm);const j=new ji(O,3,0);return N.setAttribute("aPos",j),N.setAttribute("position",j),N.setAttribute("aUV",new ji(O,2,3)),N.setAttribute("aTint",new ji(O,1,5)),N.boundingSphere=new ua(new Y,1/0),{geo:N,buf:O}}function g(D,z,N){const{geo:O}=w(D),j=new Ln(O,en(z,N));return j.frustumCulled=!1,j.matrixAutoUpdate=!1,j}let L=null;function W(D,z,N){const O=new Un(D,z,{minFilter:on,magFilter:on,wrapS:cn,wrapT:cn,format:Tn,type:xn,colorSpace:Nn,depthBuffer:N,stencilBuffer:!1,generateMipmaps:!1});if(N){const j=new ki(D,z);j.format=jn,j.type=Vn,O.depthTexture=j}return O}function Q(){L&&(L.scene.depthTexture?.dispose(),L.scene.dispose(),L.half.forEach(D=>D.dispose()),L.post?.dispose(),L=null)}function me(D,z,N=!1){if(L&&L.w===D&&L.h===z&&L.fx===N)return;Q();const O=Math.max(1,D>>1),j=Math.max(1,z>>1);L={w:D,h:z,hw:O,hh:j,fx:N,scene:W(D,z,!0),half:[W(O,j,!1),W(O,j,!1),W(O,j,!1),W(O,j,!1),W(O,j,!1),W(O,j,!1)],post:N?W(D,z,!1):null}}const ve=new ti,ee=new ei(new Float32Array([-1,-1,3,-1,-1,3]),2);ve.setAttribute("aPos",ee),ve.setAttribute("position",ee),ve.boundingSphere=new ua(new Y,1/0);const ie={uTex:{value:null},uThreshold:{value:0}},xe={uTex:{value:null},uDir:{value:new Float32Array(2)}},be={uScene:{value:null},uBlurScene:{value:null},uBlurBright:{value:null},uDepth:{value:null},uAO:{value:null},uBloom:{value:0},uDof:{value:0},uFocusDist:{value:0},uFocusRange:{value:1},uNearFar:{value:new Float32Array([1,2])},uSsao:{value:0},uAces:{value:0},uVignette:{value:0},uGradeOn:{value:0},uGradeM:{value:new at},uGradeB:{value:new Float32Array(3)}},_e={uDepth:{value:null},uNearFar:{value:new Float32Array([1,2])},uInvSize:{value:new Float32Array(2)},uProjScale:{value:1}},ye={uTex:{value:null},uInvSize:{value:new Float32Array(2)}};function ke(D,z){const N=new Ln(ve,yn(D,z));N.frustumCulled=!1,N.matrixAutoUpdate=!1;const O=new au;return O.matrixAutoUpdate=!1,O.add(N),O}const qe=ke(J,ie),ot=ke(k,xe),U=ke($,be),Me=ke(K,_e),re=ke(te,ye);function ge(D,z,N,O){const j=it;xe.uTex.value=D,xe.uDir.value[0]=N/L.hw,xe.uDir.value[1]=O/L.hh,j.setRenderTarget(z),j.render(ot,_t)}async function Re(D={}){if(de!==null)return de;try{const z=D.canvas||null;if(z)Lt=z;else{const N=document.getElementById("gamecanvas");if(!N||!N.parentNode)return de=!1;Lt=document.createElement("canvas"),Lt.id="glcanvas",Lt.style.cssText="position:absolute;inset:0;z-index:0;image-rendering:pixelated",N.parentNode.insertBefore(Lt,N)}if(it=new ny({canvas:Lt,antialias:!1,premultipliedAlpha:!0,stencil:!1}),ne=it.getContext(),typeof WebGL2RenderingContext>"u"||!(ne instanceof WebGL2RenderingContext))throw new Error("WebGL2 required");it.autoClear=!1,it.sortObjects=!1,it.setPixelRatio(1),it.outputColorSpace=Wa,it.toneMapping=gi,Lt.addEventListener("webglcontextlost",N=>{N.preventDefault(),console.warn("HD-2D: WebGL context lost — falling back to Canvas 2D."),de=!1}),Lt.addEventListener("webglcontextrestored",()=>{console.warn("HD-2D: WebGL context restored — rebuilding GPU resources."),de=!0,vi&&Ma(vi[0],vi[1],vi[2])}),de=!0}catch(z){console.error("HD-2D: WebGL2 init failed",z),it=null,ne=null,de=!1}return de||console.warn("HD-2D: WebGL2 unavailable — using the Canvas 2D renderer."),de}let se=0,Ne=0,Ue=null,Kt=0,he={tilt:50,bloom:0,dof:0,fog:null,lights:!1,ambient:.45,shadows:0,pointShadows:0};function Hn(D){const z=(O,j)=>{const pe=[.299,.587,.114],we=O.slice();for(let ae=0;ae<3;ae++)for(let Se=0;Se<3;Se++)we[Se*3+ae]=O[Se*3+ae]*(1-j)+pe[Se]*j;return we},N=(O,j,pe)=>[O,0,0,0,j,0,0,0,pe];switch(String(D||"")){case"warm":return{m:N(1.1,1,.88),b:[.012,.004,0]};case"cool":return{m:N(.88,1,1.12),b:[0,.004,.015]};case"night":return{m:z(N(.6,.7,1.08),.25),b:[0,.004,.02]};case"sepia":return{m:[.393,.349,.272,.769,.686,.534,.189,.168,.131],b:[0,0,0]};case"noir":return{m:z(N(1.18,1.18,1.18),1),b:[-.06,-.06,-.06]};default:return null}}function Wn(D){const z=Math.max(0,Math.sin(Math.PI*(D-6)/12)),N=Math.pow(z,.7),O=z*(1-z)*4*(z>0?1:0),j=[.55,.62,1.05],pe=[1,1,1],we=[1.2,.85,.6],ae=[0,0,0];for(let Se=0;Se<3;Se++)ae[Se]=j[Se]+(pe[Se]-j[Se])*N,ae[Se]+=(we[Se]-ae[Se])*O*.45;return{daylight:N,scale:.25+.75*N,tint:ae,azimuth:90+Math.min(1,Math.max(0,(D-6)/12))*180,elevation:15+60*z}}let Vi=[];function dn(D,z){return!Ue||D<0||z<0||D>=se||z>=Ne?0:Ue[z*se+D]||0}function Nr(D,z){const N=Math.floor(D),O=Math.floor(z),j=D-N,pe=z-O,we=dn(N,O)*(1-j)+dn(N+1,O)*j,ae=dn(N,O+1)*(1-j)+dn(N+1,O+1)*j;return we*(1-pe)+ae*pe}function Gi(D,z,N,O,j,pe,we,ae,Se,tt,$e,We,mt,vt,Nt,ct,Ve,De,Ke,ut,Zt,Qe){D.push(z,N,O,j,pe,Qe,we,ae,Se,tt,$e,Qe,We,mt,vt,Nt,ct,Qe,We,mt,vt,Nt,ct,Qe,we,ae,Se,tt,$e,Qe,Ve,De,Ke,ut,Zt,Qe)}function xa(D,z,N,O,j,pe,we,ae,Se,tt,$e,We,mt,vt,Nt,ct,Ve,De,Ke,ut,Zt,Qe,ce,Ze,Rt){D.push(z,N,O,j,pe,we,ae,Se,tt,$e,We,mt,vt,Nt,ct,Ve,De,Ke,vt,Nt,ct,Ve,De,Ke,ae,Se,tt,$e,We,mt,ut,Zt,Qe,ce,Ze,Rt)}function An(D,z,N,O,j){const pe=Math.max(1,N-O),we=(N-z)/pe;let ae=1-a*we;return z>=N&&(ae*=s),j&&(ae*=o),D*ae}function ya(D){const z=[];for(let N=0;N<D.height;N+=e)for(let O=0;O<D.width;O+=e){const j=Math.min(e,D.width-O),pe=Math.min(e,D.height-N),we=document.createElement("canvas");we.width=j,we.height=pe,we.getContext("2d").drawImage(D,O,N,j,pe,0,0,j,pe),z.push({tex:Pt(we),canvas:we,x:O,y:N,w:j,h:pe})}return z}function Ci(D,z){const N=D.w,O=D.h,j=D.canvas.getContext("2d").getImageData(0,0,N,O).data,pe=new Float32Array(N*O);for(let Ve=0;Ve<N*O;Ve++)pe[Ve]=(j[Ve*4]*.299+j[Ve*4+1]*.587+j[Ve*4+2]*.114)/255;const we=new Uint8Array(N*O*4),ae=new Uint8Array(N*O*4),Se=2.5;for(let Ve=0;Ve<O;Ve++)for(let De=0;De<N;De++){const Ke=Ve*N+De,ut=pe[Ve*N+Math.min(N-1,De+1)]-pe[Ve*N+Math.max(0,De-1)],Zt=pe[Math.min(O-1,Ve+1)*N+De]-pe[Math.max(0,Ve-1)*N+De],Qe=-ut*Se,ce=-Zt*Se,Ze=1/Math.hypot(Qe,1,ce);we[Ke*4]=128+127*Qe*Ze,we[Ke*4+1]=128+127*Ze,we[Ke*4+2]=128+127*ce*Ze}const tt=z.layers||{},$e=(Ve,De,Ke)=>Ve?Ve[Ke*z.width+De]:0,We=D.x/n,mt=D.y/n,vt=Math.min(z.width,(D.x+D.w)/n),Nt=Math.min(z.height,(D.y+D.h)/n);for(let Ve=mt;Ve<Nt;Ve++)for(let De=We;De<vt;De++){const Ke=[$e(tt.ground,De,Ve),$e(tt.decor,De,Ve),$e(tt.decor2,De,Ve)].map(m),ut=Ke.some(Ze=>C.has(Ze)),Zt=Ke.some(Ze=>R.has(Ze));if(!ut&&!Zt)continue;const Qe=De*n-D.x,ce=Ve*n-D.y;for(let Ze=ce;Ze<ce+n;Ze++)for(let Rt=Qe;Rt<Qe+n;Rt++){const St=Ze*N+Rt;if(ut&&(we[St*4+3]=230),Zt){const Ht=Math.pow(pe[St],1.5);ae[St*4]=j[St*4]*Ht,ae[St*4+1]=j[St*4+1]*Ht,ae[St*4+2]=j[St*4+2]*Ht,ae[St*4+3]=255}}}const ct=Ve=>{const De=new cd(Ve,N,O,Tn,xn);return De.magFilter=$t,De.minFilter=$t,De.wrapS=cn,De.wrapT=cn,De.generateMipmaps=!1,De.colorSpace=Nn,De.needsUpdate=!0,De};return{mat:ct(we),emis:ct(ae)}}function lr(D,z,N){const O=z*n-D.x,j=N*n-D.y;return{u0:O/D.w,v0:j/D.h,u1:(O+n)/D.w,v1:(j+n)/D.h}}let vi=null;function Ma(D,z,N){if(!de)return;vi=[D,z,N];for(const ae of Vi)ae.dispose();Vi=[];for(const ae of[ht,Yt])for(const Se of ae.children)Se.userData.depthMat?.dispose();ht.clear(),Ft.clear(),Yt.clear(),se=N.width,Ne=N.height,Ue=N.heights||null,Kt=(se+Ne)*n;const O=N.hd2d||{};he={tilt:Math.min(89,Math.max(25,Number(O.tilt)||50)),bloom:O.bloom===!0?.45:Math.max(0,Number(O.bloom)||0),dof:O.dof===!0?.6:Math.max(0,Number(O.dof)||0),fog:O.fog?{color:Ce(O.fog&&O.fog.color||"#101018"),near:Number(O.fog&&O.fog.near)||0,far:Number(O.fog&&O.fog.far)||0}:null,lights:O.lights!==!1,ambient:O.ambient==null?.45:Math.min(2,Math.max(0,Number(O.ambient))),shadows:O.shadows===!0?.5:Math.min(1,Math.max(0,Number(O.shadows)||0)),pointShadows:O.pointShadows===!0?1:Math.min(1,Math.max(0,Number(O.pointShadows)||0)),water:O.water===!0?1:Math.min(1,Math.max(0,Number(O.water)||0)),materials:!!O.materials,cliffs:!!O.cliffs,weather:typeof O.weather=="string"&&dt[O.weather]?O.weather:"",dropShadows:!!O.dropShadows,aces:!!O.aces,vignette:O.vignette===!0?.5:Math.min(1,Math.max(0,Number(O.vignette)||0)),grade:Hn(O.lut),ssao:O.ssao===!0?.55:Math.min(1,Math.max(0,Number(O.ssao)||0)),fxaa:!!O.fxaa,dayNight:!!O.dayNight,sun:O.sun||null};{const ae=O.sun||{},Se=Number.isFinite(Number(ae.azimuth))?Number(ae.azimuth):35,tt=Math.min(85,Math.max(15,Number.isFinite(Number(ae.elevation))?Number(ae.elevation):55)),$e=Se*Math.PI/180,We=tt*Math.PI/180;Ie.uSunDir.value[0]=Math.sin($e)*Math.cos(We),Ie.uSunDir.value[1]=Math.sin(We),Ie.uSunDir.value[2]=-Math.cos($e)*Math.cos(We)}for(const ae of hn){let Se=!1;for(const[tt,$e]of[["SHADOWS",he.shadows>0],["POINT_SHADOWS",he.pointShadows>0],["CLIPY",he.water>0],["DAYNIGHT",!!he.dayNight]]){const We=!!ae.mat.defines[tt];$e&&!We?(ae.mat.defines[tt]=1,Se=!0):!$e&&We&&(delete ae.mat.defines[tt],Se=!0)}Se&&(ae.mat.needsUpdate=!0)}he.shadows>0&&Sa(N,O.sun);const j=ya(D),pe=ya(z);for(const ae of j){const Se=[];Gi(Se,ae.x,0,ae.y,0,0,ae.x+ae.w,0,ae.y,1,0,ae.x,0,ae.y+ae.h,0,1,ae.x+ae.w,0,ae.y+ae.h,1,1,1);const tt=ae.x/n,$e=ae.y/n,We=Math.min(se,(ae.x+ae.w)/n),mt=Math.min(Ne,(ae.y+ae.h)/n),vt=N.layers||{},Nt=(De,Ke)=>{if(x.stairs==null)return!1;const ut=Ke*se+De;return vt.ground&&m(vt.ground[ut])===x.stairs||vt.decor&&m(vt.decor[ut])===x.stairs||vt.decor2&&m(vt.decor2[ut])===x.stairs};for(let De=$e;De<mt;De++)for(let Ke=tt;Ke<We;Ke++){const ut=dn(Ke,De),Zt=dn(Ke,De-1),Qe=Zt>ut&&Nt(Ke,De);if(ut<=0&&!Qe)continue;const ce=lr(ae,Ke,De),Ze=Ke*n,Rt=Ze+n,St=De*n,Ht=St+n,Xe=ut*n;if(Qe){const ft=Zt*n;Gi(Se,Ze,ft,St,ce.u0,ce.v0,Rt,ft,St,ce.u1,ce.v0,Ze,Xe,Ht,ce.u0,ce.v1,Rt,Xe,Ht,ce.u1,ce.v1,1),Se.push(Rt,ft,St,ce.u1,ce.v0,r,Rt,Xe,Ht,ce.u1,ce.v1,r,Rt,Xe,St,ce.u1,ce.v1,r,Ze,ft,St,ce.u0,ce.v0,r,Ze,Xe,St,ce.u0,ce.v1,r,Ze,Xe,Ht,ce.u0,ce.v1,r)}else Gi(Se,Ze,Xe,St,ce.u0,ce.v0,Rt,Xe,St,ce.u1,ce.v0,Ze,Xe,Ht,ce.u0,ce.v1,Rt,Xe,Ht,ce.u1,ce.v1,1);const Oe=he.cliffs;for(let ft=dn(Ke,De+1),Ge=ft;Ge<ut;Ge++){const nn=Oe&&dn(Ke-1,De)<=Ge,pn=Oe&&dn(Ke+1,De)<=Ge,Bn=Oe?An(i,Ge+1,ut,ft,nn):i,Dn=Oe?An(i,Ge+1,ut,ft,pn):i,Pi=Oe?An(i,Ge,ut,ft,nn):i,Yn=Oe?An(i,Ge,ut,ft,pn):i;xa(Se,Ze,(Ge+1)*n,Ht,ce.u0,ce.v0,Bn,Rt,(Ge+1)*n,Ht,ce.u1,ce.v0,Dn,Ze,Ge*n,Ht,ce.u0,ce.v1,Pi,Rt,Ge*n,Ht,ce.u1,ce.v1,Yn)}for(let ft=dn(Ke+1,De),Ge=ft;Ge<ut;Ge++){const nn=Oe&&dn(Ke,De+1)<=Ge,pn=Oe&&dn(Ke,De-1)<=Ge,Bn=Oe?An(r,Ge+1,ut,ft,nn):r,Dn=Oe?An(r,Ge+1,ut,ft,pn):r,Pi=Oe?An(r,Ge,ut,ft,nn):r,Yn=Oe?An(r,Ge,ut,ft,pn):r;xa(Se,Rt,(Ge+1)*n,Ht,ce.u0,ce.v0,Bn,Rt,(Ge+1)*n,St,ce.u1,ce.v0,Dn,Rt,Ge*n,Ht,ce.u0,ce.v1,Pi,Rt,Ge*n,St,ce.u1,ce.v1,Yn)}for(let ft=dn(Ke-1,De),Ge=ft;Ge<ut;Ge++){const nn=Oe&&dn(Ke,De-1)<=Ge,pn=Oe&&dn(Ke,De+1)<=Ge,Bn=Oe?An(r,Ge+1,ut,ft,nn):r,Dn=Oe?An(r,Ge+1,ut,ft,pn):r,Pi=Oe?An(r,Ge,ut,ft,nn):r,Yn=Oe?An(r,Ge,ut,ft,pn):r;xa(Se,Ze,(Ge+1)*n,St,ce.u0,ce.v0,Bn,Ze,(Ge+1)*n,Ht,ce.u1,ce.v0,Dn,Ze,Ge*n,St,ce.u0,ce.v1,Pi,Ze,Ge*n,Ht,ce.u1,ce.v1,Yn)}}const ct=he.materials?Ci(ae,N):null,Ve=g(Se,ae.tex,ct);if(Ve.userData.rect={x0:ae.x,z0:ae.y,x1:ae.x+ae.w,z1:ae.y+ae.h},ht.add(Ve),Vi.push(Ve.geometry,Ve.material,ae.tex),ct&&Vi.push(ct.mat,ct.emis),he.water>0){const De=N.layers&&N.layers.ground,Ke=(Qe,ce)=>!!De&&Qe>=0&&ce>=0&&Qe<se&&ce<Ne&&p.has(m(De[ce*se+Qe])),ut=(Qe,ce)=>Ke(Qe-1,ce-1)&&Ke(Qe,ce-1)&&Ke(Qe-1,ce)&&Ke(Qe,ce)?0:1,Zt=[];for(let Qe=$e;Qe<mt;Qe++)for(let ce=tt;ce<We;ce++){if(!Ke(ce,Qe))continue;const Ze=lr(ae,ce,Qe),Rt=dn(ce,Qe)*n+v,St=ce*n,Ht=St+n,Xe=Qe*n,Oe=Xe+n,ft=ut(ce,Qe),Ge=ut(ce+1,Qe),nn=ut(ce,Qe+1),pn=ut(ce+1,Qe+1);Zt.push(St,Rt,Xe,Ze.u0,Ze.v0,ft,Ht,Rt,Xe,Ze.u1,Ze.v0,Ge,St,Rt,Oe,Ze.u0,Ze.v1,nn,St,Rt,Oe,Ze.u0,Ze.v1,nn,Ht,Rt,Xe,Ze.u1,Ze.v0,Ge,Ht,Rt,Oe,Ze.u1,Ze.v1,pn)}if(Zt.length){const{geo:Qe}=w(Zt),ce=new Ln(Qe,F(ae.tex,ae.w,ae.h));ce.frustumCulled=!1,ce.matrixAutoUpdate=!1,ce.userData.rect={x0:ae.x,z0:ae.y,x1:ae.x+ae.w,z1:ae.y+ae.h},Ft.add(ce),Vi.push(ce.geometry,ce.material)}}}const we=N.layers&&N.layers.over;for(const ae of pe){const Se=[],tt=ae.x/n,$e=ae.y/n,We=Math.min(se,(ae.x+ae.w)/n),mt=Math.min(Ne,(ae.y+ae.h)/n);for(let Nt=$e;Nt<mt;Nt++)for(let ct=tt;ct<We;ct++){if(!we||!we[Nt*se+ct])continue;const Ve=lr(ae,ct,Nt),De=(dn(ct,Nt)+1)*n;Gi(Se,ct*n,De,Nt*n,Ve.u0,Ve.v0,(ct+1)*n,De,Nt*n,Ve.u1,Ve.v0,ct*n,De,(Nt+1)*n,Ve.u0,Ve.v1,(ct+1)*n,De,(Nt+1)*n,Ve.u1,Ve.v1,1)}if(!Se.length){ae.tex.dispose();continue}const vt=g(Se,ae.tex);vt.userData.rect={x0:ae.x,z0:ae.y,x1:ae.x+ae.w,z1:ae.y+ae.h},Yt.add(vt),Vi.push(vt.geometry,vt.material,ae.tex)}}const ri=2048;let Hi=null;function Ur(){if(Hi)return;Hi=new Un(ri,ri,{minFilter:$t,magFilter:$t,wrapS:cn,wrapT:cn,format:Tn,type:xn,colorSpace:Nn,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1});const D=new ki(ri,ri);D.format=jn,D.type=Vn,Hi.depthTexture=D,Ie.uShadowTexel.value[0]=1/ri,Ie.uShadowTexel.value[1]=1/ri}function Sa(D,z){const N=z&&Number.isFinite(Number(z.azimuth))?Number(z.azimuth):35,O=Math.min(85,Math.max(15,z&&Number.isFinite(Number(z.elevation))?Number(z.elevation):55)),j=N*Math.PI/180,pe=O*Math.PI/180,we=[Math.sin(j)*Math.cos(pe),Math.sin(pe),-Math.cos(j)*Math.cos(pe)];let ae=0;if(D.heights)for(const Ze of D.heights)Ze>ae&&(ae=Number(Ze));const Se=D.width*n,tt=D.height*n,$e=(ae+2)*n,We=Se/2,mt=$e/2,vt=tt/2,Nt=Math.hypot(Se,$e,tt),ct=ue(We+we[0]*Nt,mt+we[1]*Nt,vt+we[2]*Nt,We,mt,vt);let Ve=1/0,De=-1/0,Ke=1/0,ut=-1/0,Zt=1/0,Qe=-1/0;for(const Ze of[0,Se])for(const Rt of[0,$e])for(const St of[0,tt]){const Ht=ct[0]*Ze+ct[4]*Rt+ct[8]*St+ct[12],Xe=ct[1]*Ze+ct[5]*Rt+ct[9]*St+ct[13],Oe=ct[2]*Ze+ct[6]*Rt+ct[10]*St+ct[14];Ve=Math.min(Ve,Ht),De=Math.max(De,Ht),Ke=Math.min(Ke,Xe),ut=Math.max(ut,Xe),Zt=Math.min(Zt,Oe),Qe=Math.max(Qe,Oe)}const ce=n;Ie.uSunMVP.value.fromArray(le(Tt(Ve-ce,De+ce,Ke-ce,ut+ce,-Qe-ce,-Zt+ce),ct))}function es(D){let z=D.userData.depthMat;return z||(z=new gr({vertexShader:S,fragmentShader:T,uniforms:{uDepthMVP:pt,uTex:D.material.uniforms.uTex}}),z.glslVersion=Qi,z.blending=mi,z.depthTest=!0,z.depthWrite=!0,z.side=In,D.userData.depthMat=z),z}function ts(D){const z=[],N=[];for(const j of[ht,jt,Yt])for(const pe of j.children){const we=pe;we.visible&&(z.push([we,we.material]),N.push(we),we.material=es(we))}const O=[];for(const j of[Ft,qt,Ot])O.push([j,j.visible]),j.visible=!1;D(N);for(const[j,pe]of O)j.visible=pe;for(const[j,pe]of z)j.material=pe}function uo(D,z=1){Ur(),pt.value.copy(Ie.uSunMVP.value),ts(()=>{D.setRenderTarget(Hi),D.clear(!0,!0,!1),D.render(xt,_t)}),Ie.uShadowMap.value=Hi.depthTexture,Ie.uShadowStrength.value=he.shadows*z}let Xn=null;function fo(){if(Xn)return;Xn=new Un(f,h,{minFilter:$t,magFilter:$t,wrapS:cn,wrapT:cn,format:Tn,type:xn,colorSpace:Nn,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1});const D=new ki(f,h);D.format=jn,D.type=Vn,Xn.depthTexture=D}const M=[[[0,0,-1],[0,1,0],[1,0,0]],[[0,0,1],[0,1,0],[-1,0,0]],[[1,0,0],[0,0,1],[0,1,0]],[[1,0,0],[0,0,-1],[0,-1,0]],[[1,0,0],[0,1,0],[0,0,1]],[[-1,0,0],[0,1,0],[0,0,-1]]];function B(D,z,N,O,j,pe){return[D[0],z[0],-N[0],0,D[1],z[1],-N[1],0,D[2],z[2],-N[2],0,-(D[0]*O+D[1]*j+D[2]*pe),-(z[0]*O+z[1]*j+z[2]*pe),N[0]*O+N[1]*j+N[2]*pe,1]}function Z(D,z){ts(N=>{Xn.viewport.set(0,0,f,h),D.setRenderTarget(Xn),D.clear(!0,!0,!1);const O=[];for(let j=0;j<z;j++){const pe=Ye[j*4],we=Ye[j*4+1],ae=Ye[j*4+2],Se=Math.max(Ye[j*4+3],d*2);for(const $e of N){const We=$e.userData;let mt=!1;if(We.rect){const vt=Math.max(We.rect.x0-pe,0,pe-We.rect.x1),Nt=Math.max(We.rect.z0-ae,0,ae-We.rect.z1);mt=Math.hypot(vt,Nt)>Se+n}else We.bound&&(mt=Math.hypot(We.bound[0]-pe,We.bound[1]-ae)-We.bound[2]>Se+n);mt&&($e.visible=!1,O.push($e))}const tt=oe(Math.PI/2,1,d,Se);for(let $e=0;$e<6;$e++){const[We,mt,vt]=M[$e];pt.value.fromArray(le(tt,B(We,mt,vt,pe,we,ae))),Xn.viewport.set($e%3*u,(j*2+($e<3?0:1))*u,u,u),D.setRenderTarget(Xn),D.render(xt,_t)}for(const $e of O)$e.visible=!0;O.length=0}Xn.viewport.set(0,0,f,h)}),Ie.uPLMap.value=Xn.depthTexture,Ie.uPLStrength.value=he.pointShadows}let H=null,q=0,Ee=0;function Le(D,z){const N=Math.max(1,D>>1),O=Math.max(1,z>>1);H&&q===N&&Ee===O||(H?.dispose(),H=new Un(N,O,{minFilter:on,magFilter:on,wrapS:cn,wrapT:cn,format:Tn,type:xn,colorSpace:Nn,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1}),q=N,Ee=O)}const Te=[1,0,0,0,0,-1,0,0,0,0,1,0,0,2*v,0,1];function Be(D,z,N){Le(fe,Je),Ft.visible=!1,qt.visible=!1,Ot.visible=!1,Ie.uClipY.value[0]=1,Ie.uClipY.value[1]=v+.5,Ie.uMVP.value.fromArray(le(z,Te)),D.setRenderTarget(H),D.setClearColor(new Dt(N[0],N[1],N[2]),1),D.clear(!0,!0,!1),D.render(xt,_t),Ie.uMVP.value.fromArray(z),Ie.uClipY.value[0]=0,Ft.visible=!0,qt.visible=!0,Ot.visible=!0,Ie.uReflect.value=H.texture}function ze(D,z,N,O,j){const pe=6*n,we=D-pe,ae=D+N+pe,Se=z-10*n,tt=z+O+pe;for(const $e of[ht,Ft,Yt])for(const We of $e.children){const mt=We.userData.rect;mt&&(We.visible=!j||!(mt.x1<we||mt.x0>ae||mt.z1<Se||mt.z0>tt))}}const rt=800,dt={rain:[0,700],snow:[1,420],motes:[2,140]},Fe={uMVP:Ie.uMVP,uTime:Ie.uTime,uArea:{value:new Float32Array(4)},uWCount:{value:0},uWMode:{value:0}};let Mt=null;function tn(){if(Mt)return;let D=48271;const z=()=>(D=D*1664525+1013904223>>>0,D/4294967296),N=[-.5,-.5,.5,-.5,-.5,.5,-.5,.5,.5,-.5,.5,.5],O=new Float32Array(rt*6*6);let j=0;for(let tt=0;tt<rt;tt++){const $e=z(),We=z(),mt=z();for(let vt=0;vt<6;vt++)O[j++]=$e,O[j++]=We,O[j++]=mt,O[j++]=N[vt*2],O[j++]=N[vt*2+1],O[j++]=tt}const pe=new ti,we=new ou(O,6),ae=new ji(we,3,0);pe.setAttribute("aSeed",ae),pe.setAttribute("position",ae),pe.setAttribute("aCorner",new ji(we,2,3)),pe.setAttribute("aId",new ji(we,1,5)),pe.boundingSphere=new ua(new Y,1/0);const Se=new gr({vertexShader:I,fragmentShader:P,uniforms:Fe});Se.glslVersion=Qi,Se.blending=La,Se.blendEquation=ui,Se.blendSrc=Da,Se.blendDst=Mr,Se.depthTest=!0,Se.depthWrite=!1,Se.side=In,Se.transparent=!1,Mt=new Ln(pe,Se),Mt.frustumCulled=!1,Mt.matrixAutoUpdate=!1,Ot.add(Mt)}let Gt=null;function Bt(){if(Gt)return;const D=document.createElement("canvas");D.width=D.height=64;const z=D.getContext("2d"),N=z.createRadialGradient(32,32,2,32,32,30);N.addColorStop(0,"rgba(255,255,255,1)"),N.addColorStop(.7,"rgba(255,255,255,0.55)"),N.addColorStop(1,"rgba(255,255,255,0)"),z.fillStyle=N,z.fillRect(0,0,64,64),Gt=Pt(D),Gt.magFilter=on,Gt.minFilter=on}const sn=[];function Pe(D){for(Bt();sn.length<=D;){const{geo:z,buf:N}=w(new Array(36).fill(0),!0),O=new gr({vertexShader:_,fragmentShader:V,uniforms:{uMVP:Ie.uMVP,uTex:{value:Gt}}});O.glslVersion=Qi,O.blending=La,O.blendEquation=ui,O.blendSrc=Da,O.blendDst=Mr,O.depthTest=!0,O.depthWrite=!1,O.side=In,O.transparent=!1;const j=new Ln(z,O);j.frustumCulled=!1,j.matrixAutoUpdate=!1,qt.add(j),sn.push({mesh:j,buf:N})}return sn[D]}const Mn=new WeakMap;function wt(D){let z=Mn.get(D);return z||(z=Pt(D),Mn.set(D,z)),z}const hn=[];function qn(D){for(;hn.length<=D;){const{geo:z,buf:N}=w(new Array(36).fill(0),!0),O=en(null),j=new Ln(z,O);j.frustumCulled=!1,j.matrixAutoUpdate=!1,jt.add(j),hn.push({mesh:j,buf:N,mat:O})}return hn[D]}function _i(D,z,N,O,j,pe){if(!de||!it||!ne||ne.isContextLost())return null;pe=pe||{};const we=it;(fe!==D||Je!==z)&&(we.setSize(D,z,!1),fe=D,Je=z);const Se=Math.min(89,Math.max(25,pe.tilt!=null?Number(pe.tilt):he.tilt))*Math.PI/180,tt=Math.max(.25,Math.min(4,Number(pe.zoom)||1)),$e=pe.ambient!=null?Math.min(2,Math.max(0,Number(pe.ambient))):he.ambient,We=z/2/Math.tan(t/2)/tt,mt=We/10,vt=We*2+Kt,Nt=(pe.shakeX||0)/tt,ct=(pe.shakeY||0)/tt,Ve=N+D/tt/2+Nt,De=O+z/tt/2+ct,Ke=[Ve,We*Math.sin(Se),De+We*Math.cos(Se)],ut=le(oe(t,D/z,mt,vt),ue(Ke[0],Ke[1],Ke[2],Ve,0,De));Ie.uMVP.value.fromArray(ut),Ie.uEye.value[0]=Ke[0],Ie.uEye.value[1]=Ke[1],Ie.uEye.value[2]=Ke[2],he.fog?(Ie.uFog.value.set([he.fog.color[0],he.fog.color[1],he.fog.color[2],1]),Ie.uFogRange.value[0]=he.fog.near||We,Ie.uFogRange.value[1]=he.fog.far||We*2.2):(Ie.uFog.value.set([0,0,0,0]),Ie.uFogRange.value[0]=1,Ie.uFogRange.value[1]=2);let Zt=he.lights&&pe.lights||[];if(he.pointShadows>0&&Zt.length>1){const Xe=Oe=>((Oe.rx+.5)*n-Ve)**2+((Oe.ry+.5)*n-De)**2;Zt=Zt.slice().sort((Oe,ft)=>Xe(Oe)-Xe(ft))}const Qe=Math.min(Zt.length,l);for(let Xe=0;Xe<Qe;Xe++){const Oe=Zt[Xe];Ye[Xe*4]=(Oe.rx+.5)*n,Ye[Xe*4+1]=Nr(Oe.rx,Oe.ry)*n+n*.75,Ye[Xe*4+2]=(Oe.ry+.5)*n,Ye[Xe*4+3]=Math.max(1,Oe.radius);const ft=Ce(Oe.color);He[Xe*3]=ft[0],He[Xe*3+1]=ft[1],He[Xe*3+2]=ft[2]}Ie.uAmbient.value=$e,Ie.uLightCount.value=Qe,Ie.uTime.value=(Number(pe.t)||0)/60,Ie.uScreen.value[0]=D,Ie.uScreen.value[1]=z;let ce=$e,Ze=1;if(he.dayNight){const Xe=Number.isFinite(Number(pe.timeOfDay))?Math.min(24,Math.max(0,Number(pe.timeOfDay))):12,Oe=Wn(Xe);Ze=Oe.daylight,ce=$e*Oe.scale;for(let nn=0;nn<3;nn++)Ie.uAmbTint.value[nn]=Oe.tint[nn]*Oe.scale;const ft=Oe.azimuth*Math.PI/180,Ge=Oe.elevation*Math.PI/180;Ie.uSunDir.value[0]=Math.sin(ft)*Math.cos(Ge),Ie.uSunDir.value[1]=Math.sin(Ge),Ie.uSunDir.value[2]=-Math.cos(ft)*Math.cos(Ge),he.shadows>0&&vi&&Sa(vi[2],{azimuth:Oe.azimuth,elevation:Oe.elevation})}Ie.uGlow.value=Math.min(1,Math.max(0,(.45-ce)/.45)),j.sort((Xe,Oe)=>Xe.ry-Oe.ry);for(let Xe=0;Xe<j.length;Xe++){const Oe=j[Xe],ft=qn(Xe),Ge=Oe.canvas.width,nn=Oe.canvas.height,pn=Oe.rx*n+(n-Ge)/2,Bn=Nr(Oe.rx,Oe.ry)*n,Dn=(Oe.ry+1)*n-8+((Oe.pr||1)-1)*6;if(ft.buf.array.set([pn,Bn+nn,Dn,0,0,1,pn+Ge,Bn+nn,Dn,1,0,1,pn,Bn,Dn,0,1,1,pn,Bn,Dn,0,1,1,pn+Ge,Bn+nn,Dn,1,0,1,pn+Ge,Bn,Dn,1,1,1]),ft.buf.needsUpdate=!0,ft.mat.uniforms.uTex.value=wt(Oe.canvas),ft.mesh.userData.bound=[pn+Ge/2,Dn,Math.max(Ge,nn)],ft.mesh.visible=!0,he.dropShadows){const Pi=Pe(Xe),Yn=Ge*.72,Fr=Ge*.42,Or=pn+Ge/2,Br=Dn-4,kr=Bn+1.5;Pi.buf.array.set([Or-Yn/2,kr,Br-Fr/2,0,0,1,Or+Yn/2,kr,Br-Fr/2,1,0,1,Or-Yn/2,kr,Br+Fr/2,0,1,1,Or-Yn/2,kr,Br+Fr/2,0,1,1,Or+Yn/2,kr,Br-Fr/2,1,0,1,Or+Yn/2,kr,Br+Fr/2,1,1,1]),Pi.buf.needsUpdate=!0,Pi.mesh.visible=!0}}for(let Xe=j.length;Xe<hn.length;Xe++)hn[Xe].mesh.visible=!1;for(let Xe=he.dropShadows?j.length:0;Xe<sn.length;Xe++)sn[Xe].mesh.visible=!1;if(he.weather){tn();const[Xe,Oe]=dt[he.weather];Fe.uWMode.value=Xe;const ft=pe.motionScale==null?1:Number(pe.motionScale)||1;Fe.uWCount.value=Math.max(1,Math.round(Oe*ft)),Fe.uArea.value[0]=Ve,Fe.uArea.value[1]=De-40,Fe.uArea.value[2]=D/tt/2+100,Fe.uArea.value[3]=z/tt/2+200,Mt.visible=!0}else Mt&&(Mt.visible=!1);he.shadows>0&&Ze>.003?uo(we,Ze):he.shadows>0&&(Ie.uShadowStrength.value=0);const Rt=he.pointShadows>0?Math.min(Qe,c):0;Ie.uPLCount.value=Rt,he.pointShadows>0&&(fo(),Ie.uPLMap.value=Xn.depthTexture,Rt>0&&Z(we,Rt));const St=he.fog?he.fog.color:[16/255,16/255,24/255];ze(N+Nt,O+ct,D/tt,z/tt,!0),he.water>0&&Ft.children.length&&Be(we,ut,St);const Ht=he.bloom>0||he.dof>0||he.ssao>0||he.aces||he.vignette>0||!!he.grade||he.fxaa;if(Ht?(me(D,z,he.fxaa),we.setRenderTarget(L.scene)):we.setRenderTarget(null),we.setClearColor(new Dt(St[0],St[1],St[2]),1),we.clear(!0,!0,!1),we.render(xt,_t),ze(0,0,0,0,!1),Ht){he.dof>0&&(ie.uTex.value=L.scene.texture,ie.uThreshold.value=0,we.setRenderTarget(L.half[0]),we.render(qe,_t),ge(L.half[0].texture,L.half[1],1,0),ge(L.half[1].texture,L.half[0],0,1)),he.bloom>0&&(ie.uTex.value=L.scene.texture,ie.uThreshold.value=.6,we.setRenderTarget(L.half[2]),we.render(qe,_t),ge(L.half[2].texture,L.half[3],1,0),ge(L.half[3].texture,L.half[2],0,1),ge(L.half[2].texture,L.half[3],1,0),ge(L.half[3].texture,L.half[2],0,1)),he.ssao>0&&(_e.uDepth.value=L.scene.depthTexture,_e.uNearFar.value[0]=mt,_e.uNearFar.value[1]=vt,_e.uInvSize.value[0]=1/L.hw,_e.uInvSize.value[1]=1/L.hh,_e.uProjScale.value=z/2/Math.tan(t/2),we.setRenderTarget(L.half[4]),we.render(Me,_t),ge(L.half[4].texture,L.half[5],1,0),ge(L.half[5].texture,L.half[4],0,1)),be.uScene.value=L.scene.texture,be.uBlurScene.value=L.half[0].texture,be.uBlurBright.value=L.half[2].texture,be.uDepth.value=L.scene.depthTexture,be.uBloom.value=he.bloom,be.uDof.value=he.dof,be.uNearFar.value[0]=mt,be.uNearFar.value[1]=vt;let Xe=We;if(pe.focus){const Oe=pe.focus,ft=(Oe.rx+.5)*n,Ge=Nr(Oe.rx,Oe.ry)*n,nn=(Oe.ry+.5)*n;Xe=Math.hypot(ft-Ke[0],Ge-Ke[1],nn-Ke[2])}be.uFocusDist.value=Xe,be.uFocusRange.value=We*.9,be.uAO.value=L.half[4].texture,be.uSsao.value=he.ssao,be.uAces.value=he.aces?1:0,be.uVignette.value=he.vignette,be.uGradeOn.value=he.grade?1:0,he.grade&&(be.uGradeM.value.fromArray(he.grade.m),be.uGradeB.value.set(he.grade.b)),we.setRenderTarget(he.fxaa?L.post:null),we.render(U,_t),he.fxaa&&(ye.uTex.value=L.post.texture,ye.uInvSize.value[0]=1/D,ye.uInvSize.value[1]=1/z,we.setRenderTarget(null),we.render(re,_t))}return Lt}function Wi(){return!de||!!ne&&ne.isContextLost()}function kt(){if(!it)return null;const D=it.info;return{calls:D.render.calls,triangles:D.render.triangles,geometries:D.memory.geometries,textures:D.memory.textures,programs:D.programs?D.programs.length:0}}return{available:Re,setMap:Ma,renderFrame:_i,isLost:Wi,stats:kt}}try{new URLSearchParams(window.location.search).get("renderer")==="classic"&&console.warn("RPGAtlas: the classic renderer was retired at Phase 2 exit — using the three.js renderer.")}catch{}const za=iy();function ry(n,e,t,i,r,a){const s=hi(a);return(o,l)=>{const c=i+o,u=r+l;return c<0||u<0||c>=e||u>=t?!0:hi(n[u*e+c])===s}}function ra(n,e,t,i,r,a,s,o,l,c,u=0){const d=e[a*t+r];if(!d)return;const f=hi(d);if(uc(f)){const h=hp(f,ry(e,t,i,r,a,f),l,u,r,a);h&&n.drawImage(h,s,o)}else if(qh(d)){const h=Yh(Xh(d),l);n.save(),n.transform(h[0],h[1],h[2],h[3],s+h[4],o+h[5]),c(n,f,0,0),n.restore()}else c(n,f,s,o)}const Bs=["ground","decor","decor2","over"];function Ed(){return Bs.map((n,e)=>({id:e+1,name:n,type:"core",role:n}))}function ay(n){return n==="ground"||n==="decor"||n==="decor2"||n==="over"}function sy(n){if(!Array.isArray(n))return{layers:Ed(),changed:!0};let e=!1;const t=new Set,i=new Set;let r=1;for(const l of n)l&&typeof l.id=="number"&&Number.isFinite(l.id)&&(r=Math.max(r,Math.floor(l.id)+1));const a=l=>{let c=l;return(typeof c.id!="number"||!Number.isFinite(c.id)||i.has(c.id))&&(c={...c,id:r++},e=!0),i.add(c.id),typeof c.name!="string"&&(c={...c,name:""},e=!0),c},s=l=>{const c=[];for(const u of l){if(!u||typeof u!="object"){e=!0;continue}if(u.type==="core"){if(!ay(u.role)||t.has(u.role)){e=!0;continue}t.add(u.role),c.push(a(u))}else if(u.type==="tile")c.push(a(Array.isArray(u.data)?u:{...u,data:[]})),Array.isArray(u.data)||(e=!0);else if(u.type==="group"){const d=a(u);c.push({...d,children:s(Array.isArray(u.children)?u.children:[])}),Array.isArray(u.children)||(e=!0)}else e=!0}return c},o=s(n);for(let l=0;l<Bs.length;l++){const c=Bs[l];if(t.has(c))continue;e=!0;const u={id:r++,name:c,type:"core",role:c};let d=0;for(let f=0;f<o.length;f++){const h=o[f];h.type==="core"&&Bs.indexOf(h.role)<l&&(d=f+1)}o.splice(d,0,u),t.add(c)}return{layers:o,changed:e}}const oy=["normal","add","multiply","screen"],Td={normal:"source-over",add:"lighter",multiply:"multiply",screen:"screen"};function wd(n,e){return e.role?n.layers[e.role]:e.data?e.data:null}function Bu(n){const e=[],t=(i,r,a,s,o)=>{for(const l of i){const c=a&&l.visible!==!1,u=s||l.locked===!0,d=Math.min(1,Math.max(0,o*(l.opacity==null?1:l.opacity)));if(l.type==="group"){t(l.children,[...r,l.id],c,u,d);continue}e.push({id:l.id,name:l.name,role:l.type==="core"?l.role:void 0,data:l.type==="tile"?l.data:void 0,slot:l.type==="core"?l.role==="over"?"above":"below":l.slot==="above"?"above":"below",visible:c,locked:u,opacity:d,blend:l.blend&&oy.includes(l.blend)?l.blend:"normal",tint:l.tint,path:r,layer:l})}};return t(n,[],!0,!1,1),e}function Ad(n){return n.layersAdv?Bu(sy(n.layersAdv).layers):Bu(Ed())}function ly(n,e,t,i,r,a,s=0){const o=u=>{for(let d=0;d<t.height;d++)for(let f=0;f<t.width;f++)ra(u,e,t.width,t.height,f,d,f*r,d*r,r,i,s)};if(!a){o(n);return}const l=document.createElement("canvas");l.width=t.width*r,l.height=t.height*r;const c=l.getContext("2d");o(c),c.globalCompositeOperation="multiply",c.fillStyle=a,c.fillRect(0,0,l.width,l.height),c.globalCompositeOperation="destination-in",o(c),c.globalCompositeOperation="source-over",n.drawImage(l,0,0)}function cy(n,e,t,i,r,a=0){for(const s of Ad(t)){if(!s.visible)continue;const o=wd(t,s);if(!o)continue;const l=s.slot==="above"?e:n;l.globalAlpha=s.opacity,l.globalCompositeOperation=Td[s.blend],ly(l,o,t,i,r,s.tint,a),l.globalAlpha=1,l.globalCompositeOperation="source-over"}}function uy(n,e,t,i,r,a,s,o){if(n.save(),n.beginPath(),n.rect(t*s,i*s,s,s),n.clip(),n.globalCompositeOperation="source-over",n.globalAlpha=1,n.fillStyle=o,n.fillRect(t*s,i*s,s,s),!e.layersAdv)As(n,e.layers.ground,e,t,i,s,a,r),As(n,e.layers.decor,e,t,i,s,a,r),As(n,e.layers.decor2,e,t,i,s,a,r);else for(const l of Ad(e)){if(!l.visible||l.slot==="above")continue;const c=wd(e,l);c&&(n.globalAlpha=l.opacity,n.globalCompositeOperation=Td[l.blend],As(n,c,e,t,i,s,a,r),n.globalAlpha=1,n.globalCompositeOperation="source-over")}n.restore()}function As(n,e,t,i,r,a,s,o){ra(n,e,t.width,t.height,i,r,i*a,r*a,a,s,o)}function ku(n,e,t,i){return Math.max(Math.abs(n-t),Math.abs(e-i))}function fy(n,e,t,i,r,a,s){const o=Number(s)||0;if(o<=0)return!0;const l=ku(n,e,r,a);return l<=o?!0:l<ku(t,i,r,a)}function dy(n,e,t){const i=n&&n.page&&Number(n.page.maxDistance)||0;if(i<=0)return!0;const r=n.ev||{};return fy(e,t,n.x,n.y,Number(r.x)||0,Number(r.y)||0,i)}const zu={0:[0,1],1:[-1,0],2:[1,0],3:[0,-1],4:[-1,1],5:[1,1],6:[-1,-1],7:[1,-1]},Vu={down:0,left:1,right:2,up:3,downleft:4,downright:5,upleft:6,upright:7},Gu={turn_down:0,turn_left:1,turn_right:2,turn_up:3},Rs=[0,1,3,2];function hy(n){if(n&&typeof n=="object"){const e=n;return{...e,k:String(e.k??"")}}return{k:String(n??"")}}const py=300;function my(n,e){const t=n.route;if(!t)return!1;if(t.wait>0)return t.wait--,!1;if(t.idx>=t.steps.length)if(t.repeat&&t.steps.length)t.idx=0;else return n.route=null,t.onDone&&t.onDone(),!0;const i=hy(t.steps[t.idx]),r=gy(n,i,t,e);return r==="retry"&&(t.blocked=(t.blocked||0)+1,t.blocked<py)||(t.blocked=0,t.idx++,t.gap&&r!=="none"&&(t.wait=Math.max(t.wait,t.gap))),!1}function gy(n,e,t,i){const r=(c,u)=>{const d=Number(e[c]);return Number.isFinite(d)?d:u},a=i.playerTile?i.playerTile():null,s=c=>{if(c<0)return"none";const[u,d]=zu[c]||[0,0];return i.canStep(n,n.x+u,n.y+d)?(i.startMove(n,c),"moved"):t.touch?(n.route=null,"none"):t.skippable===!1?"retry":(n.dirFix||(n.dir=c),"none")},o=c=>{if(!a)return-1;const u=a.x-n.x,d=a.y-n.y;if(u===0&&d===0)return-1;let f;return Math.abs(u)>Math.abs(d)?f=u>0?2:1:f=d>0?0:3,c?f===0?3:f===3?0:f===1?2:1:f},l=c=>(c>=0&&(n.dir=c),"none");if(Vu[e.k]!=null)return s(Vu[e.k]);if(Gu[e.k]!=null)return l(Gu[e.k]);switch(e.k){case"forward":return s(n.dir);case"back":{const c=n.dir,u=c===0?3:c===3?0:c===1?2:c===2?1:c,d=n.dirFix;n.dirFix=!0;const f=s(u);return n.dirFix=d,n.dir=c,f}case"random":return s(i.rnd(4));case"toward":return s(o(!1));case"away":return s(o(!0));case"turn_r90":return l(Rs[(Rs.indexOf(Zo(n.dir))+1)%4]);case"turn_l90":return l(Rs[(Rs.indexOf(Zo(n.dir))+3)%4]);case"turn_180":{const c=Zo(n.dir);return l(c===0?3:c===3?0:c===1?2:1)}case"turn_random":return l(i.rnd(4));case"turn_toward":return l(o(!1));case"turn_away":return l(o(!0));case"jump":{const[c,u]=zu[n.dir]||[0,0],d=e.dx==null&&e.dy==null?null:r("dx",0),f=e.dx==null&&e.dy==null?null:r("dy",0);if(!i.startJump)return d==null?s(n.dir):"none";if(d==null)return i.canStep(n,n.x+c*2,n.y+u*2)?i.startJump(n,c*2,u*2):i.canStep(n,n.x+c,n.y+u)?i.startJump(n,c,u):i.startJump(n,0,0),"moved";const h=f??0;return d===0&&h===0?(i.startJump(n,0,0),"moved"):i.canStep(n,n.x+d,n.y+h)?(i.startJump(n,d,h),"moved"):t.skippable===!1?"retry":"none"}case"wait":return t.wait=Math.max(0,r("frames",15)),"none";case"wait15":return t.wait=15,"none";case"wait60":return t.wait=60,"none";case"speed":{const c=Math.max(1,Math.min(6,Math.round(r("value",3))));return n.speed=vy[c-1],"none"}case"freq":return t.gap=_y[Math.max(1,Math.min(5,Math.round(r("value",3))))-1],"none";case"opacity":return n.opacity=Math.max(0,Math.min(255,Math.round(r("value",255)))),"none";case"graphic":return i.setGraphic&&i.setGraphic(n,String(e.charset||"")),"none";case"se":return i.playSe&&i.playSe(String(e.name||"")),"none";case"switch":return i.setSwitch&&i.setSwitch(r("id",0),e.on!==!1),"none";case"walk_on":return n.walkAnim=!0,"none";case"walk_off":return n.walkAnim=!1,"none";case"step_on":return n.stepAnim=!0,"none";case"step_off":return n.stepAnim=!1,"none";case"dirfix_on":return n.dirFix=!0,"none";case"dirfix_off":return n.dirFix=!1,"none";case"through_on":return n.routeThrough=!0,"none";case"through_off":return n.routeThrough=!1,"none";case"transparent_on":return n.transparent=!0,"none";case"transparent_off":return n.transparent=!1,"none";default:return"none"}}function Zo(n){const e=Number(n)||0;return e<=3?e:e===4||e===5?0:3}const vy=[.0125,.025,.05,.1,.2,.4],_y=[60,30,15,5,0],xy=96,yy=144;function Hu(n){return new Promise((e,t)=>{const i=new Image;i.onload=()=>{const r=document.createElement("canvas");r.width=i.naturalWidth||xy,r.height=i.naturalHeight||yy,r.getContext("2d").drawImage(i,0,0),e(r)},i.onerror=()=>t(new Error("decode")),i.src=n})}function My(n,e){lp();const t=Array.isArray(n&&n.autotiles)?n.autotiles:[];let i=t.length;if(!i){e?.();return}const r=()=>{--i===0&&e?.()};for(const a of t){const s=Array.isArray(a.variants)?a.variants.map(l=>l&&l.sheet).filter(Boolean):[],o=Array.isArray(a.variants)?a.variants.map(l=>Number(l&&l.weight)||1):[];Promise.all([Hu(a.sheet),...s.map(Hu)]).then(([l,...c])=>{const u={kind:a.kind||"blob47",anim:a.anim&&a.anim.frames?{frames:a.anim.frames,fps:a.anim.fps}:void 0,variants:c.length?c:void 0,variantWeights:o.length?o:void 0};op(Af(a.id),l,u),r()}).catch(r)}}function Sy(n,e,t,i=60){return t<=1||e<=0?0:Math.floor(n*e/i)%t}function by(n,e,t){const i=[];for(const r of n)if(r)for(let a=0;a<t;a++)for(let s=0;s<e;s++){const o=r[a*e+s];if(!o||!uc(o))continue;const l=cp(o);l&&i.push({arr:r,x:s,y:a,id:o,fps:l.fps,frames:l.frames})}return i}function Ey(n,e,t,i){let r=!1;const a=new Map,s=new Set;for(const o of n){let l=a.get(o.id);l==null&&(l=e(o.fps,o.frames),a.set(o.id,l)),t.get(o.id)!==l&&(s.add(o.id),i(o.x,o.y,l),r=!0)}for(const o of s)t.set(o,a.get(o));return r}const Rd="developerThrough";function bb(n){if(!n||n.RPGATLAS_PROJECT)return!1;const e=n.location&&typeof n.location.search=="string"?n.location.search:"";return new URLSearchParams(e).has("playtest")}function Eb(n,e){return e?{...n,keyboard:{...n.keyboard||{},[Rd]:["ControlLeft","ControlRight"]}}:n}const Cd="asset:";function Ty(n,e){return Cd+n+"/"+e}function bc(n){return typeof n=="string"&&n.startsWith(Cd)}let Fi=null,aa=[];const Ir=new Map;function Ql(n,e){const t=Ir.get(n);t&&URL.revokeObjectURL(t);const i=URL.createObjectURL(e);return Ir.set(n,i),i}function wy(){const n=[];for(const e of aa){if(e.type==="audio")continue;const t=Ir.get(e.key);t&&n.push({type:e.type,name:e.name,src:t,key:e.key,meta:e.meta})}return n}function Ay(){typeof window<"u"&&(window.RPGATLAS_LIBRARY_ASSETS=wy())}function Ry(){return aa.slice()}function Ec(n){const e=Ir.get(n);if(e)return e;if(typeof window<"u"){const t=window.RPGATLAS_ASSETS;if(Array.isArray(t)){const i=t.find(r=>r&&Ty(r.type,r.name)===n);if(i&&i.src)return i.src}}return null}function Tb(n){return bc(n)?Ec(n):n}async function Cy(n){const e=Ir.get(n);if(e)return e;if(!Fi)return null;const t=await Fi.get(n);return t?Ql(n,t):null}async function wb(n){Fi=n,aa=[];for(const e of Ir.values())URL.revokeObjectURL(e);if(Ir.clear(),Fi)try{aa=await Fi.list();const e=aa.filter(t=>t.type!=="audio");if(Fi.getAllBlobs){const t=await Fi.getAllBlobs();for(const i of e){const r=t.get(i.key);r?Ql(i.key,r):console.warn("[library] blob unavailable for "+i.key)}}else{let i=0;const r=async()=>{for(;;){const a=e[i++];if(!a)return;try{const s=await Fi.get(a.key);s&&Ql(a.key,s)}catch(s){console.warn("[library] blob unavailable for "+a.key,s)}}};await Promise.all(Array.from({length:Math.min(16,e.length)},r))}}catch(e){console.warn("[library] unavailable — shipped assets only",e),Fi=null,aa=[]}Ay()}function Pd(n,e){const t=Array.isArray(n)?n:[];return!e||!e.key||t.some(i=>i&&i.key===e.key)?t:[...t,e]}function Py(n,e){const t=new Map;for(const o of e||[])o&&bc(o.key)&&t.set(o.key,{vol:o.vol==null?1:Math.max(0,Math.min(1,o.vol)),...o.pitch!=null?{pitch:o.pitch}:{},...o.pan!=null?{pan:o.pan}:{}});const i=new Map(n.map(o=>[o.key,o.vol])),r=[],a=[],s=[];for(const[o,l]of t)i.has(o)?i.get(o)!==l.vol&&a.push({key:o,vol:l.vol}):r.push({key:o,...l});for(const o of i.keys())t.has(o)||s.push(o);return{start:r,stop:s,retune:a}}function Ab(n,e,t=12){const i=Math.max(-1,Math.min(1,n/8)),r=Math.sqrt(n*n+e*e),a=r<=1?1:Math.max(0,1-(r-1)/(t-1));return{pan:i,vol:a}}function Iy(n){const e=Ry().find(t=>t.key===n);if(e&&e.kind)return e.kind;if(typeof window<"u"){const t=window.RPGATLAS_ASSETS;if(Array.isArray(t)){const i=t.find(r=>r&&r.type==="audio"&&"asset:audio/"+r.name===n);if(i&&i.kind)return i.kind}}return"se"}async function io(n){return Ec(n)||await Cy(n)}const Wu=[];let $o=!1;function Id(n){n.play().catch(()=>{if(Wu.push(n),!$o&&typeof document<"u"){$o=!0;const e=()=>{$o=!1;for(const t of Wu.splice(0))t.isConnected!==!1&&!t.ended&&t.dataset.dead!=="1"&&t.play().catch(()=>{})};document.addEventListener("pointerdown",e,{once:!0}),document.addEventListener("keydown",e,{once:!0})}})}function Ld(n,e){if(e==null)return;const t=Math.max(.1,Math.min(4,Number(e)||1));try{n.preservesPitch=!1}catch{}n.playbackRate=t}function Tc(n,e,t,i,r,a,s={}){const o=new Audio(t);o.loop=r,Ld(o,s.pitch);const l=n.createMediaElementSource(o),c=n.createGain();c.gain.value=a,l.connect(c);let u=c,d;return s.pan&&n.createStereoPanner&&(d=n.createStereoPanner(),d.pan.value=Math.max(-1,Math.min(1,s.pan)),u.connect(d),u=d),u.connect(e),Id(o),{key:i,el:o,gain:c,pan:d}}function nr(n,e,t,i,r){const a=n.currentTime,s=Math.max(.01,i/1e3);if(e.gain.gain.cancelScheduledValues(a),e.gain.gain.setValueAtTime(e.gain.gain.value,a),e.gain.gain.linearRampToValueAtTime(t,a+s),r){const o=e.el;o.dataset.dead="1",setTimeout(()=>{o.pause(),o.src=""},i+60)}}let Jt=null;const ia=new Map;let _r=null;const pr=new Map,Ly=32,Dd=800;function Xu(n,e){const t=()=>{try{n.currentTime=Math.max(0,e)}catch{}};n.readyState>=1?t():n.addEventListener("loadedmetadata",t,{once:!0})}async function Dy(n,e={}){const t=e.vol==null?1:Math.max(0,Math.min(1,e.vol));if(Jt&&Jt.key===n){const{actx:o}=_n.getBuses();nr(o,Jt,t,250,!1),Ld(Jt.el,e.pitch),e.pan!=null&&Jt.pan&&(Jt.pan.pan.value=Math.max(-1,Math.min(1,e.pan))),e.seek!=null&&Xu(Jt.el,e.seek);return}const i=await io(n);if(!i){console.warn("[audio] missing BGM asset "+n);return}const r=e.fadeMs==null?Dd:Math.max(0,e.fadeMs),{actx:a,bgm:s}=_n.getBuses();Jt&&nr(a,Jt,0,r,!0),Jt=Tc(a,s,i,n,!0,r?0:t,e),e.seek!=null&&Xu(Jt.el,e.seek),r&&nr(a,Jt,t,r,!1)}function Ny(){if(!Jt)return null;let n=0;try{n=Jt.el.currentTime||0}catch{}return{key:Jt.key,pos:n}}function Uy(n={}){if(!Jt)return;const e=n.fadeMs==null?Dd:Math.max(0,n.fadeMs),{actx:t}=_n.getBuses();nr(t,Jt,0,e,!0),Jt=null}async function wc(n,e={}){const t=e.fadeMs==null?500:Math.max(0,e.fadeMs),i=Array.from(ia.values(),c=>({key:c.key,vol:c.vol})),{start:r,stop:a,retune:s}=Py(i,n||[]);if(!r.length&&!a.length&&!s.length)return;const{actx:o,bgs:l}=_n.getBuses();for(const c of a){const u=ia.get(c);ia.delete(c),nr(o,u,0,t,!0)}for(const{key:c,vol:u}of s){const d=ia.get(c);d.vol=u,nr(o,d,u,t,!1)}for(const{key:c,vol:u,pitch:d,pan:f}of r){const h=await io(c);if(!h){console.warn("[audio] missing ambience asset "+c);continue}const v=Tc(o,l,h,c,!0,0,{pitch:d,pan:f});v.vol=u,ia.set(c,v),nr(o,v,u,t,!1)}}async function Nd(n,e={}){const t=await io(n);if(!t)return;const{actx:i,me:r,bgm:a}=_n.getBuses();_r&&nr(i,_r,0,120,!0);const s=e.interrupt&&Jt&&!Jt.el.paused?Jt:null;s&&s.el.pause();const o=!s,l=a.gain.value;if(o){const u=i.currentTime;a.gain.cancelScheduledValues(u),a.gain.setValueAtTime(a.gain.value,u),a.gain.linearRampToValueAtTime(l*.2,u+.25)}const c=Tc(i,r,t,n,!1,e.vol==null?1:Math.max(0,Math.min(1,e.vol)),e);_r=c,c.el.onended=()=>{if(_r===c&&(_r=null),s){s===Jt&&s.el.dataset.dead!=="1"&&Id(s.el);return}const u=i.currentTime;a.gain.cancelScheduledValues(u),a.gain.setValueAtTime(a.gain.value,u),a.gain.linearRampToValueAtTime(l,u+.4)}}async function Fy(n){const e=pr.get(n);if(e)return pr.delete(n),pr.set(n,e),e;const t=await io(n);if(!t)return null;const{actx:i}=_n.getBuses();try{const r=await i.decodeAudioData(await(await fetch(t)).arrayBuffer());return pr.set(n,r),pr.size>Ly&&pr.delete(pr.keys().next().value),r}catch(r){return console.warn("[audio] could not decode "+n,r),null}}const Ks=new Set;async function Oy(n,e={}){if(Iy(n)==="me")return Nd(n);const t=await Fy(n);if(!t)return;const{actx:i,se:r}=_n.getBuses(),a=i.createBufferSource();a.buffer=t,e.rate!=null&&e.rate!==1&&(a.playbackRate.value=Math.max(.1,Math.min(4,Number(e.rate)||1)));let s=a;if(e.pan){const o=i.createStereoPanner();o.pan.value=Math.max(-1,Math.min(1,e.pan)),s.connect(o),s=o}if(e.vol!=null&&e.vol!==1){const o=i.createGain();o.gain.value=Math.max(0,Math.min(1,e.vol)),s.connect(o),s=o}s.connect(r),Ks.add(a),a.onended=()=>Ks.delete(a),a.start()}function By(){for(const n of Ks)try{n.stop()}catch{}Ks.clear()}function ky(){return{bgmKey:Jt?Jt.key:null,meKey:_r?_r.key:null,ambience:Array.from(ia.values(),n=>({key:n.key,vol:n.vol}))}}typeof window<"u"&&(window.AtlasAudioDeck={playBgm:Dy,stopBgm:Uy,bgmPosition:Ny,setAmbience:wc,playMe:Nd,playSound:Oy,stopSe:By,deckState:ky});const qu=1,Cs=2;function zy(n,e,t){if(!n||!n.length)return null;const i=n.filter(a=>a&&(a.kind==="collision"||a.kind==="nav")&&a.shape);if(!i.length)return null;const r=new Int8Array(e*t);for(const a of i){const s=a.kind==="collision"?Cs:qu,o=Vs(a.shape),l=Math.max(0,Math.floor(o.x1)),c=Math.max(0,Math.floor(o.y1)),u=Math.min(e-1,Math.ceil(o.x2)),d=Math.min(t-1,Math.ceil(o.y2));for(let f=c;f<=d;f++)for(let h=l;h<=u;h++){if(!kf(a.shape,h,f))continue;const v=f*e+h;s===Cs?r[v]=Cs:r[v]!==Cs&&(r[v]=qu)}}return r}const an=et.zone;function Vy(){return{map:null,hasZones:!1,passGrid:null,inside:new Set,weatherApplied:null,weatherBaseline:null,soundActive:!1}}function Gy(){const n=window.Atlas;if(!n||typeof n.weather!="function")return null;const e=n.state||{};return{kind:e.weather||"none",power:e.weatherPower==null?5:e.weatherPower}}function Yu(n,e){const t=window.Atlas;t&&typeof t.weather=="function"&&t.weather(n,e)}function Hy(n){Object.assign(an,Vy()),an.map=n;const e=n&&n.zones;!e||!e.length||(an.hasZones=!0,an.passGrid=zy(e,n.width,n.height),an.weatherBaseline=Gy())}function Wy(n,e){const t=an.passGrid;if(!t)return 0;const i=an.map;return!i||n<0||e<0||n>=i.width||e>=i.height?0:t[e*i.width+n]}function Xy(){return an.hasZones}function Rb(n,e,t,i){if(!an.hasZones||!n.zones)return i;const r=$a(n.zones,e,t);for(const a of r)if(a.kind==="encounter"&&a.encounter&&Array.isArray(a.encounter.troops)&&a.encounter.troops.length)return a.encounter.troops;return i}function qy(n,e,t){const i=Pd(Array.isArray(n.ambience)?n.ambience:[],G.bgs).slice();let r=!1;if(n.zones){const a=new Map;for(const s of n.zones){if(s.kind!=="sound"||!s.sound||!s.sound.key||Wp(s.shape,e,t)>0)continue;const l=s.sound.vol==null?1:s.sound.vol,c=a.get(s.sound.key);(c==null||l>c)&&a.set(s.sound.key,l),r=!0}for(const[s,o]of a)i.push({key:s,vol:o})}(r||an.soundActive)&&(wc(i),an.soundActive=r)}function Yy(n,e,t){if(an.weatherBaseline==null)return;let i=null;if(n.zones){for(const r of $a(n.zones,e,t))if(r.kind==="weather"&&r.weather&&r.weather.kind){i={kind:r.weather.kind,power:r.weather.power==null?5:r.weather.power};break}}i?(!an.weatherApplied||an.weatherApplied.kind!==i.kind||an.weatherApplied.power!==i.power)&&(Yu(i.kind,i.power),an.weatherApplied=i):an.weatherApplied&&(Yu(an.weatherBaseline.kind,an.weatherBaseline.power),an.weatherApplied=null)}function Cb(n,e,t){if(!an.hasZones||!n.zones)return null;const i=$a(n.zones,e,t),r=new Set(i.map(s=>s.id));let a=null;for(const s of i)if(s.kind==="transfer"&&s.transfer&&!an.inside.has(s.id)){const o=s.transfer;a={mapId:o.mapId,x:o.x,y:o.y,dir:o.dir};break}return an.inside=r,qy(n,e,t),Yy(n,e,t),a}let Va={flagById:new Map,terrainById:new Map},ha=0,jl=!1;function ni(n){const e=A.map;return e&&e.loop&&e.loop.h?Rf(n,e.width):n}function ii(n){const e=A.map;return e&&e.loop&&e.loop.v?Rf(n,e.height):n}function Ky(){Va={flagById:new Map,terrainById:new Map},ha=0,jl=!1;const n=A.proj,e=A.map;if(!n||!e)return;const t=bt.byId(n.tilesets||[],e.tilesetId||0);Va=pp(t,n.autotiles,lt.tiles);const i=e.layers,r=mp([i.ground,i.decor,i.decor2,i.over],Va);ha=r.presentFlags,jl=r.terrainPresent}function Ud(){const n=A.map.layers;return[n.over,n.decor2,n.decor,n.ground]}function ro(n,e){const t=A.map;return n=ni(n),e=ii(e),!t||n<0||e<0||n>=t.width||e>=t.height?0:gp(Ud(),e*t.width+n,Va)}function Pb(n,e){return(ha&rr.BUSH)!==0&&(ro(n,e)&rr.BUSH)!==0}function Fd(n,e){return(ha&rr.LADDER)!==0&&(ro(n,e)&rr.LADDER)!==0}function Ib(n,e){return(ha&rr.COUNTER)!==0&&(ro(n,e)&rr.COUNTER)!==0}function Lb(n,e){return(ha&rr.DAMAGE)!==0&&(ro(n,e)&rr.DAMAGE)!==0}function Zy(n,e){if(!jl)return 0;const t=A.map;return n=ni(n),e=ii(e),!t||n<0||e<0||n>=t.width||e>=t.height?0:vp(Ud(),e*t.width+n,Va)}const Xa=[0,0,0,0],On=et.pictures,Qn=et.scroll,di=(n,e,t)=>n<e?e:n>t?t:n,st=n=>typeof n=="number"?n:Number(n)||0,ec=n=>n*n*(3-2*n),tc=(n,e)=>n[0]===e[0]&&n[1]===e[1]&&n[2]===e[2]&&n[3]===e[3];function Od(n){return n?bc(n)?Ec(n):n:null}function Bd(n){const e=Od(n.name);if(!e||typeof Image>"u"){n.img=null;return}const t=new Image;t.onload=()=>{On.get(n.id)===n&&(n.img=t)},t.onerror=()=>{},t.src=e}function Db(n){const e=st(n.id)||1,t={id:e,name:String(n.name||""),img:null,origin:st(n.origin),x:st(n.x),y:st(n.y),sx:(n.scaleX==null?100:st(n.scaleX))/100,sy:(n.scaleY==null?100:st(n.scaleY))/100,opacity:n.opacity==null?255:di(st(n.opacity),0,255),blend:st(n.blend),angle:0,angVel:0,tone:[...Xa],move:null,toneTween:null};On.set(e,t),Bd(t)}function Nb(n){const e=On.get(st(n.id));if(!e)return;const t={x:st(n.x),y:st(n.y),sx:(n.scaleX==null?e.sx*100:st(n.scaleX))/100,sy:(n.scaleY==null?e.sy*100:st(n.scaleY))/100,opacity:n.opacity==null?e.opacity:di(st(n.opacity),0,255)},i=Math.max(0,Math.floor(st(n.frames))),r=n.origin==null?e.origin:st(n.origin),a=n.blend==null?e.blend:st(n.blend);if(!i){e.x=t.x,e.y=t.y,e.sx=t.sx,e.sy=t.sy,e.opacity=t.opacity,e.origin=r,e.blend=a,e.move=null;return}e.origin=r,e.blend=a,e.move={from:{x:e.x,y:e.y,sx:e.sx,sy:e.sy,opacity:e.opacity},to:t,left:i,total:i,origin:r,blend:a}}function Ub(n){const e=On.get(st(n.id));e&&(e.angVel=st(n.speed))}function Fb(n){const e=On.get(st(n.id));if(!e)return;const t=Zs(n.tone),i=Math.max(0,Math.floor(st(n.frames)));if(!i){e.tone=t,e.toneTween=null;return}e.toneTween={from:[...e.tone],to:t,left:i,total:i}}function Ob(n){On.delete(st(n.id))}function Bb(n){const e=On.get(st(n));return!!e&&(!!e.move||!!e.toneTween)}function Zs(n){const e=Array.isArray(n)?n:[0,0,0,0];return[di(st(e[0]),-255,255),di(st(e[1]),-255,255),di(st(e[2]),-255,255),di(st(e[3]),0,255)]}function kb(n){const e=Zs(n.tone),t=Math.max(0,Math.floor(st(n.frames)));if(!t){et.tint=e,et.tintTween=null;return}et.tintTween={from:[...et.tint],to:e,left:t,total:t}}function zb(){return!!et.tintTween}function Vb(n,e){et.timer={running:!0,frames:Math.max(0,Math.round(n*60)),common:st(e)}}function Gb(){et.timer.running=!1}function Hb(){const n=et.timer;return!n.running||n.frames<=0?0:(n.frames--,n.frames<=0?(n.running=!1,n.common||0):0)}const $y={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};function Wb(n){const[e,t]=$y[String(n.dir)]||[0,0],i=Math.max(0,st(n.distance)),r=di(st(n.speed)||4,1,6),a=Math.max(1,Math.round(i*256/Math.pow(2,r))),s={x:Qn.x+e*i,y:Qn.y+t*i};et.scrollTween={from:{x:Qn.x,y:Qn.y},to:s,left:a,total:a}}function Xb(){return!!et.scrollTween}function Jy(){const n=lt.TILE;return{x:Qn.x*n,y:Qn.y*n}}function Qy(){Qn.x=Qn.y=0,et.scrollTween=null}const jy=64,eM={1:"!",2:"?",3:"♪",4:"♥",5:"✹",6:"✧",7:"≈",8:"…",9:"☼",10:"z"};function qb(n,e){n&&(n.balloon={id:di(st(e)||1,1,15),start:A.globalT,dur:jy})}async function Yb(n,e,t,i){if(typeof document>"u"||!A.uiLayer)return;const r=Ji("div","scrolltextwin"),a=Ji("div","scrolltext-inner");a.textContent=String(n||""),r.appendChild(a);const s={fast:!1,done:!1},o={el:r,onKey(l){l==="ok"?s.fast=!0:l==="cancel"&&(s.done=!0)}};A.uiLayer.appendChild(r),ma(o);try{const l=A.SCREEN_H||624,c=a.offsetHeight||0;let u=l;const d=-c-8,f=di(st(e)||2,1,8);for(;u>d&&!s.done;){const h=f*(s.fast&&!t?3:1);t||(s.fast=!1),u-=h,a.style.transform="translateY("+Math.round(u)+"px)",await i()}}finally{Lr(o)}}function Ku(n,e){n.left--;const t=ec((n.total-n.left)/n.total),i={};for(const r of Object.keys(n.from))i[r]=n.from[r]+(n.to[r]-n.from[r])*t;return e(i),n.left<=0}function Kb(){for(const n of On.values())if(n.angVel&&(n.angle=(n.angle+n.angVel)%360),n.move&&Ku(n.move,t=>{n.x=t.x,n.y=t.y,n.sx=t.sx,n.sy=t.sy,n.opacity=t.opacity})&&(n.origin=n.move.origin,n.blend=n.move.blend,n.move=null),n.toneTween){const e=n.toneTween;e.left--;const t=ec((e.total-e.left)/e.total);n.tone=e.from.map((i,r)=>Math.round(i+(e.to[r]-i)*t)),e.left<=0&&(n.tone=e.to,n.toneTween=null)}if(et.tintTween){const n=et.tintTween;n.left--;const e=ec((n.total-n.left)/n.total);et.tint=n.from.map((t,i)=>Math.round(t+(n.to[i]-t)*e)),n.left<=0&&(et.tint=n.to,et.tintTween=null)}if(et.scrollTween){const n=et.scrollTween;Ku(n,t=>{Qn.x=t.x,Qn.y=t.y})&&(Qn.x=n.to.x,Qn.y=n.to.y,et.scrollTween=null)}}const tM=["source-over","lighter","multiply","screen"];function Jo(n){return 255+Math.min(0,n)}function Qo(n){return Math.max(0,n)}function kd(n,e,t,i){const[r,a,s,o]=e;n.save(),n.globalCompositeOperation="multiply",n.fillStyle="rgb("+Jo(r)+","+Jo(a)+","+Jo(s)+")",n.fillRect(0,0,t,i),(r>0||a>0||s>0)&&(n.globalCompositeOperation="lighter",n.fillStyle="rgb("+Qo(r)+","+Qo(a)+","+Qo(s)+")",n.fillRect(0,0,t,i)),o>0&&(n.globalCompositeOperation="source-over",n.globalAlpha=Math.min(1,o/255)*.5,n.fillStyle="#808080",n.fillRect(0,0,t,i)),n.restore()}function nM(n){const e=n.img;if(!e||typeof document>"u")return null;const t=n.tone.join(",")+"@"+(e.naturalWidth||0)+"x"+(e.naturalHeight||0);if(n._tc&&n._tcSig===t)return n._tc;const i=e.naturalWidth||e.width,r=e.naturalHeight||e.height,a=document.createElement("canvas");a.width=i,a.height=r;const s=a.getContext("2d");return s?(s.drawImage(e,0,0),kd(s,n.tone,i,r),s.globalCompositeOperation="destination-in",s.drawImage(e,0,0),s.globalCompositeOperation="source-over",n._tc=a,n._tcSig=t,a):null}function iM(n){const e=[...On.keys()].sort((t,i)=>t-i);for(const t of e){const i=On.get(t);if(!i.img||i.opacity<=0)continue;const r=i.img.naturalWidth||i.img.width,a=i.img.naturalHeight||i.img.height,o=!tc(i.tone,Xa)&&nM(i)||i.img;tc(i.tone,Xa)&&i._tc&&(i._tc=null,i._tcSig=void 0),n.save(),n.globalAlpha=di(i.opacity/255,0,1),n.globalCompositeOperation=tM[i.blend]||"source-over",n.translate(i.x,i.y),i.angle&&n.rotate(i.angle*Math.PI/180),n.scale(i.sx,i.sy),i.origin===1?n.drawImage(o,-r/2,-a/2):n.drawImage(o,0,0),n.restore()}}function Zu(n,e,t,i,r){const a=e&&e.balloon;if(!a)return;const s=A.globalT-a.start;if(s<0||s>=a.dur){e.balloon=null;return}const o=eM[a.id]||"!",l=Math.min(1,s/6),c=Math.sin(s*.25)*2,u=Math.round((e.rx+.5)*r-t),d=Math.round(e.ry*r-i-10-c-(1-l)*6),f=22,h=20;n.save(),n.globalAlpha=l,n.fillStyle="#ffffff",n.strokeStyle="#333333",n.lineWidth=1.5,n.beginPath();const v=u-f/2,x=d-h;n.moveTo(v+5,x),n.arcTo(v+f,x,v+f,x+h,6),n.arcTo(v+f,x+h,v,x+h,6),n.lineTo(u+3,x+h),n.lineTo(u,x+h+5),n.lineTo(u-3,x+h),n.arcTo(v,x+h,v,x,6),n.arcTo(v,x,v+f,x,6),n.closePath(),n.fill(),n.stroke(),n.fillStyle="#222222",n.font="bold 14px 'Segoe UI', system-ui, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(o,u,x+h/2),n.restore()}function rM(n,e){if(A.externalTimerHud)return;const t=et.timer;if(!t.running&&t.frames<=0)return;const i=Math.ceil(t.frames/60),r=Math.floor(i/60),a=i%60,s=r+":"+(a<10?"0"+a:a);n.save(),n.font="bold 22px 'Segoe UI', system-ui, sans-serif",n.textAlign="center",n.textBaseline="middle";const o=84,l=30,c=e/2-o/2,u=8;n.globalAlpha=.8,n.fillStyle="#101018",n.fillRect(c,u,o,l),n.globalAlpha=1,n.strokeStyle="#ffd86a",n.lineWidth=1.5,n.strokeRect(c,u,o,l),n.fillStyle="#ffe8a8",n.fillText(s,e/2,u+l/2+1),n.restore()}function Zb(n,e,t,i){On.size&&iM(n),tc(et.tint,Xa)||kd(n,et.tint,A.SCREEN_W,A.SCREEN_H),Zu(n,G.player,e,t,i);for(const r of A.evRTs||[])r&&r.balloon&&!r.erased&&Zu(n,r,e,t,i);rM(n,A.SCREEN_W)}function aM(){On.clear(),et.tint=[...Xa],et.tintTween=null,et.timer={running:!1,frames:0,common:0},Qy()}function $b(){return{pictures:[...On.values()].map(n=>({id:n.id,name:n.name,origin:n.origin,x:n.x,y:n.y,sx:n.sx,sy:n.sy,opacity:n.opacity,blend:n.blend,angle:n.angle,angVel:n.angVel,tone:[...n.tone]})),tint:[...et.tint],timer:{running:et.timer.running,frames:et.timer.frames,common:et.timer.common}}}function Jb(n){if(aM(),!!n){for(const e of n.pictures||[]){const t={id:st(e.id)||1,name:String(e.name||""),img:null,origin:st(e.origin),x:st(e.x),y:st(e.y),sx:e.sx==null?1:st(e.sx),sy:e.sy==null?1:st(e.sy),opacity:e.opacity==null?255:di(st(e.opacity),0,255),blend:st(e.blend),angle:st(e.angle),angVel:st(e.angVel),tone:Zs(e.tone),move:null,toneTween:null};On.set(t.id,t),Bd(t)}Array.isArray(n.tint)&&(et.tint=Zs(n.tint)),n.timer&&(et.timer={running:!!n.timer.running,frames:Math.max(0,st(n.timer.frames)),common:st(n.timer.common)})}}const nt=lt.TILE,$u=new URLSearchParams(location.search).get("hd2d");function sM(n){if(!n)return!1;const e=n.hd2d;return e&&Object.prototype.hasOwnProperty.call(e,"enabled")?e.enabled===!0:e&&(e.lights||e.tilt!=null||e.ambient!=null)?!0:!!(n.lights&&n.lights.length>0)}function oM(){return $u==="1"?!0:$u==="0"?!1:sM(A.map)}function Tr(n,e,t){return A.map.layers[n][t*A.map.width+e]}function ao(n,e){if(n=ni(n),e=ii(e),n<0||e<0||n>=A.map.width||e>=A.map.height)return!1;if(Xy()){const s=Wy(n,e);if(s===1)return!0;if(s===2)return!1}const t=A.map.passOv?A.map.passOv[e*A.map.width+n]:0;if(t===1)return!0;if(t===2||t===3)return!1;const i=hi(Tr("decor2",n,e));if(i!==0)return jo(i);const r=hi(Tr("decor",n,e));if(r!==0)return jo(r);const a=hi(Tr("ground",n,e));return a===0?!1:jo(a)}function jo(n){return uc(n)?ap(A.proj&&A.proj.autotiles,n):lt.tiles[n]?lt.tiles[n].pass:!1}function lM(n){const e=((Number(n)||0)%24+24)%24;return e>=5&&e<10?"morning":e>=10&&e<17?"day":e>=17&&e<21?"evening":"night"}function cM(n,e){const t=e.cond;if(t.switchId&&!G.switches[t.switchId]||t.timeBand&&lM(G.timeOfDay)!==t.timeBand||t.varId&&!If(G.vars[t.varId]||0,t.varVal,t.cmp||">=")||t.selfSw&&!G.selfSw[G.mapId+":"+n+":"+t.selfSw]||t.questId&&li.status(t.questId)!==(t.questStatus||"active"))return!1;if(t.objectiveQuestId){const i=Uf(t.objectiveQuestId,Number(t.objectiveIndex)||0);if((t.objectiveStatus||"completed")==="completed"?!i:i)return!1}return!0}function uM(n){if(!/^light\b/i.test(n||""))return null;const e={color:"#ffcc88",radius:180};for(const t of String(n).slice(5).trim().split(/\s+/))/^#[0-9a-fA-F]{6}$/.test(t)?e.color=t:/^\d+$/.test(t)&&(e.radius=Number(t));return e}function fM(n){const e={ev:n,x:n.x,y:n.y,rx:n.x,ry:n.y,prx:n.x,pry:n.y,dir:0,frame:1,animT:0,moving:!1,tx:0,ty:0,page:null,pageIndex:-1,erased:!1,locked:!1,moveT:30+Pf(90),route:null,speed:.05,charsetIdx:-1,kind:"",combat:null,light:uM(n.name)};return zd(e),e}function zd(n){let e=-1;for(let t=n.ev.pages.length-1;t>=0;t--)if(cM(n.ev.id,n.ev.pages[t])){e=t;break}e!==n.pageIndex&&(n.pageIndex=e,n.page=e>=0?n.ev.pages[e]:null,n.page?(n.dir=n.page.dir||0,n.charsetIdx=n.page.charset?lt.charsetIndex(n.page.charset):-1,n.kind=n.charsetIdx>=0?lt.charsets[n.charsetIdx].kind:""):(n.charsetIdx=-1,n.kind=""),SM(n))}function Ac(){A.evRTs.forEach(n=>{n.erased||zd(n)})}Ei.refreshAllPages=Ac;let Ju=null;function dM(){return Ju===A.proj?Promise.resolve():(Ju=A.proj,new Promise(n=>My(A.proj,n)))}async function hM(){await dM(),A.lowerBuf=document.createElement("canvas"),A.lowerBuf.width=A.map.width*nt,A.lowerBuf.height=A.map.height*nt,A.upperBuf=document.createElement("canvas"),A.upperBuf.width=A.lowerBuf.width,A.upperBuf.height=A.lowerBuf.height;const n=A.lowerBuf.getContext("2d"),e=A.upperBuf.getContext("2d");A.map.parallax||(n.fillStyle="#101018",n.fillRect(0,0,A.lowerBuf.width,A.lowerBuf.height));const t=A.map;if(t.layersAdv)cy(n,e,t,lt.drawTile,nt);else{const i=t.layers.ground,r=t.layers.decor,a=t.layers.decor2,s=t.layers.over;for(let o=0;o<t.height;o++)for(let l=0;l<t.width;l++)ra(n,i,t.width,t.height,l,o,l*nt,o*nt,nt,lt.drawTile),ra(n,r,t.width,t.height,l,o,l*nt,o*nt,nt,lt.drawTile),ra(n,a,t.width,t.height,l,o,l*nt,o*nt,nt,lt.drawTile),ra(e,s,t.width,t.height,l,o,l*nt,o*nt,nt,lt.drawTile)}if(A.map.shadows){const i=nt/2;n.fillStyle="rgba(10,10,26,0.35)";for(let r=0;r<A.map.height;r++)for(let a=0;a<A.map.width;a++){const s=A.map.shadows[r*A.map.width+a];s&&(s&1&&n.fillRect(a*nt,r*nt,i,i),s&2&&n.fillRect(a*nt+i,r*nt,i,i),s&4&&n.fillRect(a*nt,r*nt+i,i,i),s&8&&n.fillRect(a*nt+i,r*nt+i,i,i))}}A.hdActive=oM()&&typeof za<"u"&&await za.available(),A.hdActive&&await za.setMap(A.lowerBuf,A.upperBuf,A.map),pM()}const Vd=new Map;function pM(){if(Vd.clear(),A.animCells=null,!up())return;const n=A.map,e=n.layersAdv?n.layersAdv.flatMap(r=>r.type==="tile"?[r.data]:r.type==="group"?[]:[]).concat([n.layers.ground,n.layers.decor,n.layers.decor2,n.layers.over]):[n.layers.ground,n.layers.decor,n.layers.decor2,n.layers.over],t=by(e,n.width,n.height),i=2048;A.animCells=t.length>i?t.slice(0,i):t}function Qb(n){const e=A.animCells;if(!e||!e.length||!A.lowerBuf)return!1;const t=A.lowerBuf.getContext("2d"),r=Ey(e,(a,s)=>Sy(n,a,s,60),Vd,(a,s,o)=>{uy(t,A.map,a,s,o,lt.drawTile,nt,"#101018"),mM(t,a,s)});return r&&A.hdActive&&typeof za<"u"&&za.setMap(A.lowerBuf,A.upperBuf,A.map),r}function mM(n,e,t){const i=A.map.shadows;if(!i)return;const r=i[t*A.map.width+e];if(!r)return;const a=nt/2;n.save(),n.globalCompositeOperation="source-over",n.globalAlpha=1,n.fillStyle="rgba(10,10,26,0.35)",r&1&&n.fillRect(e*nt,t*nt,a,a),r&2&&n.fillRect(e*nt+a,t*nt,a,a),r&4&&n.fillRect(e*nt,t*nt+a,a,a),r&8&&n.fillRect(e*nt+a,t*nt+a,a,a),n.restore()}let ks=null;function gM(n){if(ks=null,!n||!n.key)return;const e=Od(n.key);if(!e||typeof Image>"u")return;const t={cfg:n,img:null},i=new Image;i.onload=()=>{ks===t&&(t.img=i)},i.onerror=()=>{},i.src=e,ks=t}function jb(n,e,t,i,r,a){const s=ks;if(!s||!s.img)return;const o=s.cfg,l=s.img,c=l.width,u=l.height;if(!c||!u)return;const d=o.lock?e:o.loopX?e/2+a*(Number(o.sx)||0)/2:0,f=o.lock?t:o.loopY?t/2+a*(Number(o.sy)||0)/2:0,h=-((d%c+c)%c),v=-((f%u+u)%u);for(let x=v;x<r;x+=u)for(let m=h;m<i;m+=c)n.drawImage(l,Math.round(m),Math.round(x))}async function e1(n){if(A.map=bt.byId(A.proj.maps,n),!A.map){if(A.map=A.proj.maps[0],!A.map)throw new Error("Map "+n+" not found");n=A.map.id}if(G.player){const e=pi(G.player.x|0,0,A.map.width-1),t=pi(G.player.y|0,0,A.map.height-1);(e!==G.player.x||t!==G.player.y)&&UM(e,t,G.player.dir)}G.mapId=n,G.encSteps=0,A.map.hd2d&&A.map.hd2d.timeOfDay!=null&&A.map.hd2d.timeOfDay!==""&&(G.timeOfDay=pi(Number(A.map.hd2d.timeOfDay)||0,0,24)),Er.length=0,Ky(),G.battlebackOverride=null,gM(A.map.parallax),A.evRTs=A.map.events.map(fM),A.parallels.clear(),await hM(),wr.play(A.map.music||"none"),G.bgs&&Array.isArray(A.map.ambience)&&A.map.ambience.length&&(G.bgs=null),wc(Pd(A.map.ambience||[],G.bgs)),fn.fire("mapLoad",A.map),Hy(A.map)}function Gd(n,e,t){return n=ni(n),e=ii(e),A.evRTs.filter(i=>i!==t&&!i.erased&&i.page&&i.x===n&&i.y===e)}function Rc(n,e){return Gd(n,e).find(t=>t.page.priority==="same"&&!t.page.through)}function qa(n,e,t){return e=ni(e),t=ii(t),n.routeThrough||n.page&&n.page.through?!0:!(!ao(e,t)||Rc(e,t)||G.player&&G.player.x===e&&G.player.y===t&&(!n.page||n.page.priority==="same"))}function vM(n,e,t,i){return n&&n.page&&n.page.through||!e||e===n||e.erased||!e.page||e.page.priority!=="same"||e.page.through?!1:e.x===t&&e.y===i?!0:!!(e.moving&&e.tx===t&&e.ty===i)}function _M(n,e,t){return qa(n,e,t)?!A.evRTs.some(i=>vM(n,i,e,t)):!1}function so(n,e){n===G.player&&$d(n.x,n.y,e),n.dirFix||(n.dir=e);const[t,i]=or[e]||[0,0];n.tx=n.x+t,n.ty=n.y+i,n.moving=!0}function Cc(n,e,t,i){const r=t-n,a=i-e;return Math.abs(r)>Math.abs(a)?r>0?2:1:a>0?0:3}const or={0:[0,1],1:[-1,0],2:[1,0],3:[0,-1],4:[-1,1],5:[1,1],6:[-1,-1],7:[1,-1]};function xM(n,e,t,i){const[r,a]=or[t]||[0,0];return r===0||a===0||i(n+r,e)&&i(n,e+a)}const Er=[];function ja(n){const e=n&&n.combat;return e&&e.enabled?e:null}function Hd(n){return bt.byId(A.proj.enemies||[],Number(n&&n.enemyId)||0)}function yM(n,e){return Math.max(1,Number(n&&n.hp)||Number(e&&e.stats&&e.stats.mhp)||1)}function MM(n){return n&&n.ai==="chase"?"chase":"none"}function SM(n){const e=ja(n.page),t=e&&Hd(e);if(!e||!t){n.combat=null;return}n.combat&&n.combat.pageIndex===n.pageIndex&&n.combat.enemyId===t.id||(n.combat={pageIndex:n.pageIndex,enemyId:t.id,hp:yM(e,t),invuln:0,hurtFlash:0,attackCooldown:0,stagger:0,knockback:!1,dead:!1})}function pa(n){return!!(n&&n.page&&n.combat&&!n.combat.dead&&ja(n.page))}function Wd(n,e){return n.x<e.x+e.w&&n.x+n.w>e.x&&n.y<e.y+e.h&&n.y+n.h>e.y}function nc(n){return{x:n.rx+.12,y:n.ry+.1,w:.76,h:.86}}function Xd(n,e,t){return t===6?{x:n-.34,y:e-.34,w:.82,h:.82}:t===7?{x:n+.52,y:e-.34,w:.82,h:.82}:t===4?{x:n-.34,y:e+.52,w:.82,h:.82}:t===5?{x:n+.52,y:e+.52,w:.82,h:.82}:t===3?{x:n+.1,y:e-.48,w:.8,h:.62}:t===1?{x:n-.48,y:e+.14,w:.62,h:.78}:t===2?{x:n+.86,y:e+.14,w:.62,h:.78}:{x:n+.1,y:e+.86,w:.8,h:.62}}function bM(n,e,t){if(!n||!e)return!1;const i=Xd(n.rx,n.ry,t);if(Wd(i,nc(e)))return!0;const[r,a]=or[t]||[0,0];return e.x===n.x+r&&e.y===n.y+a}function EM(n,e){return!n||!e?1/0:Math.abs(n.x-e.x)+Math.abs(n.y-e.y)}function TM(n){return n?n.total-n.framesLeft:999}function qd(n){const e=TM(n);return!!n&&e>=3&&e<=11}function Pc(n,e,t,i){Er.push({text:n,x:e,y:t,color:i||"#ffffff",life:46,total:46})}function t1(){const n=G.player;return!n||n.attack||n.moving?!1:(n.attack={total:18,framesLeft:18,dir:n.dir,hitIds:new Set},n.animT=(n.animT||0)+1,Pn("miss"),!0)}function wM(n){const e=G.party[0],t=e?$n(e,"atk"):10,i=Number(n&&n.stats&&n.stats.def)||0;return Math.max(1,Math.floor(t*1.35-i*.6))}function AM(n,e,t){if(!n||n.moving||t<=0)return;const[i,r]=or[e]||[0,0],a=n.x+i,s=n.y+r;xM(n.x,n.y,e,(o,l)=>qa(n,o,l))&&qa(n,a,s)&&(n.combat.knockback=!0,n.combat.stagger=Math.max(n.combat.stagger||0,14),so(n,e))}function RM(n,e){if(!pa(n))return;n.combat.dead=!0,n.combat.hp=0,Ff(n.combat.enemyId),Pc("DEFEATED",n.rx+.5,n.ry-.1,"#f6e27a"),Pn("crit");const t=e.defeatSelfSwitch;t?(G.selfSw[G.mapId+":"+n.ev.id+":"+t]=!0,Ac()):n.erased=!0}function CM(n){if(!pa(n)||n.combat.invuln>0)return;const e=ja(n.page),t=Hd(e),i=wM(t);n.combat.hp=Math.max(0,n.combat.hp-i),n.combat.invuln=Math.max(1,Number(e.invulnFrames)||0),n.combat.hurtFlash=12,n.combat.stagger=Math.max(n.combat.stagger||0,10),Pc("-"+i,n.rx+.5,n.ry-.15,"#ffd86a"),Pn("hit"),n.combat.hp<=0?RM(n,e):AM(n,G.player.attack.dir,Number(e.knockbackTiles)||0)}function PM(n){const e=G.player,t=ja(n.page),i=Number(t&&t.touchDamage)||0,r=G.party[0];!e||!r||i<=0||(e.hurtInvuln||0)>0||(n.combat.attackCooldown||0)>0||!Wd(nc(e),nc(n))&&EM(e,n)>1||(n.combat.attackCooldown=45,n.dir=Cc(n.x,n.y,e.x,e.y),r.hp=Math.max(0,r.hp-i),e.hurtInvuln=60,Pc("-"+i,e.rx+.5,e.ry-.2,"#ff8a8a"),Pn("hit"),A.shakePower=3,A.shakeSpeed=6,A.shakeTimer=12,A.shakeDuration=12,r.hp<=0&&Ei.requestGameOver())}function n1(){const n=G.player;if(n&&n.hurtInvuln>0&&n.hurtInvuln--,n&&n.attack){if(qd(n.attack))for(const e of A.evRTs)!pa(e)||n.attack.hitIds.has(e.ev.id)||bM(n,e,n.attack.dir)&&(n.attack.hitIds.add(e.ev.id),CM(e));n.attack.framesLeft--,n.attack.framesLeft<=0&&(n.attack=null)}for(const e of A.evRTs)pa(e)&&(e.combat.invuln>0&&e.combat.invuln--,e.combat.hurtFlash>0&&e.combat.hurtFlash--,e.combat.attackCooldown>0&&e.combat.attackCooldown--,e.combat.stagger>0&&e.combat.stagger--,PM(e));for(let e=Er.length-1;e>=0;e--)Er[e].life--,Er[e].life<=0&&Er.splice(e,1)}function IM(n){return!!(n&&n.combat&&n.combat.stagger>0)}function i1(n){const e=G.player;if(!pa(n)||!e||!n.page)return-1;const t=ja(n.page);if(MM(t)!=="chase"||IM(n)||n.locked||A.blockingRun)return-1;const i=e.x-n.x,r=e.y-n.y,a=Math.abs(i)+Math.abs(r);if(a<=1||a>5)return-1;const s=i>0?2:i<0?1:-1,o=r>0?0:r<0?3:-1,l=Math.abs(i)>=Math.abs(r)?[s,o]:[o,s];for(const c of l){if(c<0)continue;const[u,d]=or[c];if(_M(n,n.x+u,n.y+d)&&dy(n,n.x+u,n.y+d))return c}return-1}function LM(n,e,t){const i=e.x*nt,r=e.y*nt,a=e.w*nt,s=e.h*nt;if(n.save(),n.globalAlpha=.85,n.strokeStyle="#e8f6ff",n.lineWidth=5,n.lineCap="round",n.beginPath(),t>=4){const o=t===4||t===7;n.moveTo(o?i:i+a,r+s),n.quadraticCurveTo(i+a/2,r-s*.1,o?i+a:i,r)}else t===3?n.arc(i+a/2,r+s,a*.55,Math.PI*1.12,Math.PI*1.88):t===0?n.arc(i+a/2,r,a*.55,Math.PI*.12,Math.PI*.88):t===1?n.arc(i+a,r+s/2,s*.55,Math.PI*.62,Math.PI*1.38):n.arc(i,r+s/2,s*.55,Math.PI*-.38,Math.PI*.38);n.stroke(),n.restore()}function r1(n,e,t,i,r,a,s,o){n.save(),n.translate(Math.round(i),Math.round(r)),n.scale(A.cameraZoom,A.cameraZoom),n.translate(-e,-t);const l=G.player;l&&l.attack&&qd(l.attack)&&LM(n,Xd(s,o,l.attack.dir),l.attack.dir);for(const c of A.evRTs){if(!pa(c)||c.combat.hurtFlash<=0)continue;const u=(c.prx==null?c.rx:c.prx+(c.rx-c.prx)*a)*nt,d=(c.pry==null?c.ry:c.pry+(c.ry-c.pry)*a)*nt;n.fillStyle="rgba(255,255,255,0.36)",n.fillRect(u+6,d-6,nt-12,nt)}n.font="700 14px "+(A.proj.system.fontMenu||"sans-serif"),n.textAlign="center",n.textBaseline="middle";for(const c of Er){const u=c.life/c.total;n.globalAlpha=pi(u*1.4,0,1),n.fillStyle="rgba(0,0,0,0.75)",n.fillText(c.text,c.x*nt+1,(c.y-(1-u)*.55)*nt+1),n.fillStyle=c.color,n.fillText(c.text,c.x*nt,(c.y-(1-u)*.55)*nt)}n.restore(),n.globalAlpha=1}function DM(n,e){if(!n.moving)return!1;const t=Math.sign(n.tx-n.rx),i=Math.sign(n.ty-n.ry);return n.rx+=t*e,n.ry+=i*e,t!==0&&Math.sign(n.tx-n.rx)!==t||i!==0&&Math.sign(n.ty-n.ry)!==i||t===0&&i===0?(n.rx=n.tx,n.ry=n.ty,n.x=n.tx,n.y=n.ty,n.moving=!1,Yd(n),Fd(n.x,n.y)&&(n.dir=3),!0):(n.animT++,!1)}function Yd(n){const e=A.map;if(!e||!e.loop)return;const t=ni(n.x),i=ii(n.y);if(t!==n.x){const r=t-n.x;n.x=t,n.tx+=r,n.rx+=r,n.prx!=null&&(n.prx+=r)}if(i!==n.y){const r=i-n.y;n.y=i,n.ty+=r,n.ry+=r,n.pry!=null&&(n.pry+=r)}}function a1(n){const e=lt.charsets?.[n.charsetIdx]?.meta?.animation;if(e){if(n.moving&&n.walkAnim!==!1)return Math.floor((n.animT||0)/6)%e.walkFrames;const a=n.pose||(n.locked?"interact":e.defaultPose);return a&&e[a]!=null?e[a]:A.globalT%175<7?e.blink:e.idle}if(n.walkAnim===!1&&!n.stepAnim||!n.moving&&n.kind!=="object"&&!n.stepAnim)return 1;const t=[0,1,2,1],i=n.kind==="object"?24:8,r=n.stepAnim&&!n.moving?A.globalT:n.animT||A.globalT;return t[Math.floor(r/i)%4]}function s1(n,e,t,i){n.route={steps:e,idx:0,wait:0,onDone:t,repeat:!!(i&&i.repeat),skippable:!i||i.skippable!==!1,gap:i&&Number(i.gap)||0,touch:!!(i&&i.touch),blocked:0}}const NM={canStep(n,e,t){const i=(s,o)=>n===G.player?kM(s,o):qa(n,s,o);if(!i(e,t))return!1;const r=e-n.x,a=t-n.y;return!(r!==0&&a!==0&&!(i(e,n.y)&&i(n.x,t)))},startMove:so,startJump(n,e,t){const i=Math.max(Math.abs(e),Math.abs(t));if(i===0){ju(n,n.dir,0);return}const r=e===0?t>0?0:3:t===0?e>0?2:1:e<0?t>0?4:6:t>0?5:7;ju(n,r,i)},playerTile:()=>G.player?{x:G.player.x,y:G.player.y}:null,rnd:Pf,playSe:n=>{n&&_n.play(n)},setSwitch:(n,e)=>{n>0&&(G.switches[n]=e),Ac()},setGraphic(n,e){n.charsetIdx=e?lt.charsetIndex(e):-1,n.kind=n.charsetIdx>=0?lt.charsets[n.charsetIdx].kind:""}};function o1(n){!n.route||n.moving||n.jumping||my(n,NM)}function l1(n){const e=Number(n)||0;return e&&A.evRTs.find(t=>t.ev&&t.ev.id===e&&!t.erased)||null}function UM(n,e,t){G.player={x:n,y:e,rx:n,ry:e,prx:n,pry:e,tx:n,ty:e,dir:t??0,moving:!1,animT:0,frame:1,route:null,kind:"human",charsetIdx:0,page:null,attack:null,hurtInvuln:0},oo()}function oo(){if(G.vehicle){const e=lo(G.vehicle),t=e&&e.charset?lt.charsetIndex(e.charset):-1;if(t>=0){G.player.charsetIdx=t,G.player.kind=lt.charsets[t].kind;return}}G.player.kind="human";const n=G.party[0];n&&(G.player.charsetIdx=Math.max(0,lt.charsetIndex(n.charset)))}function FM(n,e){const t=A.map;return n=ni(n),e=ii(e),!t||!t.regions||n<0||e<0||n>=t.width||e>=t.height?0:t.regions[e*t.width+n]||0}function c1(n,e,t){if(t==="region")return FM(n,e);if(t==="eventId"){const i=Gd(n,e).find(r=>r&&r.ev);return i?i.ev.id:0}return t==="tileId"?(n=ni(n),e=ii(e),!A.map||n<0||e<0||n>=A.map.width||e>=A.map.height?0:hi(Tr("ground",n,e))||0):Zy(n,e)}function OM(n,e){if(n=ni(n),e=ii(e),n<0||e<0||n>=A.map.width||e>=A.map.height)return"";const t=lt.tiles[hi(Tr("ground",n,e))];return t?t.key:""}function BM(n,e,t){if(e=ni(e),t=ii(t),e<0||t<0||e>=A.map.width||t>=A.map.height)return!1;if(n==="airship")return!0;if(Tr("decor",e,t)!==0||Tr("decor2",e,t)!==0)return!1;const i=OM(e,t);return n==="boat"?i==="water":i==="water"||i==="deepwater"}function kM(n,e){return n=ni(n),e=ii(e),n<0||e<0||n>=A.map.width||e>=A.map.height?!1:G.player&&G.player.routeThrough||zM()?!0:G.vehicle?BM(G.vehicle,n,e):ao(n,e)&&!Rc(n,e)}function zM(){return!!(A.playtestMode&&A.Input&&A.Input.pressed(Rd))}function lo(n){const e=(A.proj.system.vehicles||{})[n];if(!e)return null;const t=G.vehicleImages&&G.vehicleImages[n],i=t?{...e,charset:t}:e;return i.charset?i:null}function co(n){const e=lo(n);return e?(G.vehicles=G.vehicles||{},G.vehicles[n]||(G.vehicles[n]={mapId:Number(e.mapId)||0,x:Number(e.x)||0,y:Number(e.y)||0}),G.vehicles[n]):null}const Kd=["boat","ship","airship"];function Qu(n,e){for(const t of Kd){if(G.vehicle===t)continue;const i=co(t);if(i&&i.mapId===G.mapId&&i.x===n&&i.y===e)return t}return null}function u1(){const n=[];for(const e of Kd){if(G.vehicle===e)continue;const t=co(e);if(!t||t.mapId!==G.mapId)continue;const i=lt.charsetIndex(lo(e).charset);i<0||n.push({vehicleId:e,x:t.x,y:t.y,rx:t.x,ry:t.y,prx:t.x,pry:t.y,dir:0,moving:!1,animT:0,page:null,charsetIdx:i,kind:lt.charsets[i].kind})}return n}function f1(){const n=G.player;if(!n)return!1;if(G.vehicle)return VM();const[e,t]=or[n.dir]||[0,0],i=Qu(n.x+e,n.y+t)||Qu(n.x,n.y);if(!i)return!1;const r=co(i);G.vehicle=i,n.route=null,n.x=n.tx=r.x,n.y=n.ty=r.y,n.rx=n.prx=r.x,n.ry=n.pry=r.y,n.moving=!1,oo();const a=lo(i);return a.music&&a.music!=="none"&&wr.play(a.music),Pn("ok"),!0}function VM(){const n=G.player,e=G.vehicle;let t=n.x,i=n.y;if(e!=="airship"){const[a,s]=or[n.dir]||[0,0];t=n.x+a,i=n.y+s}if(!ao(t,i)||Rc(t,i))return Pn("buzzer"),!0;const r=co(e);return r.mapId=G.mapId,r.x=n.x,r.y=n.y,G.vehicle=null,n.x=n.tx=t,n.y=n.ty=i,n.rx=n.prx=t,n.ry=n.pry=i,n.moving=!1,oo(),wr.play(A.map.music||"none"),Pn("ok"),!0}function Zd(n){const e=G.player;if(!A.proj.system.followers||!e){G.followers=[],G.followerTrail=[];return}const t=G.followers||[];G.followers=G.party.slice(1,4).map((i,r)=>{const a=t[r]||{},s={followerId:r+1,x:a.x,y:a.y,tx:a.tx,ty:a.ty,rx:a.rx,ry:a.ry,prx:a.prx,pry:a.pry,dir:a.dir==null?e.dir:a.dir,moving:n?!1:!!a.moving,animT:a.animT||0,frame:1,kind:"human",page:null,charsetIdx:Math.max(0,lt.charsetIndex(i.charset))};return(n||s.x==null)&&(s.x=s.tx=e.x,s.y=s.ty=e.y,s.rx=s.prx=e.x,s.ry=s.pry=e.y,s.moving=!1,s.dir=e.dir),s}),(n||!G.followerTrail)&&(G.followerTrail=[])}function $d(n,e,t){if(!A.proj||!A.proj.system.followers)return;const i=G.followerTrail||(G.followerTrail=[]);i.unshift({x:n,y:e,dir:t}),i.length>8&&(i.length=8)}function d1(n){if(!A.proj.system.followers)return;const e=Math.max(0,Math.min(3,G.party.length-1));(G.followers||[]).length!==e&&Zd(!1);const t=G.followerTrail||[];(G.followers||[]).forEach((i,r)=>{if(i.prx=i.rx,i.pry=i.ry,i.moving){DM(i,n);return}const a=t[r];if(a){if(i.x===a.x&&i.y===a.y){i.dir=a.dir;return}so(i,Cc(i.x,i.y,a.x,a.y))}})}function ju(n,e,t){const[i,r]=or[e]||[0,0];n===G.player&&$d(n.x,n.y,e),n.dir=e,n.jumping={fx:n.x,fy:n.y,tx:n.x+i*t,ty:n.y+r*t,t:0,total:Math.max(10,8*t+6)},Pn("miss")}function h1(n){const e=n.jumping;if(!e)return!1;e.t++;const t=Math.min(1,e.t/e.total);return n.rx=e.fx+(e.tx-e.fx)*t,n.ry=e.fy+(e.ty-e.fy)*t-Math.sin(Math.PI*t)*.85,n.animT++,t>=1?(n.x=n.tx=e.tx,n.y=n.ty=e.ty,n.rx=e.tx,n.ry=e.ty,n.jumping=null,Yd(n),Fd(n.x,n.y)&&(n.dir=3),!0):!1}function p1(n,e){const t=A.map;return n=ni(n),e=ii(e),!t||!t.passOv||n<0||e<0||n>=t.width||e>=t.height?!1:t.passOv[e*t.width+n]===3}function GM(n){const e=new Map;for(const i of n){const r=e.get(i.mapId)||[];r.push(i),e.set(i.mapId,r)}const t=new WeakMap;fn.hooks.update.push(()=>{if(A.menuOpen||!A.map||!G.player)return;const i=G.player,r=G.followers?.[0];if(r&&!G.followerTrail?.length&&!i.moving&&r.x===i.x&&r.y===i.y)for(const[a,s]of[[-1,0],[1,0],[0,1],[0,-1]]){const o=i.x+a,l=i.y+s;if(!(!ao(o,l)||A.evRTs.some(c=>c.page&&c.x===o&&c.y===l))){r.x=r.tx=r.rx=r.prx=o,r.y=r.ty=r.ry=r.pry=l;break}}if(!A.blockingRun)for(const a of e.get(A.map.id)||[]){const s=A.evRTs.find(h=>h.ev.id===a.eventId);if(!s||s.locked||s.erased||!s.page||s.moving||(a.pose&&(s.pose=a.pose),a.waypoints.length<2))continue;let o=t.get(s);if(o||(o={index:0,next:A.globalT+35+a.eventId%70},t.set(s,o)),A.globalT<o.next)continue;const l=(o.index+1)%a.waypoints.length,[c,u]=a.waypoints[l];if(s.x===c&&s.y===u){o.index=l,o.next=A.globalT+30;continue}const d=Cc(s.x,s.y,c,u);if(Math.abs(c-s.x)+Math.abs(u-s.y)!==1)continue;if([G.player,...G.followers||[],...A.evRTs].some(h=>h&&h!==s&&!h.erased&&(h.x===c&&h.y===u||h.moving&&h.tx===c&&h.ty===u))||!qa(s,c,u)){o.next=A.globalT+30;continue}so(s,d),o.index=l,o.next=A.globalT+38+(A.globalT+a.eventId*17)%90}}),fn.hooks.render.push((i,r)=>{if(A.scene!=="map"||!A.map)return;const a=A.map,s=r.cameraZoom,o=48*s,l=Math.max(0,Math.floor(r.camX/48)),c=Math.max(0,Math.floor(r.camY/48)),u=Math.min(a.width-1,Math.ceil((r.camX+r.w/s)/48)),d=Math.min(a.height-1,Math.ceil((r.camY+r.h/s)/48)),f=[lt.T["asset:tilesets/tree-a"],lt.T["asset:tilesets/tree-b"]],h=lt.T["asset:tilesets/lamp"],v=lt.T["asset:tilesets/glass"],x=G.quests?.[701]?.status==="active"||G.quests?.[701]?.status==="completed";i.save();for(let m=c;m<=d;m++)for(let p=l;p<=u;p++){const C=a.layers.decor[m*a.width+p],R=(p*48-r.camX)*s,y=(m*48-r.camY)*s;if(f.includes(C)){const b=Math.floor(r.t/24+p*3+m)%3;i.fillStyle="#a5b87c",i.globalAlpha=.62,i.fillRect(R+(15+b)*s,y+15*s,2*s,2*s),i.fillRect(R+(27-b)*s,y+24*s,2*s,s)}C===h&&x&&(i.globalAlpha=.1,i.fillStyle="#f1ce80",i.fillRect(R+7*s,y+5*s,o-14*s,26*s),i.globalAlpha=.12,i.fillRect(R+12*s,y+8*s,o-24*s,18*s)),C===v&&Math.floor(r.t/90+p+m)%7===0&&(i.globalAlpha=.12,i.fillStyle="#e9e1c4",i.fillRect(R+10*s,y+9*s,2*s,16*s))}i.restore()})}const sa=600,Ua=282,xr=36,ta=1/120;class ef{constructor(e){this.config=e,this.spawn()}x=sa/2;velocity=0;previousX=sa/2;caught=0;mistakes=0;waves=0;drops=[];outcome="playing";acc=0;get alpha(){return Math.max(0,Math.min(1,this.acc/ta))}get renderX(){return this.previousX+(this.x-this.previousX)*this.alpha}get needed(){return this.config.target[this.caught]}spawn(){const{patterns:e,distractors:t,baseSpeed:i}=this.config,r=e[this.waves%e.length],a=i+Math.min(this.caught*10+this.waves*2,70);if(this.drops=[{kind:this.needed,required:!0,x:r,y:-16,previousY:-16,speed:a}],t.length){const s=r<300?r+170:r-170;this.drops.push({kind:t[this.waves%t.length],required:!1,x:s,y:-16,previousY:-16,speed:a}),this.caught>=3&&this.drops.push({kind:t[(this.waves+1)%t.length],required:!1,x:r<300?540:60,y:-45,previousY:-45,speed:a})}}advance(e,t,i,r){for(this.acc+=Math.max(0,Math.min(e,.1));this.acc+1e-10>=ta&&this.outcome==="playing";)this.acc-=ta,this.tick(t,i,r)}tick(e,t,i){this.previousX=this.x;const r=e?e*510:t===null?0:Math.max(-510,Math.min(510,(t-this.x)*11)),a=4100*ta;this.velocity+=Math.max(-a,Math.min(a,r-this.velocity)),this.x=Math.max(xr,Math.min(sa-xr,this.x+this.velocity*ta)),(this.x===xr||this.x===sa-xr)&&(this.velocity=0);for(const s of this.drops.slice()){if(s.previousY=s.y,s.y+=s.speed*ta,s.y<Ua)continue;const o=Math.abs(s.x-this.x)<=xr+9;o&&s.required?(this.caught++,i(s,!0)):(o||s.required)&&(this.mistakes++,i(s,!1)),this.drops.splice(this.drops.indexOf(s),1)}this.caught>=this.config.target.length&&(this.outcome="won"),this.outcome==="playing"&&(this.mistakes>=this.config.maxMistakes||!this.drops.length&&this.waves+1>=this.config.attempts)&&(this.outcome="lost"),!this.drops.length&&this.outcome==="playing"&&(this.waves++,this.spawn())}}async function HM(n){const e=await Promise.all(Object.entries(n.images).map(async([i,r])=>{const a=new Image;return a.src=r,await a.decode(),[i,a]})),t=Object.fromEntries(e);return new Promise(i=>{const r=A.menuOpen,a=A.modalWorldPaused;A.menuOpen=!0,A.modalWorldPaused=!0;const s=document.createElement("section");s.className="win catcher-game",s.innerHTML='<header><h2></h2><p></p></header><div class="catcher-target"><img alt=""><strong></strong><span></span></div><canvas width="600" height="340" aria-label="Игровое поле"></canvas><div class="catcher-comment" role="status"></div><div class="catcher-result" hidden><h3></h3><button type="button" class="catcher-primary"></button><button type="button" class="catcher-back">Назад</button></div>',s.querySelector("h2").textContent=n.title,s.querySelector("p").textContent=n.instructions;const o=s.querySelector("canvas"),l=o.getContext("2d");l.imageSmoothingEnabled=!1;const c=s.querySelector(".catcher-target img"),u=s.querySelector(".catcher-target strong"),d=s.querySelector(".catcher-target span"),f=s.querySelector(".catcher-comment"),h=s.querySelector(".catcher-result"),v=h.querySelector(".catcher-primary"),x=new AbortController,m={signal:x.signal};let p=new ef(n),C=0,R=null,y=0,b=0,S=!1;const T=[];function _(k){S||(S=!0,x.abort(),cancelAnimationFrame(b),A.menuOpen=r,A.modalWorldPaused=a,Lr(P),i({success:k,missed:C+p.mistakes}))}function E(){C+=p.mistakes,p=new ef(n),R=null,T.length=0,h.hidden=!0,f.textContent="",y=0}function I(){p.outcome==="won"?_(!0):p.outcome==="lost"&&E()}const P={el:s,onClose:()=>_(!1),onKey(k){k==="ok"&&p.outcome!=="playing"&&I(),k==="cancel"&&_(!1)}};v.addEventListener("click",I,m),h.querySelector(".catcher-back").addEventListener("click",()=>_(!1),m);function V(k){const $=o.getBoundingClientRect();R=Math.max(xr,Math.min(sa-xr,(k.clientX-$.left)*sa/$.width))}o.addEventListener("pointerdown",k=>{k.preventDefault(),o.setPointerCapture(k.pointerId),V(k)},m),o.addEventListener("pointermove",k=>{o.hasPointerCapture(k.pointerId)&&V(k)},m),o.addEventListener("pointercancel",()=>{R=null},m),window.addEventListener("blur",()=>{R=null,p.velocity=0,y=0},m),document.addEventListener("visibilitychange",()=>{document.hidden&&(R=null,p.velocity=0,y=0)},m);function X(k){const[$,K,te]=n.palette;l.fillStyle=$,l.fillRect(0,0,600,340),l.fillStyle=K;for(let ue=20;ue<600;ue+=80)for(let le=16;le<270;le+=52)l.fillRect(ue,le,4,4);l.fillStyle=te,l.fillRect(0,310,600,30),l.fillStyle=K,l.fillRect(0,309,600,2);for(const ue of p.drops)l.drawImage(t[ue.kind],Math.round(ue.x-22),Math.round(ue.previousY+(ue.y-ue.previousY)*p.alpha-22),44,44);l.drawImage(t[n.basket],Math.round(p.renderX-40),Ua-10,80,64),n.target.slice(0,p.caught).forEach((ue,le)=>{const Ce=n.stack?p.renderX-25:p.renderX-30+le%3*19,Tt=n.stack?Ua+18-le*12:Ua+10-Math.floor(le/3)*10;l.drawImage(t[ue],Math.round(Ce),Tt,n.stack?50:25,n.stack?35:25)});for(let ue=T.length-1;ue>=0;ue--){const le=T[ue];if(le.life-=k,le.x+=le.vx*k,le.y+=le.vy*k,le.vy+=100*k,le.life<=0){T.splice(ue,1);continue}l.fillStyle="#ffde8a",l.fillRect(Math.round(le.x),Math.round(le.y),4,4)}}function J(k){if(S)return;const $=y?(k-y)/1e3:0;if(y=k,!document.hidden&&document.hasFocus()&&p.outcome==="playing"){const oe=Number(A.Input.pressed("right"))-Number(A.Input.pressed("left"));oe&&(R=null),p.advance($,oe,R,(ue,le)=>{if(_n.play(le?"cursor":"buzzer"),f.textContent=le?"Отлично!":n.comments[(p.mistakes-1)%n.comments.length],le)for(let Ce=0;Ce<9;Ce++)T.push({x:ue.x,y:Ua,vx:(Ce-4)*25,vy:-60-Ce*6,life:.45})})}const K=p.needed;K?(c.getAttribute("src")!==n.images[K]&&(c.src=n.images[K]),c.alt=n.names[K],u.textContent=n.names[K]):(c.removeAttribute("src"),c.alt="",u.textContent="Заказ готов");const te=`${p.caught}/${n.target.length} · Ошибки: ${p.mistakes}/${n.maxMistakes}`;d.textContent!==te&&(d.textContent=te),X(Math.min($,.05)),p.outcome!=="playing"&&h.hidden&&(h.hidden=!1,h.querySelector("h3").textContent=p.outcome==="won"?n.winText:"Попробуем ещё раз?",v.textContent=p.outcome==="won"?"Продолжить":"Повторить",_n.play(p.outcome==="won"?"levelup":"buzzer")),b=requestAnimationFrame(J)}A.uiLayer.appendChild(s),ma(P),b=requestAnimationFrame(J)})}const WM={"bun-bottom":"Нижняя булочка",chicken:"Куриная котлета",lettuce:"Салат",sauce:"Соус","bun-top":"Верхняя булочка",pickle:"Огурец",cheese:"Сыр","wing-hot":"Острое крылышко","wing-plain":"Обычное крылышко",nugget:"Наггетс",fries:"Картошка","popcorn-0":"Попкорн","popcorn-1":"Попкорн","popcorn-2":"Попкорн"},XM=[300,120,470,200,400,90,510,260,145,445],el=n=>({...n,patterns:XM,names:WM,images:Object.fromEntries([...new Set([...n.target,...n.distractors,n.basket])].map(e=>[e,`demo/food/${e}.png`]))}),tf={burger:el({title:"Собери чикенбургер",instructions:"Лови нужный ингредиент. Стрелки, WASD или касание поля.",target:["bun-bottom","chicken","lettuce","sauce","bun-top"],distractors:["pickle","cheese","fries"],baseSpeed:145,maxMistakes:4,attempts:9,basket:"tray",palette:["#422b32","#bc7750","#6a4139"],stack:!0,comments:["Лера: это точно не мой заказ.","Лера: огурец был хорош, но не сейчас!","Лера: булочка не должна убегать."],winText:"Чикенбургер собран!"}),wings:el({title:"Крылышки на заказ",instructions:"Лови только красные острые крылышки.",target:Array(6).fill("wing-hot"),distractors:["wing-plain","nugget","fries"],baseSpeed:158,maxMistakes:4,attempts:10,basket:"bucket-wings",palette:["#3c2730","#c64f47","#733b38"],stack:!1,comments:["Глеб: картошка тоже хотела быть крылышком.","Лера: красные, Глеб, красные!","Глеб: это была репетиция."],winText:"Шесть острых крылышек готовы!"}),popcorn:el({title:"Лови попкорн!",instructions:"Поймай семь порций. Можно потерять не более трёх.",target:["popcorn-0","popcorn-1","popcorn-2","popcorn-0","popcorn-1","popcorn-2","popcorn-0"],distractors:[],baseSpeed:165,maxMistakes:4,attempts:10,basket:"bucket-popcorn",palette:["#1c2035","#68598b","#36314b"],stack:!1,comments:["Лера: кресло тоже проголодалось.","Глеб: я просто проверял силу тяжести."],winText:"Попкорн спасён!"})};async function qM(n){const e=await HM(tf[n]);if(e.success){const t={burger:34,wings:35,popcorn:36}[n];G.vars[t]=(G.vars[t]||0)+(n==="burger"?1:tf[n].target.length),G.vars[37]=(G.vars[37]||0)+1}return e}function YM(n,e,t,i=[]){return e?.status==="completed"?"completed":e?.status==="locked"||e?.status==="failed"||e?.status==="abandoned"?"unavailable":e?.status==="active"?n.kind==="return"||e.objectives?.length&&e.objectives.every((r,a)=>(r.current||0)>=(i[a]??1))?"fulfilled":n.kind==="offer"?"received":"in-progress":"available"}function KM(n,e,t,i,r=19){return{x:Math.max(r,Math.min(t-r,n)),y:Math.max(r,Math.min(i-r,e)),outside:n<r||e<r||n>t-r||e>i-r,angle:Math.atan2(e-i/2,n-t/2)*180/Math.PI}}function Ic(n){if(!n||typeof n!="object")return[];const e=n;return e.t==="transfer"&&e.mapId?[e.mapId]:Object.values(n).flatMap(Ic)}function ZM(n,e,t,i,r,a){const o=i.slice().sort((c,u)=>Math.abs(c.event.x-r)+Math.abs(c.event.y-a)-Math.abs(u.event.x-r)-Math.abs(u.event.y-a)).map(c=>({id:c.mapId,first:c.event})),l=new Set([e]);for(;o.length;){const c=o.shift();if(!l.has(c.id)){if(c.id===t)return c.first;l.add(c.id);for(const u of n.find(d=>d.id===c.id)?.events||[])for(const d of u.pages)for(const f of Ic(d.commands))l.has(f)||o.push({id:f,first:c.first})}}}function $M(n,e){const t=document.querySelector("#guide-location"),i=document.querySelector("#guide-badges"),r=document.querySelector("#guide-chapter"),a=document.querySelector("#guide-objective"),s=document.querySelector("#guide-phase"),o=document.querySelector("#guide-timer"),l=document.querySelector("#guide-toast"),c=document.createElement("div");c.className="world-marker",c.hidden=!0;const u=document.createElement("div");u.className="world-prompt",u.textContent="Z / Действие",u.hidden=!0,A.stage.append(c,u);let d,f=0,h=0,v=0,x=0;const m=[];function p(y,b){y.textContent!==b&&(y.textContent=b)}function C(y,b,S,T){const _=A.cameraZoom||1,E=48,I=G.player,P=Jy(),V=A.SCREEN_W/_,X=A.SCREEN_H/_,J=Math.max(0,Math.min(A.map.width*E-V,I.rx*E+E/2-V/2+P.x)),k=Math.max(0,Math.min(A.map.height*E-X,I.ry*E+E/2-X/2+P.y)),$=(y*E+E/2-J)*_,K=(b*E-k)*_,te=KM($,K,A.SCREEN_W,A.SCREEN_H);S.style.left=te.x+"px",S.style.top=te.y+"px",T&&(S.classList.toggle("direction",te.outside),S.style.setProperty("--direction",te.angle+"deg"),S.setAttribute("aria-label",te.outside?"Направление к заданию":"Цель задания"))}function R(y){requestAnimationFrame(R);const b=A.scene==="map"&&A.map&&G.player,S=b?n.find(X=>G.quests?.[X.id]?.status==="active"):void 0,T=b?Number(G.vars?.[e]||0):0;p(t,b?A.map.name:"Главное меню"),p(i,String(T)),p(r,S?.chapter||(b&&n.every(X=>G.quests?.[X.id]?.status==="completed")?"История завершена":"Приключение")),p(a,S?A.proj.quests.find(X=>X.id===S.id)?.shortDesc||"":"—"),p(s,S?{unavailable:"Недоступно",available:"Доступно",received:"Получено","in-progress":"Выполняется",fulfilled:"Выполнено",completed:"Завершено"}[YM(S,G.quests[S.id],!0,A.proj.quests.find(X=>X.id===S.id)?.objectives?.map(X=>X.count||1))]:"");const E=et.timer,I=Math.ceil(E.frames/60);p(o,b&&(E.running||S?.timed&&E.frames===0)?`${Math.floor(I/60)}:${String(I%60).padStart(2,"0")}`:"—"),o.classList.toggle("urgent",!!b&&E.running&&I<=20);const P=S?.id||0;if(d!==G.quests||!b?(d=G.quests,f=P,h=T,m.length=0,v=0,x=0,l.classList.remove("visible")):(P!==f&&(f&&G.quests[f]?.status==="completed"&&m.push("Задание выполнено!"),P&&m.push(f?"Задание обновлено!":"Новое задание!"),f=P),T>h&&m.push("Получено достижение!"),h=T),y>=v&&l.classList.contains("visible")&&(l.classList.remove("visible"),x=y+250),y>=v&&y>=x&&m.length&&(p(l,m.shift()),l.classList.add("visible"),v=y+1800),c.hidden=u.hidden=!0,!b||A.menuOpen||A.blockingRun||Ar.length)return;if(S){let X;if(S.mapId===A.map.id)X=A.evRTs.find(J=>J.ev.id===S.eventId&&J.page),X&&(X={x:X.rx??X.ev.x,y:X.ry??X.ev.y});else{const J=[];for(const k of A.evRTs)for(const $ of Ic(k.page?.commands))J.push({mapId:$,event:k.ev});X=ZM(A.proj.maps,A.map.id,S.mapId,J,G.player.x,G.player.y)}X&&(c.hidden=!1,c.classList.toggle("return",S.kind==="return"&&S.mapId===A.map.id),c.classList.toggle("task",S.kind==="task"||S.mapId!==A.map.id),C(X.x,X.y,c,!0))}const V=A.evRTs.find(X=>X.page&&["action","touch"].includes(X.page.trigger)&&X.page.commands.length&&Math.abs(X.x-G.player.x)+Math.abs(X.y-G.player.y)<=1);V&&(u.hidden=!1,C(V.x,V.y+1,u,!1))}requestAnimationFrame(R)}const tl=[[101,102],[201,202,203],[301,302,303,304],[401,402],[501,502,503],[601,602],[701]];function JM(n){if(!n.quests||!Object.keys(n.quests).some(s=>+s>=1&&+s<=7))return n;const e=structuredClone(n),t=n.quests,i={},r=s=>{i[s]={status:"active",objectives:[{current:0}]}},a=s=>{i[s]={status:"completed",objectives:[{current:1}],rewardsApplied:!0,chainUnlocked:!0}};for(let s=1;s<=7;s++){if(t[s]?.status==="completed"){tl[s-1].forEach(a);continue}if(!(s===1||t[s-1]?.status==="completed")&&t[s]?.status!=="active")break;let l=tl[s-1][0];s===1&&(e.switches?.[1]||(t[1]?.objectives?.[0]?.current??0)>0)&&(l=102),s===3&&e.switches?.[2]&&(l=304,e.mapId===1&&(e.mapId=3,e.player={x:7,y:10,dir:0})),s===4&&(e.presentation?.timer?.running||[5,7].includes(e.mapId))&&(l=402,(e.mapId===5||!e.presentation?.timer?.frames)&&(e.mapId=7,e.player={x:2,y:10,dir:3},e.presentation={...e.presentation,timer:{running:!0,frames:6e3,common:0},tint:[0,0,0,0]})),s===5&&e.switches?.[3]&&(l=503);for(const c of tl[s-1]){if(c===l){r(c);break}a(c)}break}e.quests=i,e.vars||={},e.inv||={item:{}},e.inv.item||={};for(const s of[1,2,3,13])delete e.inv.item[s];return delete e.vars[6],e.vars[7]=+!!e.inv.item[11]+ +!!e.inv.item[12],e.mapId===1&&["5,5","10,6","5,4","10,7","6,7","9,4"].includes(`${e.player.x},${e.player.y}`)&&(e.player={x:7,y:7,dir:3}),e.mapId===4&&e.player.x===2&&e.player.y===2&&(e.player={...e.player,y:3}),e}function QM(n){const e=JM(n);if(e.vars?.[31]===1)return e;const t=structuredClone(e);t.vars||={},t.vars[31]=1;const i=t.party;for(const s of i||[])s.actorId===1&&(s.charset="asset:characters/gleb"),s.actorId===2&&(s.charset="asset:characters/lera");const r=t.quests?.[701]?.status;t.mapId===1&&t.quests?.[102]?.status==="completed"&&!r&&(t.mapId=4);const a={1:r?[14,6]:[10,15],2:[7,9],3:[7,9],4:[13,15],5:[7,9],6:[7,9],7:[2,10],8:[7,9]};if(a[t.mapId]){const[s,o]=a[t.mapId];t.player={...t.player,x:s,y:o}}return t.quests?.[402]?.status==="active"&&(t.presentation={...t.presentation,timer:{running:!0,frames:6e3,common:0}}),t}function jM(n){const e=QM(n);if(e.vars?.[32]===1)return e;const t=structuredClone(e);t.vars||={},t.vars[32]=1;const i=a=>t.quests?.[a]?.status==="completed",r=a=>{t.quests[a]={status:"completed",objectives:[{current:1}],rewardsApplied:!0,chainUnlocked:!0}};return t.quests?.[201]&&[110,111,112,113].forEach(r),t.quests?.[202]&&r(204),t.quests?.[601]&&[510,511].forEach(r),i(203)&&(t.inv.item[14]=1,t.vars[7]=Number(t.vars[7]||0)+1),t.vars[34]=Number(i(202)),t.vars[35]=i(302)?6:0,t.vars[36]=i(602)?7:0,t.vars[37]=Number(i(202))+Number(i(302))+Number(i(602)),t.quests?.[701]&&(r(701),t.quests[710]={status:"active",objectives:[{current:0}]},t.mapId=10,t.player={x:7,y:9,dir:3},t.presentation={...t.presentation,tint:[0,0,0,0]}),t}function eS(n){const e=Math.max(0,n[33]||0),i=[["Общее время игры",`${Math.floor(e/3600)}:${String(Math.floor(e/60)%60).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`],["Выполненные задания",Object.values(G.quests).filter(r=>r.status==="completed").length],["Полученные достижения",n[7]||0],["Собранные бургеры",n[34]||0],["Пойманные крылышки",n[35]||0],["Пойманный попкорн",n[36]||0],["Пройденные мини-игры",n[37]||0]];return new Promise(r=>{const a=document.createElement("section");a.className="win operation-stats";const s=document.createElement("h2");s.textContent="Статистика прохождения";const o=document.createElement("dl");for(const[f,h]of i){const v=document.createElement("dt"),x=document.createElement("dd");v.textContent=f,x.textContent=String(h),o.append(v,x)}const l=document.createElement("button");l.type="button",l.textContent="В главное меню";let c=!1;function u(){c||(c=!0,Lr(d),r(),Ei.toTitle())}const d={el:a,onClose:u,onKey(f){(f==="ok"||f==="cancel")&&u()}};l.addEventListener("click",u),a.append(s,o,l),A.uiLayer.appendChild(a),ma(d)})}function tS(n){const e=n?2:1;G.party.sort((t,i)=>+(i.actorId===e)-+(t.actorId===e)),G.followersHidden=n,G.formationDisabled=n,oo(),Zd(!0)}function Mi(n,e,t,i,r=48){const a=lt.T["asset:tilesets/"+e];a!=null&&n.drawImage(lt.tileCanvas(a),Math.round(t),Math.round(i),r,r)}function nf(n,e,t,i,r,a=0,s=4){const o=lt.charsetIndex("asset:characters/"+e);n.drawImage(lt.charFrameCanvas(o,a,s),Math.round(t),Math.round(i),r,r)}function Xt(n,e,t,i,r,a){n.fillStyle=e,n.fillRect(Math.round(t),Math.round(i),Math.round(r),Math.round(a))}function Lc(n,e,t,i=704,r=340){n.fillStyle="#eaf3f8";for(let a=0;a<Math.floor(t*110);a++){const s=(a*127+e*(13+a%5*7))%i,o=(a*71+e*(32+a%4*11))%r;n.globalAlpha=.35+a%4*.17,n.fillRect(Math.floor(s),Math.floor(o),a%3+1,a%3+1)}n.globalAlpha=1}function Dc(n,e,t,i=704,r=340){const a=A.menuOpen,s=A.modalWorldPaused;A.menuOpen=!0,A.modalWorldPaused=!0;const o=document.createElement("section");o.className="win bus-journey winter-scene",o.innerHTML='<h2></h2><canvas></canvas><p class="bus-caption" aria-live="polite"></p><button type="button"></button>',o.querySelector("h2").textContent=n;const l=o.querySelector("canvas"),c=l.getContext("2d"),u=o.querySelector(".bus-caption"),d=o.querySelector("button");l.width=i,l.height=r,l.setAttribute("aria-label",e),c.imageSmoothingEnabled=!1;const f=new AbortController;let h=0,v=!1;function x(){v||(v=!0,f.abort(),cancelAnimationFrame(h),A.menuOpen=a,A.modalWorldPaused=s,Lr(m),t())}const m={el:o,onClose:x,onKey(p){p==="ok"&&d.click()}};return A.uiLayer.appendChild(o),ma(m),{win:o,canvas:l,g:c,caption:u,button:d,signal:f.signal,close:x,start(p){let C=0,R=0;function y(b){v||(C||(C=R=b),p((b-C)/1e3,Math.min(.05,(b-R)/1e3)),R=b,v||(h=requestAnimationFrame(y)))}h=requestAnimationFrame(y)}}}async function yr(n){const e=new Image;return e.src=`demo/art/cutscenes/${n}.png`,await e.decode(),e}function rf(n){const e=Math.max(0,Math.min(1,n));return e*e*(3-2*e)}function nS(n,e,t){const i=n.createLinearGradient(0,0,0,63);i.addColorStop(0,"#526980"),i.addColorStop(1,"#a2b0bb"),n.fillStyle=i,n.fillRect(0,0,352,170),Xt(n,"#aabeca",0,42,352,67);const r=e*9%136;for(let o=-136;o<488;o+=136)Mi(n,"winter-tree-b",o-r,19,34),Mi(n,"winter-tree-a",o+23-r,15,41),Mi(n,"winter-tree-b",o+86-r,12,45),Mi(n,"winter-tree-a",o+114-r,24,31);const a=Math.round(e*26%196);for(let o=-196;o<548;o+=196){for(let l=0;l<4;l++)for(let c=0;c<3;c++)Mi(n,`winter-house-red-${l}-${c}`,o+11+l*17-a,15+c*17,17);Mi(n,"winter-tree-a",o+91-a,18,53),Mi(n,"winter-tree-b",o+123-a,8,63),Mi(n,"winter-drift",o+76-a,45,28)}const s=Math.round(e*48%137);for(let o=-137;o<489;o+=137){const l=o-s,c=n.createRadialGradient(l+25,30,0,l+25,30,17);c.addColorStop(0,"rgba(255,215,146,.37)"),c.addColorStop(1,"rgba(255,215,146,0)"),n.fillStyle=c,n.fillRect(l+8,13,34,34),Mi(n,"winter-lamp",l,20,48)}Xt(n,`rgba(34,53,88,${.04+t*.32})`,0,0,352,170),n.globalAlpha=t*.6;for(let o=0;o<80;o++)Xt(n,"#eaf3f8",352-(o*127+e*(28+o%5*11))%352,(o*19+e*(11+o%4*5))%88,o%11===0?2:1,1);n.globalAlpha=1}const Ca=["Папа: Ну что, путешественники, как кино?","Лера: Очень весело! Только Глебу ещё оценки исправлять.","Папа: Глеб, а почему я об этом только сейчас узнаю?","Глеб: Пап, мы вообще-то сегодня отдыхали.","Лера: Я думала, ты уже рассказал.","Папа: Значит, на кино время есть, на бургеры время есть, а на учёбу нет?","Глеб: Можно мы хотя бы до дома доедем?","Папа: Дойдём и до дома, и до дневника. Что там с математикой?","Глеб: Я тренировал устный счёт. Два воппера плюс шесть крылышек.","Лера: И пятнадцать минут в туалете.","Папа: Вот видишь, считать умеешь. Завтра полчаса с учебником.","Глеб: А можно с учебником и чаем?","Папа: Вот это уже предложение. Смотрите, снег пошёл!","Лера: Красиво! Весь посёлок белый.","Глеб: Надеюсь, снег и дневник замаскирует.","Папа: Дневник у нас дома. Снегу туда вход запрещён."];async function iS(){const[n,e,t,i,r]=await Promise.all([yr("ride-interior"),yr("ride-dad"),yr("ride-gleb"),yr("ride-lera"),yr("ride-front")]);function a(c,u,d,f,h){const v=document.createElement("canvas");v.width=c.width,v.height=c.height;const x=v.getContext("2d");x.imageSmoothingEnabled=!1,x.drawImage(c,0,0);const m=lt.charsetIndex("asset:characters/"+u);return x.drawImage(lt.charFrameCanvas(m,2,4),9,3,30,h,d,f,48,Math.round(h*1.6)),v}const s=a(e,"resident-senior",184,20,22),o=a(t,"gleb",51,20,23),l=a(i,"lera",6,51,30);return new Promise(c=>{const u=Dc("Поездка домой","Папа Глеба за рулём, Глеб и Лера на заднем диване. За окнами зимний посёлок.",c,352,170);u.win.classList.add("winter-story");let d=0,f=0;u.caption.textContent=Ca[0],u.button.textContent="Далее",u.button.addEventListener("click",()=>{if(d===Ca.length-1){u.close();return}d++,u.caption.textContent=Ca[d],u.button.textContent=d===Ca.length-1?"Приехали":"Далее"},{signal:u.signal}),u.start((h,v)=>{const x=Math.max(0,(d-3)/(Ca.length-4));f=Math.min(x,f+v*.32);const m=u.g;nS(m,h,Math.max(f,x*.55)),m.drawImage(n,0,0),m.drawImage(s,0,0),m.drawImage(o,0,0),m.drawImage(l,0,0),m.drawImage(r,0,0)})})}const ic=[700,1750,2800,3850];function Zn(n){const e=ic.reduce((t,i)=>{const r=n-i;return t+Math.max(0,1-Math.abs(r)/75)*24},0);return 247+Math.sin(n/135)*22+Math.sin(n/63)*8-e}function rS(){return new Promise(n=>{let e=!1;const t=Dc("Снежное приключение","Аркадная снежная трасса",()=>{wr.play("asset:audio/winter-evening",500),n(e)});t.win.classList.add("snow-ride"),wr.play("asset:audio/snow-ride",500),t.button.textContent="Начать",t.caption.textContent="Стрелки / A D — движение, W / пробел — мультяшный прыжок. Собирайте снежинки.";const i=document.createElement("div");i.className="snow-controls";const r=new Set,a={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"jump",KeyW:"jump",Space:"jump"};let s=!1,o=0,l=215,c=0,u=0,d=0,f=0,h=0,v=0;const x=Array.from({length:18},(b,S)=>({x:420+S*235,y:0,got:!1}));for(const[b,S]of[["left","←"],["jump","Прыжок"],["right","→"]]){const T=document.createElement("button");T.type="button",T.textContent=S,T.setAttribute("aria-label",S),uf(T,_=>{_?r.add(b):r.delete(b)},t.signal),i.append(T)}t.win.insertBefore(i,t.button);const m=document.createElement("button");m.type="button",m.textContent="Вернуться на карту",m.addEventListener("click",t.close,{signal:t.signal}),i.append(m),cf(i,t.signal);function p(){s=!0,o=0,l=215,c=0,u=0,d=0,f=0,h=0,x.forEach(b=>b.got=!1),t.button.textContent="Начать заново"}t.button.addEventListener("click",()=>{e?t.close():p()},{signal:t.signal}),window.addEventListener("keydown",b=>{const S=a[b.code];S&&(b.preventDefault(),b.stopImmediatePropagation(),r.add(S))},{capture:!0,signal:t.signal}),window.addEventListener("keyup",b=>{const S=a[b.code];S&&(b.preventDefault(),b.stopImmediatePropagation(),r.delete(S))},{capture:!0,signal:t.signal}),window.addEventListener("blur",()=>r.clear(),{signal:t.signal}),document.addEventListener("visibilitychange",()=>{document.hidden&&r.clear()},{signal:t.signal});let C,R,y;t.button.addEventListener("click",()=>{if(s&&!C)try{const b=_n.getBuses();C=b.actx,R=b.actx.createOscillator(),y=b.actx.createGain(),R.type="triangle",R.frequency.value=56,y.gain.value=.018,R.connect(y),y.connect(b.se),R.start()}catch{}},{signal:t.signal}),t.signal.addEventListener("abort",()=>{R?.stop(),y?.disconnect()},{once:!0}),t.start((b,S)=>{const T=t.g;if(v+=S,s&&!e){const E=o+l,I=u>0;o+=S*175;const P=Number(r.has("right"))-Number(r.has("left"));c+=(P*170-c)*Math.min(1,S*13),l=Math.max(82,Math.min(500,l+c*S));const V=ic.some(J=>E<J&&o+l>=J);(r.has("jump")||V)&&u<=0&&(d=245,_n.play("cursor")),u+=d*S,d-=470*S,u<0&&(u=0,d=0,I&&_n.noise(.12,.035,1100));for(const J of x){const k=J.x-o,$=Zn(J.x)-42;!J.got&&Math.abs(k-l)<35&&Math.abs($-(Zn(o+l)-25-u))<52&&(J.got=!0,f++,_n.play("item"))}const X=Math.min(3,Math.floor(o/1400));X>h&&(h=X,_n.play("levelup")),t.caption.textContent=h===0?`Лера: Вот это скольжение!  Снежинки: ${f} • Точка 0/3`:`Глеб: Контрольная точка ${h}/3! Снежинки: ${f}`,o>=4500&&(e=!0,G.vars[37]=(G.vars[37]||0)+1,s=!1,t.button.textContent="Продолжить",t.caption.textContent=`Финиш! Снежинки: ${f}. Лера: Когда-нибудь повторим!`,_n.play("levelup"),y&&(y.gain.value=0))}R&&(R.frequency.value=s?54+Math.abs(c)*.1:48),Xt(T,"#486580",0,0,704,340),T.fillStyle="#8296ad",T.beginPath(),T.moveTo(0,200);for(let E=0;E<=704;E+=32)T.lineTo(E,119+Math.sin((E+o*.21)/160)*42);T.lineTo(704,340),T.lineTo(0,340),T.fill();for(let E=-1;E<10;E++)Mi(T,"winter-tree-a",E*106-o*.47%106,141+Math.cos(E)*8,78);T.fillStyle="#e4edf4",T.beginPath(),T.moveTo(0,340);for(let E=0;E<=704;E+=5)T.lineTo(E,Zn(E+o));T.lineTo(704,340),T.fill(),T.strokeStyle="#b7c9d9",T.lineWidth=3,T.beginPath();for(let E=0;E<=704;E+=5)T.lineTo(E,Zn(E+o)+10);T.stroke();for(const E of ic){const I=E-o;if(I>-75&&I<780){T.strokeStyle="#7da6bf",T.lineWidth=5,T.beginPath();for(let P=-75;P<=0;P+=5)T.lineTo(I+P,Zn(E+P));T.stroke(),Xt(T,"#f1cd74",I-9,Zn(E)-8,17,5)}}for(let E=1;E<=3;E++){const I=E*1400-o;I>0&&I<704&&(Xt(T,"#526679",I,Zn(E*1400)-65,4,65),Xt(T,"#e8c779",I+4,Zn(E*1400)-64,37,22))}for(const E of x){const I=E.x-o,P=Zn(E.x)-42;!E.got&&I>0&&I<704&&(T.strokeStyle="#67a2c2",T.lineWidth=3,T.beginPath(),T.moveTo(I-8,P),T.lineTo(I+8,P),T.moveTo(I,P-8),T.lineTo(I,P+8),T.moveTo(I-6,P-6),T.lineTo(I+6,P+6),T.moveTo(I+6,P-6),T.lineTo(I-6,P+6),T.stroke())}const _=Zn(o+l)-u;if(s)for(let E=0;E<12;E++){const I=(v*55+E*7)%44;Xt(T,"#f8fcff",l-40-I,_-5-I*.4,3,3)}T.save(),T.translate(Math.round(l),Math.round(_)),T.rotate(u?-.12:Math.atan2(Zn(o+l+5)-Zn(o+l-5),10)*.65),Xt(T,"#343c4d",-43,-10,82,9),Xt(T,"#a4b2bc",-35,-5,63,4),Xt(T,"#b64f55",-35,-29,58,18),Xt(T,"#d98a79",16,-36,25,24),Xt(T,"#e7d5a5",37,-30,8,7),nf(T,"gleb",-12,-78,56,2,8),nf(T,"lera",-50,-77,56,2,8),T.restore(),Lc(T,b,.55),Xt(T,"#29394d",10,10,684,25),Xt(T,"#b1d0dd",12,12,Math.min(680,o/4500*680),21),T.fillStyle="#fff",T.font="bold 15px monospace",T.fillText(`ТРАССА  ${Math.min(100,Math.floor(o/45))}%`,24,29)})})}async function aS(){const[n,e]=await Promise.all([yr("bed-base"),yr("bed-quilt")]);return new Promise(t=>{const i=Dc("Последний вечер","Глеб и Лера спят под общим одеялом в комнате, за окном идёт снег.",t);i.win.classList.add("winter-story");const r=A.map,a=document.createElement("canvas");a.width=r.width*48,a.height=r.height*48;const s=a.getContext("2d");s.imageSmoothingEnabled=!1;for(const h of["ground","decor","decor2"])for(let v=0;v<r.height;v++)for(let x=0;x<r.width;x++){const m=r.layers[h]?.[v*r.width+x];m&&s.drawImage(lt.tileCanvas(m),x*48,v*48)}const o=480,l=144;s.drawImage(n,o,l);for(const[h,v]of[["gleb",13],["lera",50]]){const x=lt.charsetIndex("asset:characters/"+h);s.drawImage(lt.charFrameCanvas(x,0,5),8,3,32,28,o+v,l+22,32,28)}s.drawImage(e,o,l),Xt(s,"rgba(22,31,66,.46)",0,0,a.width,a.height);const c=s.createRadialGradient(166,86,8,166,86,233);c.addColorStop(0,"rgba(145,181,234,.25)"),c.addColorStop(1,"rgba(145,181,234,0)"),s.fillStyle=c,s.fillRect(0,0,a.width,a.height);const u=s.createRadialGradient(600,204,1,600,204,134);u.addColorStop(0,"rgba(255,200,137,.42)"),u.addColorStop(.55,"rgba(255,190,135,.19)"),u.addColorStop(1,"rgba(255,190,135,0)"),s.fillStyle=u,s.fillRect(0,0,a.width,a.height),i.button.textContent="Продолжить",i.button.disabled=!0,i.caption.textContent="Спокойной ночи.",wr.play("none",6e3);let d,f=0;i.button.addEventListener("click",()=>{d??=f,i.button.disabled=!0},{signal:i.signal}),i.start(h=>{f=h;const v=i.g,x=rf((h-1.5)/6),m=.93+x*.64;Xt(v,"#15182a",0,0,704,340),v.save(),v.translate(Math.round(352-(379+102*x)*m),Math.round(170-(177+33*x)*m)),v.scale(m,m),v.drawImage(a,0,0);for(const p of[2,3,4])v.save(),v.translate(p*48+11,56),v.beginPath(),v.rect(0,0,26,29),v.clip(),Lc(v,h,.2,26,29),v.restore();if(v.restore(),h>=8&&d===void 0&&(i.caption.textContent="Один обычный день. Одно необычное приключение.",i.button.disabled=!1),h>=9.5&&(d??=9.5,i.button.disabled=!0),d!==void 0){const p=rf((h-d)/2.5);Xt(v,`rgba(7,9,16,${p})`,0,0,704,340),p===1&&h>=d+2.65&&i.close()}})})}function sS(){let n=0,e="",t=[];fn.hooks.render.push((o,l)=>{if(A.scene!=="map")return;if(A.map?.id===9&&A.blockingRun&&G.quests?.[510]?.status==="active"){o.save();const d=l.cameraZoom;o.translate((144-l.camX)*d,(54-l.camY)*d),o.scale(d,d),o.beginPath(),o.rect(0,0,480,32),o.clip(),Xt(o,"#8ac9df",0,0,480,32);for(let v=0;v<480;v+=64)o.fillStyle="#9fca78",o.beginPath(),o.arc(v,35,34,Math.PI,0),o.fill();Xt(o,"#f7d68c",440,3,14,14);const f=l.t*1.1%455+8,h=12-Math.abs(Math.sin(l.t/12))*8;Xt(o,"#c9ac9e",f,h,4,10),Xt(o,"#c9ac9e",f+8,h-2,4,12),Xt(o,"#f5dfc2",f-3,h+8,18,14),Xt(o,"#f8e9d8",f+1,h+9,12,10),Xt(o,"#604a57",f+8,h+12,2,2),Xt(o,"#bd7f85",f+12,h+16,3,2),o.restore();return}if(![11,12,13].includes(A.map?.id))return;n!==A.map.id&&(n=A.map.id,t=[],e="");const c=l.cameraZoom,u=G.player;if(A.map.id!==13){const d=u.x+","+u.y;d!==e&&(e=d,t.push({x:u.x,y:u.y,at:l.t}),t.length>30&&t.shift());for(const f of t)o.globalAlpha=Math.max(0,.35-(l.t-f.at)/2e3),Xt(o,"#7994a9",(f.x*48+19-l.camX)*c,(f.y*48+36-l.camY)*c,4*c,5*c),Xt(o,"#7994a9",(f.x*48+26-l.camX)*c,(f.y*48+40-l.camY)*c,4*c,5*c);o.globalAlpha=1,o.fillStyle="rgba(33,50,82,.18)",o.fillRect(0,0,l.w,l.h),Lc(o,l.t/60,.72,l.w,l.h)}});let i=performance.now(),r=0,a;function s(o){requestAnimationFrame(s),a!==G.vars&&(a=G.vars,r=0);const l=Math.min(100,o-i);i=o,A.scene==="map"&&!document.hidden&&G.quests?.[714]?.status!=="completed"&&(r+=l,r>=1e3&&(G.vars[33]=(G.vars[33]||0)+Math.floor(r/1e3),r%=1e3))}requestAnimationFrame(s)}class oS{resolve;constructor(e){this.resolve=e?()=>e:()=>window.localStorage}getItem(e){return this.resolve().getItem(e)}setItem(e,t){this.resolve().setItem(e,t)}removeItem(e){this.resolve().removeItem(e)}}const lS=new oS;function Jd(){return window.RPGATLAS_GAME_ID}function af(n,e=Jd()){return e?"rpgatlas_"+e+"_save_"+n:"rpgatlas_save_"+n}function sf(){const n=Jd();return n?"rpgatlas_"+n+"_options":"rpgatlas_options"}class cS{driver;constructor(e=lS){this.driver=e}useTemporaryStorage(){const e=new Map;this.driver={getItem:t=>e.get(t)??null,setItem:(t,i)=>{e.set(t,i)},removeItem:t=>{e.delete(t)}}}readSlot(e,t){try{const i=af(e,t),r=this.driver.getItem(i)||this.driver.getItem(i.replace(/^rpgatlas/,"driftwood"));return r?JSON.parse(r):null}catch{return null}}writeSlot(e,t){try{return this.driver.setItem(af(e),JSON.stringify(t)),!0}catch{return!1}}readOptions(){try{const e=this.driver.getItem(sf());return e?JSON.parse(e):{}}catch{return{}}}writeOptions(e){try{this.driver.setItem(sf(),JSON.stringify(e))}catch{}}}const Qd=new cS,jd="gleb-lera-operation-maid-story",uS="rpgatlas_turkey_v1";function eh(){return[0,1,2,3].map(n=>Qd.readSlot(n,jd)).filter(n=>Number.isInteger(n?.data?.mapId)).sort((n,e)=>(e.ts??0)-(n.ts??0))[0]}function of(){document.title="Глеб и Лера",document.body.innerHTML=`<main class="story-picker">
    <h1>Глеб <span>и</span> Лера</h1>
    <div class="story-cards"></div>
  </main>`;let n=!1;try{const r=JSON.parse(localStorage.getItem(uS)??"null");n=Number.isInteger(r?.index)&&Array.isArray(r?.shots)}catch{}let e=!1;try{e=Number.isInteger(JSON.parse(localStorage.getItem(fS)||"null")?.index)}catch{}const t=[{id:"cinema",name:"Операция „Горничная“",saved:!!eh()},{id:"turkey",name:"Турецкие каникулы",saved:n},{id:"camp",name:"Магические каникулы",saved:e}],i=document.querySelector(".story-cards");for(const r of t){const a=document.createElement("section");a.className="story-card story-"+r.id,a.innerHTML=`<div class="story-art" aria-hidden="true"></div>
      <h2>${r.name}</h2><div class="story-actions">
      <a href="?story=${r.id}&play=new">Новая игра</a>
      ${r.saved?`<a href="?story=${r.id}&play=continue">Продолжить</a>`:""}</div>`,r.saved&&(a.querySelector("a").onclick=s=>{confirm("Начать историю заново? Следующее автосохранение заменит текущий прогресс этой истории.")||s.preventDefault()}),i.append(a)}window.onkeydown=r=>{if(document.querySelector("dialog[open]"))return;const a=Array.from(i.querySelectorAll("a")),s=a.indexOf(document.activeElement);if(r.key.startsWith("Arrow")){r.preventDefault();const o=["ArrowLeft","ArrowUp"].includes(r.key)?-1:1;a[s<0?0:(s+o+a.length)%a.length].focus()}r.code==="KeyZ"&&a[s]?.click()}}const fS="rpgatlas_camp_v1",m1=["Глеб","Лера","Марат","Дёма","Полина","Денис","Татьяна","Светлана","Юра"],lf=["Утро в Турции","Дорога в горы","Большая белая яхта","Зелёный каньон","Бухта для купания","Обед на яхте","Золотой час","Вечер в отеле","Новый день"],g1=["Таврские горы","Водохранилище","Белая яхта","Зелёный каньон","За общим столом","Закат в горах","Под луной","Бассейн","Средиземное море"],rc=[];function Vt(n,e,t,i,r,a,s){rc.push({chapter:n,place:e,action:t,goal:i,lines:r.split("|"),target:a,photo:s})}Vt(1,"hotel","pack","Соберите вещи у бассейна","1Глеб, вставай! Автобус в Зелёный каньон через полчаса.|0Я уже встал. Просто глаза ещё живут по домашнему времени.|7Воду возьми. И большое полотенце, на яхте будет остановка для купания.|4Мы с Дёмой сложили вещи на лежаках. Только теперь не помним на каких.|3Зато никто чужой не займёт сразу четыре лежака.|0Телефон, рюкзак, вода и полотенце. Обойду бассейн.");Vt(1,"hotel","walk","Встретьтесь с семьями у входа","2А меня в рюкзак можно? Я маленький.|1Марат, я тебя вчера на руках от моря несла. Ты с тех пор сильно вырос.|6Сынок, давай лучше ты будешь считать людей перед отправлением.",[192,98]);Vt(1,"hotel","walk","К выходу справа от бассейна","2Денис, Татьяна, Лера, Светлана, Юра, Глеб, Дёма, Полина… Восемь! Одного забыли!|5А кто считает?|2Ой. Девять! Теперь можно ехать.|8Две семьи в сборе. У кого билеты?|7У тебя в руке, Юра. В другой руке.",[326,257]);Vt(2,"bus","photo","Поймайте вершину в рамку","1Смотри, как быстро пальмы внизу стали маленькими.|0Давай сделаем альбом. Только договоримся, что у меня тоже будет хоть одна фотография без рюкзака.|3Я могу снять тебя с рюкзаком спереди.|4Сначала горы! После поворота будет просвет между деревьями.",void 0,0);Vt(2,"bus","photo","Снимите бирюзовое водохранилище","5Видите эту полоску между горами? Это водохранилище на реке Манавгат.|2Почему вода как у меня в коробке с красками?|6Хороший вопрос. Придётся взять с собой этот цвет домой.|1Глеб, опусти камеру чуть ниже. Вон там солнце на воде!",void 0,1);Vt(3,"pier","walk","Пройдите по причалу к Полине","8Выходим спокойно, все вещи забрали?|3Я взял даже чужую шляпу. Сейчас верну.|4Вот она! Я думала, мы поедем на маленькой лодочке, а тут целый дом с лестницами.",[323,188]);Vt(3,"pier","photo","Сфотографируйте яхту с причала","1Встань чуть дальше, чтобы нос и корма поместились вместе.|0А капитан не против, если в кадр попадёт его чай?|4Он сам кружкой машет. Снимай!",void 0,2);Vt(3,"pier","walk","Подойдите к трапу","6Марат, держись за руку. Идём по одному, трап качается.|2А когда начнётся море?|5Сегодня будет каньон. Море оставим на завтра.",[88,169]);Vt(4,"deck","walk","Подойдите к Юре у левого борта","8Слышите, мотор стал тише? Мы уже за поворотом.|0Отсюда скала такая высокая, что в экран целиком не влезает.|1Пойдём к твоему папе. Он что-то высматривает.",[55,230]);Vt(4,"deck","walk","Найдите Леру на другом борту","8Пока мы шли, я успел насчитать пять оттенков зелёного.|0И как назовём пятый?|8Так и назовём. «Тот самый зелёный, который за скалой».|1Глеб! Иди сюда, здесь две скалы почти сходятся!",[329,237]);Vt(4,"deck","photo","Снимите проход между скалами","1Давай на минутку помолчим. Слышишь эхо?|0Да. И Дёма, кажется, тоже.|3Э-э-э-хо!|4А теперь слышит весь каньон.|1Пока мы не вышли на открытую воду, сделай кадр.",void 0,3);Vt(5,"swim","balls","Соберите мячи внутри буйков","5Яхта встала. Купаемся вместе, только внутри буйков, жилеты застегнули?|2Я похож на оранжевый поплавок!|6Самый разговорчивый поплавок в бухте.|1Мячики унесло к краю площадки. Кто соберёт больше?");Vt(6,"lunch","orders","Помогите разнести обед","7Все вытерлись? Тогда за стол. Сегодня красная рыба, салат и прохладный лимонад.|3Я после заплыва готов съесть даже укроп.|4Запишите это, пожалуйста. Дома он будет отрицать.|0Я запомню, кому что подать. Говорите по очереди.");Vt(6,"lunch","photo","Сделайте семейный снимок","6Какая вкусная рыба! Лимон передайте, пожалуйста.|8За весь день мы впервые сидим все вместе и никто не торопится.|2Я тороплюсь. У меня лёд в стакане уменьшается.|1Поставим телефон на таймер. Глеб, садись рядом, тут как раз место.",void 0,4);Vt(7,"sunset","walk","Вернитесь к корме","4Тень от горы уже дотянулась до нашего стола.|5Скоро причал. Давайте соберём полотенца и проверим, всё ли на месте.|2Я уже проверил. Нас девять. Я с себя начал.",[68,245]);Vt(7,"sunset","photo","Сохраните закат над каньоном","0Вот теперь пятый зелёный стал золотым.|1Знаешь, какой кадр мне больше всего нравится? Где мы все смеёмся, а Марат смотрит на лёд.|0Давай ещё один. На память о тишине.",void 0,5);Vt(7,"pier","walk","Сойдите на причал и идите к автобусу","7Проверьте карманы у кресел. Дёма, это опять твоя шляпа?|3Теперь точно моя. Я с хозяином поменялся местами.",[329,187]);Vt(7,"return","talk","Обратно в отель","1Мы утром по этой же дороге ехали? Я ничего не узнаю.|8Утром солнце было с другой стороны. А ты почти всю дорогу смотрела в телефон.|1Я горы снимала! Вот, у меня даже есть ваша фотография в отражении.|2Разбудите меня, когда будет ужин. Только заранее, чтобы я успел проголодаться.");Vt(8,"restaurant","walk","Подойдите к семейному столику","6Я взяла фрукты и лепёшки. Остальное принесут через минутку.|4Я думала, после такого обеда есть не захочу. Потом увидела арбуз.|3Разделим последний кусочек?|4Только если режу я, а выбираешь ты.",[194,243]);Vt(8,"restaurant","talk","Вечер за столом","5Что бы вы завтра повторили?|2Обед. Два раза.|7Я бы сначала выспалась. А потом уже всё остальное.|1Пойдём на берег? Отсюда видно лунную дорожку.|0Пойдём. Я только возьму телефон. На этот раз без рюкзака.");Vt(8,"night","photo","Снимите лунную дорожку","1Как здесь тихо. Из ресторана даже музыки не слышно.|0Я всё ещё чувствую, как палуба под ногами качается.|1А я закрываю глаза и вижу тот поворот, где скалы были совсем рядом.|0Сделаем один снимок и просто посидим?",void 0,6);Vt(8,"room","talk","Спокойной ночи","1Я уже у себя в номере. Ты фотографии сохранил?|0Да. Последняя чуть смазалась, зато на ней видно звёзды.|1Не удаляй. Спокойной ночи, Глеб.|0Спокойной ночи, Лера. Завтра встречаемся у бассейна.");Vt(9,"hotel","walk","Утро • встретьте Марата у воды","0Проснулся до будильника. Так вот что значит выспаться!|1У нас уже целый план. Марат затеял турнир в бассейне, а Полина нашла на берегу полосатую ракушку.|2Сначала ко мне! Я всё приготовил.",[48,252]);Vt(9,"pool","balls","Соберите все мячи в бассейне","2Сегодня правила сложнее. Мячики уплывают от тебя!|0А кто делает волны?|2Это секрет. Дёма, не останавливайся!");Vt(9,"hotel","photo","Снимите бассейн и пальмы","1Посмотри, в воде отразился весь отель.|0И один очень довольный чемпион.|2Подождите, я ещё раз улыбнусь!",void 0,7);Vt(9,"beach","shells","Отыщите ракушки на песке","4Покажу, где искать. Волна отступает, и ракушки на секунду блестят.|1Давай выложим ими на песке маленький каньон.|0А потом оставим их здесь. Пусть следующая волна всё перестроит.");Vt(9,"beach","volley","Отбейте подачи Дёмы","3Глеб, к сетке! Я подаю, ты принимаешь.|0Уговор. Только без твоей легендарной подачи в соседний отель.|3Сегодня ветер в другую сторону.");Vt(9,"beach","photo","Последний кадр на берегу","7Всем пора в тень. Пить кто-нибудь будет?|8Я пока подержу ваши тапочки. Только объясните, откуда у нас девятнадцать штук.|1Смотри, Глеб. На горизонте белый парус. Им и закончим альбом.",void 0,8);Vt(9,"beach","talk","На берегу","0Помнишь, мы хотели привезти домой цвет воды?|1Теперь их у нас целых два. Морской и тот самый, за скалой.|2А покажете, как я смотрю на лёд?|0Конечно. Садись поближе. Начнём с самого утра.");const v1={"К выходу справа от бассейна":["6У нас два свободных места у окна. Как поделим?","Отдать младшим","Поменяться на обратном пути","2Я буду рассказывать вам всё, что увижу. Даже если вы тоже видите.|4Тогда рассказывай шёпотом, я ещё не совсем проснулась.","3Только запомните, я первый на обратном пути.|8Записал в билете. Теперь это официальный документ."],"Поймайте вершину в рамку":["4Я делаю путевой дневник. Как назовём первую страницу?","Девять пассажиров","Выше облаков","2И водитель! А ещё у водителя на зеркале игрушечный верблюд.|4Ладно, напишу мелким почерком про верблюда.","1Посмотри вниз, на повороте облако зацепилось за сосны.|0Значит, у нас уже есть и название, и обложка."],"Снимите бирюзовое водохранилище":["2А если бы у нас была своя яхта, что бы ты на неё взял?","Удочку","Телескоп","5У твоего деда была такая длинная удочка, что в автомобиль её грузили через багажник.|2Тогда на носу сделаем специальную полку.","1На воде телескоп будет качаться. Вчера я даже с балкона с трудом поймала луну.|0Зато со стороны будет казаться, что мы открываем новые планеты."],"Подойдите к трапу":["8Капитан просил придумать имя нашей команде. Что скажем?","Девятый вал","Два семейства","3Звучит грозно. А если волна и правда поднимется?|7Тогда девятый вал дружно сядет и возьмётся за поручни.","4Как будто мы два семейства дельфинов.|6Дельфины, кстати, узнают друг друга по голосу. Я вас тоже издалека узнаю."],"Найдите Леру на другом борту":["8Давай проверим наблюдательность. Что ты первым заметил на скалах?","Сосны у самой воды","Светлые полоски","8Не представляю, как они там держатся. Вон та большая выросла из одной трещинки.|0И у неё, наверное, самый красивый вид на всём побережье.","8Похоже на страницы книги. Дёма сказал, что это горы в полосатых купальниках.|0Хорошо, что мы его взяли. Без него экскурсия была бы слишком серьёзной."],"Соберите мячи внутри буйков":["1Марат просит придумать название для нашей команды пловцов.","Бирюзовые дельфины","Быстрые тапочки","2Тогда у нас будет свисток, как у настоящего дельфина!|5Давайте без свистка. Покажем плавниками, что готовы.","2А можно я буду правым тапочком?|3Я левым! Главное не потерять друг друга, как на пляже вчера."],"Сделайте семейный снимок":["7Давайте на счёт три все скажут одно слово. Какое?","Каньон","Лимонад","3У меня во рту целый огурец. Можно я просто подниму большой палец?|4Уже поздно, ты попал в кадр с огурцом.","2А мне можно ещё лимонада?|6Вот поэтому на всех семейных фотографиях я кому-то что-то наливаю."],"Вернитесь к корме":["4Я рисую наш маршрут по памяти. Помоги, где мы видели маленький водопад?","Сразу за поворотом","Возле сосны","1Я тоже помню поворот. Сначала стало прохладно, а потом услышали воду.|4Нарисую там каплю. Будет наш условный знак.","5Там было столько сосен, что придётся уточнить.|0У той, которая росла почти горизонтально. Будто решила заглянуть в воду."],"Обратно в отель":["1Давай сыграем. Что ты вспомнишь об этой поездке через год?","Эхо в ущелье","Наш обед","3Эхо могу напомнить прямо сейчас!|6В автобусе у нас тихий час. Повтори про себя.","1Я запомню, как папа пытался отрезать лимон ребром ложки.|5Всё получилось. И это главное."],"Вечер за столом":["7Завтра у нас свободное утро. Кто берётся всех разбудить?","Я поставлю будильник","Поручим Марату","0Поставлю два. Один рядом, второй в дальнем углу номера.|1Только не перепутай с таймером для фотографий.","2Я могу в шесть утра!|8Так. Теперь срочно выбираем другого ответственного."],"Снимите лунную дорожку":["1Если бы можно было отправить домой один звук, что бы ты записал?","Прибой","Голоса за ужином","0Сначала слышно, как вода бежит вперёд. А потом тихо перекатываются камешки.|1Давай запишем. Зимой будем включать, когда за окном снег.","1Особенно тот момент, когда мы одновременно потянулись за арбузом.|0И на несколько секунд стало очень тихо."],"Отыщите ракушки на песке":["4У нас уже есть белая и розовая. Какую будем искать теперь?","Полосатую","С перламутром","4Вчера я нашла такую. Думала, что это камешек, а там целый узор.|1Поищем поближе к воде, там их лучше видно.","1Если повернуть её к солнцу, она будет переливаться всеми цветами.|4И не придётся искать краски для нашего каньона."],"Последний кадр на берегу":["1Как подпишем последний кадр?","До следующего лета","Здесь были мы","0И оставим место в альбоме. Вдруг ещё куда-нибудь поедем вместе.|1В следующий раз рюкзак собираю я.","2Только меня тоже подпишите. А то я за всеми стою и видно одну кепку.|3Поверь, эту кепку мы узнаем где угодно."]},_1=[[["Листья финиковой пальмы",336,31],["Гребень дальних гор",173,86],["Полоска бирюзовой воды",210,230]],[["Лучи между скалами",246,29],["Сосны у левого берега",37,119],["Отражение скалы справа",328,214]],[["Турецкий флаг",346,72],["Радар над рубкой",253,29],["Середина причала",192,177]],[["Спасательный круг слева",19,205],["Узкий проход вдали",192,111],["Правая лестница",336,161]],[["Самый младший за столом",192,133],["Глеб в очках",318,128],["Салат в центре",192,192]],[["Солнце над гребнем",249,12],["Золотая дорожка на воде",255,146],["Правый спасательный круг",364,205]],[["Луна",245,37],["Пальма слева",43,96],["Пена на песке",204,214]],[["Главный вход в отель",192,99],["Дно бассейна",165,194],["Цветы справа внизу",360,252]],[["Белый парус",283,65],["Волейбольная сетка",41,153],["Правый соломенный зонт",355,136]]],dS={RPGATLAS_BUS_JOURNEY:"Автобус до торгового центра",RPGATLAS_CAR_JOURNEY:"Поездка домой",RPGATLAS_ROOM_FINALE:"Последний вечер",RPGATLAS_SHOW_STATS:"Итоги истории",RPGATLAS_SNOW_RIDE:"Снежное приключение",burger:"Собери чикенбургер",wings:"Крылышки на заказ",popcorn:"Лови попкорн!"};function ac(n,e=[]){const t=n.flatMap((i,r)=>Object.values(i).flatMap(a=>Array.isArray(a)?(Array.isArray(a[0])?a:[a]).flatMap(o=>o[0]?.t?ac(o,[...n.slice(r+1),...e]):[]):[]));return[[...n,...e],...t]}function th(n,e){const t=new Map;for(const s of n.maps)for(const o of s.events)for(const l of o.pages)for(const c of ac(l.commands))c.forEach((u,d)=>{if(u.t!=="transfer"||u.mapId==null||u.x==null||u.y==null)return;const h=c.slice(d+1).find(v=>v.t==="questComplete")?.questId??l.cond.questId;(!t.has(u.mapId)||h&&!t.get(u.mapId)?.questId)&&t.set(u.mapId,{x:u.x,y:u.y,questId:h})});const i=n.maps.map(s=>({id:"map-"+s.id,label:s.name,group:"Локации",mapId:s.id,spawn:s.id===n.system.startMapId?void 0:t.get(s.id),questId:e.find(o=>o.mapId===s.id)?.id||t.get(s.id)?.questId})),r=e.flatMap(s=>{const o=n.maps.find(c=>c.id===s.mapId)?.events.find(c=>c.id===s.eventId);if(!o)return[];const l=o.pages.find(c=>c.cond.questId===s.id&&c.cond.questStatus==="active");return[{id:"quest-"+s.id,group:s.chapter,label:n.quests.find(c=>c.id===s.id)?.name??o.name,mapId:s.mapId,eventId:o.id,questId:s.id,commands:l?.commands}]}),a=new Map;for(const s of n.maps)for(const o of s.events)for(const l of o.pages){for(const c of ac(l.commands))c.forEach((u,d)=>{const f=u.code?.match(/^return window\.(RPGATLAS_\w+)\((?:"([^"]+)")?/),h=f?.[2]??f?.[1]??(u.t==="scrollText"?"credits":void 0);!h||a.has(h)||a.set(h,{id:"scene-"+h,group:f?.[1]==="RPGATLAS_MINIGAME"||h==="RPGATLAS_SNOW_RIDE"?"Мини-игры":"Кат-сцены",label:dS[h]??(h==="credits"?"Титры":o.name),mapId:s.id,eventId:o.id,questId:l.cond.questId,commands:[...c.slice(0,d).filter(v=>["questAdvanceObj","questComplete","item","switch","var","selfsw"].includes(v.t)),...c.slice(d)]})});if(l.trigger==="auto"&&l.commands.some(c=>c.t==="text")){const c=l.commands.some(u=>u.t==="questStart")&&s.id===n.system.startMapId?"intro":"auto-"+s.id+"-"+o.id;a.set(c,{id:"scene-"+c,group:"Кат-сцены",label:o.name,mapId:s.id,eventId:o.id,questId:l.cond.questId,commands:l.commands})}}return[...i,...r,...a.values()]}const hS={hotel:"Отель",bus:"Поездка на автобусе",pier:"Причал",deck:"Яхта · Каньон",swim:"Купание",lunch:"Обед на яхте",sunset:"Каньон на закате",return:"Обратный автобус",restaurant:"Ресторан отеля",night:"Ночной пляж",room:"Номера отеля",pool:"Бассейн",beach:"Дневной пляж"};function nh(){return[...rc.map((n,e)=>({id:"step-"+e,group:n.chapter+". "+lf[n.chapter-1],label:hS[n.place]+" · "+n.goal,step:e})),{id:"album",group:lf.at(-1),label:"Финал · Фотоальбом",step:rc.length}]}function pS(){const n=new URLSearchParams(location.search),e=n.get("story");let t=()=>A.map?"map-"+A.map.id:"",i,r;function a(){const c=Ar.at(-1);if(i?.())return!0;if(c?.el?.matches(".scrolltextwin"))c.onKey("cancel");else if(c?.el?.matches(".msgwin,.bus-journey:not(.snow-ride)"))Lr(c);else return!1;return!0}function s(c,u){location.assign("demo.html?"+new URLSearchParams({story:c,debug:u}))}async function o(){if(r){r.close();return}const c=document.createElement("dialog");r=c,c.className="demo-debug",c.innerHTML=`<form method="dialog"><button aria-label="Закрыть">Закрыть</button></form>
      <h2>Меню разработчика</h2>
      <label>История <select><option value="cinema">Операция „Горничная“</option><option value="turkey">Турецкие каникулы</option><option value="camp">Магические каникулы</option></select></label>
      <div class="demo-debug-actions">
        <button data-debug="restart">Перезапустить сцену</button>
        <button data-debug="skip">Пропустить диалог или кат-сцену</button>
        <a href="demo.html">Главное меню</a>
      </div>
      <p role="status">Переходы используют временный прогресс.</p><div class="demo-debug-list"></div>`,document.body.append(c),c.addEventListener("close",()=>{c.remove(),r=void 0},{once:!0});const u=c.querySelector("select");u.value=e==="camp"?"camp":e==="turkey"?"turkey":"cinema";const d=c.querySelector(".demo-debug-list"),f=c.querySelector("[role=status]"),h=c.querySelector('[data-debug="restart"]');h.disabled=!e||!(t()||n.get("debug")),h.onclick=()=>s(e,t()||n.get("debug")),c.querySelector('[data-debug="skip"]').onclick=()=>{a()?c.close():f.textContent=Ar.at(-1)?.el?.matches(".choicewin")?"Выберите ответ, чтобы продолжить сюжет.":"Сейчас нет диалога или кат-сцены."};let v;async function x(){const m=u.value;d.textContent="Загрузка списка…";try{const p=m==="camp"?ff:m==="turkey"?nh():await(v??=Promise.all(["project","objectives"].map(async R=>{const y=await fetch("demo/"+R+".json");if(!y.ok)throw new Error(String(y.status));return y.json()})).then(([R,y])=>th(R,y)));if(u.value!==m||!c.open)return;const C=new Map;d.replaceChildren();for(const R of p){let y=C.get(R.group);if(!y){y=document.createElement("section");const S=document.createElement("h3");S.textContent=R.group,y.append(S),C.set(R.group,y),d.append(y)}const b=document.createElement("button");b.textContent=R.label,b.dataset.destination=R.id,b.onclick=()=>s(m,R.id),y.append(b)}}catch{u.value===m&&(v=void 0,d.textContent="Не удалось загрузить список сцен.")}}u.onchange=()=>void x(),c.showModal(),x()}window.addEventListener("keydown",c=>{c.key==="F2"?(c.preventDefault(),c.stopImmediatePropagation(),c.repeat||o()):r?.open&&!["Escape","Tab"].includes(c.key)&&c.target===document.body&&c.preventDefault()},!0),document.addEventListener("keydown",c=>{r?.open&&c.stopImmediatePropagation()},!0);const l=[];return document.addEventListener("click",c=>{if(!(c.target instanceof Element)||!c.target.closest(".story-picker h1, .valley-header h1")||e&&e!=="camp"&&!n.has("debug"))return;const u=performance.now();for(l.push(u);u-l[0]>1700;)l.shift();l.length===5&&(l.length=0,o())}),{track(c,u){t=c,i=u}}}async function Ps(n){const e=await fetch(n);if(!e.ok)throw new Error(`HTTP ${e.status}: ${n}`);return e.json()}function mS(){const n=document.querySelector(".valley-controls");if(n){cf(n);for(const e of n.querySelectorAll("button[data-action]")){const t=e.dataset.action;uf(e,i=>{e.classList.toggle("held",i),A.Input.setTouchAction(t,i)}),e.addEventListener("click",i=>{i.detail===0&&(A.Input.setTouchAction(t,!0),A.Input.setTouchAction(t,!1))})}}}async function gS(){const n=new URLSearchParams(location.search),e=n.get("story"),t=pS();if(!e){of();return}const i=n.get("play");if(i){const x=new URL(location.href);x.searchParams.delete("play"),history.replaceState(history.state,"",x)}const r=e==="camp",a=e==="turkey",[s,o,l,c]=await Promise.all([Ps("demo/project.json"),Ps("demo/assets.json"),Ps("demo/objectives.json"),Ps("demo/ambient.json")]),u=r?ff:a?nh():th(s,l),d=u.find(x=>x.id===n.get("debug"));if(r&&n.has("debug")&&!d){of();return}d&&(Qd.useTemporaryStorage(),!r&&!a&&(A.startHostedScene=async()=>{const{teleportCinema:x}=await cr(async()=>{const{teleportCinema:m}=await import("./debug-cinema-DSfUrukg.js");return{teleportCinema:m}},__vite__mapDeps([0,1,2]));await x(s,u,d)})),!d&&!r&&!a&&i&&(A.startHostedScene=async()=>{const{newGame:x,showTitle:m}=await cr(async()=>{const{newGame:C,showTitle:R}=await import("./title-DeO5HfXX.js").then(y=>y.aa);return{newGame:C,showTitle:R}},__vite__mapDeps([1,2]));if(i==="new"){await x();return}const p=eh();if(p)try{const{applySave:C}=await cr(async()=>{const{applySave:R}=await import("./save-DGdbUBD6.js").then(y=>y.d);return{applySave:R}},[]);await C(p.data);return}catch{A.scene="title"}m()});let f="";const h=(x,m)=>async(...p)=>{f="scene-"+x;try{return await m(...p)}finally{f=""}};t.track(()=>{if(f)return f;if(Ar.at(-1)?.el?.matches(".scrolltextwin"))return"scene-credits";if(d?.mapId===A.map?.id&&d?.id)return d.id;const x=l.find(m=>m.mapId===A.map?.id&&G.quests[m.id]?.status==="active");return x?"quest-"+x.id:A.map?"map-"+A.map.id:""}),Object.assign(window,{RPGATLAS_PROJECT:s,RPGATLAS_ASSETS:r?[...o,...sh]:a?[...o,...hf]:o,RPGATLAS_GAME_ID:r?"camp":a?"turkey":jd,RPGATLAS_MINIGAME:x=>h(x,qM)(x),RPGATLAS_BUS_JOURNEY:h("RPGATLAS_BUS_JOURNEY",Cp),RPGATLAS_LEAD:tS,RPGATLAS_CAR_JOURNEY:h("RPGATLAS_CAR_JOURNEY",iS),RPGATLAS_SNOW_RIDE:h("RPGATLAS_SNOW_RIDE",rS),RPGATLAS_ROOM_FINALE:h("RPGATLAS_ROOM_FINALE",aS),RPGATLAS_SHOW_STATS:h("RPGATLAS_SHOW_STATS",eS),RPGATLAS_TIMER_LEFT:()=>et.timer.frames}),r||a?(document.body.classList.add("turkey"),document.querySelector("h1").textContent=s.system.title=r?"Магические каникулы":"Турецкие каникулы",document.querySelector("#demo-loading").textContent="Загрузка каньона…"):document.querySelector("header").insertAdjacentHTML("beforeend",'<a href="demo.html">К историям</a>'),A.externalTimerHud=!0,A.saveMigration=jM,await cr(()=>import("./main-22j1a9-9.js"),__vite__mapDeps([3,2,1]));const{autosaveNow:v}=await cr(async()=>{const{autosaveNow:x}=await import("./save-DGdbUBD6.js").then(m=>m.d);return{autosaveNow:x}},[]);if(Object.assign(window,{RPGATLAS_DEMO_AUTOSAVE:v}),mS(),r){const{holidayCamp:x}=await cr(async()=>{const{holidayCamp:m}=await import("./camp-DuCaeKI-.js");return{holidayCamp:m}},[]);await x(d?.step,i==="new",t.track),document.getElementById("demo-loading")?.remove();return}if(a){const{holiday:x}=await cr(async()=>{const{holiday:m}=await import("./turkey-BRXf4EhA.js");return{holiday:m}},[]);await x(d?.step,i==="new",t.track),document.getElementById("demo-loading")?.remove();return}$M(l,7),GM(c),sS(),document.getElementById("demo-loading")?.remove()}gS().catch(n=>{const e=document.getElementById("demo-loading");e&&(e.textContent="Не удалось загрузить игру. Обновите страницу."),console.error(n)});export{fb as $,lt as A,Ei as B,wr as C,sb as D,Ji as E,Od as F,G,zr as H,zc as I,Pf as J,pi as K,rb as L,AS as M,Pn as N,_b as O,Nd as P,vb as Q,bt as R,gb as S,Lp as T,Np as U,Dp as V,Op as W,sl as X,ub as Y,db as Z,_n as _,A as a,mf as a$,cb as a0,$n as a1,ib as a2,Ff as a3,ga as a4,Nf as a5,Bc as a6,lb as a7,hb as a8,pb as a9,gM as aA,f1 as aB,co as aC,c1 as aD,oo as aE,Ip as aF,Df as aG,mb as aH,ol as aI,Pd as aJ,wc as aK,tb as aL,Ar as aM,Qd as aN,Js as aO,Up as aP,Pp as aQ,mo as aR,yb as aS,nb as aT,Fp as aU,eb as aV,u1 as aW,LS as aX,Ch as aY,Ih as aZ,Cc as a_,Tb as aa,WS as ab,HS as ac,et as ad,Lr as ae,ma as af,cr as ag,ab as ah,ob as ai,xb as aj,DS as ak,Sb as al,bb as am,Eb as an,wb as ao,fn as ap,za as aq,OS as ar,YS as as,Mp as at,jS as au,By as av,Ny as aw,s1 as ax,qp as ay,li as az,ac as b,SS as b$,Qb as b0,IS as b1,Kb as b2,Hb as b3,lM as b4,h1 as b5,DM as b6,o1 as b7,d1 as b8,n1 as b9,$S as bA,CS as bB,Jy as bC,ZS as bD,a1 as bE,Pb as bF,jb as bG,r1 as bH,Zb as bI,xh as bJ,VS as bK,zS as bL,GS as bM,qS as bN,KS as bO,JS as bP,TS as bQ,BS as bR,XS as bS,QS as bT,kS as bU,RS as bV,pf as bW,_h as bX,Yb as bY,bS as bZ,ES as b_,i1 as ba,so as bb,IM as bc,or as bd,qa as be,dy as bf,Gd as bg,Xy as bh,Cb as bi,FM as bj,Rb as bk,t1 as bl,xM as bm,zM as bn,kM as bo,p1 as bp,Rc as bq,ju as br,Ah as bs,Lb as bt,Qy as bu,e1 as bv,FS as bw,Ib as bx,NS as by,US as bz,tS as c,ir as c0,PS as c1,aM as c2,Jb as c3,$b as c4,vS as c5,fS as c6,lh as c7,ff as c8,yS as c9,oh as ca,_S as cb,ah as cc,xS as cd,MS as ce,uS as cf,rc as cg,g1 as ch,lf as ci,v1 as cj,_1 as ck,m1 as cl,ch as cm,Vb as d,l1 as e,Bp as f,wS as g,Mb as h,UM as i,Db as j,Nb as k,Bb as l,zp as m,Ub as n,Fb as o,Ab as p,Ob as q,Ac as r,Zd as s,ao as t,kb as u,zb as v,Gb as w,Wb as x,Xb as y,qb as z};
