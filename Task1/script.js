let students = [];

const addBtn = document.getElementById("addBtn");

addBtn.addEventListener("click", function () {

    let id = document.getElementById("studentId").value;
    let name = document.getElementById("fullName").value;
    let age = document.getElementById("age").value;
    let department = document.getElementById("department").value;
    let email = document.getElementById("email").value;

    if(id=="" || name=="" || age=="" || department=="" || email==""){
        alert("Please fill all fields");
        return;
    }

    students.push({
        id,
        name,
        age,
        department,
        email
    });

    displayStudents();

    document.getElementById("studentId").value="";
    document.getElementById("fullName").value="";
    document.getElementById("age").value="";
    document.getElementById("department").value="";
    document.getElementById("email").value="";
});

function displayStudents(){

    let table=document.getElementById("studentTable");

    table.innerHTML="";

    students.forEach((student,index)=>{

        table.innerHTML += `
        <tr>
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.age}</td>
            <td>${student.department}</td>
            <td>${student.email}</td>
            <td>
                <button onclick="deleteStudent(${index})">Delete</button>
            </td>
        </tr>`;
    });

}

function deleteStudent(index){
    students.splice(index,1);
    displayStudents();
}