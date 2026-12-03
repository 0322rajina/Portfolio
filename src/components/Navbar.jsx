import { FaGithub, FaLinkedin } from "react-icons/fa";
import "./Navbar.css";

function Navbar(){
    return(
        <nav className="navbar">
            <div className="nav-container">
                <a href="#home" className="logo"><span>Rajina</span></a>
                <div className="nav-links">
                    <a href="#home">Home</a>
                    <a href="#about">About</a>
                    <a href="#skills">Skills</a>
                    <a href="#projects">Projects</a>
                    <a href="#education">Education & Certificates</a>
                    <a href="#contact">Contact</a>
                </div>
                <div className="nav-socials">
                    <a href="https://github.com/0322rajina" target="_blank" rel="noopener noreferrer"><FaGithub size={19} /></a>
                    <a href="https://www.linkedin.com/in/rajina-gurung-70363632b/" target="_blank" rel="noopener noreferrer"><FaLinkedin size={19} /></a>
                </div>
            </div>
        </nav>
    )
}
export default Navbar;