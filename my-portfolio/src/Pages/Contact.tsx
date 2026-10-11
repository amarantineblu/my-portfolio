import { useEffect, useState } from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const Contact = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (location.pathname === "/contact") {
      document.title = "Contact | Marcus Lebanon Elioma";
    }

    const timeout = window.setTimeout(() => setLoading(false), 450);
    return () => window.clearTimeout(timeout);
  }, []);

  if (loading) {
    return (
      <div className="contact">
        <section className="hero">
          <h1 className="big-intro">
            <Skeleton width={280} />
          </h1>
          <div className="card">
            <Skeleton count={3} />
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="contact">
      <section className="hero">
        <h1 className="big-intro">Contact</h1>
        <i className="bi bi-telephone-inbound" aria-hidden="true"></i>
        <div className="card">
          <p>
            I’m a software developer and mechanical engineering graduate with
            experience building web and mobile applications, automating
            workflows, and creating practical engineering designs. My work
            combines React, Laravel, Flutter, and SolidWorks with a structured,
            detail-oriented approach to solving problems.
          </p>
          <p>
            I’m open to professional opportunities and collaborations. Please
            contact me by email or connect with me on GitHub.
          </p>
        </div>
        <div className="contact-links">
          <a
            href="mailto:lebmarcus5@gmail.com"
            aria-label="Email Marcus Lebanon Elioma"
          >
            <i className="bi bi-envelope" aria-hidden="true"></i>
            <span>lebmarcus5@gmail.com</span>
          </a>
          <a
            href="https://github.com/amarantineblu"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile for amarantineblu"
          >
            <i className="bi bi-github" aria-hidden="true"></i>
            <span>github.com/amarantineblu</span>
          </a>
          <a
            href="https://wa.me/2349076712438"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Marcus Lebanon Elioma"
          >
            <i className="bi bi-whatsapp" aria-hidden="true"></i>
            <span>+234 907 671 2438</span>
          </a>
          <a
            href="https://www.linkedin.com/in/lebanon-marcus-884b6524/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile for Marcus Lebanon Elioma"
          >
            <span className="linkedin-placeholder" aria-hidden="true">
              <i className="bi bi-linkedin"></i>
              <span>LinkedIn</span>
            </span>
          </a>
        </div>
      </section>
    </div>
  );
};

export default Contact;
