import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import Logo from "../components/Logo.svg";
import { FaEye, FaEyeSlash } from "react-icons/fa";

function LoginPage() {

    // Form and Error State
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate();

    // Handle Login
    const handleLogin = async (e) => {

        // Prevent page refresh on Enter
        e.preventDefault();
        // Empty field Validation
        if(email === "" || password === ""){
            setError("Please fill in all the fields");
            return;
        }
        try{
            // Fetch Users
            const response = await fetch("http://localhost:3000/users");
            const users = await response.json();
            // Check matching user
            const matchedUser = users.find(
                (user) => user.email === email && user.password === password
            );
            if(matchedUser){
                setError("");
                // Store logged-in user
                localStorage.setItem(
                    "user",
                    JSON.stringify(matchedUser)
                );
                navigate("/main");
                
            }else{
                setError("Invalid email or password");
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
                    <h3>Sign In</h3>
                    <form onSubmit={handleLogin}>
                        <label htmlFor="email"  className="sign-in-label">Email</label>
                        <input id="email" type="email" placeholder="example@school.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                        <label htmlFor="password"  className="sign-in-label">Password</label>
                        <div className="password-container">
                            <input id="password" type={showPassword ? "text" : "password"} placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} />
                            <span className="eye-icon" onClick={() => setShowPassword(!showPassword)}>{showPassword ? <FaEyeSlash/> : <FaEye />}</span>
                        </div>
                        {
                            error && (
                                <p style={{color: "red", fontSize: 20}}>{error}</p>
                            )
                        }
                        <button type="submit" id="sign-in-btn">Sign In</button>
                    </form>
                    <p>Don't have an account?{" "}<Link to="/register">Register</Link></p>
                </div>
            </div>
        </>
    )
}

export default LoginPage;