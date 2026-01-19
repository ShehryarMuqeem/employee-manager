export const BASE_URL = 'https://REPLACE_WITH_MOCKAPI_BASE_URL';

async function request(path = '', options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) throw new Error(`API error ${res.status}`);
  return res.json();
}

export function getEmployees() {
  return request('/employees');
}

export function getEmployee(id) {
  return request(`/employees/${id}`);
}

export function addEmployee(employee) {
  return request('/employees', { method: 'POST', body: JSON.stringify(employee) });
}

export function updateEmployee(id, employee) {
  return request(`/employees/${id}`, { method: 'PUT', body: JSON.stringify(employee) });
}

export function deleteEmployee(id) {
  return request(`/employees/${id}`, { method: 'DELETE' });
}

export default { getEmployees, getEmployee, addEmployee, updateEmployee, deleteEmployee };
