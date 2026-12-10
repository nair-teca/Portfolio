import Image from "next/image";

import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function Hero(){
    return(
        //section representa uma secção da página
        <section className="hero" id="home">
            <div className="hero-content">

                <h1>&#60;Hi, I´m <span>Nair! &#8725;&#62;</span></h1>
                <h3>Computer Science Graduate</h3>
                <p className="hero-description">
                I'm a Computer Science graduate with an interest in software development, cloud computing and emerging technologies.
                I'm always looking to learn, grow and turn ideas into meaningful
                digital experiences.
                </p>

                <div className="hero-socials">
                    <a href="" target="_blank"><FaGithub /></a>
                    <a href="" target="_blank"><FaLinkedin /></a>
                    <a href="" target="_blank"><MdEmail /></a>
                </div>

                <div className="hero-buttons">
                    <a href="" className="btn-cv">See my CV</a>
                </div>

                <div className="hero-image">
                    <Image
                        src="/images/developer.png"
                        alt="Developer working on the computer ilustration"
                        width={500}
                        height={450}
                        preload
                    />
                </div>

            </div>
            
        </section>
    );
}