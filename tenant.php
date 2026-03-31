
<?php include_once 'conn.php'; ?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="./css/bootstrap.css">
<title>Students</title>
<link rel="stylesheet" href="css/tenant-style.css">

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
                <p>Are you sure you want to delete this student?</p>
                <input type="hidden" id="delete_id">
            </div>

            <div class="modal-footer">
                <button class="btn btn-secondary" onclick="closeDelete()">Cancel</button>
                <button class="btn btn-danger" onclick="delete_user()">Delete</button>
            </div>
        </div>
    </div>
</div>

<!-- EDIT MODAL -->
<div class="modal fade" id="editdata" tabindex="-1">
    <div class="modal-dialog">
        <div class="modal-content">
            <div class="modal-header">
                <h5>Edit Student</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>

            <div class="modal-body">
                <input type="hidden" id="edit_id">

                <input type="text" id="edit_fullname" class="form-control mb-2" placeholder="Full Name" required>
                <input type="password" id="edit_password" class="form-control mb-2" placeholder="Password" required>
                <input type="email" id="edit_email" class="form-control mb-2" placeholder="Email" required>
                <input type="text" id="edit_phone_no" class="form-control mb-2" placeholder="Phone Number" required>
                <input type="text" id="edit_university_name" class="form-control mb-2" placeholder="University Name" required>
                <input type="text" id="edit_student_id" class="form-control mb-2" placeholder="Student ID" required>
            </div>

            <div class="modal-footer">
                <button class="btn btn-secondary" onclick="closeEdit()">Cancel</button>
                <button class="btn btn-primary" onclick="update_user()">Update</button>
            </div>
        </div>
    </div>
</div>

<h1>Students</h1>

<!-- ADD FORM -->
<form id="usersForm">
    <input type="text" id="id" placeholder="ID" required>
    <input type="text" id="fullname" placeholder="Full Name" required>
    <input type="password" id="password" placeholder="Password" required>
    <input type="email" id="email" placeholder="Email" required>
    <input type="text" id="phone_no" placeholder="Phone Number" required>
    <input type="text" id="university_name" placeholder="University Name" required>
    <input type="text" id="student_id" placeholder="Student ID" required>

    <input type="datetime-local" id="created_at" class="form-control mb-2">

    <button type="submit" class="btn btn-success btn-sm">Save</button>
</form>

<br><br>

<table class="table table-bordered">
    <thead>
        <tr>
            <td>ID</td>
            <td>Full Name</td>
            <td>Email</td>
            <td>Phone</td>
            <td>University</td>
            <td>Student ID</td>
            <td>Created At</td>
            <td>Action</td>
        </tr>
    </thead>
    <tbody id="tb_users"></tbody>
</table>

</body>

<script src="./js/jquery.js"></script>
<script src="./js/bootstrap.bundle.min.js"></script>
<script src="./js/Bhouse.js"></script>

<script>
    get_users();

    $("#usersForm").submit(function(e){
        e.preventDefault();
        save_user();
    });
</script>

</html>