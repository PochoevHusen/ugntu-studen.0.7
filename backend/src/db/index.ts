import Database from 'better-sqlite3';
import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';
import { applyFaqTranslationFixes } from './faqTranslationFixes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const projectRoot = path.resolve(__dirname, '..', '..');
const sqlDir = path.join(projectRoot, 'sql');
const dataDir = path.join(projectRoot, 'data');
const dbPath = path.join(dataDir, 'ugntu.sqlite');
type SQLiteDatabase = Database.Database;

const sqlFiles = [
  'ugntu_international.sql',
  'ugntu_students.sql',
  'ugntu_visa.sql',
  'ugntu_dormitory.sql',
  'ugntu_freshmen_info.sql',
];

const patchFiles = ['faq_translation_fixes.sql'];

const seedChecks = [
  {
    file: 'ugntu_international.sql',
    hasData: (database: SQLiteDatabase) =>
      ((database
        .prepare("SELECT COUNT(*) as count FROM faq WHERE department_id = 'international'")
        .get() as { count: number }).count > 0),
  },
  {
    file: 'ugntu_students.sql',
    hasData: (database: SQLiteDatabase) =>
      ((database
        .prepare("SELECT COUNT(*) as count FROM faq WHERE department_id = 'students'")
        .get() as { count: number }).count > 0),
  },
  {
    file: 'ugntu_visa.sql',
    hasData: (database: SQLiteDatabase) =>
      ((database
        .prepare("SELECT COUNT(*) as count FROM faq WHERE department_id = 'visa'")
        .get() as { count: number }).count > 0),
  },
  {
    file: 'ugntu_dormitory.sql',
    hasData: (database: SQLiteDatabase) =>
      ((database
        .prepare("SELECT COUNT(*) as count FROM faq WHERE department_id = 'dormitory'")
        .get() as { count: number }).count > 0),
  },
  {
    file: 'ugntu_freshmen_info.sql',
    hasData: (database: SQLiteDatabase) =>
      ((database
        .prepare('SELECT COUNT(*) as count FROM freshmen_info')
        .get() as { count: number }).count > 0),
  },
] as const;

const preprocessSql = (sql: string) =>
  sql
    // SQLite does not treat SERIAL PRIMARY KEY as a rowid alias.
    .replace(/\bSERIAL PRIMARY KEY\b/g, 'INTEGER PRIMARY KEY AUTOINCREMENT')
    .replace(/^\s*SET\s+client_encoding\s+TO\s+'UTF8';?\s*$/gim, '')
    .replace(/^\s*DELETE\s+FROM\s+sqlite_sequence.*$/gim, '')
    .replace(/^\s*COMMENT\s+ON\s+COLUMN.*$/gim, '');

const loadSql = (relativePath: string) => {
  const filePath = path.join(sqlDir, relativePath);
  return preprocessSql(fs.readFileSync(filePath, 'utf-8'));
};

const execSqlFiles = (database: SQLiteDatabase, relativePaths: string[]) => {
  for (const relativePath of relativePaths) {
    const sql = loadSql(relativePath);
    if (sql.trim()) {
      database.exec(sql);
    }
  }
};

const bootstrapDatabase = (database: SQLiteDatabase) => {
  database.pragma('foreign_keys = ON');
  execSqlFiles(database, [...sqlFiles, ...patchFiles]);
  applyFaqTranslationFixes(database);
};

const hasBootstrapData = (database: SQLiteDatabase) => {
  const departmentsTableExists = database
    .prepare(
      "SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = 'departments'"
    )
    .get();

  if (!departmentsTableExists) {
    return false;
  }

  const departmentCount = database
    .prepare('SELECT COUNT(*) as count FROM departments')
    .get() as { count: number };

  return departmentCount.count > 0;
};

const applySqlUpdates = (database: SQLiteDatabase) => {
  database.pragma('foreign_keys = ON');

  if (!hasBootstrapData(database)) {
    execSqlFiles(database, sqlFiles);
    return;
  }

  for (const seed of seedChecks) {
    if (!seed.hasData(database)) {
      execSqlFiles(database, [seed.file]);
    }
  }

  execSqlFiles(database, patchFiles);
  applyFaqTranslationFixes(database);
};

fs.mkdirSync(dataDir, { recursive: true });
const shouldBootstrapDatabase =
  !fs.existsSync(dbPath) || fs.statSync(dbPath).size === 0;

export const db: SQLiteDatabase = new Database(dbPath);

export function initDb(): SQLiteDatabase {
  if (shouldBootstrapDatabase) {
    bootstrapDatabase(db);
  } else {
    applySqlUpdates(db);
  }
  return db;
}

export function execSqlFile(relativePath: string) {
  const sql = loadSql(relativePath);
  if (sql.trim()) {
    db.exec(sql);
  }
}

export { dbPath, sqlDir };
