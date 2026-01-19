import * as SQLite from 'expo-sqlite';
const db = SQLite.openDatabase('employees.db');

export const initDatabase = () => {
  db.transaction(tx => {
    tx.executeSql(`CREATE TABLE IF NOT EXISTS employees (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT,
      contact TEXT,
      designation TEXT,
      profilePic TEXT,
      salary INTEGER DEFAULT 0,
      rating INTEGER DEFAULT 0
    );`);
  });
};

export const getEmployees = (callback) => {
  db.transaction(tx => {
    tx.executeSql('SELECT * FROM employees', [], (_, res) => callback(res.rows._array));
  });
};

export const addEmployee = (emp, cb) => {
  const { name, email, contact, designation, profilePic, salary = 0, rating = 0 } = emp;
  db.transaction(tx => {
    tx.executeSql(
      'INSERT INTO employees (name,email,contact,designation,profilePic,salary,rating) VALUES (?,?,?,?,?,?,?)',
      [name, email, contact, designation, profilePic, salary, rating],
      cb
    );
  });
};

export const updateEmployee = (id, emp, cb) => {
  const { name, email, contact, designation, profilePic, salary = 0, rating = 0 } = emp;
  db.transaction(tx => {
    tx.executeSql(
      'UPDATE employees SET name=?,email=?,contact=?,designation=?,profilePic=?,salary=?,rating=? WHERE id=?',
      [name, email, contact, designation, profilePic, salary, rating, id],
      cb
    );
  });
};

export const deleteEmployee = (id, cb) => {
  db.transaction(tx => {
    tx.executeSql('DELETE FROM employees WHERE id=?', [id], cb);
  });
};
