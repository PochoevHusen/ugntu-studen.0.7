-- SQL for freshmen info
-- Regenerated from backend/data/ugntu.sqlite on 2026-04-27T23:51:48.043Z

DELETE FROM freshmen_steps WHERE freshmen_info_id = 1;
DELETE FROM freshmen_info WHERE id = 1;

INSERT INTO freshmen_info (id, title_ru, title_en, title_zh, title_ar, title_fr, title_es, title_tk, title_uz, title_tg, title_kk) VALUES (1, 'Информация для поступающих', 'Information for Applicants', '申请人须知', 'معلومات للمتقدمين', 'Informations pour les candidats', 'Información para los solicitantes', 'Dalaşgärler üçin maglumat', 'Ariza beruvchilar uchun ma''lumot', 'Маълумот барои довталабон', 'Өтініш берушілер үшін ақпарат');

INSERT INTO freshmen_steps (id, freshmen_info_id, title_ru, title_en, title_zh, title_ar, title_fr, title_es, title_tk, title_uz, title_tg, title_kk, content_ru, content_en, content_zh, content_ar, content_fr, content_es, content_tk, content_uz, content_tg, content_kk, sort_order) VALUES (11, 1, 'Шаг 1: Пересечение границы и Миграционная карта', 'Step 1: Border Crossing and Migration Card', '第 1 步：过境和移民卡', 'الخطوة 1: بطاقة عبور الحدود والهجرة', 'Étape 1 : Carte de passage des frontières et de migration', 'Paso 1: Tarjeta de Paso Fronterizo y Migración', '1-nji ädim: Serhet geçelgesi we Migrasiýa kartasy', '1-qadam: Chegarani kesib o''tish va migratsiya kartasi', 'Қадами 1: Убури сарҳадӣ ва корти муҳоҷират', '1-қадам: шекарадан өту және көші-қон картасы', 'Ваша легальность в России начинается в аэропорту/на вокзале.

Цель визита: В миграционной карте СТРОГО подчеркните или впишите «УЧЕБА» (EDUCATION). Любая другая цель (работа, туризм) — это отчисление и депортация.

Проверка ФИО: Данные в карте должны буква в букву совпадать с вашим паспортом (или его нотариальным переводом).

Сохранность: Сделайте фото миграционной карты на телефон. Оригинал храните в паспорте — без него вас не заселят и не зарегистрируют.', 'Your legality in Russia begins at the airport/train station.

Purpose of visit: In the migration card STRICTLY check or write "EDUCATION". Any other purpose (work, tourism) means expulsion and deportation.

Name verification: The data in the card must match your passport letter by letter (or its notarized translation).

Safekeeping: Take a photo of the migration card on your phone. Keep the original in your passport — without it you will not be settled or registered.', '您在俄罗斯的合法性从机场/火车站开始。

访问目的：在移民卡上严格划线或写上“教育”。任何其他目的（工作、旅游）都意味着驱逐和递解出境。

全名验证：卡上的数据必须与您的护照（或其经过公证的翻译件）逐字匹配。

安全：用手机拍摄移民卡的照片。将原件保存在您的护照中 - 如果没有它，您将无法获得住宿或登记。', 'شرعيتك في روسيا تبدأ من المطار/محطة القطار.

الغرض من الزيارة: ضع خطًا واضحًا أو اكتب "التعليم" على بطاقة الهجرة. أي غرض آخر (العمل، السياحة) يعني الطرد والترحيل.

التحقق من الاسم الكامل: يجب أن تتطابق البيانات الموجودة على البطاقة حرفًا بحرف مع جواز سفرك (أو ترجمته الموثقة).

الأمان: التقط صورة لبطاقة الهجرة على هاتفك. احتفظ بالأصل في جواز سفرك - فبدونه لن يتم إيوائك أو تسجيلك.', 'Votre légalité en Russie commence à l''aéroport/à la gare.

Objet de la visite : Soulignez STRICTEMENT ou écrivez « ÉDUCATION » sur la carte de migration. Toute autre fin (travail, tourisme) entraîne l''expulsion et la déportation.

Vérification du nom complet : Les données de la carte doivent correspondre lettre par lettre à votre passeport (ou sa traduction notariée).

Sécurité : prenez une photo de la carte de migration sur votre téléphone. Conservez l''original dans votre passeport - sans lui, vous ne serez ni hébergé ni enregistré.', 'Su legalidad en Rusia comienza en el aeropuerto/estación de tren.

Objeto de la visita: Subrayar ESTRICTAMENTE o escribir “EDUCACIÓN” en la tarjeta de migración. Cualquier otro fin (trabajo, turismo) significa expulsión y deportación.

Verificación de nombre completo: Los datos de la tarjeta deben coincidir letra por letra con su pasaporte (o su traducción notariada).

Seguridad: Tome una foto de la tarjeta de migración en su teléfono. Guarde el original en su pasaporte; sin él, no podrá alojarse ni registrarse.', 'Russiýada kanunylygyňyz howa menzilinde / demir ýol menzilinde başlaýar.

Saparyň maksady: Migrasiýa kartasyna “BILIM” ýazyň. Islendik başga maksat (iş, syýahatçylyk) ýurtdan çykarmak we deportasiýa diýmekdir.

Doly ady barlamak: Kartadaky maglumatlar pasportyňyz (ýa-da notarius tarapyndan tassyklanan terjimesi) bilen harp bilen gabat gelmelidir.

Howpsuzlyk: Telefonyňyzda migrasiýa kartasyny surata alyň. Asyl nusgasyny pasportyňyzda saklaň - onsuz siz ýerleşdirilmersiňiz ýa-da hasaba alynmarsyňyz.', 'Rossiyadagi qonuniyligingiz aeroport/poezd stantsiyasida boshlanadi.

Tashrifdan maqsad: migratsiya kartasiga “TA’LIM” so‘zining tagiga QAT’IQ chizing yoki yozing. Boshqa har qanday maqsad (ish, turizm) chiqarib yuborish va deportatsiya qilishni anglatadi.

To''liq ismni tekshirish: kartadagi ma''lumotlar pasportingiz (yoki uning notarial tasdiqlangan tarjimasi) bilan harfma-harf mos kelishi kerak.

Xavfsizlik: Telefoningizda migratsiya kartasini suratga oling. Asl nusxasini pasportingizda saqlang - busiz siz joylashmaysiz yoki ro''yxatga olinmaysiz.', 'Қонунии шумо дар Русия аз фурудгоҳ/вокзал оғоз мешавад.

Мақсади боздид: Дар корти муҳоҷират ҚАТЪИЯН зери зерро гузоред ё “МАҲСУЛОТ” нависед. Ҳар як ҳадафи дигар (кор, сайёҳӣ) маънои ихроҷ ва депортатсияро дорад.

Тафтиши номи пурра: Маълумот дар корт бояд ҳарф ба ҳарф бо шиносномаи шумо (ё тарҷумаи нотариалии он) мувофиқат кунад.

Амният: Дар телефони худ корти муҳоҷиратро акс гиред. Нусхаи аслиро дар шиносномаи худ нигоҳ доред - бе он шумо ҷойгир карда намешавед ва ба қайд гирифта намешавед.', 'Сіздің Ресейдегі заңдылығыңыз әуежайдан/вокзалдан басталады.

Бару мақсаты: Көші-қон картасында ҚАТАҢ астын сызу немесе «БІЛІМ» деп жазу. Кез келген басқа мақсат (жұмыс, туризм) шығару және жер аударуды білдіреді.

Толық аты-жөнін тексеру: Карточкадағы деректер төлқұжатыңызбен (немесе оның нотариалды куәландырылған аудармасымен) әріпке сәйкес келуі керек.

Қауіпсіздік: телефонда тасымалдау картасының суретін түсіріңіз. Түпнұсқаны төлқұжатыңызда сақтаңыз - онсыз сізді орналастыру немесе тіркеуге болмайды.', 1);
INSERT INTO freshmen_steps (id, freshmen_info_id, title_ru, title_en, title_zh, title_ar, title_fr, title_es, title_tk, title_uz, title_tg, title_kk, content_ru, content_en, content_zh, content_ar, content_fr, content_es, content_tk, content_uz, content_tg, content_kk, sort_order) VALUES (12, 1, 'Шаг 2: Прибытие в университет (Отдел 339)', 'Step 2: Arrival at the University (Office 339)', '第二步：到达大学（339系）', 'الخطوة الثانية: الوصول إلى الجامعة (القسم 339)', 'Étape 2 : Arriver à l''Université (Département 339)', 'Paso 2: Llegada a la Universidad (Departamento 339)', '2-nji ädim: Uniwersite geliň (339 bölüm)', '2-qadam: Universitetga kelish (339-bo''lim)', 'Қадами 2: Ба донишгоҳ ворид шавед (Шӯъбаи 339)', '2-қадам: Университетке келу (339-кафедра)', 'Ваша первая точка в кампусе — Корпус 1, каб. 339 (Отдел по работе с иностранными учащимися).

Срок: Явиться нужно в течение 1-3 рабочих дней после приезда.

Зачем: Здесь вас зафиксируют как прибывшего студента, проверят оригиналы документов об образовании и выдадут направление на заселение в общежитие.

Документы: Паспорт, миграционная карта, аттестат/диплом.', 'Your first point on campus — Building 1, office 339 (Department for Work with International Students).

Deadline: You must appear within 1-3 working days after arrival.

Why: Here you will be registered as an arriving student, your original education documents will be checked, and you will receive a referral for dormitory settlement.

Documents: Passport, migration card, certificate/diploma.', '您到达校园的第一个地点是 1 号楼的房间。 339（外国学生工作部）。

截止日期：您必须在抵达后 1-3 个工作日内到达。

原因：在这里，您将被登记为抵达学生，将检查您的教育文件原件，并指示您入住宿舍。

文件：护照、移民卡、证书/文凭。', 'نقطتك الأولى في الحرم الجامعي هي المبنى رقم 1، الغرفة. 339 (قسم العمل مع الطلاب الأجانب).

الموعد النهائي: يجب عليك الحضور خلال 1-3 أيام عمل بعد الوصول.

السبب: هنا سيتم تسجيلك كطالب قادم، وسيتم التحقق من أصول مستنداتك التعليمية وسيتم إعطاؤك توجيهات لتسجيل الدخول إلى السكن.

الوثائق: جواز السفر، بطاقة الهجرة، الشهادة / الدبلوم.', 'Votre premier point sur le campus est le bâtiment 1, salle. 339 (Département pour le travail avec les étudiants étrangers).

Date limite : Vous devez vous présenter dans les 1 à 3 jours ouvrables suivant votre arrivée.

Pourquoi : Ici, vous serez enregistré en tant qu''étudiant arrivant, les originaux de vos documents scolaires seront vérifiés et vous recevrez des instructions pour vous enregistrer dans le dortoir.

Documents : Passeport, carte de migration, certificat/diplôme.', 'Su primer punto en el campus es el Edificio 1, sala. 339 (Departamento de trabajo con estudiantes extranjeros).

Fecha límite: Debes presentarte dentro de 1-3 días hábiles después de tu llegada.

Por qué: Aquí se le registrará como estudiante entrante, se comprobarán los originales de sus documentos educativos y se le darán instrucciones para registrarse en el dormitorio.

Documentos: Pasaporte, cédula de migración, cédula/diploma.', 'Uniwersitet şäherçesindäki ilkinji nokadyňyz 1-nji jaý. 339 (Daşary ýurtly talyplar bilen işlemek bölümi).

Giriş möhleti: Gelenden soň 1-3 iş gününiň dowamynda görkezmeli.

Näme üçin: Bu ýerde gelen talyp hökmünde hasaba alarsyňyz, bilim resminamalaryňyzyň asyl nusgalary barlanar we umumy ýaşaýyş jaýyna barlamak üçin görkezmeler berler.

Resminamalar: Pasport, migrasiýa kartasy, şahadatnama / diplom.', 'Kampusdagi birinchi joyingiz 1-bino, xona. 339 (Chet ellik talabalar bilan ishlash bo''limi).

Muddati: Siz kelganingizdan keyin 1-3 ish kuni ichida ko''rishingiz kerak.

Nima uchun: Bu yerda siz kelgan talaba sifatida ro''yxatdan o''tasiz, ta''lim hujjatlarining asl nusxalari tekshiriladi va sizga yotoqxonaga kirish uchun yo''riqnoma beriladi.

Hujjatlar: Pasport, migratsiya kartasi, sertifikat/diplom.', 'Нуқтаи аввалини шумо дар шаҳраки донишҷӯён бинои 1, ҳуҷра аст. 339 (Шӯъбаи кор бо донишҷӯёни хориҷӣ).

Мӯҳлати ниҳоӣ: Шумо бояд дар давоми 1-3 рӯзи корӣ пас аз расидан нишон диҳед.

Чаро: Дар ин ҷо шумо ҳамчун донишҷӯи воридшаванда ба қайд гирифта мешавед, нусхаи аслии ҳуҷҷатҳои таҳсилатон санҷида мешавад ва ба шумо барои ворид шудан ба хобгоҳ дастур дода мешавад.

Ҳуҷҷатҳо: Паспорт, корти муҳоҷират, шаҳодатнома/диплом.', 'Студенттік қалашықтағы бірінші орын - 1 корпус, бөлме. 339 (Шетелдік студенттермен жұмыс бөлімі).

Мерзімі: Сіз келгеннен кейін 1-3 жұмыс күні ішінде келуіңіз керек.

Неліктен: Мұнда сіз келген студент ретінде тіркелесіз, білім туралы құжаттарыңыздың түпнұсқалары тексеріліп, жатақханаға кіруге нұсқау беріледі.

Құжаттар: Паспорт, көші-қон картасы, сертификат/диплом.', 2);
INSERT INTO freshmen_steps (id, freshmen_info_id, title_ru, title_en, title_zh, title_ar, title_fr, title_es, title_tk, title_uz, title_tg, title_kk, content_ru, content_en, content_zh, content_ar, content_fr, content_es, content_tk, content_uz, content_tg, content_kk, sort_order) VALUES (13, 1, 'Шаг 3: Заселение в общежитие (Кольцевая 3/1 и ваш корпус)', 'Step 3: Dormitory Settlement (Koltsevaya 3/1 and your building)', '第 3 步：入住旅舍（Koltsevaya 3/1 和您的大楼）', 'الخطوة 3: تسجيل الوصول إلى النزل (Koltsevaya 3/1 والمبنى الخاص بك)', 'Étape 3 : Enregistrement à l''auberge (Koltsevaya 3/1 et votre bâtiment)', 'Paso 3: Regístrese en el albergue (Koltsevaya 3/1 y su edificio)', '3-nji ädim: Umumy ıaşaıyş jaıyna girmek (Koltsewaýa 3/1 we jaýyňyz)', '3-qadam: yotoqxonaga ro''yxatdan o''tish (Koltsevaya 3/1 va sizning bino)', 'Қадами 3: Бақайдгирӣ ба хобгоҳ (Колтсевая 3/1 ва бинои шумо)', '3-қадам: жатақханаға тіркелу (Кольцевая 3/1 және сіздің ғимаратыңыз)', 'На основе документов из 339 кабинета вы направляетесь в студенческий городок.

Даты: Обычно с 28 по 31 августа.

Место: Сначала обратитесь в каб. 103 (Общежитие №10). Там подтвердят ваше распределение.

Документы для коменданта:
• 6 фото (3х4);
• Копии паспорта, ИНН, СНИЛС (если уже есть);
• Справка о статусе «малоимущего» (если претендуете на льготу по оплате).

Договор: Подпишите договор найма и получите ключ у коменданта своего корпуса.', 'Based on documents from office 339, you proceed to the student campus.

Dates: Usually from August 28 to 31.

Location: First, contact office 103 (Dormitory No. 10). There they will confirm your assignment.

Documents for the dormitory manager:
• 6 photos (3x4);
• Copies of passport, TIN, SNILS (if already available);
• Certificate of "low-income" status (if you qualify for a payment benefit).

Agreement: Sign the rental agreement and receive the key from the manager of your building.', '根据 339 室的文件，您将被引导至校园。

日期：通常为8月28日至31日。

地点：首先联系办公室。 103（10号宿舍）。他们将确认您的分配。

给指挥官的文件：
• 6 张照片 (3x4)；
• 护照、纳税人识别号、SNILS 复印件（如果已有）；
• 低收入状况证明（如果您正在申请付款福利）。

协议：签署租赁协议并从军团指挥官处获取钥匙。', 'بناءً على المستندات من الغرفة 339، سيتم توجيهك إلى الحرم الجامعي.

التواريخ: عادة من 28 إلى 31 أغسطس.

الموقع: اتصل أولاً بالمكتب. 103 (المهجع رقم 10). وسوف يؤكدون تخصيصك.

وثائق للقائد:
• 6 صور (3x4)؛
• نسخ من جواز السفر، رقم التعريف الضريبي (TIN)، SNILS (إذا كانت متوفرة بالفعل)؛
• شهادة حالة الدخل المنخفض (إذا كنت تتقدم بطلب للحصول على مزايا السداد).

الاتفاقية: قم بتوقيع اتفاقية الإيجار واستلم المفتاح من قائد فيلقك.', 'Sur la base des documents de la salle 339, vous êtes dirigé vers le campus.

Dates : Généralement du 28 au 31 août.

Localisation : Contactez d’abord le bureau. 103 (Dortoir n°10). Ils confirmeront votre allocation.

Documents pour le commandant :
• 6 photos (3x4) ;
• Copies du passeport, du NIF, du SNILS (si déjà disponibles) ;
• Certificat de statut de faible revenu (si vous demandez des prestations de paiement).

Contrat : Signez le contrat de location et recevez la clé du commandant de votre corps.', 'Según los documentos de la habitación 339, lo dirigirán al campus.

Fechas: Normalmente del 28 al 31 de agosto.

Ubicación: Primero comuníquese con la oficina. 103 (Dormitorio nº 10). Ellos confirmarán su asignación.

Documentos para el comandante:
• 6 fotografías (3x4);
• Copias del pasaporte, TIN, SNILS (si ya están disponibles);
• Certificado de condición de bajos ingresos (si solicita beneficios de pago).

Acuerdo: Firma el contrato de alquiler y recibe la llave del comandante de tu cuerpo.', '339-njy otagdaky resminamalara esaslanyp, uniwersitet şäherçesine ugrukdyrylýar.

Sene: Adatça 28-nji awgustdan 31-nji awgusta çenli.

Locationerleşýän ýeri: Ilki bilen ofis bilen habarlaşyň. 103 (10-njy umumy ýaşaýyş jaýy). Bölümiňizi tassyklarlar.

Serkerde üçin resminamalar:
• 6 surat (3x4);
• Pasportyň, TIN, SNILS-iň nusgalary (eýýäm bar bolsa);
• Pes girdejili şahadatnama (töleg ýeňillikleri üçin ýüz tutýan bolsaňyz).

Ylalaşyk: Kärende şertnamasyna gol çekiň we açary korpusyňyzyň serkerdesinden alyň.', '339-xonadagi hujjatlarga asoslanib, siz kampusga yo''naltirilasiz.

Sanalar: Odatda 28 dan 31 avgustgacha.

Joylashuv: Avval ofisga murojaat qiling. 103 (10-son yotoqxona). Ular sizning taqsimotingizni tasdiqlaydilar.

Komendant uchun hujjatlar:
• 6 ta fotosurat (3x4);
• Pasport, TIN, SNILS nusxalari (agar mavjud bo''lsa);
• Kam ta''minlangan maqomi to''g''risidagi guvohnoma (agar siz to''lov imtiyozlarini olish uchun ariza topshirsangiz).

Shartnoma: ijara shartnomasini imzolang va korpusingiz komendantidan kalitni oling.', 'Дар асоси ҳуҷҷатҳои ҳуҷраи 339, шумо ба шаҳраки донишҷӯён равона карда мешавед.

Санаи: Одатан аз 28 то 31 август.

Ҷойгир: Аввал ба офис муроҷиат кунед. 103 (хобгохи раками 10). Онҳо тақсимоти шуморо тасдиқ мекунанд.

Ҳуҷҷатҳо барои комендант:
• 6 дона сурат (3х4);
• Нусхаи шиноснома, ТИН, SNILS (агар аллакай мавҷуд бошад);
• Шаҳодатномаи вазъи камдаромад (агар шумо барои гирифтани имтиёзҳои пардохт муроҷиат кунед).

Шартнома: Шартномаи иҷораро имзо кунед ва калидро аз коменданти корпуси худ гиред.', '339-кабинеттің құжаттары негізінде сіз кампусқа жіберілдіңіз.

Күндер: Әдетте 28-31 тамыз аралығында.

Орналасқан жері: Алдымен кеңсеге хабарласыңыз. 103 (No10 жатақхана). Олар сіздің бөлуіңізді растайды.

Комендантқа арналған құжаттар:
• 6 фотосурет (3х4);
• Төлқұжат, СТН, SNILS көшірмелері (бар болса);
• Табысы төмен мәртебесі туралы анықтама (егер сіз төлем бойынша жәрдемақы алуға өтініш білдірсеңіз).

Келісім: жалдау шартына қол қойып, кілтті өз корпусыңыздың комендантынан алыңыз.', 3);
INSERT INTO freshmen_steps (id, freshmen_info_id, title_ru, title_en, title_zh, title_ar, title_fr, title_es, title_tk, title_uz, title_tg, title_kk, content_ru, content_en, content_zh, content_ar, content_fr, content_es, content_tk, content_uz, content_tg, content_kk, sort_order) VALUES (14, 1, 'Шаг 4: Медицинский допуск (Срочно!)', 'Step 4: Medical Clearance (Urgent!)', '第 4 步：医疗许可（紧急！）', 'الخطوة 4: تصريح طبي (عاجل!)', 'Étape 4 : Autorisation médicale (Urgent !)', 'Paso 4: Autorización médica (¡Urgente!)', '4-nji ädim: Lukmançylyk taýdan arassalamak (Gyssagly!)', '4-qadam: Tibbiy ruxsatnoma (shoshilinch!)', 'Қадами 4: Баррасии тиббӣ (Фавҷи!)', '4-қадам: Медициналық рұқсат (шұғыл!)', 'Без этого этапа вы не имеете права ночевать в общежитии и посещать лекции.

Место: Поликлиника №1 ГКБ №18 (ул. Пинского, 5) или медпункт в общежитии (согласно распределению).

Что нужно сдать/показать:
• Сертификат об отсутствии ВИЧ (оригинал + перевод);
• Результаты флюорографии (не старше 1 года);
• Справка 086у и прививочный сертификат.

Результат: Вы получаете справку-допуск для проживания и занятий.', 'Without this stage, you have no right to stay in the dormitory or attend lectures.

Location: Polyclinic No. 1 of City Clinical Hospital No. 18 (Pinskogo St., 5) or the medical center in the dormitory (according to your assignment).

What to submit/show:
• Certificate of HIV absence (original + translation);
• Fluorography results (not older than 1 year);
• Certificate 086u and vaccination certificate.

Result: You receive a clearance certificate for residence and studies.', '没有这一步，你就不能在宿舍过夜或听课。

地点：市第十八医院一诊室（平斯基街5号）或宿舍内急救站（按分配）。

需要提交/出示的内容：
• 无艾滋病病毒感染证明（原件+翻译件）；
• 荧光检查结果（不超过 1 年）；
• 证书086у 和疫苗接种证书。

结果：您收到生活和学习许可证书。', 'وبدون هذه الخطوة لا يسمح لك بالمبيت في السكن أو حضور المحاضرات.

المكان: العيادة رقم 1 بمستشفى المدينة السريري رقم 18 (شارع بينسكي، 5) أو مركز الإسعافات الأولية في النزل (حسب التوزيع).

ما يجب تقديمه/إظهاره:
• شهادة عدم الإصابة بفيروس نقص المناعة البشرية (الأصل + الترجمة).
• نتائج التصوير الفلوري (لا يزيد عمرها عن سنة واحدة).
• شهادة 086у وشهادة التطعيم.

النتيجة: تحصل على شهادة إذن للعيش والدراسة.', 'Sans cette étape, vous n’êtes pas autorisé à passer la nuit en dortoir ni à assister aux cours.

Lieu : Clinique n°1 de l''hôpital clinique municipal n°18 (rue Pinsky, 5) ou un poste de premiers secours dans l''auberge (selon répartition).

Ce qui doit être soumis/montré :
• Certificat d''absence de VIH (original + traduction) ;
• Résultats de fluorographie (datant de moins d''un an);
• Certificat 086у et certificat de vaccination.

Résultat : Vous recevez un certificat d''autorisation de vivre et d''étudier.', 'Sin este paso, no se le permite pasar la noche en el dormitorio ni asistir a conferencias.

Lugar: Clínica nº 1 del Hospital Clínico Municipal nº 18 (calle Pinsky, 5) o puesto de primeros auxilios en el albergue (según distribución).

Qué se debe enviar/mostrar:
• Certificado de ausencia de VIH (original + traducción);
• Resultados de fluorografía (no mayores a 1 año);
• Certificado 086у y certificado de vacunación.

Resultado: recibe un certificado de permiso para vivir y estudiar.', 'Bu ädim bolmasa, umumy ýaşaýyş jaýynda geçirmäge ýa-da leksiýalara gatnaşmaga rugsat berilmeýär.

Placeeri: 18-nji şäher kliniki hassahanasynyň 1-nji klinikasy (Pinskiý köçesi, 5) ýa-da umumy ýaşaýyş jaýynda ilkinji kömek posty (paýlanyşyna görä).

Näme tabşyrmaly / görkezmeli:
• AIW-iň ýoklugy barada şahadatnama (asyl + terjime);
• Florografiýanyň netijeleri (1 ýaşdan uly däl);
• 086у şahadatnamasy we sanjym şahadatnamasy.

Netije: liveaşamak we okamak üçin rugsatnama alýarsyňyz.', 'Ushbu bosqichsiz yotoqxonada tunashingiz yoki ma''ruzalarga qatnashishingiz mumkin emas.

Joy: 18-sonli shahar klinik shifoxonasining 1-sonli klinikasi (Pinskiy ko''chasi, 5) yoki yotoqxonadagi tez tibbiy yordam punkti (tarqatish bo''yicha).

Nimani topshirish/ko''rsatish kerak:
• OIV infektsiyasi yo''qligi to''g''risidagi guvohnoma (asl nusxasi + tarjimasi);
• Fluorografiya natijalari (1 yildan ortiq bo''lmagan);
• 086u sertifikati va emlash sertifikati.

Natija: Siz yashash va o''qish uchun ruxsatnoma olasiz.', 'Бе ин қадам ба шумо иҷозат дода намешавад, ки шабро дар хобгоҳ гузаронед ва дар лекцияҳо иштирок кунед.

Чой: клиникаи раками 1-и беморхонаи клиникии шахрии раками 18 (кучаи Пинский, 5) ё пункти фельдшерй дар хобгох (аз руи таксимот).

Чӣ бояд пешниҳод карда шавад/нишон дода шавад:
• Шаҳодатнома дар бораи набудани ВНМО (аслаш + тарҷума);
• Натиҷаҳои флюорография (на бештар аз 1 сол);
• Шаҳодатномаи 086у ва шаҳодатномаи эмкунӣ.

Натиҷа: Шумо шаҳодатномаи иҷозат барои зиндагӣ ва таҳсил мегиред.', 'Бұл қадамсыз жатақханада түнеуге немесе лекцияға қатысуға рұқсат етілмейді.

Орны: №18 қалалық клиникалық аурухананың №1 емханасы (Пинский к-сі, 5) немесе жатақханадағы фельдшерлік-акушерлік пункт (бөлу бойынша).

Нені ұсыну/көрсету қажет:
• АҚТҚ-ның жоқтығы туралы анықтама (түпнұсқа + аудармасы);
• Флюорография нәтижелері (1 жылдан аспайды);
• 086у сертификаты және вакцинация туралы куәлік.

Нәтиже: Сіз тұруға және оқуға рұқсат туралы куәлік аласыз.', 4);
INSERT INTO freshmen_steps (id, freshmen_info_id, title_ru, title_en, title_zh, title_ar, title_fr, title_es, title_tk, title_uz, title_tg, title_kk, content_ru, content_en, content_zh, content_ar, content_fr, content_es, content_tk, content_uz, content_tg, content_kk, sort_order) VALUES (15, 1, 'Шаг 5: Миграционный учет (Регистрация — каб. 103)', 'Step 5: Migration Registration (Registration — office 103)', '第五步：迁移登记（登记-103室）', 'الخطوة 5: تسجيل الهجرة (التسجيل - الغرفة 103)', 'Étape 5 : Inscription à la migration (Inscription - salle 103)', 'Paso 5: Registro de Migración (Registro - sala 103)', '5-nji ädim: Migrasiýa hasaba alyş (Hasaba alyş - 103-nji otag)', '5-qadam: Migratsiyani ro‘yxatdan o‘tkazish (Ro‘yxatdan o‘tish - 103-xona)', 'Қадами 5: Бақайдгирии муҳоҷират (Бақайдгирӣ - утоқи 103)', '5-қадам: Көші-қонды тіркеу (тіркеу - 103-кабинет)', 'Критически важно: Сделать в течение первых 3-х рабочих дней (для проживающих в общежитии).

Куда идти: Уфа, ул. Кольцевая, 3/1, каб. 103 (Отдел визово-миграционного сопровождения).

Что сдать: Оригинал паспорта и миграционной карты.

Что получить: Через несколько дней вам вернут паспорт и «отрывную часть» уведомления о прибытии. Всегда носите этот листок с собой!', 'Critically important: Must be done within the first 3 working days (for those living in the dormitory).

Where to go: Ufa, Koltsevaya St., 3/1, office 103 (Visa and Migration Support Department).

What to submit: Original passport and migration card.

What to receive: In a few days, you will be returned your passport and the "detachable part" of the arrival notification. Always carry this slip with you!', '至关重要：在前 3 个工作日内完成（对于宿舍居民）。

去哪里： 乌法、圣彼得堡Koltsevaya，3/1，房间。 103（签证和移民支持部）。

提交内容： 护照原件和移民卡。

获得物品：几天后，您将收到护照和抵达通知的“撕下部分”。请务必随身携带此传单！', 'هام للغاية: أكمل خلال أول 3 أيام عمل (لمقيمي السكن).

أين تذهب: أوفا، ش. كولتسيفايا، 3/1، غرفة. 103 (إدارة التأشيرات ودعم الهجرة).

ما يجب تقديمه: جواز السفر الأصلي وبطاقة الهجرة.

ما يجب الحصول عليه: في غضون أيام قليلة، سوف تتلقى جواز سفرك و"الجزء الممزق" من إشعار وصولك. احمل هذه النشرة معك دائمًا!', 'Très important : à compléter dans les 3 premiers jours ouvrables (pour les résidents du dortoir).

Où aller : Oufa, st. Koltsevaya, 3/1, chambre. 103 (Département des visas et de l''aide à la migration).

Quoi soumettre : Passeport original et carte de migration.

Ce qu''il faut obtenir : Dans quelques jours, vous recevrez votre passeport et la « partie détachable » de votre avis d''arrivée. Ayez toujours ce dépliant avec vous !', 'De importancia crítica: complete dentro de los primeros 3 días hábiles (para residentes de dormitorios).

Dónde ir: Ufa, st. Koltsevaya, 3/1, habitación. 103 (Departamento de visas y apoyo a la migración).

Qué presentar: Pasaporte original y tarjeta de migración.

Qué recibir: En unos días recibirá su pasaporte y la “parte desprendible” de su aviso de llegada. ¡Lleva siempre este folleto contigo!', 'Möhüm möhüm: Ilkinji 3 iş gününiň dowamynda (umumy ýaşaýyş jaýynyň ýaşaýjylary üçin) tamamlaň.

Nirä gitmeli: Ufa, köç. Koltsewaýa, 3/1, otag. 103 (Wiza we migrasiýa goldawy bölümi).

Näme tabşyrmaly: Asyl pasport we migrasiýa kartasy.

Näme almaly: Birnäçe günden pasportyňyzy we geliş habarnamanyňyzyň “ýyrtylan bölegini” alarsyňyz. Elmydama bu listowkany ýanyňyz bilen göteriň!', 'Muhim ahamiyatga ega: Birinchi 3 ish kuni ichida (yotoqxona aholisi uchun) to''ldiring.

Qaerga borish kerak: Ufa, st. Koltsevaya, 3/1, xona. 103 (Viza va migratsiyani qo''llab-quvvatlash bo''limi).

Nimani topshirish kerak: asl pasport va migratsiya kartasi.

Nima olish kerak: Bir necha kundan so''ng siz pasportingizni va kelish xabarnomangizning "yirtilgan qismini" qaytarib olasiz. Ushbu varaqani har doim o''zingiz bilan olib yuring!', 'Муҳим: Дар давоми 3 рӯзи кории аввал (барои сокинони хобгоҳ) анҷом диҳед.

Ба куҷо рафтан: Уфа, ст. Кольцевая, 3/1, ҳуҷра. 103 (Шӯъбаи дастгирии раводид ва муҳоҷират).

Чӣ бояд пешниҳод кард: Шиносномаи аслӣ ва корти муҳоҷират.

Чӣ бояд гирифт: Пас аз чанд рӯз, шумо шиноснома ва "қисми канда"-и огоҳиномаи омаданатонро бармегардонед. Ин варақаро ҳамеша бо худ бардоред!', 'Маңыздысы: Алғашқы 3 жұмыс күні ішінде толтырыңыз (жатақхана тұрғындары үшін).

Қайда бару керек: Уфа, ст. Кольцевая, 3/1, бөлме. 103 (Виза және көші-қонды қолдау бөлімі).

Нені тапсыру керек: төлқұжат және көші-қон картасының түпнұсқасы.

Не алу керек: Бірнеше күннен кейін сіз төлқұжатыңызды және келу туралы хабарламаңыздың «жыртылған бөлігін» аласыз. Осы парақшаны әрқашан өзіңізбен бірге алып жүріңіз!', 5);
INSERT INTO freshmen_steps (id, freshmen_info_id, title_ru, title_en, title_zh, title_ar, title_fr, title_es, title_tk, title_uz, title_tg, title_kk, content_ru, content_en, content_zh, content_ar, content_fr, content_es, content_tk, content_uz, content_tg, content_kk, sort_order) VALUES (16, 1, 'Шаг 6: Оформление полиса ДМС', 'Step 6: Obtaining Voluntary Health Insurance (VHI)', '第 6 步：注册 VHI 保单', 'الخطوة 6: تسجيل سياسة VHI', 'Étape 6 : Enregistrement d''un contrat VHI', 'Paso 6: Registro de una póliza VHI', '6-njy ädim: VHI syýasatyny hasaba almak', '6-qadam: VHI siyosatini ro''yxatdan o''tkazish', 'Қадами 6: Бақайдгирии сиёсати VHI', '6-қадам: VHI саясатын тіркеу', 'Каждый иностранец в РФ обязан иметь страховку с первого дня.

Где оформить: Можно обратиться в каб. 339 (там подскажут аккредитованные компании) или оформить онлайн в крупных страховых РФ.

Стоимость: Примерно 4000–6000 рублей в год.

Важно: Полис должен включать амбулаторную помощь и экстренную госпитализацию. Копию полиса нужно сдать в каб. 339 и каб. 103.', 'Every foreigner in the Russian Federation must have insurance from the first day.

Where to obtain: You can contact office 339 (they will suggest accredited companies) or apply online through major Russian insurance companies.

Cost: Approximately 4,000–6,000 rubles per year.

Important: The policy must include outpatient care and emergency hospitalization. A copy of the policy must be submitted to office 339 and office 103.', '从第一天起，俄罗斯联邦的每个外国人都必须购买保险。

申请地点：您可以联系办公室。 339（经认可的公司会在那里为您提供建议）或向俄罗斯联邦的主要保险公司在线申请。

费用：每年大约 4000-6000 卢布。

重要提示：该政策必须包括门诊护理和紧急住院治疗。必须向办公室提交该政策的副本。 339和出租车。 103.', 'يتعين على كل أجنبي في الاتحاد الروسي الحصول على تأمين منذ اليوم الأول.

مكان التقديم: يمكنك الاتصال بالمكتب. 339 (ستنصحك الشركات المعتمدة هناك) أو تقدم بطلبك عبر الإنترنت مع شركات التأمين الكبرى في الاتحاد الروسي.

التكلفة: حوالي 4000-6000 روبل سنويا.

هام: يجب أن تتضمن السياسة رعاية المرضى الخارجيين والاستشفاء في حالات الطوارئ. ويجب تقديم نسخة من السياسة إلى المكتب. 339 والكابينة. 103.', 'Tout étranger résidant dans la Fédération de Russie doit être assuré dès le premier jour.

Où postuler : Vous pouvez contacter le bureau. 339 (les entreprises agréées vous y conseilleront) ou postulez en ligne auprès des principales compagnies d''assurance de la Fédération de Russie.

Coût : environ 4 000 à 6 000 roubles par an.

Important : La politique doit inclure les soins ambulatoires et les hospitalisations d’urgence. Une copie de la politique doit être soumise au bureau. 339 et cabine. 103.', 'Todo extranjero en la Federación de Rusia debe tener un seguro desde el primer día.

Dónde presentar la solicitud: Puede comunicarse con la oficina. 339 (las empresas acreditadas le asesorarán allí) o presente la solicitud online ante las principales compañías de seguros de la Federación de Rusia.

Costo: Aproximadamente 4000 a 6000 rublos por año.

Importante: La póliza debe incluir atención ambulatoria y hospitalización de emergencia. Se debe presentar una copia de la póliza en la oficina. 339 y taxi. 103.', 'Russiýa Federasiýasyndaky her bir daşary ýurtlunyň ilkinji günden başlap ätiýaçlandyryşy bolmaly.

Nirede ýüz tutmaly: Ofise ýüz tutup bilersiňiz. 339 (akkreditlenen kompaniýalar size maslahat berer) ýa-da Russiýa Federasiýasynyň esasy ätiýaçlandyryş kompaniýalary bilen onlaýn ýüz tutuň.

Bahasy: yearylda takmynan 4000-6000 rubl.

Üns beriň: Syýasat ambulatoriýa kömegini we gyssagly hassahana ýerleşdirilmegini öz içine almalydyr. Syýasatyň bir nusgasy edara tabşyrylmalydyr. 339 we taksi 103.', 'Rossiya Federatsiyasidagi har bir chet el fuqarosi birinchi kundan boshlab sug''urta qilishlari shart.

Qaerga murojaat qilish kerak: Siz ofisga murojaat qilishingiz mumkin. 339 (akkreditatsiyadan o''tgan kompaniyalar u erda sizga maslahat beradi) yoki Rossiya Federatsiyasining yirik sug''urta kompaniyalariga onlayn ariza bering.

Narxi: Yiliga taxminan 4000-6000 rubl.

Muhim: Siyosat ambulator yordam va shoshilinch kasalxonaga yotqizishni o''z ichiga olishi kerak. Siyosatning nusxasi ofisga topshirilishi kerak. 339 va kabina. 103.', 'Ҳар як шаҳрванди хориҷӣ дар Федератсияи Русия бояд аз рӯзи аввал суғурта дошта бошад.

Ба куҷо муроҷиат кардан мумкин аст: Шумо метавонед ба идора муроҷиат кунед. 339 (ширкатҳои аккредитатсияшуда дар он ҷо ба шумо маслиҳат медиҳанд) ё ба ширкатҳои бузурги суғурта дар Федератсияи Русия онлайн муроҷиат кунед.

Арзиш: Тақрибан 4000-6000 рубл дар як сол.

Муҳим: Сиёсат бояд нигоҳубини амбулаторӣ ва беморхонаи фавқулоддаро дар бар гирад. Нусхаи сиёсат бояд ба идора пешниҳод карда шавад. 339 ва кабина. 103.', 'Ресей Федерациясындағы әрбір шетелдік бірінші күннен бастап сақтандыруға міндетті.

Қайда өтініш беру керек: Сіз кеңсеге хабарласа аласыз. 339 (аккредиттелген компаниялар сізге сол жерде кеңес береді) немесе Ресей Федерациясындағы ірі сақтандыру компанияларына онлайн өтініш беріңіз.

Құны: жылына шамамен 4000-6000 рубль.

Маңызды: Саясат амбулаториялық көмек пен шұғыл госпитализацияны қамтуы керек. Саясаттың көшірмесін кеңсеге тапсыру керек. 339 және кабина. 103.', 6);
INSERT INTO freshmen_steps (id, freshmen_info_id, title_ru, title_en, title_zh, title_ar, title_fr, title_es, title_tk, title_uz, title_tg, title_kk, content_ru, content_en, content_zh, content_ar, content_fr, content_es, content_tk, content_uz, content_tg, content_kk, sort_order) VALUES (17, 1, 'Шаг 7: Дактилоскопия и фотографирование (МВД)', 'Step 7: Dactyloscopy and Photographing (Ministry of Internal Affairs)', '第 7 步：指纹采集和摄影 (MVD)', 'الخطوة 7: بصمات الأصابع والتصوير الفوتوغرافي (MVD)', 'Étape 7 : Prise d''empreintes digitales et photographie (MVD)', 'Paso 7: Huellas Dactilares y Fotografía (MVD)', '7-nji ädim: Barmak yzy we surat (MVD)', '7-qadam: Barmoq izlari va suratga olish (MVD)', 'Қадами 7: изи ангуштҳо ва аксбардорӣ (MVD)', '7-қадам: Саусақ ізі және фотосурет (MVD)', 'Процедура для всех иностранцев, въехавших более чем на 90 дней.

Когда: В течение первых 90 дней после въезда (лучше сделать в первый месяц).

Где: В миграционном центре МВД (адрес уточните в каб. 103).

Результат: Вы получите ламинированную «зеленую карту».', 'Procedure for all foreigners who have entered for more than 90 days.

When: Within the first 90 days after entry (better to do it in the first month).

Where: At the migration center of the Ministry of Internal Affairs (check the address in office 103).

Result: You will receive a laminated "green card".', '适用于所有入境超过 90 天的外国人的程序。

时间：入境后的前90天内（最好在第一个月内进行）。

地点：内政部移民中心（地址103室）。

结果：您将收到一张层压绿卡。', 'الإجراء الخاص بجميع الأجانب الذين دخلوا لأكثر من 90 يومًا.

متى: خلال أول 90 يومًا بعد الدخول (من الأفضل القيام بذلك في الشهر الأول).

المكان: في مركز الهجرة التابع لوزارة الداخلية (راجع العنوان في الغرفة 103).

النتيجة: سوف تتلقى بطاقة خضراء مغلفة.', 'Procédure pour tous les étrangers entrés depuis plus de 90 jours.

Quand : Pendant les 90 premiers jours après l’entrée (il est préférable de le faire le premier mois).

Où : Au centre de migration du Ministère de l''Intérieur (vérifier l''adresse au bureau 103).

Résultat : Vous recevrez une carte verte plastifiée.', 'Trámite para todos los extranjeros que hayan ingresado por más de 90 días.

Cuándo: Durante los primeros 90 días posteriores al ingreso (es mejor hacerlo en el primer mes).

Dónde: En el centro de migración del Ministerio del Interior (consulte la dirección en la sala 103).

Resultado: Recibirá una tarjeta verde laminada.', '90 günden gowrak giren daşary ýurtlularyň tertibi.

Haçan: Girişden soňky ilkinji 90 günüň dowamynda (birinji aýda edeniň has gowudyr).

Nirede: Içeri işler ministrliginiň migrasiýa merkezinde (103-nji otagyň salgysyny barlaň).

Netije: Laminirlenen ýaşyl kartoçka alarsyňyz.', '90 kundan ortiq muddatga kirgan barcha chet elliklar uchun tartib.

Qachon: Kirishdan keyin birinchi 90 kun ichida (birinchi oyda buni qilish yaxshidir).

Qaerda: Ichki ishlar vazirligining migratsiya markazida (103-xonadagi manzilni tekshiring).

Natija: Siz laminatlangan yashil karta olasiz.', 'Тартиб барои ҳамаи хориҷиёне, ки зиёда аз 90 рӯз ворид шудаанд.

Кай: Дар давоми 90 рӯзи аввал пас аз ворид шудан (ин корро дар моҳи аввал беҳтар аст).

Дар куҷо: Дар маркази муҳоҷирати ВКД (суроғаро дар утоқи 103 санҷед).

Натиҷа: Шумо корти сабзи ламинатӣ мегиред.', '90 күннен астам кірген барлық шетелдіктер үшін рәсім.

Қашан: кіргеннен кейінгі алғашқы 90 күн ішінде (бірінші айда жасаған дұрыс).

Қайда: Ішкі істер министрлігінің көші-қон орталығында (мекен-жайды 103-кабинетте тексеріңіз).

Нәтиже: Сіз ламинатталған жасыл карта аласыз.', 7);
INSERT INTO freshmen_steps (id, freshmen_info_id, title_ru, title_en, title_zh, title_ar, title_fr, title_es, title_tk, title_uz, title_tg, title_kk, content_ru, content_en, content_zh, content_ar, content_fr, content_es, content_tk, content_uz, content_tg, content_kk, sort_order) VALUES (18, 1, 'Шаг 8: Деканат и Студенческий билет', 'Step 8: Dean''s Office and Student ID', '第 8 步：院长办公室和学生证', 'الخطوة 8: مكتب العميد ومعرف الطالب', 'Étape 8 : Bureau du doyen et carte d''étudiant', 'Paso 8: Oficina del Decano y Identificación de Estudiante', '8-nji ädim: Dekanyň edarasy we talyp şahsyýetnamasy', '8-qadam: Dekanat va talaba guvohnomasi', 'Қадами 8: Деканат ва ҳуҷҷати донишҷӯӣ', '8-қадам: Деканат және студенттік билет', 'Ваш официальный статус в учебном процессе.

Куда идти: В деканат своего факультета (например, ФТТ, ФТФ, ИНБ и т.д.).

Документы: 2 фото 3х4, копия паспорта с переводом.

Зачем: Получить студенческий билет (пропуск в университет и льготы на проезд) и зачетную книжку.', 'Your official status in the educational process.

Where to go: To the dean''s office of your faculty (for example, FTT, FTF, INB, etc.).

Documents: 2 photos 3x4, copy of passport with translation.

Why: To receive a student ID (university pass and travel benefits) and a record book.', '您在教育过程中的官方地位。

去哪里：您所在院系的院长办公室（例如，FTT、FTF、INB 等）。

文件：2 张 3x4 照片、带翻译的护照复印件。

原因：获取学生证（大学通行证和旅行福利）和成绩册。', 'وضعك الرسمي في العملية التعليمية.

إلى أين تذهب: إلى مكتب عميد كليتك (على سبيل المثال، FTT، FTF، INB، وما إلى ذلك).

المستندات: عدد 2 صورة 3×4، نسخة من جواز السفر مع الترجمة.

السبب: احصل على هوية الطالب (بطاقة الجامعة ومزايا السفر) وكتاب الدرجات.', 'Votre statut officiel dans le processus éducatif.

Où s''adresser : Au décanat de votre faculté (par exemple, FTT, FTF, INB, etc.).

Documents : 2 photos 3x4, copie du passeport avec traduction.

Pourquoi : Procurez-vous une carte d''étudiant (pass universitaire et avantages de voyage) et un carnet de notes.', 'Su estatus oficial en el proceso educativo.

Dónde ir: A la oficina del decano de tu facultad (por ejemplo, FTT, FTF, INB, etc.).

Documentos: 2 fotografías 3x4, copia del pasaporte con traducción.

Por qué: Obtenga una identificación de estudiante (pase universitario y beneficios de viaje) y un libro de calificaciones.', 'Okuw prosesinde resmi statusyňyz.

Nirä gitmeli: Fakultetiňiziň dekanyna (mysal üçin, FTT, FTF, INB we ş.m.).

Resminamalar: 2 surat 3x4, terjime bilen pasportyň göçürmesi.

Näme üçin: Talyplyk şahadatnamasyny (uniwersitetden geçiş we syýahat ýeňillikleri) we synp kitabyny alyň.', 'Ta''lim jarayonidagi rasmiy maqomingiz.

Qaerga borish kerak: Fakultetingiz dekanatiga (masalan, FTT, FTF, INB va boshqalar).

Hujjatlar: 3x4 o''lchamdagi 2 ta fotosurat, tarjimasi bilan pasport nusxasi.

Nima uchun: Talabalik guvohnomasi (universitet chiptasi va sayohat imtiyozlari) va baho kitobini oling.', 'Вазъи расмии шумо дар раванди таълим.

Ба куҷо равед: Ба деканати факултетатон (масалан, FTT, FTF, INB ва ғайра).

Ҳуҷҷатҳо: 2 дона сурати 3x4, нусхаи шиноснома бо тарҷума.

Чаро: Ҳуҷҷати донишҷӯӣ (иҷозатномаи донишгоҳ ва имтиёзҳои сафар) ва китоби баҳоҳо гиред.', 'Сіздің оқу үдерісіндегі ресми мәртебеңіз.

Қайда бару керек: Факультетіңіздің деканатына (мысалы, FTT, FTF, INB және т.б.).

Құжаттар: 3х4 өлшемді 2 фотосурет, аудармасымен төлқұжат көшірмесі.

Неліктен: Студенттік билет (университет билеті және жол жүру жеңілдіктері) және баға кітапшасын алыңыз.', 8);
INSERT INTO freshmen_steps (id, freshmen_info_id, title_ru, title_en, title_zh, title_ar, title_fr, title_es, title_tk, title_uz, title_tg, title_kk, content_ru, content_en, content_zh, content_ar, content_fr, content_es, content_tk, content_uz, content_tg, content_kk, sort_order) VALUES (19, 1, 'Шаг 9: Начало обучения (1 сентября)', 'Step 9: Start of Studies (September 1)', '第 9 步：开始培训（9 月 1 日）', 'الخطوة 9: بدء التدريب (1 سبتمبر)', 'Étape 9 : Début de la formation (1er septembre)', 'Paso 9: Inicio de la formación (1 de septiembre)', '9-njy ädim: Okuwyň başlamagy (1-nji sentýabr)', '9-qadam: Trening boshlanishi (1 sentyabr)', 'Қадами 9: Оғози омӯзиш (1 сентябр)', '9-қадам: Жаттығудың басталуы (1 қыркүйек)', 'Расписание: Найдите его на сайте УГНТУ или на стенде в деканате.

Корпуса: УГНТУ — это большой кампус. Заранее узнайте, где находятся корпуса №1, 2, 3, 4 и 8, чтобы не опоздать на первую лекцию.

Библиотека: Получите учебники в библиотеке (Корпус 1), чтобы не тратить деньги на их покупку.', 'Schedule: Find it on the USPTU website or on the board in the dean''s office.

Buildings: USPTU is a large campus. Find out in advance where buildings No. 1, 2, 3, 4, and 8 are located so you don''t miss your first lecture.

Library: Get textbooks at the library (Building 1) so you don''t have to spend money on buying them.', '时间表：可以在 USPTU 网站或院长办公室的展台上找到。

建筑： USPTU 是一个大型校园。提前查好1、2、3、4、8号楼的位置，以免第一堂课迟到。

图书馆：从图书馆（1 号楼）获取教科书，这样您就不必花钱购买。', 'الجدول الزمني: يمكنك العثور عليه على موقع USPTU أو في الجناح الموجود في مكتب العميد.

المباني: USPTU هو حرم جامعي كبير. تعرف مسبقًا على أماكن تواجد المباني رقم 1 و2 و3 و4 و8 حتى لا تتأخر عن المحاضرة الأولى.

المكتبة: احصل على الكتب المدرسية من المكتبة (المبنى 1) حتى لا تضطر إلى إنفاق المال عليها.', 'Calendrier : Retrouvez-le sur le site de l''USPTU ou sur le stand du doyen.

Bâtiments : L''USPTU est un grand campus. Renseignez-vous à l''avance où se trouvent les bâtiments n°1, 2, 3, 4 et 8 afin de ne pas être en retard pour le premier cours.

Bibliothèque : procurez-vous des manuels à la bibliothèque (bâtiment 1) pour ne pas avoir à dépenser d''argent pour eux.', 'Horario: Encuéntralo en el sitio web de la USPTU o en el stand de la oficina del decano.

Edificios: USPTU es un campus grande. Infórmese de antemano dónde se encuentran los edificios nº 1, 2, 3, 4 y 8 para no llegar tarde a la primera conferencia.

Biblioteca: obtenga libros de texto de la biblioteca (Edificio 1) para no tener que gastar dinero en ellos.', 'Iş tertibi: USPTU web sahypasynda ýa-da dekanyň ofisindäki stendde tapyň.

Binalar: USPTU uly uniwersitet şäherçesidir. Ilkinji leksiýa gijä galmazlyk üçin 1, 2, 3, 4 we 8-nji jaýlaryň nirede ýerleşýändigini öňünden biliň.

Kitaphana: Kitaphanadan okuw kitaplaryny alyň (1-nji bina), şonuň üçin olara pul harçlamaly dälsiňiz.', 'Jadval: Uni USPTU veb-saytida yoki dekanlikdagi stendda toping.

Binolar: USPTU katta kampusdir. Birinchi ma''ruzaga kechikmaslik uchun 1, 2, 3, 4 va 8-sonli binolar qayerda joylashganligini oldindan bilib oling.

Kutubxona: Darsliklarni pul sarflamaslik uchun kutubxonadan oling (1-bino).', 'Ҷадвал: Онро дар вебсайти USPTU ё дар стенд дар идораи деканат пайдо кунед.

Биноҳо: USPTU як кампуси калон аст. Пешакй фахмед, ки бинохои ракамхои 1, 2, 3, 4 ва 8 дар кучо чойгиранд, то ки ба лекцияи якум дер нашавед.

Китобхона: Аз китобхона (Бинои 1) китобҳои дарсӣ гиред, то барои онҳо пул харҷ накунед.', 'Жұмыс кестесі: Оны USPTU веб-сайтынан немесе деканаттағы стендтен табыңыз.

Ғимараттар: USPTU - үлкен кампус. Бірінші лекцияға кешігіп қалмас үшін No1, 2, 3, 4 және 8 ғимараттардың қайда орналасқанын алдын ала біліп алыңыз.

Кітапхана: Кітапханадан оқулықтарды алыңыз (1-ғимарат) оларға ақша жұмсамау үшін.', 9);
INSERT INTO freshmen_steps (id, freshmen_info_id, title_ru, title_en, title_zh, title_ar, title_fr, title_es, title_tk, title_uz, title_tg, title_kk, content_ru, content_en, content_zh, content_ar, content_fr, content_es, content_tk, content_uz, content_tg, content_kk, sort_order) VALUES (20, 1, 'Шаг 10: Финансовый контроль', 'Step 10: Financial Control', '第十步：财务控制', 'الخطوة 10: الرقابة المالية', 'Étape 10 : Contrôle financier', 'Paso 10: Control financiero', '10-njy ädim: Maliýe gözegçiligi', '10-qadam: Moliyaviy nazorat', 'Қадами 10: Назорати молиявӣ', '10-қадам: Қаржылық бақылау', 'Оплата: Если вы учитесь на контракте, убедитесь, что первый семестр оплачен полностью.

Квитанция: Копию квитанции об оплате обязательно занесите в каб. 339 для активации вашего статуса в базе данных.', 'Payment: If you are studying on a contract basis, make sure that the first semester is fully paid.

Receipt: Be sure to bring a copy of the payment receipt to office 339 to activate your status in the database.', '付款：如果您是合同制学生，请确保第一学期全额付款。

收据：请务必携带付款收据副本到办公室。 339 激活您在数据库中的状态。', 'الدفع: إذا كنت طالبًا متعاقدًا، فيرجى التأكد من دفع رسوم الفصل الدراسي الأول بالكامل.

الإيصال: تأكد من إحضار نسخة من إيصال الدفع إلى المكتب. 339 لتفعيل حالتك في قاعدة البيانات.', 'Paiement : Si vous êtes étudiant sous contrat, veuillez vous assurer que le premier semestre est entièrement payé.

Reçu : Assurez-vous d’apporter une copie du reçu de paiement au bureau. 339 pour activer votre statut dans la base de données.', 'Pago: Si es un estudiante contratado, asegúrese de pagar el primer semestre en su totalidad.

Recibo: Asegúrese de traer una copia del recibo de pago a la oficina. 339 para activar tu estado en la base de datos.', 'Töleg: Eger şertnama okuwçysy bolsaňyz, birinji semestriň doly tölenendigine göz ýetiriň.

Kwitansiýa: Töleg kwitansiýasynyň göçürmesini ofisiňize getiriň. Maglumat bazasyndaky statusyňyzy işjeňleşdirmek üçin 339.', 'To''lov: Agar siz kontrakt bo''yicha talaba bo''lsangiz, iltimos, birinchi semestr to''liq to''langanligiga ishonch hosil qiling.

Kvitansiya: Toʻlov kvitansiyasining nusxasini ofisga olib kelishingizga ishonch hosil qiling. Ma''lumotlar bazasidagi holatingizni faollashtirish uchun 339 raqamini bosing.', 'Пардохт: Агар шумо донишҷӯи шартномавӣ бошед, лутфан боварӣ ҳосил кунед, ки семестри аввал пурра пардохт карда мешавад.

Квитанция: Ҳатман нусхаи квитансияи пардохтро ба идора биёред. 339 барои фаъол кардани ҳолати худ дар пойгоҳи додаҳо.', 'Төлем: Егер сіз келісімшарт бойынша студент болсаңыз, бірінші семестрдің толық төленгеніне көз жеткізіңіз.

Түбіртек: Кеңсеге төлем түбіртегінің көшірмесін әкелуді ұмытпаңыз. Дерекқордағы күйді белсендіру үшін 339 түймесін басыңыз.', 10);
