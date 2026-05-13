import { Link } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Logo from "../components/Logo.svg";
import { FaEye, FaEyeSlash } from "react-icons/fa";

function RegisterPage() {

    // Form, Error and Role State
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("teacher");
    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate();

    // Handle Register
    const handleRegister = async (e) => {

        // Prevent page refresh on Enter
        e.preventDefault();
        // Empty field Validation
        if(name === "" || email === "" || password === ""){
            setError("Please fill in all the fields");
            return;
        }
        // Email Validation
        if(!email.includes("@")){
            setError("Please enter a valid email");
            return;
        }
        // Password Validation
        if(password.length < 8){
            setError("Password must be at least 8 characters");
            return;
        }

        const newUser = { name, email, password, role };
        try{
            const response = await fetch("http://localhost:3000/users", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(newUser)
            });

            // Success
            if(response.ok){
                setError("");
                // Store logged in user
                localStorage.setItem("user", JSON.stringify(newUser));
                setName("");
                setEmail("");
                setPassword("");
                setRole("teacher");
                navigate("/main");
            }else{
                setError("Failed to create account");
            }
        }catch(error){
            setError("Server Error");
        }
    };
    return(
        <>
            <div className="login-page-container">
                <div className="login-page-title">
                    <img src={Logo} alt="EduNova Logo" className="auth-logo" />
                    <h1>EduNova</h1>
                    <p>Student Management System</p>
                </div>
                <div className="login-page-sign-in">
                    <h3>Create Account</h3>
                    <form onSubmit={handleRegister}>
                        <label htmlFor="name" className="sign-in-label">FULL NAME</label>
                        <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} />
                        <label htmlFor="email"  className="sign-in-label">EMAIL</label>
                        <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                        <label htmlFor="password"  className="sign-in-label">PASSWORD</label>
                        <div className="password-container">
                            <input id="password" type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} />
                            <button type="button" className="eye-btn" onClick={() => setShowPassword(!showPassword)}>{showPassword ? <FaEyeSlash /> : <FaEye />}</button>
                        </div>
                        <label className="sign-in-label">ROLE</label>
                        <div className="role-container">
                            <button type="button" onClick={() => setRole("teacher")} className={role === "teacher" ? "role-btn active" : "role-btn"}>Teacher</button>
                            <button type="button" onClick={() => setRole("admin")} className={role === "admin" ? "role-btn active" : "role-btn"}>Admin</button>
                        </div>
                        {
                            error && (
                                <p style={{color: "red", fontSize: 20}}>{error}</p>
                            )
                        }
                        <button type="submit" id="sign-in-btn">Create Account</button>
                    </form>
                    <p>Already have an account?{" "}<Link to="/">Login</Link></p>
                </div>
            </div>
        </>
    )
}

export default RegisterPage;