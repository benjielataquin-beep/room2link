// Bhouse.js

// Save User
function save_user() {
    let formData = new FormData();
    formData.append("id", $("#id").val());
    formData.append("fullname", $("#fullname").val());
    formData.append("password", $("#password").val());
    formData.append("email", $("#email").val());
    formData.append("phone_no", $("#phone_no").val());
    formData.append("address", $("#address").val());
    formData.append("valid_id_image", $("#valid_id_image")[0].files[0]);
    formData.append("business_permit_image", $("#business_permit_image")[0].files[0]);
    formData.append("created_at", $("#created_at").val());

    $.ajax({
        url: "../php/users/save.php",
        type: "POST",
        data: formData,
        processData: false,
        contentType: false,
        success: function(data){
            alert(data);
            get_users();
            $("#usersForm")[0].reset();
        }
    });
}

// Open Edit Modal and fill fields
function openEditModal(id, fullname, password, email, phone, address) {
    $("#edit_id").val(id);
    $("#edit_fullname").val(fullname);
    $("#edit_password").val(password);
    $("#edit_email").val(email);
    $("#edit_phone").val(phone);
    $("#edit_address").val(address);

    let modal = new bootstrap.Modal(document.getElementById('editdata'));
    modal.show();
}

// Update User
function update_user() {
    let formData = new FormData();
    formData.append("id", $("#edit_id").val());
    formData.append("fullname", $("#edit_fullname").val());
    formData.append("password", $("#edit_password").val());
    formData.append("email", $("#edit_email").val());
    formData.append("phone_no", $("#edit_phone").val());
    formData.append("address", $("#edit_address").val());
    formData.append("valid_id_image", $("#edit_valid_id")[0].files[0]);
    formData.append("business_permit_image", $("#edit_permit")[0].files[0]);

    $.ajax({
        url: "../php/users/update.php",
        type: "POST",
        data: formData,
        processData: false,
        contentType: false,
        success: function(data){
            alert(data);
            get_users();
            let modalEl = document.getElementById('editdata');
            let modal = bootstrap.Modal.getInstance(modalEl);
            modal.hide();
        }
    });
}

// Delete User
function delete_data() {
    let id = $("#delete_id").val();
    $.post("../php/users/delete.php", {del_id: id}, function(data){
        alert(data);
        get_users();
        let modalEl = document.getElementById('deletedata');
        let modal = bootstrap.Modal.getInstance(modalEl);
        modal.hide();
    });
}

// Open Delete Modal
function openDeleteModal(id) {
    $("#delete_id").val(id);
    let modal = new bootstrap.Modal(document.getElementById('deletedata'));
    modal.show();
}

// Fetch and display users
function get_users() {
    $.get("../php/users/display.php", function(data){
        let users = JSON.parse(data);
        let tableData = "";

        users.forEach(user => {
            tableData += `<tr>
                <td>${user.id}</td>
                <td>${user.fullname}</td>
                <td>${user.email}</td>
                <td>${user.phone_no}</td>
                <td>${user.address}</td>
                <td><a href="../uploads/${user.valid_id_image}" target="_blank">View</a></td>
                <td><a href="../uploads/${user.business_permit_image}" target="_blank">View</a></td>
                <td>${user.created_at}</td>
                <td>
                    <button class="btn btn-primary" onclick="openEditModal(${user.id}, '${user.fullname}', '${user.password}', '${user.email}', '${user.phone_no}', '${user.address}')">Edit</button>
                    <button class="btn btn-danger" onclick="openDeleteModal(${user.id})">Delete</button>
                </td>
            </tr>`;
        });

        $("#tb_users").html(tableData);
    });
}

// Initialize
$(document).ready(function(){
    get_users();

    $("#usersForm").submit(function(e){
        e.preventDefault();
        save_user();
    });
});s