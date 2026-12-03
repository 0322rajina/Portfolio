// 
import { ArrowUpRight, Download } from "lucide-react";
import profile from "../assets/Rajina.jpeg";
import "./Hero.css";

function Hero(){
    return(
        <section className="hero" id="home">
            <div className="hero-container">

                <div className="hero-text">
                    <p className="hero-intro">
                        <span></span> Available for Internship Opportunities
                    </p>
                    <h1>Hi, I'm <span>Rajina Gurung.</span>
                    <br />
                    Frontend Developer</h1>

                    <p className="hero-description">
                        I build responsive, user-friendly and visually appealing web experiences using modern frontend technologies. Passionate about learning, creating and solving problems.
                    </p>
                    <div className="hero-buttons">
                        <a href="#projects" className="primary-btn">View My Works <ArrowUpRight size={18} /></a>
                        <a href="/Rajina_Gurung_Resume.pdf" download className="secondary-btn">Download CV <Download size={18} /></a>
                    </div>

                    <p className="hero-location">
                        Based in Kathmandu, Nepal
                    </p>
                </div>

                <div className="hero-image">
                    <img src={profile} alt="Rajina Gurung" />
                </div>

            </div>
        </section>
    )
}

export default Hero;