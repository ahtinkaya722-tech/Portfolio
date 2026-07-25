import React from 'react'
import 'swiper/css';
import 'swiper/css/effect-creative';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCreative, Navigation, Pagination, Autoplay } from "swiper/modules";
import "../css/project-1.css";
import img1 from "../assets/Project_Img/Restaurant/Screenshot (495).png";
import img2 from "../assets/Project_Img/Restaurant/Screenshot (496).png";
import img3 from "../assets/Project_Img/Restaurant/Screenshot (497).png";
import img4 from "../assets/Project_Img/Restaurant/Screenshot (498).png";
import img5 from "../assets/Project_Img/Restaurant/Screenshot (499).png";
import img6 from "../assets/Project_Img/Restaurant/Screenshot (500).png";
import img7 from "../assets/Project_Img/Restaurant/Screenshot (501).png";
import img8 from "../assets/Project_Img/Restaurant/Screenshot (502).png";
import img9 from "../assets/Project_Img/Restaurant/Screenshot (503).png";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Zoom from "yet-another-react-lightbox/plugins/zoom";


const Project_1 = () => {
  const [open,setOpen]=useState(false);
  const [index,setIndex]=useState(0);

    const projectDetails = {
        name:"Lumina",
        subtitle:"Luxury Fine Dining & Interactive Digital Menu  Platform",
        description:
    "An elegant, high-end web application crafted for an elite dining experience. Features interactive menu categorizations, smooth visual transitions, real-time table reservation systems, guest profile management, and a custom gold-accented luxury UI design system.",
        img: [
            img1,
            img2,
            img3,
            img4,
            img5,
            img6,
            img7,
            img8,
            img9
            ],
        techStack:["HTML5",
    "CSS3 (Custom Animations & Grid)",
    "JavaScript (ES6+)",
    "Responsive Web Design",
    "DOM Manipulation","Spring Boot","Spring Security"],      
        Livedemo:"Unavalibal Right Now",        
        github:"Unavalibal Right Now",
    }

  return (
    <div className='project-section flex items-center justify-center min-h-screen w-full  text-white'>
      <div className='w-full max-w-6xl bg-slate-800/60  p-6 lg:p-10 shadow-2xl backdrop-blur-md gap-6 lg:gap-12 items-center  grid grid-cols-1 lg:grid-cols-2  rounded-2xl animate-block-appear '>
        <div  className='w-full h-64 sm:h-80 md:h-96 rounded-xl overflow-hidden shadow-xl border border-slate-700 relative '>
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
                { projectDetails.img.map((img,index)=>(

                     <SwiperSlide  key={index} className=" bg-slate-950 flex items-center justify-center">
                          <img src={img}
                           loading="lazy"
                            onClick={()=>{
                              setIndex(index);
                              setOpen(true);


                            }}
                          className="w-full h-full object-contain cursor-zoom-in"/>
                    </SwiperSlide>
                    
                )
                )

                
                }
          </Swiper>

        </div>
                <div className='flex  flex-col justify-center ' >
                <span className='text-xs font-bold text-amber-400 uppercase tracking-widest'>{projectDetails.subtitle}</span>
                <h2 className='font-bold text-3xl lg:text-4xl mt-2 mb-2'>{projectDetails.name}</h2>
                <p className='text-sm md:text-base leading-relaxed text-slate-300'>{projectDetails.description}</p>
             
                {/* tech */}
                <div className='flex flex-wrap gap-2 pt-2'>
                  {projectDetails.techStack.map((tech,index)=>

                  ( <span className='font-medium text-xs bg-slate-600 text-amber-300 rounded-md border border-slate-600 px-3 py-1' key={index}>{tech}</span>)
                  )}
             
                  
                  </div>
               
             
                  {/* buttons */}
               
                <div className='flex items-center gap-4 pt-4'>
                  <a href={projectDetails.Livedemo}  className='flex-1 inline-flex justify-center text-center gap-2 py-2.5 bg-amber-400 text-slate-800 transition-all shadow-md  hover:shadow-amber-400/20  rounded-lg  text-sm font-bold'>Demo <FaExternalLinkAlt className='text-base'/> </a>
                  
                  <a href={projectDetails.github} className='flex-1 inline-flex justify-center text-center gap-2 py-2.5 bg-slate-700 rounded-lg text-sm font-semibold shadow-md  hover:shadow-slate-900 transition-all'>Github<FaGithub className="text-base" /></a></div>


              </div>

            
      </div>
     <Lightbox
    open={open}
    close={()=>{setOpen(false)}}
     index={index}
    slides={projectDetails.img.map((img)=>
    ({src:img})
    )}
    plugins={[Zoom]}
    />
    </div>
  )
}

export default Project_1
