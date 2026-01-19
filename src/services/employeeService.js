import * as LocalDB from '../db/db';
import * as Api from '../api/employees';

const useRemote = !Api.BASE_URL?.includes('REPLACE_WITH') && typeof Api.BASE_URL === 'string';

function toPromise(fn) {
  return new Promise((resolve, reject) => {
    try {
      fn((res) => resolve(res));
    } catch (e) {
      reject(e);
    }
  });
}

export async function getEmployees() {
  if (useRemote) return Api.getEmployees();
  return toPromise(LocalDB.getEmployees);
}

export async function getEmployee(id) {
  if (useRemote) return Api.getEmployee(id);
  const all = await toPromise(LocalDB.getEmployees);
  return all.find((e) => String(e.id) === String(id));
}

export async function addEmployee(employee) {
  if (useRemote) return Api.addEmployee(employee);
  return toPromise((cb) => LocalDB.addEmployee(employee, cb));
}

export async function updateEmployee(id, employee) {
  if (useRemote) return Api.updateEmployee(id, employee);
  return toPromise((cb) => LocalDB.updateEmployee(id, employee, cb));
}

export async function deleteEmployee(id) {
  if (useRemote) return Api.deleteEmployee(id);
  return toPromise((cb) => LocalDB.deleteEmployee(id, cb));
}

export default { getEmployees, getEmployee, addEmployee, updateEmployee, deleteEmployee };
