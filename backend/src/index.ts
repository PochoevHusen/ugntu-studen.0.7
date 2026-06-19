import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { logger } from 'hono/logger';
import { serve } from '@hono/node-server';
import { db, initDb } from './db/index.js';

const app = new Hono();

app.use('*', cors());
app.use('*', logger());

// ── /api/departments ─────────────────────────────────────────────────────────
app.get('/api/departments', async (c) => {
  try {
    const rows = db.prepare(`
      SELECT id,
             name_ru, name_en, name_zh, name_ar, name_fr, name_es, name_tk, name_uz, name_tg, name_kk,
             description_ru, description_en, description_zh, description_ar, description_fr, description_es,
             description_tk, description_uz, description_tg, description_kk,
             contacts_ru, contacts_en, contacts_zh, contacts_ar, contacts_fr, contacts_es,
             contacts_tk, contacts_uz, contacts_tg, contacts_kk
      FROM departments
      ORDER BY id
    `).all() as any[];

    const departments: Record<string, any> = {};
    for (const row of rows) {
      departments[row.id] = {
        id: row.id,
        name: {
          ru: row.name_ru,
          en: row.name_en,
          zh: row.name_zh,
          ar: row.name_ar,
          fr: row.name_fr,
          es: row.name_es,
          tk: row.name_tk,
          uz: row.name_uz,
          tg: row.name_tg,
          kk: row.name_kk,
        },
        description: {
          ru: row.description_ru,
          en: row.description_en,
          zh: row.description_zh,
          ar: row.description_ar,
          fr: row.description_fr,
          es: row.description_es,
          tk: row.description_tk,
          uz: row.description_uz,
          tg: row.description_tg,
          kk: row.description_kk,
        },
        contacts: {
          ru: row.contacts_ru,
          en: row.contacts_en,
          zh: row.contacts_zh,
          ar: row.contacts_ar,
          fr: row.contacts_fr,
          es: row.contacts_es,
          tk: row.contacts_tk,
          uz: row.contacts_uz,
          tg: row.contacts_tg,
          kk: row.contacts_kk,
        },
      };
    }

    return c.json({ success: true, data: departments });
  } catch (error) {
    console.error('Ошибка получения отделов:', error);
    return c.json({ success: false, error: 'Failed to fetch departments' }, 500);
  }
});

// ── /api/department/:id ───────────────────────────────────────────────────────
app.get('/api/department/:id', async (c) => {
  try {
    const id = c.req.param('id');

    // >;CG05< >B45; (SQLite: ? 2<5AB> $1)
    const dept = db.prepare('SELECT * FROM departments WHERE id = ?').get(id) as any;

    if (!dept) {
      return c.json({ success: false, error: 'Department not found' }, 404);
    }

    // Получаем FAQ
    const faqRows = db.prepare(
      `SELECT question_ru, question_en, question_zh, question_ar, question_fr, question_es,
              question_tk, question_uz, question_tg, question_kk,
              answer_ru, answer_en, answer_zh, answer_ar, answer_fr, answer_es,
              answer_tk, answer_uz, answer_tg, answer_kk, sort_order
       FROM faq WHERE department_id = ? ORDER BY sort_order`
    ).all(id) as any[];

    // Получаем секции правил
    const sectionsRows = db.prepare(
      `SELECT id, title_ru, title_en, title_zh, title_ar, title_fr, title_es,
              title_tk, title_uz, title_tg, title_kk, sort_order
       FROM rules_sections WHERE department_id = ? ORDER BY sort_order`
    ).all(id) as any[];

    // Для каждой секции получаем пункты
    const rules: any[] = [];
    for (const section of sectionsRows) {
      const itemsRows = db.prepare(
        `SELECT item_ru, item_en, item_zh, item_ar, item_fr, item_es,
                item_tk, item_uz, item_tg, item_kk, sort_order
         FROM rules_items WHERE section_id = ? ORDER BY sort_order`
      ).all(section.id) as any[];

      rules.push({
        title: {
          ru: section.title_ru,
          en: section.title_en,
          zh: section.title_zh,
          ar: section.title_ar,
          fr: section.title_fr,
          es: section.title_es,
          tk: section.title_tk,
          uz: section.title_uz,
          tg: section.title_tg,
          kk: section.title_kk,
        },
        items: itemsRows.map((item) => ({
          ru: item.item_ru,
          en: item.item_en,
          zh: item.item_zh,
          ar: item.item_ar,
          fr: item.item_fr,
          es: item.item_es,
          tk: item.item_tk,
          uz: item.item_uz,
          tg: item.item_tg,
          kk: item.item_kk,
        })),
      });
    }

    const department = {
      id: dept.id,
      name: {
        ru: dept.name_ru,
        en: dept.name_en,
        zh: dept.name_zh,
        ar: dept.name_ar,
        fr: dept.name_fr,
        es: dept.name_es,
        tk: dept.name_tk,
        uz: dept.name_uz,
        tg: dept.name_tg,
        kk: dept.name_kk,
      },
      description: {
        ru: dept.description_ru,
        en: dept.description_en,
        zh: dept.description_zh,
        ar: dept.description_ar,
        fr: dept.description_fr,
        es: dept.description_es,
        tk: dept.description_tk,
        uz: dept.description_uz,
        tg: dept.description_tg,
        kk: dept.description_kk,
      },
      contacts: {
        ru: dept.contacts_ru,
        en: dept.contacts_en,
        zh: dept.contacts_zh,
        ar: dept.contacts_ar,
        fr: dept.contacts_fr,
        es: dept.contacts_es,
        tk: dept.contacts_tk,
        uz: dept.contacts_uz,
        tg: dept.contacts_tg,
        kk: dept.contacts_kk,
      },
      staff: dept.staff_ru ? {
        ru: dept.staff_ru,
        en: dept.staff_en,
        zh: dept.staff_zh,
        ar: dept.staff_ar,
        fr: dept.staff_fr,
        es: dept.staff_es,
        tk: dept.staff_tk,
        uz: dept.staff_uz,
        tg: dept.staff_tg,
        kk: dept.staff_kk,
      } : undefined,
      workingHours: dept.working_hours_ru ? {
        ru: dept.working_hours_ru,
        en: dept.working_hours_en,
        zh: dept.working_hours_zh,
        ar: dept.working_hours_ar,
        fr: dept.working_hours_fr,
        es: dept.working_hours_es,
        tk: dept.working_hours_tk,
        uz: dept.working_hours_uz,
        tg: dept.working_hours_tg,
        kk: dept.working_hours_kk,
      } : undefined,
      dormsList: dept.dorms_list_ru ? {
        ru: dept.dorms_list_ru,
        en: dept.dorms_list_en,
        zh: dept.dorms_list_zh,
        ar: dept.dorms_list_ar,
        fr: dept.dorms_list_fr,
        es: dept.dorms_list_es,
        tk: dept.dorms_list_tk,
        uz: dept.dorms_list_uz,
        tg: dept.dorms_list_tg,
        kk: dept.dorms_list_kk,
      } : undefined,
      checkInInfo: dept.check_in_info_ru ? {
        ru: dept.check_in_info_ru,
        en: dept.check_in_info_en,
        zh: dept.check_in_info_zh,
        ar: dept.check_in_info_ar,
        fr: dept.check_in_info_fr,
        es: dept.check_in_info_es,
        tk: dept.check_in_info_tk,
        uz: dept.check_in_info_uz,
        tg: dept.check_in_info_tg,
        kk: dept.check_in_info_kk,
      } : undefined,
      rules: rules.length > 0 ? {
        title: {
          ru: dept.rules_title_ru,
          en: dept.rules_title_en,
          zh: dept.rules_title_zh,
          ar: dept.rules_title_ar,
          fr: dept.rules_title_fr,
          es: dept.rules_title_es,
          tk: dept.rules_title_tk,
          uz: dept.rules_title_uz,
          tg: dept.rules_title_tg,
          kk: dept.rules_title_kk,
        },
        description: {
          ru: dept.rules_description_ru,
          en: dept.rules_description_en,
          zh: dept.rules_description_zh,
          ar: dept.rules_description_ar,
          fr: dept.rules_description_fr,
          es: dept.rules_description_es,
          tk: dept.rules_description_tk,
          uz: dept.rules_description_uz,
          tg: dept.rules_description_tg,
          kk: dept.rules_description_kk,
        },
        sections: rules,
        faq: [],
      } : undefined,
      faq: faqRows.map((faq) => ({
        question: {
          ru: faq.question_ru,
          en: faq.question_en,
          zh: faq.question_zh,
          ar: faq.question_ar,
          fr: faq.question_fr,
          es: faq.question_es,
          tk: faq.question_tk,
          uz: faq.question_uz,
          tg: faq.question_tg,
          kk: faq.question_kk,
        },
        answer: {
          ru: faq.answer_ru,
          en: faq.answer_en,
          zh: faq.answer_zh,
          ar: faq.answer_ar,
          fr: faq.answer_fr,
          es: faq.answer_es,
          tk: faq.answer_tk,
          uz: faq.answer_uz,
          tg: faq.answer_tg,
          kk: faq.answer_kk,
        },
      })),
    };

    return c.json({ success: true, data: department });
  } catch (error) {
    console.error('Ошибка получения отдела:', error);
    return c.json({ success: false, error: 'Failed to fetch department' }, 500);
  }
});

// ── /api/freshmen-info ────────────────────────────────────────────────────────
app.get('/api/freshmen-info', async (c) => {
  try {
    const info = db.prepare(
      `SELECT id, title_ru, title_en, title_zh, title_ar, title_fr, title_es,
              title_tk, title_uz, title_tg, title_kk
       FROM freshmen_info LIMIT 1`
    ).get() as any;

    if (!info) {
      return c.json({ success: false, error: 'Freshmen info not found' }, 404);
    }

    const steps = db.prepare(
      `SELECT title_ru, title_en, title_zh, title_ar, title_fr, title_es,
              title_tk, title_uz, title_tg, title_kk,
              content_ru, content_en, content_zh, content_ar, content_fr, content_es,
              content_tk, content_uz, content_tg, content_kk
       FROM freshmen_steps ORDER BY sort_order`
    ).all() as any[];

    return c.json({
      success: true,
      data: {
        title: {
          ru: info.title_ru,
          en: info.title_en,
          zh: info.title_zh,
          ar: info.title_ar,
          fr: info.title_fr,
          es: info.title_es,
          tk: info.title_tk,
          uz: info.title_uz,
          tg: info.title_tg,
          kk: info.title_kk,
        },
        steps: steps.map((step) => ({
          title: {
            ru: step.title_ru,
            en: step.title_en,
            zh: step.title_zh,
            ar: step.title_ar,
            fr: step.title_fr,
            es: step.title_es,
            tk: step.title_tk,
            uz: step.title_uz,
            tg: step.title_tg,
            kk: step.title_kk,
          },
          content: {
            ru: step.content_ru,
            en: step.content_en,
            zh: step.content_zh,
            ar: step.content_ar,
            fr: step.content_fr,
            es: step.content_es,
            tk: step.content_tk,
            uz: step.content_uz,
            tg: step.content_tg,
            kk: step.content_kk,
          },
        })),
      },
    });
  } catch (error) {
    console.error('Ошибка получения freshmen info:', error);
    return c.json({ success: false, error: 'Failed to fetch freshmen info' }, 500);
  }
});

// ── /api/health ───────────────────────────────────────────────────────────────
app.get('/api/health', (c) => {
  return c.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ── Инициализация БД и запуск сервера ─────────────────────────────────────────
try {
  initDb();
} catch (err) {
  console.error('❌ Не удалось инициализировать базу данных:', err);
  process.exit(1);
}

const PORT = parseInt(process.env.PORT || '8080');
console.log(`🚀 Backend сервер запущен на http://localhost:${PORT}`);

serve({
  fetch: app.fetch,
  port: PORT,
});
