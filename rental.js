// Bhouse.js - Rentals Section

// Save Rental
function save_rental() {
    let rentalData = {
        rental_id: $("#rental_id").val(),
        tenants_id: $("#tenants_id").val(),
        rooms_id: $("#rooms_id").val(),
        start_date: $("#txt_start").val(),
        end_date: $("#txt_end").val(),
        rental_status: $("#txt_rental").val()
    };

    $.post("../php/rentals/save.php", rentalData, function(data){
        alert(data);
        get_rentals();
        $("#rentals")[0].reset();
    });
}

// Open Edit Modal and fill fields
function openEditModal(id, tenant_id, room_id, start_date, end_date, status){
    $("#edit_rental_id").val(id);
    $("#edit_tenants_id").val(tenant_id);
    $("#edit_rooms_id").val(room_id);
    $("#edit_start").val(start_date);
    $("#edit_end").val(end_date);
    $("#edit_status").val(status);

    let modal = new bootstrap.Modal(document.getElementById('editdata'));
    modal.show();
}

// Update Rental
function update_rental(){
    let rentalData = {
        rental_id: $("#edit_rental_id").val(),
        tenants_id: $("#edit_tenants_id").val(),
        rooms_id: $("#edit_rooms_id").val(),
        start_date: $("#edit_start").val(),
        end_date: $("#edit_end").val(),
        rental_status: $("#edit_status").val()
    };

    $.post("../php/rentals/update.php", rentalData, function(data){
        alert(data);
        get_rentals();
        let modalEl = document.getElementById('editdata');
        let modal = bootstrap.Modal.getInstance(modalEl);
        modal.hide();
    });
}

// Delete Rental
function delete_data() {
    let id = $("#delete_id").val();
    $.post("../php/rentals/delete.php", {rental_id: id}, function(data){
        alert(data);
        get_rentals();
        let modalEl = document.getElementById('deletedata');
        let modal = bootstrap.Modal.getInstance(modalEl);
        modal.hide();
    });
}

// Open Delete Modal
function openDeleteModal(id){
    $("#delete_id").val(id);
    let modal = new bootstrap.Modal(document.getElementById('deletedata'));
    modal.show();
}

// Fetch and display Rentals
function get_rentals(){
    $.get("../php/rentals/display.php", function(data){
        let rentals = JSON.parse(data);
        let tableData = "";

        rentals.forEach(rental => {
            tableData += `<tr>
                <td>${rental.rental_id}</td>
                <td>${rental.tenants_id}</td>
                <td>${rental.rooms_id}</td>
                <td>${rental.start_date}</td>
                <td>${rental.end_date}</td>
                <td>${rental.rental_status}</td>
                <td>
                    <button class="btn btn-primary" onclick="openEditModal(${rental.rental_id}, '${rental.tenants_id}', '${rental.rooms_id}', '${rental.start_date}', '${rental.end_date}', '${rental.rental_status}')">Edit</button>
                    <button class="btn btn-danger" onclick="openDeleteModal(${rental.rental_id})">Delete</button>
                </td>
            </tr>`;
        });

        $("#tb_rentals").html(tableData);
    });
}

// Initialize
$(document).ready(function(){
    get_rentals();

    $("#rentals").submit(function(e){
        e.preventDefault();
        save_rental();
    });
});