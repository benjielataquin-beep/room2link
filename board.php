
<?php include_once 'conn.php'; ?><!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="./css/bootstrap.css">
<title>Boarding House</title>
<link rel="stylesheet" href="board-style.css">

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
                <p>Delete this boarding house?</p>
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
                <h5>Edit Boarding House</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>

            <div class="modal-body">
                <input type="hidden" id="edit_id">

                <input type="text" id="edit_landlord_id" class="form-control mb-2" placeholder="Landlord ID">
                <input type="text" id="edit_name" class="form-control mb-2" placeholder="Name">
                <input type="text" id="edit_address" class="form-control mb-2" placeholder="Address">
                <input type="text" id="edit_city" class="form-control mb-2" placeholder="City">
                <input type="file" id="edit_image" class="form-control mb-2">
                <textarea id="edit_description" class="form-control mb-2" placeholder="Description"></textarea>
                <textarea id="edit_rules" class="form-control mb-2" placeholder="Rules"></textarea>

            </div>

            <div class="modal-footer">
                <button class="btn btn-secondary" onclick="closeEdit()">Cancel</button>
                <button class="btn btn-primary" onclick="update_boarding()">Update</button>
            </div>
        </div>
    </div>
</div>

<h1>Boarding House</h1>

<form id="boardingForm">
    <input type="text" id="landlord_id" placeholder="Landlord ID" required>
    <input type="text" id="name" placeholder="Name" required>
    <input type="text" id="address" placeholder="Address" required>
    <input type="text" id="city" placeholder="City" required>
    <input type="file" id="bh_image" required>
    <textarea id="description" placeholder="Description" required></textarea>
    <textarea id="rules" placeholder="Rules" required></textarea>

    <button type="submit" class="btn btn-success btn-sm">Save</button>
</form>

<br><br>

<table class="table table-bordered">
    <thead>
        <tr>
            <td>Landlord ID</td>
            <td>Name</td>
            <td>Address</td>
            <td>City</td>
            <td>Image</td>
            <td>Description</td>
            <td>Rules</td>
            <td>Created At</td>
            <td>Action</td>
        </tr>
    </thead>
    <tbody id="tb_boarding"></tbody>
</table>

</body>

<script src="./js/jquery.js"></script>
<script src="./js/bootstrap.bundle.min.js"></script>
<script src="./js/index.js"></script>
</xai:function_call">

<xai:function_call name="edit_file">
<parameter name="path">php/tenant.php

<script>
    get_boarding_house();

    $("#boardingForm").submit(function(e){
        e.preventDefault();
        save_boarding();
    });
</script>

</html>