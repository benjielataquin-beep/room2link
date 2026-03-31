function sign_up() {
    let start=$("#txt_start").val();
    let end=$("#txt_end").val();
    let rental=$("#txt_rental").val();

    $.post("php/save.php", {
        start_date:start,
        end_date:end,
        rental_status:rental
    }, 
    function (data){
        alert(data);
        get_boarding_house();

    });
}
function get_boarding_house() {
    $.get("php/display.php", function (data) {
        let rentals = JSON.parse(data);
        let table= $("#tb_rentals");
        let tableData = "";

        for (let i = 0; i < rentals.length; i++) {
            tableData += `<tr>
                <td>${rentals[i].start_date}</td>
                <td>${rentals[i].end_date}</td>
                <td>${rentals[i].rental_status}</td>
                <td>
                    <button type="button" onclick="showDeleteModal(${rentals[i].rental_id})">Delete</button>
                    <button onclick="showEditModal('${rentals[i].rental_id}','${rentals[i].start_date}','${rentals[i].end_date}','${rentals[i].rental_status}')">Edit</button>
                </td>
            </tr>`;
        }

        table.html(tableData);
    });
}
function showDeleteModal(id) {
    $("#deletedata").modal('show');
    $("#delete_id").val(id);
}
function delete_data(){
    let id=$("#delete_id").val();
    $.post("php/delete.php", {rental_id: id}, function(data){
        document.activeElement.blur();
        $("#deletedata").modal("hide");
        get_boarding_house();
    });
}
function closeDelete() {
    document.activeElement.blur();
    $("#deletedata").modal('hide');
}

function showEditModal(id, start, end, status) {
    $("#edit_id").val(id);
    $("#edit_start").val(start);
    $("#edit_end").val(end);
    $("#edit_status").val(status);
    $("#editdata").modal("show")
}
function updaterental(){
    let data = {
        rental_id: $("#edit_id").val(),
        start_date: $("#edit_start").val(),
        end_date: $("#edit_end").val(),
        rental_status: $("#edit_status").val()
    };
    $.post("./php/edit.php", data, function(data) {
        alert("Rental updated successfully!");
        document.activeElement.blur();
        $("#editdata").modal("hide");
        get_boarding_house();
    });
}

function closeEdit() {
    document.activeElement.blur();
    $("#editdata").modal("hide");
}
function save_user(){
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
        url: "php/save_user.php",
        type: "POST",
        data: formData,
        processData: false,
        contentType: false,
        success: function(data){
            alert(data);
            get_users();
        }
    });
}

function get_users(){
    $("#tb_users").load("php/get_users.php");
}

function delete_data(id){
    if(confirm("Delete this user?")){
        $.post("php/delete_user.php", {id:id}, function(data){
            alert(data);
            get_users();
        });
    }
}




