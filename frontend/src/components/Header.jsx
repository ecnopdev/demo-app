import './Header.css'

function Header() {
    return (
        <header className="header">
            <div className="header-container">
                <div className="logo">
                    <h1>🚗 Uber Lite</h1>
                </div>
                <nav className="nav">
                    <a href="#" className="nav-link">Ride</a>
                    <a href="#" className="nav-link">Drive</a>
                    <a href="#" className="nav-link">Help</a>
                </nav>
            </div>
        </header>
    )
}

export default Header
