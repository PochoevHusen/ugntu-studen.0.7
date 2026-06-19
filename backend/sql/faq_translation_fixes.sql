-- Targeted fixes for corrupted FAQ translations where contacts or working-hours
-- blocks were accidentally written into answer fields.

UPDATE faq
SET
  answer_zh = '平均需要20到30个工作日。这取决于内务部的规定，部门无法对此施加影响。',
  answer_ar = 'في المتوسط يستغرق ذلك من 20 إلى 30 يوم عمل. ويعتمد ذلك على لوائح وزارة الداخلية التي لا يستطيع القسم التأثير فيها.',
  answer_fr = 'En moyenne, cela prend de 20 a 30 jours ouvrables. Cela depend du reglement du ministere de l''Interieur, sur lequel le departement ne peut pas influer.',
  answer_es = 'En promedio, tarda de 20 a 30 dias habiles. Esto depende de la normativa del Ministerio del Interior, sobre la cual el departamento no puede influir.',
  answer_tk = 'Ortaca bu 20-den 30 is gunune çenli wagt alyar. Bu bolum tasir edip bilmeyan Iceri isler ministrliginin duzgunlerine baglydyr.',
  answer_uz = 'O''rtacha bu 20 dan 30 ish kunigacha davom etadi. Bu Ichki ishlar vazirligi reglamentiga bog''liq bo''lib, bo''lim bunga ta''sir qila olmaydi.',
  answer_tg = 'Ба хисоби миёна ин аз 20 то 30 рузи кори вакт мегирад. Ин ба низомномаи Вазорати корхои дохили вобаста аст, ки шуъба ба он таъсир расонда наметавонад.',
  answer_kk = 'Orta esepmen bul 20-dan 30 jumys kunine deiin sozylady. Bul Ishki ister ministrliginin erejelerine baylanysty, ogan bolim aser ete almaidy.'
WHERE id = 40;

UPDATE faq
SET
  answer_zh = '请立即告知斯韦特拉娜·弗拉基米罗芙娜·沙罗诺娃（103室）。如果错误很严重，邀请函必须重新办理，否则签证将不会获批。',
  answer_ar = 'يجب إبلاغ سفيتلانا فلاديميروفنا شارونوفا (الغرفة 103) فورا. إذا كان الخطأ جوهريا، فسيتعين إعادة إصدار الدعوة، وإلا فلن تمنح التأشيرة.',
  answer_fr = 'Informez immediatement Svetlana Vladimirovna Sharonova (bureau 103). Si l''erreur est critique, l''invitation devra etre refaite, sinon le visa ne sera pas delivre.',
  answer_es = 'Informe de inmediato a Svetlana Vladimirovna Sharonova (oficina 103). Si el error es critico, habra que volver a emitir la invitacion; de lo contrario, no se expedira la visa.',
  answer_tk = 'Derrew Swetlana Wladimirowna Sharonowa (103-nji otag) habar bermeli. Eger yalnyslyk oran muhimm bolsa, cakylygy tazeden tayyarlamaly bolar, yogsam wiza berilmez.',
  answer_uz = 'Darhol Svetlana Vladimirovna Sharonovaga (103-xona) xabar bering. Agar xato jiddiy bolsa, taklifnomani qaytadan rasmiylashtirishga tog''ri keladi, aks holda viza berilmaydi.',
  answer_tg = 'Фавран ба Светлана Владимировна Шаронова (хучраи 103) хабар дихед. Агар хато чидди бошад, даъватнома бояд аз нав омода карда шавад, вагарна виза дода намешавад.',
  answer_kk = 'Svetlana Vladimirovna Sharonovaga (103-bolme) dereu habarлау kerek. Eger qate eleuli bolsa, shaqyrudy qaita rasimdeuge tura keledi, aiterpese viza berilmeidi.'
WHERE id = 42;

UPDATE faq
SET
  answer_zh = '可以。该部门的职能之一就是协调海外实习。该部门与国外合作企业开展合作。你需要联系公共关系专家（分机25-91、25-92），了解开放项目名单和语言要求。',
  answer_ar = 'نعم، احدى وظائف القسم هي تنسيق التدريبات الخارجية. يتعاون القسم مع المؤسسات الاجنبية الشريكة. تحتاج إلى التواصل مع اخصائيي العلاقات العامة (التحويلتان 25-91 و25-92) لمعرفة قائمة البرامج المتاحة ومتطلبات اللغة.',
  answer_fr = 'Oui, l''une des fonctions du departement est de coordonner les stages a l''etranger. Le departement coopere avec des entreprises partenaires etrangeres. Vous devez contacter les specialistes des relations publiques (postes 25-91 et 25-92) pour connaitre la liste des programmes ouverts et les exigences linguistiques.',
  answer_es = 'Si, una de las funciones del departamento es coordinar las practicas en el extranjero. El departamento coopera con empresas extranjeras asociadas. Debes ponerte en contacto con los especialistas en relaciones publicas (extensiones 25-91 y 25-92) para conocer la lista de programas disponibles y los requisitos de idioma.',
  answer_tk = 'Hawa, bolumin wezipelerinin biri dasary yurt tejribeliklerini utgasdyrmakdyr. Bolum dasary yurtly hyzmatdas karhanalar bilen isleyar. Acyk maksatnamalaryn sanawyny we dil talaplaryny bilmek ucin jemgyyetcilik gatnasyklary boyunca hunarmenler bilen (icki belgiler 25-91, 25-92) habarlasmaly.',
  answer_uz = 'Ha, bo''limning vazifalaridan biri xorijdagi amaliyotlarni muvofiqlashtirishdir. Bo''lim xorijiy hamkor korxonalar bilan ishlaydi. Ochiq dasturlar royxati va til talablari haqida bilish uchun jamoatchilik bilan aloqalar boyicha mutaxassislar (ichki raqamlar 25-91, 25-92) bilan boglanishingiz kerak.',
  answer_tg = 'Бале, яке аз вазифахои шуъба хамохангсозии тачрибаомузихои хоричи мебошад. Шуъба бо корхонахои шарики хоричи хамкори мекунад. Барои фахмидани руйхати барномахои кушода ва талаботи забон, шумо бояд бо мутахассисони робита бо чомеа (телефонхои дохили 25-91 ва 25-92) тамос гиред.',
  answer_kk = 'Ia, bolimnin funkciialarynyn biri sheteldik tagylymdamalardy uilestiru bolyp tabylady. Bolim sheteldik seriktes kasiporyndarmen jumys isteidi. Ashyk bagdarlamalar tizimi men til talaptaryn bilu ushin kogammen bailanys jondindegi mamandarga (ishki nomirler 25-91, 25-92) habarlasu kerek.'
WHERE id = 91;

UPDATE faq
SET
  answer_zh = '不需要。该部门在发展大学国际关系的框架内免费提供信息和组织支持。',
  answer_ar = 'لا، يقدم القسم الدعم المعلوماتي والتنظيمي مجانا في إطار تطوير العلاقات الدولية للجامعة.',
  answer_fr = 'Non, le departement fournit gratuitement un soutien informationnel et organisationnel dans le cadre du developpement des relations internationales de l''universite.',
  answer_es = 'No, el departamento brinda apoyo informativo y organizativo de forma gratuita en el marco del desarrollo de las relaciones internacionales de la universidad.',
  answer_tk = 'Yok, bolum uniwersitetin halkara gatnasyklaryny osdurmagin caklerinde maglumat we guramacylyk goldawyny mugt beryar.',
  answer_uz = 'Yoq, bo''lim universitetning xalqaro aloqalarini rivojlantirish doirasida axborot va tashkiliy yordamni bepul korsatadi.',
  answer_tg = 'Не, шуъба дар доираи рушди муносибатхои байналмилалии донишгох дастгирии иттилооти ва ташкилиро ройгон пешниход мекунад.',
  answer_kk = 'Joq, bolim universitettin halyqaralyq bailanystaryn damytu aiasynda aqparattyq jane uimdastyru qoldaudyn tegin korsetedі.'
WHERE id = 93;

UPDATE faq
SET
  answer_zh = '一年级学生需要向国际学生事务部门提交以下材料（如果原件此前未提交给招生委员会）：\n1. 学历证明原件；\n2. 经认证的护照翻译件；\n3. 一张3×4照片。',
  answer_ar = 'يجب على طلاب السنة الاولى تقديم الحزمة التالية من الوثائق إلى قسم شؤون الطلاب الدوليين (إذا لم تقدم اصول الوثائق إلى لجنة القبول من قبل):\n1. اصل وثيقة التعليم؛\n2. ترجمة موثقة لجواز السفر؛\n3. صورة مقاس 3×4.',
  answer_fr = 'Les etudiants de premiere annee doivent fournir au departement des etudiants internationaux les documents suivants (si les originaux n''ont pas ete remis au service des admissions) :\n1. L''original du document d''etudes ;\n2. Une traduction certifiee du passeport ;\n3. Une photo 3 × 4 cm.',
  answer_es = 'Los estudiantes de primer ano deben presentar al departamento de estudiantes internacionales el siguiente paquete de documentos (si los originales no fueron entregados a la oficina de admisiones):\n1. Original del documento de estudios;\n2. Traduccion certificada del pasaporte;\n3. Fotografia de 3 × 4 cm.',
  answer_tk = 'Birinji okuw yylinin talyplary halkara talyplar bolumine asakdaky resminamalar bukjasyny tabsyrmaly (eger resminamalaryň asyl nusgalary kabul edis toparyna on berilmedik bolsa):\n1. Bilim baradaky resminamanyň asyl nusgasy;\n2. Pasportyn tassyklanan terjimesi;\n3. 3×4 olcegli surat.',
  answer_uz = 'Birinchi kurs talabalari xalqaro talabalar bolimiga quyidagi hujjatlar toplamini topshirishi kerak (agar hujjatlarning asl nusxalari avval qabul komissiyasiga topshirilmagan bolsa):\n1. Talim haqidagi hujjatning asl nusxasi;\n2. Pasportning tasdiqlangan tarjimasi;\n3. 3×4 olchamdagi fotosurat.',
  answer_tg = 'Донишчуёни курси аввал бояд ба шуъбаи донишчуёни хоричи бастаи зерини хуччатхоро пешниход кунанд (агар асли хуччатхо каблан ба комиссияи кабул супорида нашуда бошанд):\n1. Асли хуччат дар бораи тахсил;\n2. Тарчумаи тасдикшудаи шиноснома;\n3. Як дона акс дар хачми 3×4.',
  answer_kk = '1-kurs studentteri halyqaralyq studentter bolimine myna qujattar toptamasyn tapsyruy kerek (eger qujattardyn tupnusqalary buryn qabyldau komissiiasyna berilmegen bolsa):\n1. Bilim turaly qujattyn tupnusqasy;\n2. Pasporttyn kvalandyrilgan audarmasy;\n3. 3×4 kolemindegi fotosuret.'
WHERE id = 111;

UPDATE faq
SET
  answer_zh = '为了办理居住地登记，我们会向你出具一份录取命令摘录。拿着这份文件，你需要前往签证与移民支持部办理后续手续。你还会收到一张写有你所在学院和小组信息的表格。',
  answer_ar = 'من اجل التسجيل في مكان الاقامة، سنصدر لك مستخرجا من امر القبول، ويجب عليك التوجه به إلى قسم دعم التأشيرات والهجرة لاتخاذ الاجراءات اللاحقة. كما ستتلقى استمارة تتضمن معلومات عن كليتك ومجموعتك.',
  answer_fr = 'Pour l''enregistrement a votre lieu de sejour, nous vous remettrons un extrait de l''ordre d''admission. Avec ce document, vous devrez vous rendre au departement d''assistance aux visas et a la migration pour les demarches suivantes. Vous recevrez egalement un formulaire contenant des informations sur votre faculte et votre groupe.',
  answer_es = 'Para registrarte en tu lugar de estancia, te entregaremos un extracto de la orden de matricula. Con este documento deberas acudir al Departamento de Apoyo de Visas y Migracion para los tramites posteriores. Tambien recibiras un formulario con informacion sobre tu facultad y tu grupo.',
  answer_tk = 'Bolyan yeriniz boyunca hasaba alynmak ucin size okuwa kabul etmek baradaky buyrugyn gocurmesini bereris. Sol resminama bilen indiki careler ucin Wiza we migrasiya goldaw bolumine barmaly bolarsyn. Seyle hem size fakultetiniz we toparyniz barada maglumat gorkezilen blank berler.',
  answer_uz = 'Yashash joyi boyicha royxatdan otish uchun sizga qabul buy rugidan kochirma beramiz. Shu hujjat bilan keyingi harakatlar uchun Viza va migratsiya yordami bolimiga borishingiz kerak boladi. Shuningdek, sizga fakultetingiz va guruhingiz haqidagi malumotlar korsatilgan blank beriladi.',
  answer_tg = 'Барои бакайдгири аз руи чои икомат мо ба шумо иктибос аз фармони кабулро медихем. Бо ин хуччат шумо бояд барои амалхои минбаъда ба Шуъбаи дастгирии раводид ва мухочират мурочиат кунед. Хамчунин ба шумо варакае дода мешавад, ки дар он маълумот дар бораи факултет ва гурухи шумо нишон дода шудааст.',
  answer_kk = 'Turgylyqty jeringiz boiynsha tirkelu ushin biz sizge oquga qabyldau turaly buiryqtan uzindi beremiz. Osy qujatpen keiingi areketter ushin Viza jane koshi-qondy qoldau bolimine barynyz kerek. Sondai-aq sizge fakultetiniz ben tobyngyz turaly aqparat korsetiлgen blank beriledi.'
WHERE id = 113;

UPDATE faq
SET
  answer_zh = '请尽快到103办公室来。工作人员会帮助你向内务部申请补发副本。',
  answer_ar = 'تعال إلى الغرفة 103 بشكل عاجل. سيساعدونك على تقديم طلب إلى وزارة الداخلية للحصول على نسخة مكررة.',
  answer_fr = 'Presentez-vous d''urgence au bureau 103. On vous aidera a deposer une demande aupres du ministere de l''Interieur pour obtenir un duplicata.',
  answer_es = 'Acude urgentemente a la oficina 103. Alli te ayudaran a presentar una solicitud al Ministerio del Interior para obtener un duplicado.',
  answer_tk = 'Gyssagly yagdayda 103-nji otaga gelin. Olar size Iceri isler ministrliginden dublikat almak ucin yuz tutma tayyarlamaga komek ederler.',
  answer_uz = 'Zudlik bilan 103-xonaga keling. U yerda sizga Ichki ishlar vazirligidan dublikat olish uchun sorov rasmiylashtirishda yordam berishadi.',
  answer_tg = 'Фавран ба хучраи 103 биёед. Ба шумо барои омода кардани дархост ба Вазорати корхои дохили барои гирифтани нусхаи такрори кумак мекунанд.',
  answer_kk = 'Shugyl turde 103-bolmege keliniz. Onda sizge Ishki ister ministrliginen telnusqa alu ushin otinish rasimdeuge komektesedi.'
WHERE id = 58;
