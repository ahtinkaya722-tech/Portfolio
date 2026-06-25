import { FaEnvelope, FaXmark } from "react-icons/fa6";
import emailjs from "@emailjs/browser";
import { useRef } from "react";
import Swal from "sweetalert2";
const ContactBox = ({ email, onClose }) => {
 
const form = useRef();

    const sendEmail =(e)=>{
       e.preventDefault();
  
      emailjs.sendForm(
          "service_dt1koch",
          "template_pxky1to",
          form.current,
          "UIyvoL_a2dB3PlfZZ"

      )
         .then(() => {
         Swal.fire({
      icon: "success",
      title: "Sent Successfully!",
      text: "Your message has been delivered.",
      confirmButtonColor: "#4f46e5"
    });

    form.current.reset();
    })
    .catch((error) => {
      console.log(error);
        Swal.fire({
      icon: "error",
      title: "Failed to Send",
      text: "Please try again later.",
      confirmButtonColor: "#e53935"
    });
    });
    }

  return (
    <div className="contact-overlay" onClick={onClose}>
      <div className="contact-box" onClick={(event) => event.stopPropagation()}>
        <button className="contact-close" type="button" onClick={onClose} aria-label="Close contact box">
          <FaXmark />
        </button>

        <div className="contact-icon">
          <FaEnvelope />
        </div>

        <h3>Let's Connect</h3>
        <p>Send me an email for freelance projects, frontend work, or content collaborations.</p>

   <div className="box">
     
     <form action="" ref={form} onSubmit={sendEmail}>
       <input type="text" name="name" placeholder="Your Name..." required/>
       <input type="email" name="email" placeholder="Your Email..." required/>
         <textarea
           name="message"
           placeholder="Write your message..."
           rows="6"
           required
         />
    <a className="email-link" href={`mailto:${email}`}>
  {email}
</a>
     
           <br />
             <button className="send-email-btn" type="submit" >
            Send Email
          </button>
     </form>
   </div>

  
      </div>
    </div>
  );
};

export default ContactBox;
