<?php include_once 'conn.php'; ?><!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="./css/bootstrap.css">
<title>Rooms</title>
<link rel="stylesheet" href="room-style.css">

</head>
<body>

<!-- DELETE MODAL -->
<div class="modal fade" id="deletedata" tabindex="-1">
    <div class="modal-dialog">
        <div class="modal-content">
            <div class="modal-header">
                <h5>Confirm Delete</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>

            <div class="modal-body">
                <p>Are you sure you want to delete this room?</p>
                <input type="hidden" id="delete_id">
            </div>

            <div class="modal-footer">
                <button class="btn btn-secondary" onclick="closeDelete()">Cancel</button>
                <button class="btn btn-danger" onclick="delete_room()">Delete</button>
            </div>
        </div>
    </div>
</div>

<!-- EDIT MODAL -->
<div class="modal fade" id="editdata" tabindex="-1">
    <div class="modal-dialog">
        <div class="modal-content">
            <div class="modal-header">
                <h5>Edit Room</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>

            <div class="modal-body">
                <input type="hidden" id="edit_room_id">

                <input type="text" id="edit_boarding_house_id" class="form-control mb-2" placeholder="Boarding House ID" required>
                <input type="text" id="edit_room_type" class="form-control mb-2" placeholder="Room Type" required>
                <input type="number" id="edit_capacity" class="form-control mb-2" placeholder="Capacity" required>
                <input type="text" id="edit_amenities" class="form-control mb-2" placeholder="Amenities" required>
                <input type="number" id="edit_price" class="form-control mb-2" placeholder="Price per Month" required>
                <input type="text" id="edit_status" class="form-control mb-2" placeholder="Availability Status" required>
            </div>

            <div class="modal-footer">
                <button class="btn btn-secondary" onclick="closeEdit()">Cancel</button>
                <button class="btn btn-primary" onclick="update_room()">Update</button>
            </div>
        </div>
    </div>
</div>

<h1>Rooms</h1>

<!-- ADD FORM -->
<form id="roomForm">
    <input type="text" id="room_id" placeholder="Room ID" required>
    <input type="text" id="boarding_house_id" placeholder="Boarding House ID" required>
    <input type="text" id="room_type" placeholder="Room Type" required>
    <input type="number" id="capacity" placeholder="Capacity" required>
    <input type="text" id="amenities" placeholder="Amenities" required>
    <input type="number" id="price_per_month" placeholder="Price per Month" required>
    <input type="text" id="availability_status" placeholder="Availability Status" required>

    <button type="submit" class="btn btn-success btn-sm">Save</button>
</form>

<br><br>

<table class="table table-bordered">
    <thead>
        <tr>
            <td>Room ID</td>
            <td>Boarding House ID</td>
            <td>Room Type</td>
            <td>Capacity</td>
            <td>Amenities</td>
            <td>Price/Month</td>
            <td>Status</td>
            <td>Action</td>
        </tr>
    </thead>
    <tbody id="tb_rooms"></tbody>
</table>

</body>

<script src="./js/jquery.js"></script>
<script src="./js/bootstrap.bundle.min.js"></script>
<script src="./js/room.js"></script>

<script>
    get_rooms();

    $("#roomForm").submit(function(e){
        e.preventDefault();
        save_room();
    });
</script>

</html>