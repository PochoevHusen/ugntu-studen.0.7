import React from 'react';
import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";

// Точные координаты отделов для Яндекс.Карт
const departmentCoordinates: Record<string, { lat: number; lng: number; zoom: number; address: string }> = {
  international: { lat: 54.818558, lng: 56.058323, zoom: 17, address: 'УГНТУ, корпус 1, каб. 1-201' },
  students:      { lat: 54.818558, lng: 56.058323, zoom: 17, address: 'УГНТУ, корпус 1, каб. 339' },
  visa:          { lat: 54.814743, lng: 56.061412, zoom: 17, address: 'УГНТУ, общежитие №10, каб. 103' },
  dormitory:     { lat: 54.817307, lng: 56.059685, zoom: 16, address: 'УГНТУ, общежития' },
};

// Функция для создания ссылки на Яндекс.Карты
const createYandexMapLink = (lat: number, lng: number): string => {
  return `https://yandex.ru/maps/?pt=${lng},${lat}&z=17&l=map`;
};

const departmentMapLabels: Record<string, string> = {
  international: 'УГНТУ, корпус 1',
  students: 'УГНТУ, корпус 1, каб. 339',
  visa: 'УГНТУ, общежитие №10',
  dormitory: 'УГНТУ, общежития',
};

const staffSectionTitle: Record<string, string> = {
  ru: 'Сотрудники отдела',
  en: 'Department Staff',
  zh: '部门员工',
  ar: 'موظفو القسم',
  fr: 'Personnel du département',
  es: 'Personal del departamento',
  tk: 'Bölümiň işgärleri',
  uz: 'Bo‘lim xodimlari',
  tg: 'Кормандони шуъба',
  kk: 'Бөлім қызметкерлері',
};

const workingHoursSectionTitle: Record<string, string> = {
  ru: 'График работы',
  en: 'Working Hours',
  zh: '办公时间',
  ar: 'ساعات العمل',
  fr: 'Horaires de travail',
  es: 'Horario de trabajo',
  tk: 'Iş wagty',
  uz: 'Ish vaqti',
  tg: 'Соатҳои корӣ',
  kk: 'Жұмыс уақыты',
};

type LocalizedText = Record<string, string>;

const dormitoryTableTitle: LocalizedText = {
  ru: 'Список общежитий',
  en: 'List of Dormitories',
  zh: '宿舍列表',
  ar: 'قائمة السكنات',
  fr: 'Liste des résidences universitaires',
  es: 'Lista de residencias estudiantiles',
  tk: 'Talyp ýatakhanalarynyň sanawy',
  uz: 'Talabalar turar joylari roʻyxati',
  tg: 'Рӯйхати хобгоҳҳо',
  kk: 'Жатақханалар тізімі',
};

const dormitoryTableLabels: Record<string, LocalizedText> = {
  number: { ru: '№', en: 'No.', zh: '编号', ar: 'الرقم', fr: 'N°', es: 'N.º', tk: '№', uz: '№', tg: '№', kk: '№' },
  address: { ru: 'Адрес', en: 'Address', zh: '地址', ar: 'العنوان', fr: 'Adresse', es: 'Dirección', tk: 'Salgysy', uz: 'Manzil', tg: 'Суроға', kk: 'Мекенжай' },
  manager: { ru: 'Заведующий', en: 'Manager', zh: '负责人', ar: 'المسؤول', fr: 'Responsable', es: 'Responsable', tk: 'Jogapkär', uz: 'Mas’ul shaxs', tg: 'Масъул', kk: 'Жауапты тұлға' },
  phone: { ru: 'Телефон', en: 'Phone', zh: '电话', ar: 'الهاتف', fr: 'Téléphone', es: 'Teléfono', tk: 'Telefon', uz: 'Telefon', tg: 'Телефон', kk: 'Телефон' },
  map: { ru: 'Карта', en: 'Map', zh: '地图', ar: 'الخريطة', fr: 'Carte', es: 'Mapa', tk: 'Karta', uz: 'Xarita', tg: 'Харита', kk: 'Карта' },
  open: { ru: 'Открыть', en: 'Open', zh: '打开', ar: 'فتح', fr: 'Ouvrir', es: 'Abrir', tk: 'Açmak', uz: 'Ochish', tg: 'Кушодан', kk: 'Ашу' },
};

const dormitoryRows: Array<{
  name: LocalizedText;
  address: LocalizedText;
  manager: LocalizedText;
  phone: string;
  lat: number;
  lng: number;
}> = [
  { name: { ru: 'Общежитие №1', en: 'Dormitory No. 1', zh: '1号宿舍', ar: 'السكن رقم 1', fr: 'Résidence n°1', es: 'Residencia n.º 1', tk: '1-nji ýatakhana', uz: '1-sonli yotoqxona', tg: 'Хобгоҳи №1', kk: '№1 жатақхана' }, address: { ru: 'г. Уфа, ул. Космонавтов, 2', en: '2 Kosmonavtov St., Ufa', zh: '乌法市宇航员街2号', ar: 'أوفا، شارع كوسмонавтов 2', fr: '2, rue Kosmonavtov, Oufa', es: 'Calle Kosmonavtov 2, Ufá', tk: 'Ufa ş., Kosmonawtow köçesi, 2', uz: 'Ufa shahri, Kosmonavtov ko‘chasi, 2', tg: 'ш. Уфа, кӯч. Космонавтов, 2', kk: 'Уфа қ., Космонавтов көш., 2' }, manager: { ru: 'Михалёва Светлана Васильевна', en: 'Svetlana Vasilyevna Mikhaleva', zh: '斯韦特拉娜·瓦西里耶芙娜·米哈廖娃', ar: 'سفيتلانا فاسيلييفنا ميخالييفا', fr: 'Svetlana Vassilievna Mikhaleva', es: 'Svetlana Vasílievna Mijaliova', tk: 'Swetlana Wasilýewna Mihalýowa', uz: 'Svetlana Vasilyevna Mixalyova', tg: 'Михалёва Светлана Васильевна', kk: 'Михалёва Светлана Васильевна' }, phone: '+7 (347) 242-03-70', lat: 54.817178, lng: 56.058072 },
  { name: { ru: 'Общежитие №2', en: 'Dormitory No. 2', zh: '2号宿舍', ar: 'السكن رقم 2', fr: 'Résidence n°2', es: 'Residencia n.º 2', tk: '2-nji ýatakhana', uz: '2-sonli yotoqxona', tg: 'Хобгоҳи №2', kk: '№2 жатақхана' }, address: { ru: 'г. Уфа, ул. Космонавтов, 6', en: '6 Kosmonavtov St., Ufa', zh: '乌法市宇航员街6号', ar: 'أوفا، شارع كوسмонавтов 6', fr: '6, rue Kosmonavtov, Oufa', es: 'Calle Kosmonavtov 6, Ufá', tk: 'Ufa ş., Kosmonawtow köçesi, 6', uz: 'Ufa shahri, Kosmonavtov ko‘chasi, 6', tg: 'ш. Уфа, кӯч. Космонавтов, 6', kk: 'Уфа қ., Космонавтов көш., 6' }, manager: { ru: 'Кузнецова Светлана Владимировна', en: 'Svetlana Vladimirovna Kuznetsova', zh: '斯韦特拉娜·弗拉基米罗夫娜·库兹涅佐娃', ar: 'سفيتلانا فلاديميروفنا كوزنيتسوفا', fr: 'Svetlana Vladimirovna Kouznetsova', es: 'Svetlana Vladímirovna Kuznetsova', tk: 'Swetlana Wladimirowna Kuznetsowa', uz: 'Svetlana Vladimirovna Kuznetsova', tg: 'Кузнецова Светлана Владимировна', kk: 'Кузнецова Светлана Владимировна' }, phone: '+7 (347) 242-64-32', lat: 54.817552, lng: 56.059671 },
  { name: { ru: 'Общежитие №3', en: 'Dormitory No. 3', zh: '3号宿舍', ar: 'السكن رقم 3', fr: 'Résidence n°3', es: 'Residencia n.º 3', tk: '3-nji ýatakhana', uz: '3-sonli yotoqxona', tg: 'Хобгоҳи №3', kk: '№3 жатақхана' }, address: { ru: 'г. Уфа, ул. Космонавтов, 8/1', en: '8/1 Kosmonavtov St., Ufa', zh: '乌法市宇航员街8/1号', ar: 'أوفا، شارع كوسмонавтов 8/1', fr: '8/1, rue Kosmonavtov, Oufa', es: 'Calle Kosmonavtov 8/1, Ufá', tk: 'Ufa ş., Kosmonawtow köçesi, 8/1', uz: 'Ufa shahri, Kosmonavtov ko‘chasi, 8/1', tg: 'ш. Уфа, кӯч. Космонавтов, 8/1', kk: 'Уфа қ., Космонавтов көш., 8/1' }, manager: { ru: 'Мосякина Людмила Александровна', en: 'Lyudmila Aleksandrovna Mosyakina', zh: '柳德米拉·亚历山德罗芙娜·莫夏金娜', ar: 'ليودميلا ألكسندروفنا موسياكينا', fr: 'Lioudmila Aleksandrovna Mossiakina', es: 'Liudmila Aleksándrovna Mosyakina', tk: 'Lýudmila Aleksandrowna Mosýakina', uz: 'Lyudmila Aleksandrovna Mosyakina', tg: 'Мосякина Людмила Александровна', kk: 'Мосякина Людмила Александровна' }, phone: '+7 (347) 242-03-70', lat: 54.817038, lng: 56.060839 },
  { name: { ru: 'Общежитие №4', en: 'Dormitory No. 4', zh: '4号宿舍', ar: 'السكن رقم 4', fr: 'Résidence n°4', es: 'Residencia n.º 4', tk: '4-nji ýatakhana', uz: '4-sonli yotoqxona', tg: 'Хобгоҳи №4', kk: '№4 жатақхана' }, address: { ru: 'г. Уфа, ул. Космонавтов, 8/2', en: '8/2 Kosmonavtov St., Ufa', zh: '乌法市宇航员街8/2号', ar: 'أوفа، شارع كوسмонавтов 8/2', fr: '8/2, rue Kosmonavtov, Oufa', es: 'Calle Kosmonavtov 8/2, Ufá', tk: 'Ufa ş., Kosmonawtow köçesi, 8/2', uz: 'Ufa shahri, Kosmonavtov ko‘chasi, 8/2', tg: 'ш. Уфа, кӯч. Космонавтов, 8/2', kk: 'Уфа қ., Космонавтов көш., 8/2' }, manager: { ru: 'Беспалова Прасковья Михайловна', en: 'Praskovya Mikhaylovna Bespalova', zh: '普拉斯科维娅·米哈伊洛夫娜·别斯帕洛娃', ar: 'براسكوفيا ميخايلوفنا بيسبالوفا', fr: 'Praskovia Mikhaïlovna Bespalova', es: 'Praskovia Mijáilovna Bespalova', tk: 'Praskowýa Mihailowna Bespalowa', uz: 'Praskovya Mikhaylovna Bespalova', tg: 'Беспалова Прасковья Михайловна', kk: 'Беспалова Прасковья Михайловна' }, phone: '+7 (347) 240-15-33', lat: 54.816333, lng: 56.060812 },
  { name: { ru: 'Общежитие №5', en: 'Dormitory No. 5', zh: '5号宿舍', ar: 'السكن رقم 5', fr: 'Résidence n°5', es: 'Residencia n.º 5', tk: '5-nji ýatakhana', uz: '5-sonli yotoqxona', tg: 'Хобгоҳи №5', kk: '№5 жатақхана' }, address: { ru: 'г. Уфа, ул. Кольцевая, 5', en: '5 Koltsevaya St., Ufa', zh: '乌法市环形街5号', ar: 'أوفا، شارع كولتسيفايا 5', fr: '5, rue Koltsevaya, Oufa', es: 'Calle Koltsevaya 5, Ufá', tk: 'Ufa ş., Koltsewaýa köçesi, 5', uz: 'Ufa shahri, Koltsevaya ko‘chasi, 5', tg: 'ш. Уфа, кӯч. Колцевая, 5', kk: 'Уфа қ., Кольцевая көш., 5' }, manager: { ru: 'Иванова Наталья Александровна', en: 'Natalya Aleksandrovna Ivanova', zh: '娜塔莉娅·亚历山德罗芙娜·伊万诺娃', ar: 'ناتاليا ألكسندروفنا إيفانوفا', fr: 'Natalia Aleksandrovna Ivanova', es: 'Natalia Aleksándrovna Ivanova', tk: 'Natalýa Aleksandrowna Iwanowa', uz: 'Natalya Aleksandrovna Ivanova', tg: 'Иванова Наталья Александровна', kk: 'Иванова Наталья Александровна' }, phone: '+7 (347) 242-13-34', lat: 54.815197, lng: 56.061728 },
  { name: { ru: 'Общежитие №6', en: 'Dormitory No. 6', zh: '6号宿舍', ar: 'السكن رقم 6', fr: 'Résidence n°6', es: 'Residencia n.º 6', tk: '6-njy ýatakhana', uz: '6-sonli yotoqxona', tg: 'Хобгоҳи №6', kk: '№6 жатақхана' }, address: { ru: 'г. Уфа, ул. Кольцевая, 7', en: '7 Koltsevaya St., Ufa', zh: '乌法市环形街7号', ar: 'أوفا، شارع كولتسيفايا 7', fr: '7, rue Koltsevaya, Oufa', es: 'Calle Koltsevaya 7, Ufá', tk: 'Ufa ş., Koltsewaýa köçesi, 7', uz: 'Ufa shahri, Koltsevaya ko‘chasi, 7', tg: 'ш. Уфа, кӯч. Колцевая, 7', kk: 'Уфа қ., Кольцевая көш., 7' }, manager: { ru: 'Романова Ирина Валерьевна', en: 'Irina Valeryevna Romanova', zh: '伊琳娜·瓦列里耶芙娜·罗曼诺娃', ar: 'إيرينا فاليرييفنا رومانوفا', fr: 'Irina Valerievna Romanova', es: 'Irina Valérievna Romanova', tk: 'Irina Walerýewna Romanowa', uz: 'Irina Valeryevna Romanova', tg: 'Романова Ирина Валерьевна', kk: 'Романова Ирина Валерьевна' }, phone: '+7 (347) 242-13-34', lat: 54.815876, lng: 56.062132 },
  { name: { ru: 'Общежитие №7', en: 'Dormitory No. 7', zh: '7号宿舍', ar: 'السكن رقم 7', fr: 'Résidence n°7', es: 'Residencia n.º 7', tk: '7-nji ýatakhana', uz: '7-sonli yotoqxona', tg: 'Хобгоҳи №7', kk: '№7 жатақхана' }, address: { ru: 'г. Уфа, ул. Менделеева, 193', en: '193 Mendeleeva St., Ufa', zh: '乌法市门捷列耶夫街193号', ar: 'أوفا، شارع منديلييف 193', fr: '193, rue Mendeleeva, Oufa', es: 'Calle Mendeleeva 193, Ufá', tk: 'Ufa ş., Mendeleýew köçesi, 193', uz: 'Ufa shahri, Mendeleeva ko‘chasi, 193', tg: 'ш. Уфа, кӯч. Менделеева, 193', kk: 'Уфа қ., Менделеева көш., 193' }, manager: { ru: 'Анисимова Валентина Алексеевна', en: 'Valentina Alekseyevna Anisimova', zh: '瓦连京娜·阿列克谢耶芙娜·阿尼西莫娃', ar: 'فالنتينا أليكسييفنا أنيسيموفا', fr: 'Valentina Alekseïevna Anissimova', es: 'Valentina Alekséyevna Anisimova', tk: 'Walentina Alekseýewna Anisimowa', uz: 'Valentina Alekseyevna Anisimova', tg: 'Анисимова Валентина Алексеевна', kk: 'Анисимова Валентина Алексеевна' }, phone: '+7 (347) 228-83-00', lat: 54.723039, lng: 56.012626 },
  { name: { ru: 'Общежитие №8', en: 'Dormitory No. 8', zh: '8号宿舍', ar: 'السكن رقم 8', fr: 'Résidence n°8', es: 'Residencia n.º 8', tk: '8-nji ýatakhana', uz: '8-sonli yotoqxona', tg: 'Хобгоҳи №8', kk: '№8 жатақхана' }, address: { ru: 'г. Уфа, ул. Менделеева, 193/1', en: '193/1 Mendeleeva St., Ufa', zh: '乌法市门捷列耶夫街193/1号', ar: 'أوفа، شارع منديلييف 193/1', fr: '193/1, rue Mendeleeva, Oufa', es: 'Calle Mendeleeva 193/1, Ufá', tk: 'Ufa ş., Mendeleýew köçesi, 193/1', uz: 'Ufa shahri, Mendeleeva ko‘chasi, 193/1', tg: 'ш. Уфа, кӯч. Менделеева, 193/1', kk: 'Уфа қ., Менделеева көш., 193/1' }, manager: { ru: 'Саттарова Наталья Владимировна', en: 'Natalya Vladimirovna Sattarova', zh: '娜塔莉娅·弗拉基米罗夫娜·萨塔罗娃', ar: 'ناتاليا فلاديميروفنا ساتتاروفا', fr: 'Natalia Vladimirovna Sattarova', es: 'Natalia Vladímirovna Sattarova', tk: 'Natalýa Wladimirowna Sattarowa', uz: 'Natalya Vladimirovna Sattarova', tg: 'Саттарова Наталья Владимировна', kk: 'Саттарова Наталья Владимировна' }, phone: '+7 (347) 228-82-00', lat: 54.723455, lng: 56.011907 },
  { name: { ru: 'Общежитие №9', en: 'Dormitory No. 9', zh: '9号宿舍', ar: 'السكن رقم 9', fr: 'Résidence n°9', es: 'Residencia n.º 9', tk: '9-njy ýatakhana', uz: '9-sonli yotoqxona', tg: 'Хобгоҳи №9', kk: '№9 жатақхана' }, address: { ru: 'г. Уфа, ул. Р. Зорге, 71', en: '71 R. Zorge St., Ufa', zh: '乌法市R. 佐尔格街71号', ar: 'أوفا، شارع ر. زورغه 71', fr: '71, rue R. Zorge, Oufa', es: 'Calle R. Zorge 71, Ufá', tk: 'Ufa ş., R. Zorge köçesi, 71', uz: 'Ufa shahri, R. Zorge ko‘chasi, 71', tg: 'ш. Уфа, кӯч. Р. Зорге, 71', kk: 'Уфа қ., Р. Зорге көш., 71' }, manager: { ru: 'Сентябова Ирина Валерьевна', en: 'Irina Valeryevna Sentyabova', zh: '伊琳娜·瓦列里耶芙娜·先佳博娃', ar: 'إيرينا فاليرييفنا سينتيابوفا', fr: 'Irina Valerievna Sentiabova', es: 'Irina Valérievna Sentiábova', tk: 'Irina Walerýewna Sentýabowa', uz: 'Irina Valeryevna Sentyabova', tg: 'Сентябова Ирина Валерьевна', kk: 'Сентябова Ирина Валерьевна' }, phone: '+7 (347) 223-01-33', lat: 54.771773, lng: 56.014347 },
  { name: { ru: 'Общежитие №10', en: 'Dormitory No. 10', zh: '10号宿舍', ar: 'السكن رقم 10', fr: 'Résidence n°10', es: 'Residencia n.º 10', tk: '10-njy ýatakhana', uz: '10-sonli yotoqxona', tg: 'Хобгоҳи №10', kk: '№10 жатақхана' }, address: { ru: 'г. Уфа, ул. Кольцевая, 3/1', en: '3/1 Koltsevaya St., Ufa', zh: '乌法市环形街3/1号', ar: 'أوفа، شارع كولتسيفايا 3/1', fr: '3/1, rue Koltsevaya, Oufa', es: 'Calle Koltsevaya 3/1, Ufá', tk: 'Ufa ş., Koltsewaýa köçesi, 3/1', uz: 'Ufa shahri, Koltsevaya ko‘chasi, 3/1', tg: 'ш. Уфа, кӯч. Колцевая, 3/1', kk: 'Уфа қ., Кольцевая көш., 3/1' }, manager: { ru: 'Сабирова Юлия Игоревна', en: 'Yuliya Igorevna Sabirova', zh: '尤利娅·伊戈列夫娜·萨比罗娃', ar: 'يوليا إيغوريفنا سابيروفا', fr: 'Ioulia Igorevna Sabirova', es: 'Yulia Igórevna Sabirova', tk: 'Ýuliýa Igorewna Sabirowa', uz: 'Yuliya Igorevna Sabirova', tg: 'Сабирова Юлия Игоревна', kk: 'Сабирова Юлия Игоревна' }, phone: '+7 (347) 243-12-71', lat: 54.814743, lng: 56.061412 },
  { name: { ru: 'Общежитие №11', en: 'Dormitory No. 11', zh: '11号宿舍', ar: 'السكن رقم 11', fr: 'Résidence n°11', es: 'Residencia n.º 11', tk: '11-nji ýatakhana', uz: '11-sonli yotoqxona', tg: 'Хобгоҳи №11', kk: '№11 жатақхана' }, address: { ru: 'г. Уфа, ул. Обская, 13', en: '13 Obskaya St., Ufa', zh: '乌法市奥布斯卡亚街13号', ar: 'أوفا، شارع أوبسكايا 13', fr: '13, rue Obskaya, Oufa', es: 'Calle Obskaya 13, Ufá', tk: 'Ufa ş., Obskaýa köçesi, 13', uz: 'Ufa shahri, Obskaya ko‘chasi, 13', tg: 'ш. Уфа, кӯч. Обская, 13', kk: 'Уфа қ., Обская көш., 13' }, manager: { ru: 'Тухфатуллина Гузель Мидхатовна', en: 'Guzel Midhatovna Tukhfatullina', zh: '古泽莉·米德哈托芙娜·图赫法图林娜', ar: 'غوزيل ميدخاتوفنا توخفاتوللينا', fr: 'Gouzel Midhatovna Toukhfatoullina', es: 'Guzel Midjátovna Tujfatúlina', tk: 'Güzel Midhatowna Tuhfatullina', uz: 'Guzel Midhatovna Tukhfatullina', tg: 'Тухфатуллина Гузель Мидхатовна', kk: 'Тухфатуллина Гузель Мидхатовна' }, phone: '+7 (347) 228-46-34', lat: 54.717095, lng: 55.998172 },
];

interface Department {
  id: string;
  name: Record<string, string>;
  description: Record<string, string>;
  contacts: Record<string, string>;
  staff?: Record<string, string>;
  workingHours?: Record<string, string>;
  dormsList?: Record<string, string>;
  checkInInfo?: Record<string, string>;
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

interface DepartmentCardProps {
  department: Department;
  language: string;
}

export function DepartmentCard({ department, language }: DepartmentCardProps) {
  const getText = (textObj: Record<string, string> | undefined) => {
    if (!textObj) return '';
    return textObj[language] || textObj['ru'] || textObj['en'] || '';
  };

  const parseContacts = (contactsText: string) => {
    const lines = contactsText.split('\n');
    const contacts: { type: string; value: string; icon: React.ReactNode }[] = [];

    lines.forEach(line => {
      const trimmedLine = line.trim();
      if (!trimmedLine) return;

      if (trimmedLine.includes('📞') || trimmedLine.includes('Тел.') || trimmedLine.includes('Телефон:') || trimmedLine.includes('Phone:')) {
        const value = trimmedLine.replace(/📞|Тел\.|Телефон:|Phone:/g, '').trim();
        if (value) contacts.push({ type: 'phone', value, icon: <Phone className="w-5 h-5" /> });
      } else if (trimmedLine.includes('📧') || trimmedLine.includes('E-mail:') || trimmedLine.includes('Email:')) {
        const value = trimmedLine.replace(/📧|E-mail:|Email:/g, '').trim();
        if (value) contacts.push({ type: 'email', value, icon: <Mail className="w-5 h-5" /> });
      } else if (trimmedLine.includes('📍') || trimmedLine.includes('Адрес:') || trimmedLine.includes('Address:')) {
        const value = trimmedLine.replace(/📍|Адрес:|Address:/g, '').trim();
        if (value) contacts.push({ type: 'address', value, icon: <MapPin className="w-5 h-5" /> });
      }
    });

    return contacts;
  };

  const contacts = parseContacts(getText(department.contacts));

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 app-card">
        <h2 className="text-blue-700 mb-4">{getText(department.name)}</h2>

        <div className="prose max-w-none">
          <p className="text-gray-700 leading-relaxed">{getText(department.description)}</p>
        </div>
      </div>

      {/* Контактная информация для всех отделов кроме общежитий */}
      {contacts.length > 0 && department.id !== 'dormitory' && (
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 app-card">
          <h3 className="text-gray-800 mb-4">
            {language === 'ru' ? 'Контактная информация' :
             language === 'en' ? 'Contact Information' :
             language === 'zh' ? '联系信息' :
             language === 'ar' ? 'معلومات الاتصال' :
             language === 'fr' ? 'Informations de contact' :
             'Contact Information'}
          </h3>

          <div className="space-y-4">
            {contacts.map((contact, index) => (
              <div key={index} className="flex items-center space-x-3 text-gray-700">
                <div className="text-blue-600 flex-shrink-0">
                  {contact.icon}
                </div>
                <span className="text-sm">{contact.value}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {department.staff && (
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 app-card">
          <h3 className="text-gray-800 mb-4 font-semibold text-lg">
            {staffSectionTitle[language] || staffSectionTitle.en}
          </h3>
          <div className="space-y-3">
            {getText(department.staff).split('\n').filter(line => line.trim()).map((line, index) => {
              // Парсим строки формата: "ФИО - Должность (телефон)"
              const parts = line.split('-').map(p => p.trim());
              const name = parts[0] || '';
              const position = parts[1] || '';
              const phone = parts[2] || '';
              
              return (
                <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-semibold text-sm">
                      {name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900">{name}</p>
                    {position && <p className="text-sm text-gray-600">{position}</p>}
                    {phone && <p className="text-sm text-blue-600">{phone}</p>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {department.workingHours && (
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 app-card">
          <h3 className="text-gray-800 mb-4 font-semibold text-lg">
            {workingHoursSectionTitle[language] || workingHoursSectionTitle.en}
          </h3>
          <div
            className="text-sm"
            dangerouslySetInnerHTML={{ __html: getText(department.workingHours) }}
          />
        </div>
      )}

      {department.dormsList && (
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 app-card">
          <h3 className="text-gray-800 mb-4 font-semibold text-lg">
            {getText(dormitoryTableTitle)}
          </h3>

          <div className="overflow-x-auto app-table-scroll">
            <table className="min-w-full text-sm app-table">
              <thead className="bg-blue-50">
                <tr>
                  <th className="px-4 py-2 text-left">{getText(dormitoryTableLabels.number)}</th>
                  <th className="px-4 py-2 text-left">{getText(dormitoryTableLabels.address)}</th>
                  <th className="px-4 py-2 text-left">{getText(dormitoryTableLabels.manager)}</th>
                  <th className="px-4 py-2 text-left">{getText(dormitoryTableLabels.phone)}</th>
                  <th className="px-4 py-2 text-left">{getText(dormitoryTableLabels.map)}</th>
                </tr>
              </thead>
              <tbody>
                {dormitoryRows.map((row, index) => (
                  <tr
                    key={`${row.phone}-${row.lat}`}
                    className={
                      index === dormitoryRows.length - 1
                        ? ''
                        : index % 2 === 1
                          ? 'border-b bg-gray-50'
                          : 'border-b'
                    }
                  >
                    <td className="px-4 py-2">{getText(row.name)}</td>
                    <td className="px-4 py-2">{getText(row.address)}</td>
                    <td className="px-4 py-2">{getText(row.manager)}</td>
                    <td className="px-4 py-2">{row.phone}</td>
                    <td className="px-4 py-2">
                      <a
                        href={createYandexMapLink(row.lat, row.lng)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 inline-flex items-center space-x-1 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>{getText(dormitoryTableLabels.open)}</span>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {department.checkInInfo && (
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 app-card">
          <h3 className="text-gray-800 mb-4 font-semibold text-lg">
            {language === 'ru' ? 'Информация о заселении' :
             language === 'en' ? 'Check-in Information' :
             'Check-in Information'}
          </h3>
          <div
            className="text-sm"
            dangerouslySetInnerHTML={{ __html: getText(department.checkInInfo) }}
          />
        </div>
      )}

      {/* Для всех отделов кроме общежитий: rules перед FAQ */}
      {department.rules && department.id !== 'dormitory' && (
        <div className="space-y-6">
            <div className="bg-orange-50 rounded-lg shadow-md p-6 border border-orange-200 app-card">
                <h3 className="text-orange-800 mb-4 font-semibold text-lg">{getText(department.rules.title)}</h3>
                <p className="text-gray-700 leading-relaxed mb-6">{getText(department.rules.description)}</p>

                {department.rules.sections && department.rules.sections.map((section, idx) => (
                  <div key={`section-${idx}`} className="mb-6 last:mb-0">
                    <h4 className="text-orange-900 font-semibold mb-2">{getText(section.title)}</h4>
                    <ul className="list-disc pl-5 space-y-1 text-gray-700">
                      {section.items.map((item, itemIdx) => (
                        <li key={`item-${itemIdx}`} className="text-sm leading-relaxed">
                          {getText(item)}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
            </div>
        </div>
      )}

      {department.faq && department.faq.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 app-card">
          <h3 className="text-gray-800 mb-4 font-semibold text-lg">
            {language === 'ru' ? 'Часто задаваемые вопросы' :
             language === 'en' ? 'Frequently Asked Questions' :
             'FAQ'}
          </h3>
          <Accordion type="single" collapsible className="w-full">
            {department.faq.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left">
                  {getText(item.question)}
                </AccordionTrigger>
                <AccordionContent>
                  {getText(item.answer)}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      )}

      {/* Для общежитий: rules после FAQ */}
      {department.rules && department.id === 'dormitory' && (
        <div className="space-y-6">
            <div className="bg-orange-50 rounded-lg shadow-md p-6 border border-orange-200 app-card">
                <h3 className="text-orange-800 mb-4 font-semibold text-lg">{getText(department.rules.title)}</h3>
                <p className="text-gray-700 leading-relaxed mb-6">{getText(department.rules.description)}</p>

                {department.rules.sections && department.rules.sections.map((section, idx) => (
                  <div key={`section-${idx}`} className="mb-6 last:mb-0">
                    <h4 className="text-orange-900 font-semibold mb-2">{getText(section.title)}</h4>
                    <ul className="list-disc pl-5 space-y-1 text-gray-700">
                      {section.items.map((item, itemIdx) => (
                        <li key={`item-${itemIdx}`} className="text-sm leading-relaxed">
                          {getText(item)}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
            </div>
        </div>
      )}

      {/* Карта с местоположением отдела (кроме общежитий) */}
      {departmentCoordinates[department.id] && department.id !== 'dormitory' && (
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 app-card">
          <div className="flex items-center justify-between mb-4 app-map-header">
            <h3 className="text-gray-800 font-semibold text-lg">
              {language === 'ru' ? 'Расположение на карте' :
               language === 'en' ? 'Location on Map' :
               language === 'kk' ? 'Картадағы орналасуы' :
               'Location on Map'}
            </h3>
            <a
              href={`https://yandex.ru/maps/?pt=${departmentCoordinates[department.id].lng},${departmentCoordinates[department.id].lat}&z=${departmentCoordinates[department.id].zoom}&l=map`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1 text-blue-600 hover:text-blue-800 text-sm transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              <span>
                {language === 'ru' ? 'Открыть в Яндекс.Картах' :
                 language === 'en' ? 'Open in Yandex Maps' :
                 language === 'kk' ? 'Яндекс.Карталардан ашу' :
                 'Open in Yandex Maps'}
              </span>
            </a>
          </div>
          
          <div className="relative rounded-lg overflow-hidden border border-gray-300 app-map-frame">
            <iframe
              src={`https://yandex.ru/map-widget/v1/?ll=${departmentCoordinates[department.id].lng},${departmentCoordinates[department.id].lat}&z=${departmentCoordinates[department.id].zoom}&l=map&pt=${departmentCoordinates[department.id].lng},${departmentCoordinates[department.id].lat},pm2rdm`}
              width="100%"
              height="400"
              frameBorder="0"
              allowFullScreen
              className="w-full"
              title={departmentMapLabels[department.id]}
            />
          </div>
          
          <div className="mt-3 flex items-start space-x-2 text-sm text-gray-600">
            <MapPin className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
            <span>{departmentMapLabels[department.id]}</span>
          </div>
        </div>
      )}
    </div>
  );
}
