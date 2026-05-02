//Admin panel

  document.addEventListener("DOMContentLoaded", () => {
    fetchUsers();
  
    document.getElementById("logoutBtn").addEventListener("click", () => {
      window.location.href = "../pages/index.html";
    });
  
    document.getElementById("searchInput").addEventListener("input", (e) => {
      const query = e.target.value.toLowerCase();
      filterUsers(query);
    });
  });
  
  let allUsers = [];
  
  async function fetchUsers() {
    try {
      const res = await fetch("/admin/users");
      const data = await res.json();
      allUsers = data.users;
      displayUsers(data.users);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  }
  
  function displayUsers(users) {
    const tableBody = document.querySelector(".user-table tbody");
    tableBody.innerHTML = "";
  
    users.forEach((user, i) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${user.id}</td>
        <td>${user.username}</td>
        <td>${user.email}</td>
        <td>${user.mobile}</td>
       
        <td>
          <!-- Button trigger modal -->
<button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#updateuser">
  edit
</button>


<!--Edit user Modal -->
<div class="modal fade" id="updateuser" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" 
aria-labelledby="staticBackdropLabel" aria-hidden="true">
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-header">
        <h1 class="modal-title fs-5" id="staticBackdropLabel">Edit User</h1>
        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <div class="modal-body">
        <form method="post" id="edituserform" action="/admin/edituser">
          <div class="mb-3">
            <input type="hidden" class="form-control" name="id"  id="edit-id">
          </div>
          <div class="mb-3">
            <label for="edit-firstname" class="col-form-label">Username:</label>
            <input type="text" class="form-control" name="firstname" placeholder="Enter Your Username" id="edit-firstname">
          </div>
          <div class="mb-3">
            <label for="edit-lastname" class="col-form-label">Email:</label>
            <input type="text" class="form-control" name="lastname" placeholder="Enter Your Email" id="edit-lastname" >
          </div>
          <div class="mb-3">
            <label for="edit-email" class="col-form-label">Mobile:</label>
            <input type="email" class="form-control" name="email" placeholder="Enter Your Mobile" id="edit-email" required>
          </div>
        </form>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
        <button type="button" id="updateusersbt" class=" btn btn-warning">Update User</button>

      </div>
    </div>
  </div>
</div>
          <button style="background-color:red" onclick="deleteUser('${user._id}')">Delete</button>
        </td>
      `;
      tableBody.appendChild(row);
    });
  }
  
  function filterUsers(query) {
    const filtered = allUsers.filter(user =>
      user.txt.toLowerCase().includes(query) || user.email.toLowerCase().includes(query)
    );
    displayUsers(filtered);
  }
  
  async function deleteUser(id) {
    if (!confirm("Are you sure to delete this user?")) return;
  
    try {
      const res = await fetch(`/admin/users/${id}`, { method: "DELETE" });
      const data = await res.json();
      alert(data.message);
      fetchUsers();
    } catch (err) {
      console.error(err);
    }
  }
  
  
  
function confirmLogout() {
    if (confirm("Are you sure you want to logout?")) {
      window.location.href = "../pages/index.html"; // or wherever your login page is
    }
  }

  