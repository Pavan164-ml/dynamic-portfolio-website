import { MdArrowOutward, MdCopyright } from "react-icons/md";
import { TbNotes } from "react-icons/tb";
import SocialIcons from "./SocialIcons";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href="mailto:pavanram2000@gmail.com" data-cursor="disable">
                pavanram2000@gmail.com
              </a>
            </p>
            <h4>WhatsApp</h4>
            <a
              className="contact-whatsapp"
              href="https://wa.me/919035526622"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
            >
              Message me <MdArrowOutward />
            </a>
            <h4>Location</h4>
            <p>
              <span style={{ color: "#adacac" }}>Bengaluru, India</span>
            </p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/Pavan164-ml/"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Github <MdArrowOutward />
            </a>
            <a
              href="https://www.linkedin.com/in/pavan-kumar-206088189/"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Linkedin <MdArrowOutward />
            </a>
            <a
              href="https://www.instagram.com/pk_164/"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Instagram <MdArrowOutward />
            </a>
            <a
              href="https://x.com/pavanram2000"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              X <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Original work by{" "}
              <a
                href="https://github.com/MoncyDev"
                target="_blank"
                rel="noopener noreferrer"
              >
                Moncy Yohannan
              </a>
              <br /> Customized by <span>Pavan Kumar</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
        <div className="contact-footer">
          <SocialIcons />
          <a
            className="contact-resume"
            href={`${import.meta.env.BASE_URL}Pavan_Kumar_Resume.pdf`}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="disable"
          >
            Resume <TbNotes />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Contact;
