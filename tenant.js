// Save student
function save_user() {
    let id = $("#id").val();
    let fullname = $("#fullname").val();
    let password = $("#password").val();
    let email = $("#email").val();
    let phone_no = $("#phone_no").val();
    let university_name = $("#university_name").val();
    let student_id = $("#student_id").val();
    let created_at = $("#created_at").val();

    $.post("../php/students/save.php", {
        id: id,
        fullname: fullname,
        password: password,
        email: email,
        phone_no: phone_no,
        university_name: university_name,
        student_id: student_id,
        created_at: created_at
    }, function(data){
        alert(data);
        get_users();
        $("#usersForm")[0].reset();
    });
}

// Open Edit Modal and fill fields
function openEditModal(id, fullname, password, email, phone_no, university_name, student_id) {
    $("#edit_id").val(id);
    $("#edit_fullname").val(fullname);
    $("#edit_password").val(password);
    $("#edit_email").val(email);
    $("#edit_phone_no").val(phone_no);
    $("#edit_university_name").val(university_name);
    $("#edit_student_id").val(student_id);

    let modal = new bootstrap.Modal(document.getElementById('editdata'));
    modal.show();
}

// Update student
$("#editdata .btn-primary").click(function(e){
    e.preventDefault();
    
    let id = $("#edit_id").val();
    let fullname = $("#edit_fullname").val();
    let password = $("#edit_password").val();
    let email = $("#edit_email").val();
    let phone_no = $("#edit_phone_no").val();
    let university_name = $("#edit_university_name").val();
    let student_id = $("#edit_student_id").val();

    $.post("../php/students/update.php", {
        id: id,
        fullname: fullname,
        password: password,
        email: email,
        phone_no: phone_no,
        university_name: university_name,
        student_id: student_id
    }, function(data){
        alert(data);
        get_users();

        let modalEl = document.getElementById('editdata');
        let modal = bootstrap.Modal.getInstance(modalEl);
        modal.hide();
    });
});

// Delete student
function delete_user(del_id) {
    $.post("../php/students/delete.php", {del_id: del_id}, function(data) {
        get_users();
    });
}

// Delete Modal Logic
let deleteId = null;
function openDeleteModal(id) {
    deleteId = id;
    let modalEl = document.getElementById('deletedata');
    modalEl.removeAttribute('inert');
    let modal = new bootstrap.Modal(modalEl);
    modal.show();
}

document.getElementById("deletedata").querySelector(".btn-danger").addEventListener("click", function(){
    if(deleteId !== null){
        delete_user(deleteId);
        deleteId = null;

        let modalEl = document.getElementById('deletedata');
        let modal = bootstrap.Modal.getInstance(modalEl);
        modalEl.setAttribute('inert', 'true');
        modal.hide();
    }
});

// Fetch and display students
function get_users() {
    $.get("../php/students/display.php", function(data){
        let users = JSON.parse(data);
        let table = $("#tb_users");
        let tableData = "";

        for(let i=0; i<users.length; i++){
            tableData += `<tr>
                <td>${users[i].id}</td>
                <td>${users[i].fullname}</td>
                <td>${users[i].email}</td>
                <td>${users[i].phone_no}</td>
                <td>${users[i].university_name}</td>
                <td>${users[i].student_id}</td>
                <td>${users[i].created_at}</td>
                <td>
                    <button class="btn btn-primary" onclick="openEditModal(${users[i].id}, '${users[i].fullname}', '${users[i].password}', '${users[i].email}', '${users[i].phone_no}', '${users[i].university_name}', '${users[i].student_id}')">Edit</button>
                    <button class="btn btn-danger" onclick="openDeleteModal(${users[i].id})">Delete</button>
                </td>
            </tr>`;
        }

        table.html(tableData);
    });
}