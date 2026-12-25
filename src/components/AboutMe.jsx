
import "../css/section1.css"
import profileImage from "../img/Me.jpg"
import cvFile from "../assets/A_Htin_Ka_Ya_CV.pdf"
import { useState } from "react";
import ContactBox from "./ContactBox";
import { FaFacebookF, FaInstagram, FaLinkedin, FaTiktok } from "react-icons/fa6";
import { FaReact, FaNodeJs, FaJava, FaJs, FaVideo, FaFilm, FaIcons,FaImage,FaMagic } from "react-icons/fa";

import { SiSpring, SiMysql } from "react-icons/si";

const AboutMe = () => {
  const [showContactBox, setShowContactBox] = useState(false);
  const emailAddress = "ahtinkaya722@gmail.com";

  return (

    <>

      <div className="grid-container w-full h-full">
       
        <div className="grid_item profile_card animate-fade-in">
         
           <img
  src={profileImage}
  alt="profile"
  className="w-full h-full object-cover object-center"
/>

        </div>

        <div className="grid_item info_card animate-fade-in-left">
          <h1 className="">Hello, I'm A Htin Ka Ya</h1>

          <h2>Frontend Developer & Content Creator</h2>

          <p>
            I create modern websites and interactive web applications
            using React, JavaScript, and modern UI technologies.
            I enjoy building responsive designs, smooth user experiences,
            and creative digital projects.
          </p>

          <p>
            Currently focused on frontend development, UI/UX design,
            and improving my full-stack development skills.
          </p>

          <a href={cvFile} target="_blank" rel="noreferrer" className="cv-link" >Download CV</a>
        </div>

        {/* link card */}

        <div className="grid_item links_card animate-fade-in-left">
          <h3 className="text-black font-black">Social Platform</h3>
          <div className="links-icons">
            <a href="https://www.linkedin.com/in/ahtinkaya-ahtinkaya-7080b7410/" target="_blank">
              <FaLinkedin />
            </a>
            <a href="https://www.facebook.com/ahtin.kaya.188518" target="_blank">
              <FaFacebookF />
            </a>
            <a href="https://www.instagram.com/jazz_harris_12/" target="_blank">
              <FaInstagram />
            </a>
            <a href="https://www.tiktok.com/@jazz_harris0" target="_blank">
              <FaTiktok />
            </a>




          </div>

        </div>

        <div className="grid_item skills_card animate-fade-in">
          <h3>Skills</h3>
          <ul className="skills">
            <li><FaReact /> React</li>
            <li><FaNodeJs /> Node.js</li>
            <li><SiSpring /> Spring</li>
            <li><SiMysql /> MySQL</li>
            <li><FaJava /> Java</li>
            <li><FaJs /> JavaScript</li>
          </ul>
        </div>
        <div className="grid_item other_skills_card animate-fade-in">
          <h3>Media Skills</h3>
          <ul className="other_skills">
            <li className="media-skill"><FaFilm /> DaVinci Resolve</li>
            <li className="media-skill"><FaFilm /> After Effect</li>

            <li className="media-skill"><FaVideo /> Camera Settings</li>
                 <li className="media-skill"><FaImage /> Photoshop</li>
          </ul>
        </div>
        <div className="grid_item status_card animate-fade-in-left">
          <div className="status-indicator">

            <span className="pulse-dot"></span>
            <span className="status-text">Available Now</span>

          </div>
          <p>For freelance projects & full-time roles</p>
          <button className="btn" type="button" onClick={() => setShowContactBox(true)}>
            Contact Me
          </button>
        </div>

      </div>

      {showContactBox && (
        <ContactBox email={emailAddress} onClose={() => setShowContactBox(false)} />
      )}
    </>
  )
}

export default AboutMe
