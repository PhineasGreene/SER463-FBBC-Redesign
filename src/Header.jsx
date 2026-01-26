import {Link} from "react-router-dom";
import "./Header.css";

function Header() {
    return (
        <>
            <div className="title-container">
                <h1 className="title-text">Fat Bastard Barbell Company</h1>
            </div>
            <div className="navbar-container">
                <Link className="navbar-link" to="/about">about</Link>
                <Link className="navbar-link" to="/products">products</Link>
            </div>
        </>
    )
}

export default Header