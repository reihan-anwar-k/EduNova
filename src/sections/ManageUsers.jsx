import "./ManageUsers.css";
import { useState, useEffect } from "react";

function ManageUsers() {

    // States
    const [users, setUsers] = useState([]);

    // Search + Sort States
    const [searchItem, setSearchItem] = useState("");
    const [sortOrder, setSortOrder] = useState("default");

    // Pagination States
    const [currentPage, setCurrentPage] = useState(1);
    const usersPerPage = 5;

    //Modal + Edit States
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editUser, setEditUser] = useState(null);

    // Form Data
    const [formData, setFormData] = useState({
        name: "",
        role: "Teacher",
        email: "",
        password: "",
        status: "active"
    });

    // Fetch Users
    useEffect(() => {
        const fetchUsers = async () => {
            try{
                const response = await fetch("http://localhost:3000/users");
                const data = await response.json();
                const sortedData = [...data].sort((a, b) => a.id - b.id);
                setUsers(sortedData);
            }catch(error){
                console.log("Error fetching users");
            }
        };
        fetchUsers();
    }, []);

    // Search Logic
    const filteredUsers = users.filter((user) =>
        (user.name || "")
        .toLowerCase()
        .includes(searchItem.toLowerCase())
    );

    // Sorting Logic
    const sortedUsers = [...filteredUsers].sort((a, b) => {

        // Default Sort
        if(sortOrder === "default"){
            return a.id - b.id;
        }

        // Ascending
        if(sortOrder === "asc"){
            return a.name
            .toLowerCase()
            .localeCompare(b.name.toLowerCase());
        }

        // Descending
        if(sortOrder === "desc"){
            return b.name
            .toLowerCase()
            .localeCompare(a.name.toLowerCase());
        }

        return 0;
    });

    // Pagination Logic
    const totalPages = Math.ceil(sortedUsers.length / usersPerPage);

    const startIndex = (currentPage - 1) * usersPerPage;

    const currentUsers = sortedUsers.slice(
        startIndex,
        startIndex + usersPerPage
    );

    // Handle Input Change
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Open Add Modal
    const openAddModal = () => {
        setEditUser(null);
        setFormData({
            name: "",
            role: "Teacher",
            email: "",
            password: "",
            status: "active"
        });
        setIsModalOpen(true);
    };

    // Open Edit Modal
    const openEditModal = (user) => {

        setEditUser(user);

        setFormData(user);

        setIsModalOpen(true);
    };

    // Add / Update User
    const handleSubmit = async () => {

        // Confirmation
        const confirmAction = window.confirm(
            editUser
            ? "Do you want to update this user?"
            : "Do you want to add this user?"
        );

        if(!confirmAction) return;
        if(!formData.name || !formData.email || !formData.password){
            alert("Please fill in all the fields");
            return;
        }

        // Update User
        if(editUser){

            const updatedResponse = await fetch(
                `http://localhost:3000/users/${editUser.id}`,
                {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(formData)
                }
            );

            const updatedData = await updatedResponse.json();

            setUsers(users.map((user) =>
                    user.id === editUser.id
                    ? updatedData
                    : user
            ));

        }else{

            // Add User
            const newUser = {
                ...formData,
                id: Date.now()
            };

            await fetch("http://localhost:3000/users", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newUser)
            });

            setUsers([...users, newUser]);
        }
        
        setIsModalOpen(false);
        setEditUser(null);
    };

    // Delete User
    const deleteUser = async (id) => {

        const confirmDelete = window.confirm("Are you sure you want to delete this user?");

        if(!confirmDelete) return;

        await fetch(`http://localhost:3000/users/${id}`, {method: "DELETE"});

        setUsers(users.filter((user) => user.id !== id));
    };

    // Block / Unblock User
    const toggleStatus = async (user) => {

        const updatedStatus =
            user.status === "active"
            ? "blocked"
            : "active";

        const confirmAction = window.confirm(
            `Are you sure you want to ${
                updatedStatus === "blocked"
                ? "block"
                : "unblock"
            } this user?`
        );

        if(!confirmAction) return;

        const updatedUser = {
            ...user,
            status: updatedStatus
        };

        await fetch(`http://localhost:3000/users/${user.id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(updatedUser)
        });

        setUsers(
            users.map((u) =>
                u.id === user.id
                ? updatedUser
                : u
            )
        );
    };

    // Sort Function
    const handleSort = () => {

        if(sortOrder === "default"){
            setSortOrder("asc");
        }else if(sortOrder === "asc"){
            setSortOrder("desc");
        }else{
            setSortOrder("default");
        }
    };


    return(
        <>
            <div className="manage-users-page">

            {/* Page Title */}
            <div className="manage-users-header">
                <div>
                    <h1>Manage Users</h1>
                    <p>View and manage all users here.</p>
                </div>
                {/* Add Teacher Button */}
                <button className="add-teacher-btn" onClick={openAddModal}>+ Add Teacher</button>
            </div>

            {/* Search Section */}
            <div className="manage-users-filter">

                {/* Search */}
                <input
                    type="text"
                    placeholder="Search Users"
                    value={searchItem}
                    onChange={(e) => {
                        setSearchItem(e.target.value);
                        setCurrentPage(1);
                    }}
                />

            </div>

            {/* Users Table */}
            <div className="manage-users-container">
                <div className="manage-users-table">
                    {/* Table Heading */}
                        <div className="manage-users-heading">

                            {/* User + Sort */}
                            <div className="user-heading">
                                <h3>User</h3>
                                <button className="sort-btn" onClick={handleSort}>{sortOrder === "default" ? "↕" : sortOrder === "asc" ? "↑" : "↓"}</button>
                            </div>
                            <h3>Role</h3>
                            <h3>Email</h3>
                            <h3>Status</h3>
                            <h3>Actions</h3>
                        </div>

                        {/* Table Rows */}
                        {currentUsers.map((user) => (
                            <div className="manage-users-row" key={user.id}>
                                {/* User Info */}
                                <div className="user-info">
                                    {/* User Initials */}
                                    <div className="user-avatar">
                                        {(user.name || "")
                                        .split(" ")
                                        .map((word) => word[0])
                                        .join("")
                                        .toUpperCase()}
                                    </div>
                                    <p>{user.name}</p>
                                </div>

                                {/* Role */}
                                <p>{user.role}</p>

                                {/* Email */}
                                <p>{user.email}</p>

                                 {/* Status */}
                                <span className={`status ${user.status ||"active"}`}>{user.status || "active"}</span>

                                 {/* Action Buttons */}
                                <div className="action-buttons">
                                    {/* Edit */}
                                    <button className="edit-btn" onClick={() => openEditModal(user)}>Edit</button>

                                    {/* Delete */}
                                    <button className="delete-btn" onClick={() => deleteUser(user.id)}>Delete
                                    </button>

                                    {/* Block / Unblock */}
                                    <button className="block-btn" onClick={() => toggleStatus(user)}>{(user.status || "active") === "active" ?"Block" : "Unblock"}</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Pagination */}
                {filteredUsers.length > usersPerPage && (
                    <div className="pagination">
                        {/* Left Side */}
                        <p>Page {currentPage} of {totalPages || 1}</p>

                        {/* Right Side */}
                        <div className="pagination-buttons">

                            <button disabled={currentPage === 1} onClick={() => setCurrentPage((prev) => prev - 1)}>Previous</button>

                            <button disabled={currentPage === totalPages || totalPages === 0} onClick={() => setCurrentPage((prev) => prev + 1)}>Next</button>
                        </div>
                    </div>
                )}

                {/* Modal */}
                {isModalOpen && (
                    <div className="modal-overlay">
                        <div className="modal">
                            {/* Modal Heading */}
                            <h2>{editUser ? "Edit User" : "Add Teacher"}</h2>

                            <input type="text" name="name" placeholder="Teacher Name" value={formData.name} onChange={handleChange} />

                            <select name="role" value={formData.role} onChange={handleChange}>
                                <option value="Teacher">Teacher</option>
                                <option value="Admin">Admin</option>
                            </select>

                            <input type="email" name="email" placeholder="Teacher Email" value={formData.email}
                            onChange={handleChange} />

                            <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} />

                            <select name="status" value={formData.status} onChange={handleChange}>
                                <option value="active">Active</option>
                                <option value="blocked">Blocked</option>
                            </select>

                            <div className="modal-actions">
                                <button className="save-btn" onClick={handleSubmit}>{editUser ? "Update User" : "Add Teacher"}</button>

                                <button className="cancel-btn" onClick={() => setIsModalOpen(false)}>Cancel</button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </>
    )
}

export default ManageUsers;