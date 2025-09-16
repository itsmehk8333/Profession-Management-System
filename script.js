// script.js

// Elements
const nameInput = document.getElementById('nameInput');
const professionInput = document.getElementById('professionInput');
const ageInput = document.getElementById('ageInput');
const addBtn = document.getElementById('addBtn');
const errorMsg = document.getElementById('errorMsg');
const successMsg = document.getElementById('successMsg');
const listContainer = document.getElementById('listContainer');
const summary = document.getElementById('summary');

// Employee storage
let employees = [];
let nextId = 1; // unique id generator

// Utility: clear messages
function clearMessages() {
  errorMsg.textContent = '';
  successMsg.textContent = '';
}

// Render employees list and summary
function renderEmployees() {
  listContainer.innerHTML = ''; // clear

  if (employees.length === 0) {
    summary.textContent = 'You have 0 Employees.';
    return;
  }

  summary.textContent = `You have ${employees.length} Employee${employees.length > 1 ? 's' : ''}.`;

  employees.forEach((emp, index) => {
    const item = document.createElement('div');
    item.className = 'emp';
    item.dataset.id = emp.id;

    const left = document.createElement('div');
    left.className = 'emp-left';

    const idx = document.createElement('div');
    idx.className = 'index';
    idx.textContent = (index + 1) + '.';

    const info = document.createElement('div');
    info.className = 'emp-info';
    // show name, profession, age
    info.innerHTML = `<span>Name : ${escapeHtml(emp.name)}</span>
                      <span>Profession: ${escapeHtml(emp.profession)}</span>
                      <span>Age:${escapeHtml(String(emp.age))}</span>`;

    left.appendChild(idx);
    left.appendChild(info);

    const delBtn = document.createElement('button');
    delBtn.className = 'delete-btn';
    delBtn.textContent = 'Delete User';
    delBtn.addEventListener('click', () => removeEmployee(emp.id));

    item.appendChild(left);
    item.appendChild(delBtn);

    listContainer.appendChild(item);
  });
}

// Escape HTML to avoid injection
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Add employee handler
addBtn.addEventListener('click', () => {
  clearMessages();

  const name = nameInput.value.trim();
  const profession = professionInput.value.trim();
  const ageVal = ageInput.value.trim();

  // Validate
  if (!name || !profession || !ageVal) {
    errorMsg.textContent = 'Error : Please Make sure All the fields are filled before adding in an employee !';
    successMsg.textContent = '';
    return;
  }

  // optional: validate age is positive integer
  const age = Number(ageVal);
  if (!Number.isFinite(age) || age <= 0) {
    errorMsg.textContent = 'Error : Please enter a valid positive age.';
    return;
  }

  // Create employee object
  const emp = {
    id: nextId++,
    name,
    profession,
    age
  };

  employees.push(emp);

  // Success message
  successMsg.textContent = 'Success : Employee Added!';
  errorMsg.textContent = '';

  // Clear inputs
  nameInput.value = '';
  professionInput.value = '';
  ageInput.value = '';

  // Re-render list
  renderEmployees();
});

// Remove employee by id
function removeEmployee(id) {
  employees = employees.filter(e => e.id !== id);
  renderEmployees();
}

// initial render
renderEmployees();
