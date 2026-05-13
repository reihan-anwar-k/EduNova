import "./Dashboard.css";
import { useState, useEffect } from "react";
import { FaUserGraduate, FaUserCheck, FaUserSlash, FaChalkboardTeacher, FaBook } from "react-icons/fa";

function Dashboard() {

    // State
    const [students, setStudents] = useState([]);
    const [users, setUsers] = useState([]);

    // Fetch data
    useEffect(() => {
        const fetchData = async () => {
            try{

                //Fetch Students
                const studentResponse = await fetch("http://localhost:3000/students");
                const studentData = await studentResponse.json();
                setStudents(studentData);

                // Fetch Users
                const userResponse = await fetch("http://localhost:3000/users");
                const userData = await userResponse.json();
                setUsers(userData);
            }catch(error){
                console.log("Error fetching dashboard data");
            }
        };
        fetchData();
    }, []);

    // ========COUNTS========

    // Total Students
    const totalStudents = students.length;

    // Active Students
    const activeStudents = students.filter((student) => student.status === "active").length;

    // Blocked Students
    const blockedStudents = students.filter((student) => student.status === "blocked").length;

    // Total Teachers
    const totalTeachers = users.filter((user) => user.role === "teacher").length;

    // Total Courses
    const uniqueCourses = [...new Set(students.map((student) => student.course))];
    const totalCourses = uniqueCourses.length;

    // Current Logged In User
    const currentUser = JSON.parse(localStorage.getItem("user"));

    // Course Analytics
    const courseData = {};
    students.forEach((student) => {courseData[student.course] = (courseData[student.course] || 0) + 1;
    });

    // Year Analytics
    const yearData = {};
    students.forEach((student) => {yearData[student.year] = (yearData[student.year] || 0) + 1;
    });

    // Active / Blocked Ratio
    const activePercentage = totalStudents > 0 ? (activeStudents / totalStudents) * 100 : 0;

    const blockedPercentage = totalStudents > 0 ? (blockedStudents / totalStudents) * 100 : 0;

    return(
        <>
            <div className="dashboard">

                {/* Welcome Section */}
                <div className="welcome-section">
                    <div>
                        <h1>Welcome Back, {currentUser?.name}</h1>
                        <p>Here is your student management overview.</p>
                    </div>
                </div>

                {/* Cards */}
                <div className="card-container">
                    <div className="dashboard-card">
                        <div>
                            <p>Total Students</p>
                            <h2>{totalStudents}</h2>
                        </div>
                        <div className="card-icon student-icon">
                            <FaUserGraduate/>
                        </div>
                    </div>

                    <div className="dashboard-card">
                        <div>
                            <p>Active Students</p>
                            <h2>{activeStudents}</h2>
                        </div>
                        <div className="card-icon active-icon">
                            <FaUserCheck/>
                        </div>
                    </div>

                    <div className="dashboard-card">
                        <div>
                            <p>Blocked Students</p>
                            <h2>{blockedStudents}</h2>
                        </div>
                        <div className="card-icon blocked-icon">
                            <FaUserSlash/>
                        </div>
                    </div>

                    <div className="dashboard-card">
                        <div>
                            <p>Total Teachers</p>
                            <h2>{totalTeachers}</h2>
                        </div>
                        <div className="card-icon teacher-icon">
                            <FaChalkboardTeacher/>
                        </div>
                    </div>

                    <div className="dashboard-card">
                        <div>
                            <p>Total Courses</p>
                            <h2>{totalCourses}</h2>
                        </div>
                        <div className="card-icon course-icon">
                            <FaBook/>
                        </div>
                    </div>
                </div>

                {/* Analytics Section */}
                <div className="analytics-container">
                    {/* Students by Course */}
                    <div className="analytics-box">
                        <h2>Students By Course</h2>
                        {
                            Object.entries(courseData).map(
                                ([course, count]) => (
                                    <div key={course} className="analytics-item">
                                        <div className="analytics-label">
                                            <span>{course}</span>
                                            <span>{count}</span>
                                        </div>
                                        <div className="progress-bar-bg">
                                            <div className="progress-bar-fill" style={{width: `${(count / totalStudents) * 100}%`}}></div>
                                        </div>
                                    </div>
                                )
                            )
                        }
                    </div>

                    {/* Students By Year */}
                    <div className="analytics-box">
                        <h2>Students By Year</h2>
                        {
                            Object.entries(yearData).map(
                                ([year, count]) => (
                                    <div key={year} className="analytics-item">
                                        <div className="analytics-label">
                                            <span>Year {year}</span>
                                            <span>{count}</span>
                                        </div>
                                        <div className="progress-bar-bg">
                                            <div className="progress-bar-fill" style={{width: `${(count / totalStudents) * 100}%`}}></div>
                                        </div>
                                    </div>
                                )
                            )
                        }
                    </div>

                    {/* Active vs Blocked */}
                    <div className="analytics-box">
                        <h2>Students Status</h2>

                        {/* Active */}
                        <div className="analytics-item">
                            <div className="analytics-label">
                                <span>Active</span>
                                <span>{activeStudents}</span>
                            </div>
                            <div className="progress-bar-bg">
                                <div className="progress-bar-fill active-fill" style={{width: `${activePercentage}%`}}></div>
                            </div>
                        </div>

                        {/* Blocked */}
                        <div className="analytics-item">
                            <div className="analytics-label">
                                <span>Blocked</span>
                                <span>{blockedStudents}</span>
                            </div>
                            <div className="progress-bar-bg">
                                <div className="progress-bar-fill active-fill" style={{width: `${blockedPercentage}%`}}></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Dashboard;