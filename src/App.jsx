import { Routes, Route, HashRouter } from "react-router-dom";
import "./App.css";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import MainPage from "./pages/MainPage";

function App() {
    return(
        <div>
            <HashRouter>
                <Routes>
                    <Route path="/" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="/main" element={<MainPage />} />
                </Routes>
            </HashRouter>
        </div>
    )
}

export default App;