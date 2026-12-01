import './App.css'
import Header from './components/Header.jsx';
import EmployeeCard from './components/EmployeeCard.jsx';
import { useState,useEffect } from 'react';
import EmployeeForm from './components/EmployeeForm.jsx';

function App() {

const [employees, setEmployees] = useState(() => {

    const savedEmployees = localStorage.getItem("employees");

    if (savedEmployees !== null) {
        return JSON.parse(savedEmployees);
    }
    else {
        return [
            {
                id: 1,
                name: "David Cohen",
                department: "Development",
                salary: 12000
            },
            {
                id: 2,
                name: "Daniel Levi",
                department: "QA",
                salary: 10000
            },
            {
                id: 3,
                name: "Sarah Israeli",
                department: "Management",
                salary: 18000
            }
        ];
    }

});

const [search,setSearch] =useState("");
const [selectedDepartment,setDepartment]= useState("All");


function deleteEmployee (id) {
    setEmployees(employees.filter(employee => employee.id !== id));
}

function sum(employees) {
  let sum=0;
  for (let i=0; i<employees.length;i++) {
    sum += employees[i].salary;
  }
  return sum
}

function Average(employees) {

  let Total = sum(employees) ;
  if (employees.length == 0){
    return 0
  }
  return Total/employees.length

}

function addEmployee(newEmployee){

const new_emp= {...newEmployee} ;
 new_emp.id = crypto.randomUUID() ;
 setEmployees([...employees,new_emp]);

}

let filteredEmployees = employees.filter(employee=>employee["name"].toLowerCase().includes(search.toLowerCase()) && ((employee["department"]===selectedDepartment)||(selectedDepartment==="All")))

function updateEmployeeSalary(id, newSalary) {

  setEmployees(employees.map(employee=> employee["id"]===id? {...employee,salary :newSalary} : employee))

}

useEffect(() =>{ 
  localStorage.setItem("employees",JSON.stringify(employees));
},[employees]);

  return (
    <>
      <Header></Header>
      
      <input type = "text" value={search} placeholder='Search Employee' onChange={(event)=>setSearch(event.target.value)} />
      
      <select value={selectedDepartment} onChange={(event)=>setDepartment(event.target.value)} >
        <option value="All">All</option>
        <option value="Development">Development</option>
        <option value = "QA">QA</option>
        <option value="Management">Management</option>
      </select>

      <section className="statistics">

    <h1>Statistics</h1>

    <div className="stats-grid">

        <div className="stat-card">
            <p className="stat-label">Total Employees</p>
            <h2 className="stat-value">
                {employees.length}
            </h2>
        </div>

        <div className="stat-card">
            <p className="stat-label">Total Salaries</p>
            <h2 className="stat-value">
                {sum(employees).toLocaleString()}₪
            </h2>
        </div>

        <div className="stat-card">
            <p className="stat-label">Average Salary</p>
            <h2 className="stat-value">
                {Average(employees).toFixed(2)}₪
            </h2>
        </div>

    </div>

</section>

      <h2 className="employees-title">Employees</h2>

    <div className="employee-grid">
    {filteredEmployees.map(employee => <EmployeeCard key={employee.id} employee_prop={employee} onDelete={deleteEmployee} onUpdate={updateEmployeeSalary} />)}
    </div>
      
      
        <EmployeeForm onAdd ={addEmployee} ></EmployeeForm>
      

    </>
      
  )
}



export default App
