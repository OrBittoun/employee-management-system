import { useEffect, useState } from 'react';

function EmployeeForm ({onAdd}) {

    const [name, setName] = useState("");
    const [department , setDepartment] = useState("");
    const [salary,setSalary] = useState("");
    const[showSuccess,setSuccess]=useState(false);

    useEffect(() => {

    if (showSuccess === true) {

        const timer = setTimeout(() => {
            setSuccess(false);
        }, 3000);

        return () => clearTimeout(timer);
    }

}, [showSuccess]);

    function submit_form(event){
    event.preventDefault();

    if (name.trim()===""){
        alert("Name is required");
        return;
    }

    if (department.trim()===""){
        alert("Department is required");
        return;
    }

    if(Number.isFinite(Number(salary))=== false || Number(salary)<= 0){
        alert("Salary is required and must be greater then 0");
        return;
    }

    let new_Employee ={name : name
                    ,department: department
                    ,salary: Number(salary)} ; 
    onAdd(new_Employee);

    setName("");
    setDepartment("");
    setSalary("");
    setSuccess(true);

    }

    return (

        <>
        <form onSubmit={submit_form}>

        <h2> Add new employee </h2>
        <input type="text" placeholder='Enter name' value={name} onChange={(event) => setName (event.target.value)} />
        
        
        <h2> Add new department</h2>
        <input type ="text" placeholder='Enter department' value= {department} onChange={(event) => setDepartment(event.target.value)} />
        

        <h2> Add new salary</h2>
        <input type="number" placeholder='Enter salary' value={salary} onChange={(event)=> setSalary(event.target.value)} />

        <button type='submit'>Submit </button>

        {showSuccess === true ? <p>Employee added successfully!</p> : null}
        </form>
        

        </>



    )
}



export default EmployeeForm;