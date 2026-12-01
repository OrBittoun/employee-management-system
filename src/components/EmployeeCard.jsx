import { useState } from 'react';

function EmployeeCard({employee_prop, onDelete, onUpdate}) {

    const [isEditing, setEdit] = useState(false);
    const [newSalary, setNewSalary] = useState(employee_prop.salary);

    function saveSalary() { 

         if (Number.isFinite(Number(newSalary))=== false || newSalary<=0){
            alert("Salary must be finite and positive number");
            return ;
        }
        onUpdate(employee_prop.id,Number(newSalary));
        setEdit(false);
    }

    function cancelEdit() {
        setNewSalary(employee_prop.salary);
        setEdit(false);
    }

    function startEdit() {
        setNewSalary(employee_prop.salary);
        setEdit(true);
    }

    return (
        <div className="employee-card">
            <h2>{employee_prop.name}</h2>
            <p>{employee_prop.department}</p>
            <p>{employee_prop.salary}</p>

            <button className="edit-button" onClick={startEdit}> Edit</button>

            {isEditing === true ? <input type="number" value={newSalary} placeholder="Set new salary" onChange={(event) => setNewSalary(event.target.value)} /> : null}
            {isEditing === true ? <button onClick={() => saveSalary()}>Save</button> : null}
            {employee_prop.salary >= 15000 ? <p>High Salary</p> : <p>Regular Salary</p>}
            {isEditing===true? <button onClick={()=>cancelEdit()}>Cancel </button> : null}

            <button className="delete-button" onClick={() => onDelete(employee_prop.id)}> Delete</button>
        </div>
    );
}

export default EmployeeCard

