import "./Sidebar.css";
import Logo from "./Logo.svg";
import { useNavigate } from "react-router-dom";
import { FaHome, FaUserGraduate, FaUsers, FaSignOutAlt, FaUserCircle } from "react-icons/fa";


function Sidebar({ activeSection, setActiveSection, isCollapsed }) {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user")) || {};

    const handleLogout = () => {
        localStorage.removeItem("user");
        navigate("/");
    }
    return(
        <>
            <div className={isCollapsed ? "sidebar collapsed" : "sidebar"}>
                <div className="sidebar-top">
                    <div className="logo-section">
                        <img src={Logo} alt="EduNova Logo" className="logo" />
                        {!isCollapsed && (
                            <div className="title-version">
                                <h2>EduNova</h2>
                                <p>V1.0</p>
                            </div>
                        )}
                    </div>
                </div>
                <div className="sidebar-middle">
                    <div className={`sidebar-link ${activeSection === "dashboard" ? "active-link" : ""}`} onClick={() => setActiveSection("dashboard")}><FaHome />{!isCollapsed && <span>Dashboard</span>}</div>

                    <div className={`sidebar-link ${activeSection === "students" ? "active-link" : ""}`} onClick={() => setActiveSection("students")}><FaUserGraduate />{!isCollapsed && <span>Students</span>}</div>

                    {user?.role === "admin" && (
                        <div className={`sidebar-link ${activeSection === "manageUsers" ? "active-link" : ""}`} onClick={() => setActiveSection("manageUsers")}><FaUsers />{!isCollapsed && <span>Manage Users</span>}</div>
                    )}

                    <div className={`sidebar-link ${activeSection === "profile" ? "active-link" : ""}`} onClick={() => setActiveSection("profile")}><FaUserCircle />{!isCollapsed && <span>Profile</span>}</div>
                </div>
                <div className="sidebar-bottom">
                    <p>{!isCollapsed && user?.name}</p>
                    <p>{!isCollapsed && user?.role}</p>
                    <button className="logout-btn" onClick={handleLogout}><FaSignOutAlt/>{!isCollapsed && <span>Logout</span>}</button>
                </div>
            </div>
        </>
    )
}

export default Sidebar;