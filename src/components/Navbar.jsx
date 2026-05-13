import "./Navbar.css";

function Navbar({ title, subtitle, isCollapsed, setIsCollapsed }) {
    return(
        <>
            <div className="navbar">
                <div className="navbar-button">
                    <button onClick={() => setIsCollapsed(!isCollapsed)} className="navbar-btn">{isCollapsed ? ">" : "<"}</button>
                </div>
                <div className="navbar-title">
                    <h1>{title}</h1>
                    <p>{subtitle}</p>
                </div>
            </div>
        </>
    )
}

export default Navbar;