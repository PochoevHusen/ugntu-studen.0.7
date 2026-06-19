import { useState, useEffect } from 'react';
import { Globe, Home, Users, Plane, BookOpen, Menu, Download, FileText } from 'lucide-react';
import { DepartmentCard } from './components/DepartmentCard';
import { FreshmenInfo } from './components/FreshmenInfo';
import { Sidebar } from './components/Sidebar';
import { LanguageSelector } from './components/LanguageSelector';
import { Language, languages } from './constants/languages';

interface Department {
  id: string;
  name: Record<string, string>;
  description: Record<string, string>;
  contacts: Record<string, string>;
  faq: Array<{
    question: Record<string, string>;
    answer: Record<string, string>;
  }>;
  rules?: {
    title: Record<string, string>;
    description: Record<string, string>;
    sections: Array<{
      title: Record<string, string>;
      items: Record<string, string>[];
    }>;
    faq: Array<{
      question: Record<string, string>;
      answer: Record<string, string>;
    }>;
  };
}

interface FreshmenData {
  title: Record<string, string>;
  steps: Array<{
    title: Record<string, string>;
    content: Record<string, string>;
  }>;
}

const PDF_PATH = '/downloads/foreign-student-adventure-guide.pdf';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [language, setLanguage] = useState<Language>('ru');
  const [departments, setDepartments] = useState<Record<string, Department>>({});
  const [freshmenData, setFreshmenData] = useState<FreshmenData | null>(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentDepartment, setCurrentDepartment] = useState<Department | null>(null);
  const [departmentLoading, setDepartmentLoading] = useState(false);
  const [departmentError, setDepartmentError] = useState<string | null>(null);
  const isArabicTheme = language === 'ar';
  const isChineseTheme = language === 'zh';
  const isEnglishTheme = language === 'en';
  const isFrenchTheme = language === 'fr';
  const isKazakhTheme = language === 'kk';
  const isRussianTheme = language === 'ru';
  const isSpanishTheme = language === 'es';
  const isTurkmenTheme = language === 'tk';
  const isUzbekTheme = language === 'uz';
  const isTajikTheme = language === 'tg';

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        console.log('Fetching data from API...');
        const [departmentsRes, freshmenRes] = await Promise.all([
          fetch('/api/departments'),
          fetch('/api/freshmen-info'),
        ]);

        console.log('Departments response status:', departmentsRes.status);
        console.log('Freshmen response status:', freshmenRes.status);

        if (departmentsRes.ok) {
          const departmentsData = await departmentsRes.json();
          console.log('Departments data:', departmentsData);
          setDepartments(departmentsData.data);
        } else {
          console.error('Failed to fetch departments:', await departmentsRes.text());
        }

        if (freshmenRes.ok) {
          const freshmenData = await freshmenRes.json();
          console.log('Freshmen data:', freshmenData);
          setFreshmenData(freshmenData.data);
        } else {
          console.error('Failed to fetch freshmen info:', await freshmenRes.text());
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    document.body.classList.toggle('theme-ar-body', isArabicTheme);
    document.body.classList.toggle('theme-zh-body', isChineseTheme);
    document.body.classList.toggle('theme-en-body', isEnglishTheme);
    document.body.classList.toggle('theme-fr-body', isFrenchTheme);
    document.body.classList.toggle('theme-kk-body', isKazakhTheme);
    document.body.classList.toggle('theme-ru-body', isRussianTheme);
    document.body.classList.toggle('theme-es-body', isSpanishTheme);
    document.body.classList.toggle('theme-tk-body', isTurkmenTheme);
    document.body.classList.toggle('theme-uz-body', isUzbekTheme);
    document.body.classList.toggle('theme-tg-body', isTajikTheme);
    return () => {
      document.body.classList.remove('theme-ar-body');
      document.body.classList.remove('theme-zh-body');
      document.body.classList.remove('theme-en-body');
      document.body.classList.remove('theme-fr-body');
      document.body.classList.remove('theme-kk-body');
      document.body.classList.remove('theme-ru-body');
      document.body.classList.remove('theme-es-body');
      document.body.classList.remove('theme-tk-body');
      document.body.classList.remove('theme-uz-body');
      document.body.classList.remove('theme-tg-body');
    };
  }, [isArabicTheme, isChineseTheme, isEnglishTheme, isFrenchTheme, isKazakhTheme, isRussianTheme, isSpanishTheme, isTurkmenTheme, isUzbekTheme, isTajikTheme]);

  // Загрузка полного отдела при навигации
  useEffect(() => {
    if (currentPage !== 'home' && currentPage !== 'freshmen' && departments[currentPage]) {
      setDepartmentLoading(true);
      setDepartmentError(null);
      fetch(`/api/department/${currentPage}`)
        .then(async (res) => {
          const data = await res.json();
          if (!res.ok || !data?.success || !data?.data) {
            throw new Error(data?.error || 'Failed to fetch department');
          }
          return data.data as Department;
        })
        .then(data => {
          setCurrentDepartment(data);
          setDepartmentLoading(false);
        })
        .catch(err => {
          console.error('Failed to fetch department:', err);
          setCurrentDepartment(null);
          setDepartmentError(
            language === 'ru'
              ? 'Не удалось загрузить информацию об отделе.'
              : 'Failed to load department information.'
          );
          setDepartmentLoading(false);
        });
    } else {
      setCurrentDepartment(null);
      setDepartmentError(null);
    }
  }, [currentPage, departments, language]);

  const getText = (textObj: Record<string, string> | undefined) => {
    if (!textObj) return '';
    return textObj[language] || textObj['en'] || textObj['ru'] || '';
  };

  const menuItems = [
    {
      id: 'home',
      icon: Home,
      label: {
        ru: 'Главная',
        en: 'Home',
        zh: '主页',
        ar: 'الرئيسية',
        fr: 'Accueil',
        tk: 'Baş sahypa',
        uz: 'Bosh sahifa',
        tg: 'Хона',
        kk: 'Басты бет',
        es: 'Inicio',
      }
    },
    {
      id: 'international',
      icon: Globe,
      label: departments['international']?.name || {
        ru: 'Отдел международных связей',
        en: 'International Relations',
        zh: '国际关系部',
        ar: 'العلاقات الدولية',
        fr: 'Relations internationales',
        tk:'Департаменти муносибатҳои байналмилалӣ',
        uz: 'Xalqaro aloqalar bo\'limi',
        tg: 'Шӯъбаи муносибатҳои байналмилалӣ',
        kk: 'Халықаралық байланыс бөлімі',
        es: 'Relaciones Internacionales',
      }
    },
    {
      id: 'students',
      icon: Users,
      label: departments['students']?.name || {
        ru: 'Отдел по работе с иностранными учащимися',
        en: 'Work with International Students',
        zh: '留学生工作部',
        ar: 'العمل مع الطلاب الأجانب',
        fr: 'Travail avec les étudiants internationaux',
        tk: 'Шуъбаи кор бо донишҷӯёни хориҷӣ',
        uz: 'Xorijiy talabalar bilan ishlash',
        tg: 'Кор бо донишҷӯёни байналмилалӣ',
        kk: 'Халықаралық студенттермен жұмыс бөлімі',
        es: 'Trabajo con Estudiantes Internacionales',
      }
    },
    {
      id: 'visa',
      icon: Plane,
      label: departments['visa']?.name || {
        ru: 'Отдел визово-миграционного сопровождения',
        en: 'Visa and Migration Support',
        zh: '签证和移民支持部',
        ar: 'دعم التأشيرات والهجرة',
        fr: 'Soutien aux visas et à l\'immigration',
        tk: 'Департаменти дастгирии раводид ва муҳоҷират',
        uz: 'Viza va migratsiya qo\'llab-quvvatlash bo\'limi',
        tg: 'Шӯъбаи дастгирии раводид ва муҳоҷират',
        kk: 'Виза және миграциялық сүйемелдеу бөлімі',
        es: 'Apoyo de Visa y Migración',
      }
    },
    {
      id: 'dormitory',
      icon: Home,
      label: departments['dormitory']?.name || {
        ru: 'Общежития',
        en: 'Dormitories',
        zh: '宿舍',
        ar: 'سكن الطلاب',
        fr: 'Dortoirs',
        tk: 'Ýaşaýyş jaýlary',
        uz: 'Yotoqxonalar',
        tg: 'Хобгоҳҳо',
        kk: 'Жатақханалар',
        es: 'Dormitorios',
      }
    },
    {
      id: 'freshmen',
      icon: BookOpen,
      label: {
        ru: 'Поступающим',
        en: 'For Applicants',
        zh: '申请者信息',
        ar: 'للمتقدمين',
        fr: 'Pour les candidats',
        tk: 'Барои довталабон',
        uz: 'Arizalar uchun',
        tg: 'Барои довталабон',
        kk: 'Түсушілерге',
        es: 'Para Aspirantes',
      }
    },
  ];

  const renderContent = () => {
    if (loading) {
      return (
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">
              {language === 'ru' ? 'Загрузка...' :
               language === 'en' ? 'Loading...' :
               language === 'zh' ? '加载中...' :
               language === 'ar' ? 'جار التحميل...' :
               language === 'fr' ? 'Chargement...' :
               language === 'tk' ? 'Боркунӣ...' :
               language === 'uz' ? 'Yuklanmoqda...' :
               language === 'tg' ? 'Боргирӣ...' :
               language === 'kk' ? 'Жүктелуде...' :
               language === 'es' ? 'Cargando...' :
               'Chargement...'}
            </p>
          </div>
        </div>
      );
    }

    if (currentPage === 'home') {
      return (
        <div className="space-y-8">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg p-8 shadow-lg app-hero">
            {isArabicTheme && (
              <div className="app-hero-badge-wrap">
                <span className="app-hero-badge">العربية</span>
                <span className="app-hero-kicker">دليل أكاديمي بروح المدن العربية ونهر النيل</span>
              </div>
            )}
            {isArabicTheme && (
              <div className="app-hero-footnote">
                ألوان ذهبية ورملية، أفق نهري واضح، وطابع بصري أكثر دفئاً وهدوءاً يناسب الطالب العربي.
              </div>
            )}
            {isChineseTheme && (
              <div className="app-hero-badge-wrap">
                <span className="app-hero-badge">中文</span>
                <span className="app-hero-kicker">东方风格国际学生指南</span>
              </div>
            )}
            {isEnglishTheme && (
              <div className="app-hero-badge-wrap">
                <span className="app-hero-badge">English</span>
                <span className="app-hero-kicker">London-inspired academic guide</span>
              </div>
            )}
            {isFrenchTheme && (
              <div className="app-hero-badge-wrap">
                <span className="app-hero-badge">Français</span>
                <span className="app-hero-kicker">Guide académique dans l’esprit parisien</span>
              </div>
            )}
            {isSpanishTheme && (
              <div className="app-hero-badge-wrap">
                <span className="app-hero-badge">EspaГ±ol</span>
                <span className="app-hero-kicker">GuГ­a acadГ©mica con ambiente mediterrГЎneo y espaГ±ol</span>
              </div>
            )}
            {isSpanishTheme && (
              <div className="app-hero-footnote">
                Una atmГіsfera costera mГЎs cГЎlida, tejados mediterrГЎneos bien visibles y una presentaciГіn mГЎs viva y acogedora.
              </div>
            )}
            {isTurkmenTheme && (
              <div className="app-hero-badge-wrap">
                <span className="app-hero-badge">TГјrkmenГ§e</span>
                <span className="app-hero-kicker">Aşgabat ruhundaky halkara talyplar gollanmasy</span>
              </div>
            )}
            {isTurkmenTheme && (
              <div className="app-hero-footnote">
                Aşgabadyň ak şäher äheňi, giň şäher giňişligi we has arassa, açyk, döwrebap turkmen stilindäki atmosfera.
              </div>
            )}
            {isUzbekTheme && (
              <div className="app-hero-badge-wrap">
                <span className="app-hero-badge">O'zbekcha</span>
                <span className="app-hero-kicker">O'zbek ruhi va sharqona muhitdagi talabalar qo'llanmasi</span>
              </div>
            )}
            {isUzbekTheme && (
              <div className="app-hero-footnote">
                Sokin sharqona kayfiyat, suv bo'yidagi manzara va yanada iliq, nafis o'zbekona uslub.
              </div>
            )}
            {isKazakhTheme && (
              <div className="app-hero-badge-wrap">
                <span className="app-hero-badge">Қазақша</span>
                <span className="app-hero-kicker">Қазақстан рухындағы халықаралық студенттер нұсқаулығы</span>
              </div>
            )}
            {isKazakhTheme && (
              <div className="app-hero-footnote">
                Заманауи астана келбеті, көгілдір түнгі реңктер және қазақы нақышы бар жинақы, айқын атмосфера.
              </div>
            )}
            {isRussianTheme && (
              <div className="app-hero-badge-wrap">
                <span className="app-hero-badge">Русский</span>
                <span className="app-hero-kicker">Уфа, традиция и университетская среда</span>
              </div>
            )}
            {isTajikTheme && (
              <div className="app-hero-badge-wrap">
                <span className="app-hero-badge">Тоҷикӣ</span>
                <span className="app-hero-kicker">Роҳнамо барои донишҷӯёни хориҷӣ</span>
              </div>
            )}
            <h1 className="mb-4">
              {language === 'ru' ? 'Справочник иностранного студента УГНТУ' :
               language === 'en' ? 'USPTU International Student Guide' :
               language === 'zh' ? 'USPTU 留学生指南' :
               language === 'ar' ? 'دليل الطالب الأجنبي USPTU' :
               language === 'fr' ? 'Guide de l\'étudiant international USPTU' :
               language === 'tk' ? 'USPTU halkara talaba gollanmasy' :
               language === 'uz' ? 'USPTU Xalqaro Talabalar Qo\'llanmasi' :
               language === 'tg' ? 'Роҳнамои донишҷӯёни байналмилалии УГНТУ' :
               language === 'kk' ? 'УМТУ халықаралық студенттер нұсқаулығы' :
                language === 'es' ? 'Guía para Estudiantes Internacionales de USPTU' :
               'USPTU International Student Guide'}
            </h1>
            <p className="text-blue-100">
              {language === 'ru' ? 'Добро пожаловать! Здесь вы найдете всю необходимую информацию об отделах иностранного деканата и процессе поступления.' :
               language === 'en' ? 'Welcome! Here you will find all the necessary information about the international dean\'s office departments and the admission process.' :
               language === 'zh' ? '欢迎！在这里您可以找到有关国际学院各部门和入学流程的所有必要信息。' :
               language === 'ar' ? 'مرحباً! ستجد هنا جميع المعلومات الضرورية حول أقسام عمادة الطلاب الأجانب وعملية القبول.' :
               language === 'fr' ? 'Bienvenue! Vous trouverez ici toutes les informations nécessaires sur les départements du bureau international et le processus d\'admission.' :
               language === 'tk' ? 'Hoş geldiňiz! Bu ýerde halkara dekanatyň bölümleri we kabul prosesi barada zerur ähli maglumaty taparsyňyz.' :
               language === 'uz' ? 'Xush kelibsiz! Bu erda siz xalqaro dekanat bo\'limlari va qabul jarayoni haqida barcha zarur ma\'lumotlarni topasiz.' :
               language === 'tg' ? 'Хуш омадед! Дар ин ҷо шумо тамоми маълумоти заруриро дар бораи шуъбаҳои деканати байналмилалӣ ва раванди қабул хоҳед ёфт.' :
               language === 'kk' ? 'Қош келдіңіз! Мұнда сіз халықаралық деканат бөлімдері мен түсу процесі туралы барлық қажетті ақпаратты табасыз.' :
               language === 'es' ? '¡Bienvenido! Aquí encontrarás toda la información necesaria sobre los departamentos de la oficina del decano internacional y el proceso de admisión.' :
               'Welcome!'}
            </p>
            {isChineseTheme && (
              <div className="app-hero-footnote">
                更柔和的东方色彩、更明显的中国建筑意境，以及更沉稳的阅读氛围。
              </div>
            )}
            {isEnglishTheme && (
              <div className="app-hero-footnote">
                A cleaner London-style mood with visible skyline, civic landmarks and a more polished academic atmosphere.
              </div>
            )}
            {isFrenchTheme && (
              <div className="app-hero-footnote">
                Une ambiance parisienne plus douce, une silhouette française bien visible et une présentation plus élégante.
              </div>
            )}
            {isRussianTheme && (
              <div className="app-hero-footnote">
                Исторический фон Уфы, спокойные тёплые оттенки и более выразительная русская визуальная атмосфера.
              </div>
            )}
            {isTajikTheme && (
              <div className="app-hero-footnote">
                Манзараи ором, рангҳои гарму табиӣ ва фазои шинос барои донишҷӯи тоҷикзабон.
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.values(departments).map((dept) => (
              <div
                key={dept.id}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer border border-gray-200 app-card"
                onClick={() => setCurrentPage(dept.id)}
              >
                <h3 className="text-blue-700 mb-3">{getText(dept.name)}</h3>
                <p className="text-gray-600 text-sm line-clamp-3">{getText(dept.description)}</p>
                <button className="mt-4 text-blue-600 hover:text-blue-800 text-sm app-card-link">
                  {language === 'ru' ? 'Подробнее →' :
                   language === 'en' ? 'Learn more →' :
                   language === 'zh' ? '了解更多 →' :
                   language === 'ar' ? 'اعرف المزيد ←' :
                   language === 'fr' ? 'En savoir plus →' :
                    language === 'tk' ? 'Has giňişleýin →' :
                    language === 'uz' ? 'Batafsil o\'rganish →' :
                    language === 'tg' ? 'Бештар омӯзед →' :
                    language === 'kk' ? 'Толығырақ →' :
                    language === 'es' ? 'Aprende más →' :
                   'Learn more →'}
                </button>
              </div>
            ))}
          </div>

          <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded app-callout">
            <h3 className="text-green-800 mb-2">
              {language === 'ru' ? '📘 ПАМЯТКА для иностранных студентов в России' :
               language === 'en' ? '📘 Memo for International Students in Russia' :
               language === 'zh' ? '📘 俄罗斯外国留学生指南' :
               language === 'ar' ? '📘 مذكرة للطلاب الأجانب في روسيا' :
               language === 'fr' ? '📘 Mémo pour les étudiants étrangers en Russie' :
               language === 'tk' ? '📘 Russiýadaky daşary ýurtly talyplar üçin ýatlatma' :
               language === 'uz' ? '📘 Rossiyadagi xorijiy talabalar uchun eslatma' :
               language === 'tg' ? '📘 Ёддошт барои донишҷӯёни хориҷӣ дар Русия' :
               language === 'kk' ? '📘 Ресейдегі шетелдік студенттерге арналған жадынама' :
               language === 'es' ? '📘 Guía breve para estudiantes extranjeros en Rusia' :
               '📘 Memo for International Students in Russia'}
            </h3>
            <p className="text-green-700 mb-4">
              {language === 'ru' ? 'В файле собрана полезная информация для иностранных студентов: основные советы, адаптация и важные ориентиры для жизни и учёбы в России.' :
               language === 'en' ? 'The file contains useful information for international students: key tips, adaptation guidance, and important notes for studying and living in Russia.' :
               language === 'zh' ? '该文件汇集了对留学生有帮助的信息，包括重要建议、适应指南以及在俄罗斯学习和生活的关键说明。' :
               language === 'ar' ? 'يحتوي الملف على معلومات مفيدة للطلاب الأجانب، بما في ذلك نصائح أساسية وإرشادات للتأقلم ومعلومات مهمة عن الدراسة والحياة في روسيا.' :
               language === 'fr' ? 'Le fichier contient des informations utiles pour les étudiants étrangers: conseils essentiels, adaptation et repères importants pour la vie et les études en Russie.' :
               language === 'tk' ? 'Bu faýlda daşary ýurtly talyplar üçin peýdaly maglumatlar, esasy maslahatlar, uýgunlaşma we Russiýada okuw hem durmuş boýunça möhüm ugurlar jemlenendir.' :
               language === 'uz' ? 'Faylda xorijiy talabalar uchun foydali ma’lumotlar, asosiy tavsiyalar, moslashuv va Rossiyada o‘qish hamda yashash bo‘yicha muhim yo‘riqlar jamlangan.' :
               language === 'tg' ? 'Дар файл маълумоти муфид барои донишҷӯёни хориҷӣ ҷамъ оварда шудааст: маслиҳатҳои асосӣ, роҳнамо барои мутобиқшавӣ ва нуктаҳои муҳим барои зиндагӣ ва таҳсил дар Русия.' :
               language === 'kk' ? 'Файлда шетелдік студенттерге арналған пайдалы ақпарат, негізгі кеңестер, бейімделу туралы нұсқаулар және Ресейде оқу мен өмір сүруге қатысты маңызды мәліметтер жинақталған.' :
               language === 'es' ? 'El archivo reúne información útil para estudiantes extranjeros: consejos clave, adaptación y orientaciones importantes para estudiar y vivir en Rusia.' :
               'The file contains useful information for international students: key tips, adaptation guidance, and important notes for studying and living in Russia.'}
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={PDF_PATH} download className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition-colors app-primary-button">
                <Download className="w-4 h-4" />
                {language === 'ru' ? 'Скачать PDF' :
                 language === 'en' ? 'Download PDF' :
                 language === 'zh' ? '下载 PDF' :
                 language === 'ar' ? 'تحميل PDF' :
                 language === 'fr' ? 'Télécharger le PDF' :
                 language === 'tk' ? 'PDF ýükläp almak' :
                 language === 'uz' ? 'PDF yuklab olish' :
                 language === 'tg' ? 'Боргирии PDF' :
                 language === 'kk' ? 'PDF жүктеп алу' :
                 language === 'es' ? 'Descargar PDF' :
                 'Download PDF'}
              </a>
              <a href={PDF_PATH} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-6 py-2 rounded border border-green-300 text-green-800 hover:bg-green-100 transition-colors app-card-link">
                <FileText className="w-4 h-4" />
                {language === 'ru' ? 'Открыть файл' :
                 language === 'en' ? 'Open file' :
                 language === 'zh' ? '打开文件' :
                 language === 'ar' ? 'فتح الملف' :
                 language === 'fr' ? 'Ouvrir le fichier' :
                 language === 'tk' ? 'Faýly açmak' :
                 language === 'uz' ? 'Faylni ochish' :
                 language === 'tg' ? 'Кушодани файл' :
                 language === 'kk' ? 'Файлды ашу' :
                 language === 'es' ? 'Abrir archivo' :
                 'Open file'}
              </a>
            </div>
          </div>

          <div className="hidden bg-green-50 border-l-4 border-green-500 p-6 rounded app-callout">
            <h3 className="text-green-800 mb-2">
              {language === 'ru' ? '📚 Информация для поступающих' :
               language === 'en' ? '📚 Information for Applicants' :
               language === 'zh' ? '📚 申请者信息' :
               language === 'ar' ? '📚 معلومات للمتقدمين' :
               language === 'fr' ? '📚 Informations pour les candidats' :
                language === 'tk' ? '📚 Dovtalablar üçin maglumat' :
                language === 'uz' ? '📚 Arizalar uchun ma\'lumot' :
                language === 'tg' ? '📚 Маълумот барои довталабон' :
                language === 'kk' ? '📚 Түсушілерге арналған ақпарат':
                language === 'es' ? 'Información para solicitantes':
               '📚 Information for Applicants'}
            </h3>
            <p className="text-green-700 mb-4">
              {language === 'ru' ? 'Узнайте, какие шаги необходимо выполнить первокурснику после поступления в УГНТУ.' :
               language === 'en' ? 'Learn what steps a freshman needs to take after being admitted to USPTU.' :
               language === 'zh' ? '了解新生入学 USPTU 后需要采取的步骤。' :
               language === 'ar' ? 'تعرف على الخطوات التي يجب على الطالب الجديد اتخاذها بعد القبول في USPTU.' :
               language === 'fr' ? 'Découvrez les étapes qu\'un étudiant de première année doit suivre après avoir été admis à l\'USPTU.' :
                language === 'tk' ? 'USPTU-a kabul edilen täze gelýän talabanyň haýsy ädimleri etmeli bolandygyny öwreniň.' :
                language === 'uz' ? 'USPTUga qabul qilingan yangi talabaning qanday qadamlar qo\'yishi kerakligini bilib oling.' :
                language === 'tg' ? 'Биёед, ки як донишҷӯи курси аввал пас аз қабул шудан ба УГНТУ кадом қадамҳоро бояд гузарад.' :
                language === 'kk' ? 'УМТУ-ға түскен бірінші курс студентінің қандам қадамдар жасау керектігін біліңіз.' :
                language === 'es' ? 'Aprende qué pasos debe seguir un estudiante de primer año después de ser admitido en USPTU.' :
               'Learn more'}
            </p>
              <button
                onClick={() => setCurrentPage('freshmen')}
                className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition-colors app-primary-button"
              >
              {language === 'ru' ? 'Перейти к информации' :
               language === 'en' ? 'Go to information' :
               language === 'zh' ? '转到信息' :
               language === 'ar' ? 'انتقل إلى المعلومات' :
               language === 'fr' ? 'Aller à l\'information' :
                language === 'tk' ? 'Maglumatlara geçiň' :
                language === 'uz' ? 'Ma\'lumotlarga o\'ting' :
                language === 'tg' ? 'Ба маълумот гузаред' :
                language === 'kk' ? 'Ақпаратқа өту' :
                language === 'es' ? 'Ir a la información' :
               'Go to information'}
            </button>
          </div>
        </div>
      );
    }

    if (currentPage === 'freshmen' && freshmenData) {
      return <FreshmenInfo data={freshmenData} language={language} />;
    }

    const department = departments[currentPage];
    if (department) {
      if (departmentLoading) {
        return (
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">
                {language === 'ru' ? 'Загрузка отдела...' :
                 language === 'en' ? 'Loading department...' :
                 'Loading...'}
              </p>
            </div>
          </div>
        );
      }

      if (currentDepartment) {
        return <DepartmentCard department={currentDepartment} language={language} />;
      }

      if (departmentError) {
        return (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-red-700 app-card">
            {departmentError}
          </div>
        );
      }
    }

    return null;
  };

  return (
    <div
      dir={isArabicTheme ? 'rtl' : 'ltr'}
      className={`min-h-screen bg-gray-50 app-shell ${isArabicTheme ? 'theme-ar' : ''} ${isChineseTheme ? 'theme-zh' : ''} ${isEnglishTheme ? 'theme-en' : ''} ${isFrenchTheme ? 'theme-fr' : ''} ${isKazakhTheme ? 'theme-kk' : ''} ${isRussianTheme ? 'theme-ru' : ''} ${isSpanishTheme ? 'theme-es' : ''} ${isTurkmenTheme ? 'theme-tk' : ''} ${isUzbekTheme ? 'theme-uz' : ''} ${isTajikTheme ? 'theme-tg' : ''}`}
    >
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-40 app-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 app-header-inner">
          <div className="flex items-center justify-between app-header-row">
            <div className="flex items-center space-x-4 app-brand-wrap">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-2 rounded-md hover:bg-gray-100 transition-colors app-menu-button"
                aria-label="Toggle menu"
              >
                <Menu className="w-6 h-6 text-gray-700" />
              </button>
              <div className="flex items-center space-x-3 app-brand">
                <div className="flex items-center justify-center app-brand-icon">
                  <img
                    src="/images/international-dean-logo.jpg"
                    alt={
                      language === 'ru' ? 'Логотип иностранного деканата' :
                      language === 'en' ? 'International dean office logo' :
                      language === 'zh' ? '国际院系标志' :
                      language === 'ar' ? 'شعار عمادة شؤون الطلاب الأجانب' :
                      language === 'fr' ? 'Logo du décanat international' :
                      language === 'tk' ? 'Halkara dekanatyň nyşany' :
                      language === 'uz' ? 'Xalqaro dekanat logotipi' :
                      language === 'tg' ? 'Нишони деканати байналмилалӣ' :
                      language === 'kk' ? 'Халықаралық деканат логотипі' :
                      language === 'es' ? 'Logotipo del decanato internacional' :
                      'International dean office logo'
                    }
                    className="app-brand-logo"
                    loading="eager"
                  />
                </div>
                <div className="app-brand-text">
                  <h2 className="text-blue-900">
                    {language === 'ru' ? 'УГНТУ' :
                     language === 'en' ? 'USPTU' :
                     language === 'zh' ? 'USPTU' :
                     language === 'ar' ? 'USPTU' :
                      language === 'fr' ? 'USPTU' :
                      language === 'tk' ? 'УГНТУ' :
                      language === 'uz' ? 'УГНТУ' :
                      language === 'tg' ? 'УГНТУ' :
                      language === 'kk' ? 'УМТУ' :
                      language === 'es' ? 'USPTU' :
                     'USPTU'}
                  </h2>
                  <p className="text-xs text-gray-600">
                    {language === 'ru' ? 'Справочник для студентов' :
                     language === 'en' ? 'Student Guide' :
                     language === 'zh' ? '学生指南' :
                     language === 'ar' ? 'دليل الطالب' :
                     language === 'fr' ? 'Guide de l\'étudiant' :
                      language === 'tk' ? 'Talaba Gollanmasy' :
                      language === 'uz' ? 'Talabalar Qo\'llanmasi' :
                      language === 'tg' ? 'Роҳнамои донишҷӯён' :
                      language === 'kk' ? 'Студенттер нұсқаулығы' :
                      language === 'es' ? 'Guía para Estudiantes' :
                     'Student Guide'}
                  </p>
                </div>
              </div>
            </div>

            <LanguageSelector
              languages={languages}
              currentLanguage={language}
              onLanguageChange={(lang) => setLanguage(lang as Language)}
            />
          </div>
        </div>
      </header>

      <div className="flex max-w-7xl mx-auto app-layout">
        {/* Sidebar */}
        <Sidebar
          menuItems={menuItems}
          currentPage={currentPage}
          onPageChange={(page) => {
            setCurrentPage(page);
            setSidebarOpen(false);
          }}
          language={language}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        {/* Main Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 app-main">
          {renderContent()}
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12 app-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-gray-600">
            <p>
              {language === 'ru' ? '© 2026 Уфимский государственный нефтяной технический университет' :
               language === 'en' ? '© 2026 Ufa State Petroleum Technological University' :
               language === 'zh' ? '© 2026 乌法国立石油技术大学' :
               language === 'ar' ? '© 2026 جامعة أوفا الحكومية التكنولوجية للنفط' :
               language === 'fr' ? '© 2026 Université d\'État de technologie pétrolière d\'Ufa' :
                language === 'tk' ? '© 2026 Ufa Döwlet Neft Tehnologiýa Uniwersiteti' :
                language === 'uz' ? '© 2026 Ufa Davlat Neft Texnologiyalari Universiteti' :
                language === 'tg' ? '© 2026 Донишгоҳи давлатии технологияи нафтии Уфа' :
                language === 'kk' ? '© 2026 Уфа мемлекеттік мұнай техникалық университеті' :
                language === 'es' ? '© 2026 Universidad Estatal de Tecnología del Petróleo de Ufa' :
               '© 2026 USPTU'}
            </p>
            <p className="mt-1 text-xs text-gray-500">
              {language === 'ru' ? 'Все права защищены' :
               language === 'en' ? 'All rights reserved' :
               language === 'zh' ? '版权所有' :
               language === 'ar' ? 'جميع الحقوق محفوظة' :
               language === 'fr' ? 'Tous droits réservés' :
                language === 'tk' ? 'Ähli hukuklar goragly' :
                language === 'uz' ? 'Barcha huquqlar himoyalangan' :
                language === 'tg' ? 'Ҳама ҳуқуқҳо ҳифз шудаанд' :
                language === 'kk' ? 'Барлық құқықтар қорғалған' :
                language === 'es' ? 'Todos los derechos reservados' :
               'All rights reserved'}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
