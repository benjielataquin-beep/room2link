// Bhouse.js - Rooms Section

// Save Room
function save_room() {
    let roomData = {
        room_id: $("#room_id").val(),
        boarding_house_id: $("#boarding_house_id").val(),
        room_type: $("#room_type").val(),
        capacity: $("#capacity").val(),
        amenities: $("#amenities").val(),
        price_per_month: $("#price_per_month").val(),
        availability_status: $("#availability_status").val()
    };

    $.post("../php/rooms/save.php", roomData, function(data){
        alert(data);
        get_rooms();
        $("#roomForm")[0].reset();
    });
}

// Open Edit Modal and fill fields
function openEditModal(id, bh_id, room_type, capacity, amenities, price, status){
    $("#edit_room_id").val(id);
    $("#edit_boarding_house_id").val(bh_id);
    $("#edit_room_type").val(room_type);
    $("#edit_capacity").val(capacity);
    $("#edit_amenities").val(amenities);
    $("#edit_price").val(price);
    $("#edit_status").val(status);

    let modal = new bootstrap.Modal(document.getElementById('editdata'));
    modal.show();
}

// Update Room
function update_room(){
    let roomData = {
        room_id: $("#edit_room_id").val(),
        boarding_house_id: $("#edit_boarding_house_id").val(),
        room_type: $("#edit_room_type").val(),
        capacity: $("#edit_capacity").val(),
        amenities: $("#edit_amenities").val(),
        price_per_month: $("#edit_price").val(),
        availability_status: $("#edit_status").val()
    };

    $.post("../php/rooms/update.php", roomData, function(data){
        alert(data);
        get_rooms();
        let modalEl = document.getElementById('editdata');
        let modal = bootstrap.Modal.getInstance(modalEl);
        modal.hide();
    });
}

// Delete Room
function delete_room(){
    let id = $("#delete_id").val();
    $.post("../php/rooms/delete.php", {room_id: id}, function(data){
        alert(data);
        get_rooms();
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

// Fetch and display Rooms
function get_rooms(){
    $.get("../php/rooms/display.php", function(data){
        let rooms = JSON.parse(data);
        let tableData = "";

        rooms.forEach(r => {
            tableData += `<tr>
                <td>${r.room_id}</td>
                <td>${r.boarding_house_id}</td>
                <td>${r.room_type}</td>
                <td>${r.capacity}</td>
                <td>${r.amenities}</td>
                <td>${r.price_per_month}</td>
                <td>${r.availability_status}</td>
                <td>
                    <button class="btn btn-primary" onclick="openEditModal(${r.room_id}, '${r.boarding_house_id}', '${r.room_type}', '${r.capacity}', '${r.amenities}', '${r.price_per_month}', '${r.availability_status}')">Edit</button>
                    <button class="btn btn-danger" onclick="openDeleteModal(${r.room_id})">Delete</button>
                </td>
            </tr>`;
        });

        $("#tb_rooms").html(tableData);
    });
}

// Initialize
$(document).ready(function(){
    get_rooms();

    $("#roomForm").submit(function(e){
        e.preventDefault();
        save_room();
    });
});