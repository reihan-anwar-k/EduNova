import "./Profile.css";
import { useState, useEffect } from "react";
import { FaUserCircle, FaEnvelope, FaUserShield, FaCalendarAlt, FaUsers, FaUserGraduate, FaKey, FaBell, FaSignOutAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Profile(){

    // States
    const [user, setUser] = useState({});
    const [totalUsers, setTotalUsers] = useState(0);
    const [totalStudents, setTotalStudents] = useState(0);
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);

    const navigate = useNavigate();

    // Fetch Data
    useEffect(() => {

        // Logged In User
        const loggedInUser =
            JSON.parse(localStorage.getItem("user")) || {};
        setUser(loggedInUser);

        // Fetch Users
        const fetchUsers = async () => {
            try{
                const response = await fetch("http://localhost:3000/users");
                const data = await response.json();
                setTotalUsers(data.length);
            }catch(error){
                console.log("Error fetching users");
            }
        };

        // Fetch Students
        const fetchStudents = async () => {
            try{
                const response = await fetch("http://localhost:3000/students");
                const data = await response.json();
                setTotalStudents(data.length);
            }catch(error){
                console.log("Error fetching students");
            }
        };
        fetchUsers();
        fetchStudents();
    }, []);

    // Joined Date
    const joinedDate = new Date().toLocaleDateString("en-US", {month: "long", day: "numeric", year: "numeric"});

    // Last Login Function
    const getLastLogin = () => {
        const lastLogin = localStorage.getItem("lastLogin");

        // If no last login exists
        if(!lastLogin){
            const now = new Date().toISOString();
            localStorage.setItem("lastLogin", now);
            return "Just now";
        }

        const now = new Date();
        const previous = new Date(lastLogin);
        const diff = now - previous;
        const seconds = Math.floor(diff / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);
        const weeks = Math.floor(days / 7);
        const months = Math.floor(days / 30);
        const years = Math.floor(days / 365);

        if(minutes < 1) return "Just now";

        if(hours < 1) return `${minutes} minute${minutes > 1 ? "s" : ""} ago`;
        if(days < 1) return `${hours} hour${hours > 1 ? "s" : ""} ago`;
        if(weeks < 1) return `${days} day${days > 1 ? "s" : ""} ago`;
        if(months < 1) return `${weeks} week${weeks > 1 ? "s" : ""} ago`;
        if(years < 1) return `${months} month${months > 1 ? "s" : ""} ago`;
        return `${years} year${years > 1 ? "s" : ""} ago`;
    };

    // Change Password
    const handleChangePassword = () => {
        const newPassword = prompt("Enter your new password");
        if(!newPassword) return;
        alert("Password changed successfully!");
    };

    // Notifications
    const toggleNotifications = () => {
        setNotificationsEnabled(!notificationsEnabled);
        alert(
            !notificationsEnabled
            ? "Notifications Enabled"
            : "Notifications Disabled"
        );
    };

    // Logout
    const handleLogout = () => {
        localStorage.removeItem("user");
        localStorage.setItem("lastLogin", new Date().toISOString());
        navigate("/");
    };
    return(
        <>
            <div className="profile-page">

                {/* Page Header */}
                <div className="profile-header">
                    <div>
                        <h1>Profile</h1>
                        <p>View your account details and activity.</p>
                    </div>
                </div>

                {/* Profile Card */}
                <div className="profile-card">

                    {/* Avatar */}
                    <div className="profile-avatar">
                        <FaUserCircle />
                    </div>

                    {/* User Info */}
                    <div className="profile-info">
                        <h2>{user?.name || "Unknown User"}</h2>
                        <p><FaEnvelope />{user?.email || "No Email"}</p>
                        <p><FaUserShield />{user?.role || "No Role"}</p>
                        <p><FaCalendarAlt />Joined : {joinedDate}</p>
                    </div>
                </div>

                {/* Stats Section */}
                <div className="profile-stats">

                    {/* Total Users */}
                    <div className="profile-stat-card">
                        <FaUsers className="profile-stat-icon" />
                        <h3>Total Users</h3>
                        <p>{totalUsers}</p>
                    </div>

                    {/* Total Students */}
                    <div className="profile-stat-card">
                        <FaUserGraduate className="profile-stat-icon" />
                        <h3>Total Students</h3>
                        <p>{totalStudents}</p>
                    </div>
                </div>

                {/* Details + Settings Wrapper */}
                <div className="profile-bottom-section">

                    {/* Account Details */}
                    <div className="profile-details">
                        <h2>Account Details</h2>

                        <div className="profile-detail-row">
                            <span>Full Name</span>
                            <p>{user?.name}</p>
                        </div>

                        <div className="profile-detail-row">
                            <span>Email</span>
                            <p>{user?.email}</p>
                        </div>

                        <div className="profile-detail-row">
                            <span>Role</span>
                            <p>{user?.role}</p>
                        </div>

                        <div className="profile-detail-row">
                            <span>Last Login</span>
                            <p>{getLastLogin()}</p>
                        </div>
                    </div>

                    {/* Settings */}
                    <div className="profile-settings">
                        <h2>Settings</h2>

                        {/* Change Password */}
                        <button className="profile-setting-btn" onClick={handleChangePassword}><FaKey />Change Password</button>

                        {/* Notifications */}
                        <button className="profile-setting-btn" onClick={toggleNotifications}><FaBell />{notificationsEnabled ? "Disable Notifications" : "Enable Notifications"}</button>

                        {/* Logout */}
                        <button className="profile-setting-btn logout-setting-btn" onClick={handleLogout}><FaSignOutAlt />Logout Account</button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Profile;