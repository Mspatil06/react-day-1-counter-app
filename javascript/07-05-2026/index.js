const employeeList = document.getElementById("employeeList");
const totalEl = document.getElementById("total");
const averageEl = document.getElementById("average");

const nameInput = document.getElementById("name");
const roleInput = document.getElementById("role");
const salaryInput = document.getElementById("salary");

const addBtn = document.getElementById("addBtn");

let employees = [
  {
    id: 1,
    name: "Rahul",
    role: "Frontend Developer",
    salary: 45000
  },
  {
    id: 2,
    name: "Sneha",
    role: "UI Designer",
    salary: 38000
  }
];

const generateId = () => {
  return Date.now();
};

const resetInputs = () => {
  nameInput.value = "";
  roleInput.value = "";
  salaryInput.value = "";
};

const calculateAverage = () => {
  if (!employees.length) {
    return 0;
  }

  const totalSalary = employees.reduce((acc, employee) => {
    const { salary } = employee;
    return acc + salary;
  }, 0);

  return Math.floor(totalSalary / employees.length);
};

const updateStats = () => {
  totalEl.textContent = employees.length;
  averageEl.textContent = calculateAverage();
};

const createEmployeeCard = (employee) => {
  const {
    id,
    name,
    role,
    salary
  } = employee;

  const wrapper = document.createElement("div");
  wrapper.className = "employee";

  wrapper.innerHTML = `
    <div class="employee-info">
      <h3>${name}</h3>
      <p>${role}</p>
      <p>Salary: ₹${salary}</p>
    </div>

    <div class="actions">
      <button class="edit" data-id="${id}">Edit</button>
      <button class="delete" data-id="${id}">Delete</button>
    </div>
  `;

  return wrapper;
};

const renderEmployees = () => {
  employeeList.innerHTML = "";

  employees.forEach((employee) => {
    const card = createEmployeeCard(employee);
    employeeList.appendChild(card);
  });

  updateStats();
};

const addEmployee = () => {
  const name = nameInput.value.trim();
  const role = roleInput.value.trim();
  const salary = Number(salaryInput.value);

  if (!name || !role || !salary) {
    alert("Please fill all fields");
    return;
  }

  const newEmployee = {
    id: generateId(),
    name,
    role,
    salary
  };

  employees = [...employees, newEmployee];

  renderEmployees();
  resetInputs();
};

const deleteEmployee = (id) => {
  employees = employees.filter((employee) => {
    const { id: employeeId } = employee;
    return employeeId !== id;
  });

  renderEmployees();
};

const editEmployee = (id) => {
  const employee = employees.find((emp) => {
    const { id: empId } = emp;
    return empId === id;
  });

  if (!employee) {
    return;
  }

  const {
    name,
    role,
    salary
  } = employee;

  const updatedName = prompt("Edit Name", name);
  const updatedRole = prompt("Edit Role", role);
  const updatedSalary = prompt("Edit Salary", salary);

  employees = employees.map((emp) => {
    const { id: empId } = emp;

    if (empId === id) {
      return {
        ...emp,
        name: updatedName || name,
        role: updatedRole || role,
        salary: Number(updatedSalary) || salary
      };
    }

    return emp;
  });

  renderEmployees();
};

employeeList.addEventListener("click", (event) => {
  const { target } = event;

  if (target.classList.contains("delete")) {
    const id = Number(target.dataset.id);
    deleteEmployee(id);
  }

  if (target.classList.contains("edit")) {
    const id = Number(target.dataset.id);
    editEmployee(id);
  }
});

addBtn.addEventListener("click", () => {
  addEmployee();
});

window.addEventListener("DOMContentLoaded", () => {
  renderEmployees();
});

const company = {
  companyName: "TechNova",
  location: "Bangalore",
  founder: "Arjun"
};

const {
  companyName,
  location,
  founder
} = company;

console.log(companyName);
console.log(location);
console.log(founder);

const topPerformer = {
  employeeName: "Kiran",
  performance: {
    rating: 5,
    project: "AI Dashboard"
  }
};

const {
  employeeName,
  performance: {
    rating,
    project
  }
} = topPerformer

console.log(employeeName)
console.log(rating)
console.log(project)