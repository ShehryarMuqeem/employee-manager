const STORAGE_KEY = 'employees';

const read = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const write = (list) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // no-op
  }
};

export const initDatabase = () => {
  const list = read();
  if (!Array.isArray(list)) write([]);
};

export const getEmployees = (callback) => {
  callback(read());
};

export const addEmployee = (emp, cb) => {
  const list = read();
  const nextId = (list.reduce((m, e) => Math.max(m, e.id || 0), 0) || 0) + 1;
  const item = { id: nextId, ...emp };
  write([...list, item]);
  cb && cb();
};

export const updateEmployee = (id, emp, cb) => {
  const list = read();
  const updated = list.map(e => (e.id === id ? { ...e, ...emp, id } : e));
  write(updated);
  cb && cb();
};

export const deleteEmployee = (id, cb) => {
  const list = read();
  write(list.filter(e => e.id !== id));
  cb && cb();
};
