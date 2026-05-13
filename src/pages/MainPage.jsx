import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar.jsx";
import Navbar from "../components/Navbar.jsx";
import Dashboard from "../sections/Dashboard.jsx";
import Students from "../sections/Students.jsx";
import ManageUsers from "../sections/ManageUsers.jsx";
import Profile from "../sections/Profile.jsx";

function MainPage() {
    const navigate = useNavigate();
    useEffect(() => {
        const user = localStorage.getItem("user");
        if(!user){
            navigate("/");
        }
    }, [navigate]);
    const [activeSection, setActiveSection] = useState("dashboard");

    const getNavbarContent = () => {
        switch(activeSection){
            case "dashboard":
                return ["Dashboard", "Overview & Analytics"];
            case "students":
                return ["Students", "Student Management"];
            case "manageUsers":
                return ["User Management", "Overview & Analytics"];
            case "profile":
                return ["View Profile", "Account & Settings"];
            default:
                return ["Dashboard", "Overview & Analytics"];
        }
    };

    const [title, subtitle] = getNavbarContent();

    const [isCollapsed, setIsCollapsed] = useState(false);

    return(
        <>
            <div style={{display: "flex", height: "100vh", width: "100%", overflow: "auto"}}>
                <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} isCollapsed={isCollapsed} />
                <div style={{flex: 1, display: "flex", flexDirection: "column", width: "100%", height: "100%", minWidth: 0, minHeight: 0}}>
                    <Navbar title={title} subtitle={subtitle} isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />
                    <div style={{flex: 1, minWidth: 0, minHeight: 0}}>
                        {activeSection === "dashboard" && <Dashboard />}
                        {activeSection === "students" && <Students />}
                        {activeSection === "manageUsers" && <ManageUsers/>}
                        {activeSection === "profile" && <Profile/>}
                    </div>
                </div>
            </div>
        </>
    )
}

export default MainPage;