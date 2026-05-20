import { FaEnvelope, FaXmark } from "react-icons/fa6";
import emailjs from "@emailjs/browser";
const ContactBox = ({ email, onClose }) => {
 

    const sendEmail =()=>{

      const template = {
        from_name:"Portfolio Visitor",
        reply_to:email,
        message:"Hello A Htin Ka Ya, I visited your portfolio and would like to connect with you."

      }
      emailjs.send(
          "service_dt1koch",
          "template_pxky1to",
          template,
          "UIyvoL_a2dB3PlfZZ"

      )
         .then(() => {
      alert("Message sent successfully!");
    })
    .catch((error) => {
      console.log(error);
      alert("Failed to send message. Please try again.");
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

        <a className="email-link" href={`mailto:${email}`}>
          {email}
        </a>

        <a className="send-email-btn" onClick={sendEmail}>
          Send Email
        </a>
      </div>
    </div>
  );
};

export default ContactBox;
