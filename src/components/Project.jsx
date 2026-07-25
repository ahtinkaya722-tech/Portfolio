import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCreative, Navigation, Pagination, Autoplay } from "swiper/modules";

// Swiper core & module styles
import 'swiper/css';
import 'swiper/css/effect-creative';
import 'swiper/css/navigation';
import 'swiper/css/pagination';


import "../css/project-1.css";
// React Icons
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

// Import local screenshot assets directly so Vite/Webpack bundles them correctly
import img1 from "../assets/Project_Img/Screenshot (480).png";
import img2 from "../assets/Project_Img/Screenshot (481).png";
import img3 from "../assets/Project_Img/Screenshot (482).png";
import img4 from "../assets/Project_Img/Screenshot (483).png";
import img5 from "../assets/Project_Img/Screenshot (484).png";
import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Zoom from "yet-another-react-lightbox/plugins/zoom";

const Project = () => {
    const [open,setOpen]=useState(false);
    const [index,setIndex]=useState(0);
  const projectDetails = {
    name: "Manga App",
    subtitle: "Interactive Manga Reading Platform",
    description:
      "A modern manga web application built with React that allows users to explore, search, and read manga. Integrated with the MangaDex API to provide dynamic manga data, chapter browsing, and a smooth reading experience with a responsive interface.",
    images: [img1, img2, img3, img4, img5],
    techStack: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "React Router",
      "MangaDex API",
    ],
    liveDemo: "https://ahtinkaya722-tech.github.io/ManHwa_App/",
    github: "https://github.com/ahtinkaya722-tech/Edvantage_Japanese_Language_School.git",
  };

  return (
    <div className="animate-block-appear project-section flex items-center justify-center min-h-screen w-full  text-white">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center bg-slate-800/60 p-6 md:p-10 rounded-2xl border border-slate-700/60 backdrop-blur-md shadow-2xl animate-fade-in-left">
        
        {/* --- LEFT COLUMN: Image Swiper --- */}
        <div className=" w-full h-64 sm:h-80 md:h-96 rounded-xl overflow-hidden shadow-xl border border-slate-700 relative">
          <Swiper
            grabCursor={true}
            effect={'creative'}
            creativeEffect={{
              prev: {
                shadow: true,
                translate: [0, 0, -400],
              },
              next: {
                translate: ['100%', 0, 0],
              },
            }}
            navigation={true}
            pagination={{ clickable: true }}
             autoplay={open?false:{ delay: 4000, disableOnInteraction: false }}
            modules={[EffectCreative, Navigation, Pagination, Autoplay]}
            className="w-full h-full mySwiper"
          >
            {projectDetails.images.map((img, idx) => (
              <SwiperSlide key={idx} className="w-full h-full bg-slate-950 flex items-center justify-center">
                <img
                  src={img}
                  loading="lazy"
                  onClick={()=>{
                      setOpen(true);
                      setIndex(index);
                  }}
                  alt={`${projectDetails.name} preview ${idx + 1}`}
                  className="w-full h-full object-cover cursor-zoom-in"
                />
                
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

       
        <div className="project-info flex flex-col justify-center space-y-5">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
              {projectDetails.subtitle}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mt-1">
              {projectDetails.name}
            </h2>
          </div>

          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            {projectDetails.description}
          </p>

          {/* Tech Stack Chips */}
          <div className="flex flex-wrap gap-2 pt-2">
            {projectDetails.techStack.map((tech, index) => (
              <span
                key={index}
                className="text-xs font-semibold px-3 py-1 bg-slate-700/80 text-amber-300 rounded-md border border-slate-600/80 shadow-sm"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-4 pt-4">
            <a
              href={projectDetails.liveDemo}
              target="_blank"
              rel="noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-5 bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold rounded-lg text-sm transition-all shadow-md hover:shadow-amber-400/20"
            >
              Live Demo <FaExternalLinkAlt className="text-xs" />
            </a>
            <a
              href={projectDetails.github}
              target="_blank"
              rel="noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-5 bg-slate-700 hover:bg-slate-600 text-slate-100 font-semibold rounded-lg text-sm border border-slate-600 transition-all"
            >
              GitHub <FaGithub className="text-base" />
            </a>
          </div>

        </div>

      </div>
        <Lightbox
    open={open}
    close={()=>{setOpen(false)}}
     index={index}
    slides={projectDetails.images
      .map((img)=>
    ({src:img})
    )}
    plugins={[Zoom]}
    />
    </div>
  );
};

export default Project;