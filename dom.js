let users = JSON.parse(localStorage.getItem("users")) || [];

let editIndex = -1;
let studentEditIndex = -1;

// TEACHER SIGNUP

if (document.getElementById("submit")) {
  document.getElementById("submit").addEventListener("click", function (event) {
    event.preventDefault(); // FIX 1: stops the form4 from reloading the page

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if (name == "" || email == "" || password == "" || confirmPassword == "") {
      alert("Please fill all fields");
      return;
    }

    if (password != confirmPassword) {
      alert("Password does not match");
      return;
    }
    for (let i = 0; i < users.length; i++) {
      if (editIndex == -1 && users[i].email.toLowerCase() === email.toLowerCase()) {
        alert("This email is already registered!");

        return;
      }
    }

    let user = {
      id: Math.floor(Math.random() * 1000000),
      username: name,
      email: email,
      password: password,
    };

    if (editIndex == -1) {
      users.push(user);
    } else {
      users[editIndex] = user;
      editIndex = -1;

      document.getElementById("submit").innerHTML = "Submit";

      alert("User updated successfully");
    }

    localStorage.setItem("users", JSON.stringify(users));

    showUsers();
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("password").value = "";
    document.getElementById("confirmPassword").value = "";
  });
  
}

// SHOW USERS

function showUsers() {
  let tab = document.getElementById("table");

  tab.innerHTML = "";

  for (let i = 0; i < users.length; i++) {
    tab.innerHTML += `
            <tr>
                <td>${users[i].id}</td>
                <td>${users[i].username}</td>
                <td>${users[i].email}</td>
                
                <td>
                    <button onclick="editUser(${i})">Update</button>
                    <button onclick="deleteUser(${i})">Delete</button>
                </td>
            </tr>
        `;
  }
}

if (document.getElementById("table")) {
  showUsers();
}

// EDIT USER

function editUser(index) {
  document.getElementById("name").value = users[index].username;
  document.getElementById("email").value = users[index].email;
  document.getElementById("password").value = users[index].password;
  document.getElementById("confirmPassword").value = users[index].password;

  editIndex = index;

  document.getElementById("submit").innerHTML = "Update";
}

// DELETE USER

function deleteUser(index) {
  users.splice(index, 1);

  localStorage.setItem("users", JSON.stringify(users));

  showUsers();
}

// TEACHER LOGIN

if (document.getElementById("loginbutton")) {


document.getElementById("loginbutton").addEventListener("click", function (event) {

    event.preventDefault();

    let email2 = document.getElementById("login-email").value;
    let password2 = document.getElementById("login-password").value;

    if (email2 == "" || password2 == "") {
        alert("Please enter email and password");
        return;
    }

    let found = false;
    let name2 = "";

    for (let i = 0; i < users.length; i++) {

        if (users[i].email === email2 && users[i].password === password2) {

            found = true;

            name2 = users[i].username;

            localStorage.setItem("loggedInUser", name2);
            localStorage.setItem("loggedInTeacherId", users[i].id);

            break;
        }
    }

    if (found == true) {

        alert("Login successful");

        window.location.href = "dashboard.html";

    } else {

        alert("Invalid email or password");

    }

});


}

// LOGOUT
if (document.getElementById("logoutBtn")) {
    document.getElementById("logoutBtn").addEventListener("click", function () {
        localStorage.removeItem("loggedInUser");
        localStorage.removeItem("loggedInTeacherId");
    });
}

// STUDENT ARRAY

let studentarr = JSON.parse(localStorage.getItem("studentarr")) || [];

// DASHBOARD AUTH GUARD
if (document.getElementById("navh1") && !localStorage.getItem("loggedInUser")) {
    window.location.href = "signinpage.html";
}

// DASHBOARD NAVBAR
if (document.getElementById("navh1")) {

    document.getElementById("navh1").innerHTML =
        Welcome, " + (localStorage.getItem("loggedInUser") || "User");

}

// STUDENT FORM

if (document.getElementById("studentbutton")) {
  document
    .getElementById("studentbutton")
    .addEventListener("click", function (event) {
      event.preventDefault();

      let studentname = document.getElementById("studentname").value;
      let studentemail = document.getElementById("studentemail").value;
      let studentcourse = document.getElementById("studentCourse").value;
      let studentrollno = document.getElementById("studentRollno").value;

      if (studentname == "" || studentemail == "" || studentcourse == "" || studentrollno == "" ) {
        alert("Please fill all fields");
        return;
      }

      let student = {
        teacherId: localStorage.getItem("loggedInTeacherId"),
        name: studentname,
        email: studentemail,
        Course: studentcourse,
        Rollno: studentrollno,
      };

      if (studentEditIndex == -1) {
        studentarr.push(student);

        alert("Student added successfully");
      } else {
        studentarr[studentEditIndex] = student;

        studentEditIndex = -1;

        document.getElementById("studentbutton").innerHTML = "Save Student";

        alert("Student updated successfully");
      }

      localStorage.setItem("studentarr", JSON.stringify(studentarr));

      showstudentdata();

      document.getElementById("studentname").value = "";
      document.getElementById("studentemail").value = "";
      document.getElementById("studentCourse").value = "";
      document.getElementById("studentRollno").value = "";
    });
}

// SHOW STUDENT DATA
function showstudentdata() {

    let table = document.getElementById("table2");

    table.innerHTML = "";

    let teacherId = localStorage.getItem("loggedInTeacherId");

    let count = 1;

    studentarr.forEach(function (student, index) {

        if (student.teacherId === teacherId) {

            table.innerHTML += `
                <tr>
                    <td>${count}</td>
                    <td>${student.name}</td>
                    <td>${student.email}</td>
                    <td>${student.Course}</td>
                    <td>${student.Rollno}</td>
                    <td>
                        <button onclick="editstudent(${index})">Update</button>
                        <button onclick="deletestudent(${index})">Delete</button>
                    </td>
                </tr>
            `;

            count++;
        }

    });

}
// SHOW STUDENTS WHEN DASHBOARD LOADS

if (document.getElementById("table2")) {
  showstudentdata();
}

// EDIT STUDENT

function editstudent(index) {

    let teacherId = localStorage.getItem("loggedInTeacherId");


    document.getElementById("studentname").value = studentarr[index].name;
    document.getElementById("studentemail").value = studentarr[index].email;
    document.getElementById("studentCourse").value = studentarr[index].Course;
    document.getElementById("studentRollno").value = studentarr[index].Rollno;

    studentEditIndex = index;

    document.getElementById("studentbutton").innerHTML = "Update";

}

// DELETE STUDENT

function deletestudent(index) {

    let teacherId = localStorage.getItem("loggedInTeacherId");

        studentarr.splice(index, 1);

        localStorage.setItem("studentarr", JSON.stringify(studentarr));

        showstudentdata();

    

}
//========================search==============================
if (document.getElementById("searchInput")) {

    document.getElementById("searchInput").addEventListener("input", function () {

        let search = this.value.toLowerCase();

        let table = document.getElementById("table");

        table.innerHTML = "";

        for (let i = 0; i < users.length; i++) {

            let name = users[i].username.toLowerCase();
            let email = users[i].email.toLowerCase();

            if (name.includes(search) || email.includes(search)) {

                table.innerHTML += `
                <tr>
                    <td>${users[i].id}</td>
                    <td>${users[i].username}</td>
                    <td>${users[i].email}</td>
                    
                    <td>
                        <button onclick="editUser(${i})">Update</button>
                        <button onclick="deleteUser(${i})">Delete</button>
                    </td>
                </tr>
                `;

            }

        }

    });

}