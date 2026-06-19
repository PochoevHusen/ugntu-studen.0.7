import { CheckCircle } from 'lucide-react';

interface FreshmenData {
  title: Record<string, string>;
  steps: Array<{
    title: Record<string, string>;
    content: Record<string, string>;
  }>;
}

interface FreshmenInfoProps {
  data: FreshmenData;
  language: string;
}

export function FreshmenInfo({ data, language }: FreshmenInfoProps) {
  const getText = (textObj: Record<string, string>) => {
    return textObj[language] || textObj['en'] || textObj['ru'] || '';
  };

  const campusMapTitle =
    language === 'ru' ? 'Карта студенческого городка' :
    language === 'en' ? 'Student Campus Map' :
    language === 'zh' ? '学生城地图' :
    language === 'ar' ? 'خريطة الحرم الطلابي' :
    language === 'fr' ? 'Plan du campus étudiant' :
    language === 'es' ? 'Mapa del campus estudiantil' :
    language === 'tk' ? 'Talyp şäherçesiniň kartasy' :
    language === 'uz' ? 'Talabalar shaharchasi xaritasi' :
    language === 'tg' ? 'Харитаи шаҳраки донишҷӯён' :
    language === 'kk' ? 'Студенттік қалашық картасы' :
    'Student Campus Map';

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-green-600 to-green-800 text-white rounded-lg p-8 shadow-lg app-hero">
        <h1 className="mb-2">{getText(data.title)}</h1>
        <p className="text-green-100">
          {language === 'ru' ? 'Следуйте этим шагам для успешного начала учебы в УГНТУ' :
           language === 'en' ? 'Follow these steps for a successful start of your studies at USPTU' :
           language === 'zh' ? '按照以下步骤在USPTU成功开始学习' :
           language === 'ar' ? 'اتبع هذه الخطوات لبداية ناجحة لدراستك في USPTU' :
           language === 'fr' ? 'Suivez ces étapes pour un début réussi de vos études à l\'USPTU' :
           'Follow these steps'}
        </p>
      </div>

      <div className="space-y-6">
        {data.steps.map((step, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden app-card">
            <div className="bg-green-50 border-b border-green-100 p-4">
              <div className="flex items-center space-x-3">
                <div className="flex-shrink-0 w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white">
                  {index + 1}
                </div>
                <h3 className="text-green-800">{getText(step.title)}</h3>
              </div>
            </div>

            <div className="p-6">
              <p className="text-gray-700 leading-relaxed">{getText(step.content)}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded app-callout">
        <div className="flex items-start space-x-3 app-callout-row">
          <CheckCircle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1" />
          <div>
            <h4 className="text-yellow-800 mb-2">
              {language === 'ru' ? 'Важная информация' :
               language === 'en' ? 'Important Information' :
               language === 'zh' ? '重要信息' :
               language === 'ar' ? 'معلومات مهمة' :
               language === 'fr' ? 'Information importante' :
               'Important Information'}
            </h4>
            <p className="text-sm text-yellow-700">
              {language === 'ru' ? 'Если у вас возникнут вопросы на любом этапе, не стесняйтесь обращаться в соответствующий отдел. Все контакты доступны в меню слева.' :
               language === 'en' ? 'If you have questions at any stage, don\'t hesitate to contact the appropriate department. All contacts are available in the menu on the left.' :
               language === 'zh' ? '如果您在任何阶段有疑问，请随时联系相应部门。所有联系方式都可以在左侧菜单中找到。' :
               language === 'ar' ? 'إذا كانت لديك أسئلة في أي مرحلة، لا تتردد في الاتصال بالقسم المناسب. جميع جهات الاتصال متاحة في القائمة على اليسار.' :
               language === 'fr' ? 'Si vous avez des questions à n\'importe quelle étape, n\'hésitez pas à contacter le département approprié. Tous les contacts sont disponibles dans le menu de gauche.' :
               'Contact us if you have questions'}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden app-card">
        <div className="bg-blue-50 border-b border-blue-100 p-4">
          <h3 className="text-blue-800">{campusMapTitle}</h3>
        </div>
        <div className="p-4">
          <img
            src="/images/student-campus-map.jpg"
            alt={campusMapTitle}
            className="w-full h-auto rounded border border-gray-200"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}
