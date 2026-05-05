import * as SQLite from "expo-sqlite";

const db = SQLite.openDatabaseSync("app.db");

export type Rifle = {
  id: number;
  name: string;
  cal: number;
  barrelLength: number;
  cuttingStep: number;
  cuttingSide: string;
};

// 1. Ініціалізація таблиці
export const initDB = () => {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS rifles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      cal REAL,
      barrelLength REAL,
      cuttingStep REAL,
      cuttingSide TEXT
    );
  `);

  // 2. перевірка кількості записів
  const result = db.getAllSync(`SELECT COUNT(*) as count FROM rifles`) as {
    count: number;
  }[];
  const count = result[0].count;

  // 3. якщо таблиця пуста — додаємо пресет
  if (count === 0) {
    db.execSync(`
      INSERT INTO rifles (name, cal, barrelLength, cuttingStep, cuttingSide)
      VALUES ('Test Rifle', 308, 24, 10, 'Left');
    `);

    console.log("Default rifle added");
  }

  console.log("DB INIT");
};

export const addRifle = (
  name: string,
  cal: number,
  barrelLength: number,
  cuttingStep: number,
  cuttingSide: string,
) => {
  db.runSync(
    `INSERT INTO rifles (name, cal, barrelLength, cuttingStep, cuttingSide)
     VALUES (?, ?, ?, ?, ?)`,
    [name, cal, barrelLength, cuttingStep, cuttingSide],
  );
};

export const getRifles = (): Rifle[] => {
  return db.getAllSync(`SELECT * FROM rifles`) as Rifle[];
};
