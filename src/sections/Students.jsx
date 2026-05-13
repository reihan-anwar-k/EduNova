import "./Students.css";
import { useState, useEffect } from "react";

function Students() {

    // States
    const [students, setStudents] = useState([]);
    const [searchItem, setSearchItem] = useState("");
    const [yearFilter, setYearFilter] = useState("");
    const [courseFilter, setCourseFilter] = useState("");
    const [statusFilter, setStatusFilter] = useState("");
    const [sortOrder, setSortOrder] = useState("default");

    // Pagination
    const [currentPage, setCurrentPage] = useState(1);
    const studentsPerPage = 5;

    // Modal States
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editStudent, setEditStudent] = useState(null);

    // Form data for Modal
    const [formData, setFormData] = useState({
        name: "",
        year: "",
        course: "",
        email: "",
        status: "active"
    });

    // Fetch Students
    useEffect(() => {
        const fetchStudents = async () => {
            try{
                const response = await fetch("http://localhost:3000/students");
                const data = await response.json();
                const sortedData = [...data].sort((a, b) => a.id - b.id);
                setStudents(sortedData);
            }catch(error){
                console.log("Error fetching students");
            }
        };
        fetchStudents();
    }, []);

    //Filter Logic
    const filteredStudents = students.filter((student) => {

        const matchesSearch = (student.name || "")
        .toLowerCase()
        .includes(searchItem.toLowerCase());

        const matchesYear = yearFilter === "" || String(student.year) === yearFilter;

        const matchesCourse = courseFilter === "" || student.course === courseFilter;

        const matchesStatus = statusFilter === "" || student.status === statusFilter;

        return(
            matchesSearch && matchesYear && matchesCourse && matchesStatus
        );
    });

    // Sorting Logic
    const sortedStudents = [...filteredStudents].sort((a, b) => {

        // Default Order -> ID
        if(sortOrder === "default"){
            return a.id - b.id;
        }

        // Ascending A - Z
        if(sortOrder === "asc"){
            return a.name
            .toLowerCase()
            .localeCompare(b.name.toLowerCase());
        }

        // Descending Z - A
        if(sortOrder === "desc"){
            return b.name
            .toLowerCase()
            .localeCompare(a.name.toLowerCase());
        }
        return 0;
    });

    // Pagination Logic
    const totalPages = Math.ceil(sortedStudents.length / studentsPerPage);
    const startIndex = (currentPage - 1) * studentsPerPage;
    const currentStudents = sortedStudents.slice(startIndex, startIndex + studentsPerPage);

    // Unique Filter Values
    const uniqueYears = [...new Set(students.map(student => student.year))];
    const uniqueCourses = [...new Set(students.map(student => student.course))];

    // Handle Input Change
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Open Add Modal
    const openAddModal = () => {
        setEditStudent(null);
        setFormData({
            name: "",
            year: "",
            course: "",
            email: "",
            status: "active"
        });
        setIsModalOpen(true);
    };

    // Open Edit Modal
    const openEditModal = (student) => {
        setEditStudent(student);
        setFormData(student);
        setIsModalOpen(true);
    };

    // Add / Update Student
    const handleSubmit = async () => {

        // Confirmation
        const confirmAction = window.confirm(
            editStudent ? "Do you want to update this student?" : "Do you want to add this student?"
        );
        if(!confirmAction) return;

        // Update Student
        if(editStudent){
            const updatedResponse = await fetch(`http://localhost:3000/students/${editStudent.id}`,
                {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(formData)
                }
            );

            const updatedData = await updatedResponse.json();
            setStudents(students.map(student => student.id === editStudent.id ? updatedData : student));
        }else{

            // Add Student
            const newStudent = {
                ...formData,
                id: Date.now()
            };

            await fetch("http://localhost:3000/students", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newStudent)
            });
            setStudents([...students, newStudent]);
        }

        // Close Modal
        setIsModalOpen(false);
        setEditStudent(null);
    };

    // Delete Student
    const deleteStudent = async (id) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this student?");
        if(!confirmDelete) return;
        await fetch(`http://localhost:3000/students/${id}`, {
            method: "DELETE"
        });
        setStudents(students.filter(student => student.id !== id));
    };

    // Sort Button Function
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
            <div className="students-page">
                
                {/* Page Header */}
                <div className="students-header">
                    <div>
                        <h1>Students</h1>
                        <p>Manage all students here.</p>
                    </div>
                    <button className="add-student-btn" onClick={openAddModal}>+ Add Student</button>
                </div>

                {/* Filter Section */}
                <div className="students-filter">

                    {/* Search */}
                    <input type="text" placeholder="Search Students" value={searchItem} onChange={(e) => {
                        setSearchItem(e.target.value);
                        setCurrentPage(1);
                        }}/>

                    {/* Year Filter */}
                    <select value={yearFilter} onChange={(e) => { setYearFilter(e.target.value);
                    setCurrentPage(1);
                    }}>
                        <option value="">All Years</option>
                        {uniqueYears.map(year => (
                                <option key={year} value={year}>Year {year}</option>
                        ))}
                    </select>

                    {/* Course Filter */}
                    <select value={courseFilter} onChange={(e) => {
                        setCourseFilter(e.target.value);
                        setCurrentPage(1);
                    }}>
                        <option value="">All Courses</option>
                        {uniqueCourses.map(course => (
                                <option key={course} value={course}>{course}</option>
                        ))}
                    </select>

                    {/* Status Filter */}
                    <select value={statusFilter} onChange={(e) =>{
                        setStatusFilter(e.target.value);
                        setCurrentPage(1);
                    }}>
                        <option value="">All Status</option>
                        <option value="active">Active</option>
                        <option value="blocked">Blocked</option>
                    </select>
                </div>

                {/* Table */}
                <div className="students-table-container">
                    <div className="students-table">

                        {/* Table Heading */}
                        <div className="students-table-heading">

                            {/* Student Heading + Sort */}
                            <div className="student-heading">
                                <h3>Student</h3>
                                <button className="sort-btn" onClick={handleSort}>
                                    {
                                        sortOrder === "default" ? "↕" : sortOrder === "asc" ? "↑" : "↓"
                                    }
                                </button>
                            </div>
                            <h3>Year</h3>
                            <h3>Subject</h3>
                            <h3>Email</h3>
                            <h3>Status</h3>
                            <h3>Actions</h3>
                        </div>

                        {/* Table Rows */}
                        {currentStudents.map((student) => (
                            <div className="students-table-row" key={student.id}>

                                {/* Student Info */}
                                <div className="student-info">
                                    <div className="student-avatar">
                                        {(student.name || "")
                                        .split(" ")
                                        .map(word => word[0])
                                        .join("")
                                        .toUpperCase()}
                                    </div>
                                    <p>{student.name}</p>
                                </div>

                                {/* Year */}
                                <p>Year {student.year}</p>

                                {/* Course */}
                                <p>{student.course}</p>

                                {/* Email */}
                                <p>{student.email}</p>

                                {/* Status */}
                                <span className={`status ${student.status}`}>{student.status}</span>

                                {/* Action Buttons */}
                                <div className="action-buttons">

                                    <button className="edit-btn" onClick={() => openEditModal(student)}>Edit</button>

                                    <button className="delete-btn" onClick={() => deleteStudent(student.id)}>Delete</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Pagination */}
                {filteredStudents.length > studentsPerPage && (
                    <div className="pagination">
                        {/* Left Side */}
                        <p>Page {currentPage}{" "} of {" "}{totalPages || 1}</p>

                        {/* Right Side */}
                        <div className="pagination-buttons">
                            <button disabled={currentPage === 1} onClick={() => setCurrentPage(prev => prev - 1)}>Previous</button>

                            <button disabled={currentPage === totalPages || totalPages === 0} onClick={() => setCurrentPage(prev => prev + 1)}>Next</button>
                        </div>
                    </div>
                )}

                {/* MODAL Placeholder */}
                {isModalOpen && (
                    <div className="modal-overlay">
                        <div className="modal">

                            <h2>{editStudent ? "Edit Student" : "Add Student"}</h2>

                            {/* Name */}
                            <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} />

                            {/* Year */}
                            <input type="number" name="year" placeholder="Year" value={formData.year} onChange={handleChange} />

                            {/* Course */}
                            <input type="text" name="course" placeholder="Course" value={formData.course} onChange={handleChange} />

                            {/* Email */}
                            <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} />

                            {/* Status */}
                            <select name="status" value={formData.status} onChange={handleChange}>
                                <option value="active">Active</option>
                                <option value="blocked">Blocked</option>
                            </select>

                            {/* Modal Buttons */}
                            <div className="modal-actions">

                                {/* Save */}
                                <button className="save-btn" onClick={handleSubmit}>{editStudent ? "Update" : "Add"}</button>

                                {/* Cancel */}
                                <button className="cancel-btn" onClick={() => setIsModalOpen(false)}>Cancel</button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </>
    )
}

export default Students;