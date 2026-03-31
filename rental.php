<?php include_once 'conn.php'; ?><!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="./css/bootstrap.css">
<title>Rentals</title>
<link rel="stylesheet" href="rental-style.css">

</head>
<body>

<div class="modal fade" id="deletedata" tabindex="-1">
    <div class="modal-dialog">
        <div class="modal-content">
            <div class="modal-header">
                <h5>Confirm Delete</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>

            <div class="modal-body">
                <p>Are you sure you want to delete this rental permanently?</p>
                <input type="hidden" id="delete_id">
            </div>

            <div class="modal-footer">
                <button class="btn btn-secondary" onclick="closeDelete()">Cancel</button>
                <button class="btn btn-danger" onclick="delete_data()">Delete</button>
            </div>
        </div>
    </div>
</div>

<div class="modal fade" id="editdata" tabindex="-1">
    <div class="modal-dialog">
        <div class="modal-content">
            <div class="modal-header">
                <h5>Edit Rental</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>

            <div class="modal-body">
                <input type="hidden" id="edit_rental_id">

                <input type="text" id="edit_tenants_id" class="form-control mb-2" placeholder="Tenant ID" required>
                <input type="text" id="edit_rooms_id" class="form-control mb-2" placeholder="Room ID" required>
                <input type="date" id="edit_start" class="form-control mb-2" required>
                <input type="date" id="edit_end" class="form-control mb-2" required>
                <input type="text" id="edit_status" class="form-control mb-2" placeholder="Rental Status" required>
            </div>

            <div class="modal-footer">
                <button class="btn btn-secondary" onclick="closeEdit()">Cancel</button>
                <button class="btn btn-primary" onclick="update_rental()">Update</button>
            </div>
        </div>
    </div>
</div>

<h1>Rentals</h1>

<form id="rentals">
    <input type="text" id="rental_id" placeholder="Rental ID" required>
    <input type="text" id="tenants_id" placeholder="Tenant ID" required>
    <input type="text" id="rooms_id" placeholder="Room ID" required>

    <input type="date" id="txt_start" required>
    <input type="date" id="txt_end" required>
    <input type="text" id="txt_rental" placeholder="Rental Status" required>

    <button type="submit" class="btn btn-success btn-sm">Save</button>
</form>

<br><br>

<table class="table table-bordered">
    <thead>
        <tr>
            <td>Rental ID</td>
            <td>Tenant ID</td>
            <td>Room ID</td>
            <td>Start Date</td>
            <td>End Date</td>
            <td>Rental Status</td>
            <td>Action</td>
        </tr>
    </thead>
    <tbody id="tb_rentals"></tbody>
</table>

</body>

<script src="./js/jquery.js"></script>
<script src="./js/bootstrap.bundle.min.js"></script>
<script src="./js/rental.js"></script>

<script>
    get_rentals();

    $("#rentals").submit(function(e){
        e.preventDefault();
        save_rental();
    });
</script>

</html>