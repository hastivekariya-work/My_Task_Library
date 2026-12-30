let Employee = [
  {
    id: 101,
    name: "John Doe",
    age: 30,
    department: "IT",
    salary: 50000,
    designation: "Software Engineer",
  },
  {
    id: 102,
    name: "Jane Smith",
    age: 25,
    department: "HR",
    salary: 45000,
    designation: "HR Specialist",
  },
  {
    id: 103,
    name: "Michael Johnson",
    age: 35,
    department: "IT",
    salary: 55000,
    designation: "Software Designer",
  },
  {
    id: 104,
    name: "Sarah Williams",
    age: 28,
    department: "Marketing",
    salary: 48000,
    designation: "Marketing Coordinator",
  },
  {
    id: 105,
    name: "David Brown",
    age: 32,
    department: "IT",
    salary: 52000,
    designation: "Software Engineer",
  },
];

// Displaing Employee in Table Formate

function displayEmployee(Employee) {
  console.log(
    "\n=================== Employee Details =========================\n",
  );
  console.table(Employee + "\n");
}

//call
// displayEmployee(Employee)

// Search for Employee Unsing Theri ID

function searchEmployee(empID) {
  console.log(
    "\n=================== Seach Employee Using ID =========================\n",
  );
  const result = Employee.find((singleEmp) => empID === singleEmp.id);
  console.log(result);
}
//call
// searchEmployee(102);

//Filter Employee Based On Department
function filterEmployee(department) {
  console.log(
    "\n=================== Filter Employee Based On Department =========================\n",
  );
  const filteredEmployee = Employee.filter(
    (singleEmp) => singleEmp.department === department,
  );

  console.table(filteredEmployee + "\n");
}

//call
// filterEmployee("IT");

function calcTotalSalary() {
  console.log(" Total Salaray :");
  const totalSalaray = Employee.reduce(
    (total, singleEmp) => total + singleEmp.salary,
    0,
  );
  console.log(totalSalaray);

  console.log("Average Salaray :");
  const AverageSalary = totalSalaray / Employee.length;
  console.log(AverageSalary);
}

//call
// calcTotalSalary();

// Find Employee with Highest Salary
function empHighSalary() {
  const HighSalaryEmp = Employee.reduce((maxEmp, singleEmp) => {
    return singleEmp.salary > maxEmp.salary ? singleEmp : maxEmp;
  });

  console.log("Employee With Highest Salary:");
  console.table([HighSalaryEmp]);
}

//call
// empHighSalary()

function AddEmp(id, name, age, department, salary, designation) {
  Employee.push({ id, name, age, department, salary, designation });
  console.log(Employee);
}

//call
// AddEmp(106,"Mira",25,"HR",15000,"Human Resource Manager")

// update salary of an employee
function updateSalary(empID, newSalary) {
  Employee = Employee.map((singleEmp) =>
    singleEmp.id === empID ? { ...singleEmp, salary: newSalary } : singleEmp,
  );
  console.table(Employee);
}
//call
updateSalary(101, 40000);

//Delete Employee using ID
function deleteEmp(empId) {
  Employee = Employee.filter((emp) => emp.id !== empId);
  console.table(Employee);
}
//call
// deleteEmp(104);
