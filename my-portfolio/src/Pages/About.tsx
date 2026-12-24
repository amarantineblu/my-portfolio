import React, { useEffect, useState } from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const About = () => {
  const [loading, setLoading] = useState(true);
  const isAboutPage = location.pathname === "/about";
  useEffect(() => {
    isAboutPage && (document.title = "About Page - Marcus Lebanon Elioma");
    // brief skeleton on mount for perceived performance
    const t = setTimeout(() => setLoading(false), 450);
    return () => clearTimeout(t);
  }, []);
  if (loading) {
    return (
      <div className="about">
        <section className="hero">
          <h1 className="big-intro">
            <Skeleton width={300} />
          </h1>
          <div className="card about-hero-card">
            <h2>
              <Skeleton width={160} />
            </h2>
            <Skeleton count={4} />
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="about">
      <section className="hero">
    <h1 className="big-intro">About Me</h1>
    <div className="card about-hero-card">
      <h2> CORE SKILLS </h2>
      <ul>
        <li> <strong>Engineering & Design: </strong> SolidWorks, AutoCAD, Mechanical Design, Thermodynamics</li>
        <li> <strong> Software & Web Development: </strong> PHP, Laravel, Livewire, Flutter/Dart, React.js, React
          Native, API Development, DataTables, PostgreSQL/MySQL</li>
        <li> <strong> Testing & Debugging: </strong> Unit testing, API testing, dependency management</li>
        <li><strong>Productivity Tools: </strong> Microsoft Office Suite (Word, Excel, PowerPoint)</li>
        <li><strong>Soft Skills: </strong> Problem solving, Team Collaboration, Communication, Analytical Thinking</li>
      </ul>
    </div>
    <i className="bi bi-arrow-down-right-square text-black"></i>
  </section>
  <section className="about-section">
    <div className="container">
      <img className="about-img" src='https://res.cloudinary.com/xqjwb1sa/image/upload/f_auto,q_auto/1000870665_ontdx6' alt=""  />
      <h3>
        Hello, I’m Marcus Lebanon Elioma—a developer and mechanical engineering
        graduate turning complex ideas into useful, well-crafted digital
        products.
      </h3>
    </div>
  </section>

  <section className="spotlight">

          <div className="experience-detail" style={{'paddingTop': "2rem"}}>


            <h2> Education </h2>
            <div className="col">
                <div className="row" >

                  <div className="col">
                    <i className="bi bi-mortarboard-fill text-black"></i>
          
                  </div>
                  <div className="col">
                    <h3 >Bachelor of Technology (B.Tech), Mechanical Engineering </h3>
                    <p> 2023 </p>
                  </div>
                  <div className="col">
                    <p> Rivers State University| Nkpolu Oroworukwo| Port Harcourt - Nigeria. </p>
                  </div>
                </div>
            </div>
          
          </div>
          

          <div className="experience-detail">
            <h2> Certifications | Training | Personal Development | Professional Bodies </h2>
            <div className="row credential-row">
              <div className="col credential-icon">
                <i className="bi bi-award-fill text-black" aria-hidden="true"></i>
              </div>
              <div className="col">
                <h3>Introduction to AI and LLMs</h3>
                <p>27 November 2026</p>
              </div>
              <div className="col credential-details">
                <p><strong>Issuer:</strong> Cyberiad Labs</p>
                <p><strong>Credential ID:</strong> CYB-QKF7AVYAT974</p>
                <p><strong>Course:</strong> 4 weeks · 16 sessions · 4 weekly quizzes passed</p>
                <a
                  className="credential-link"
                  href="https://cyberiadlabs.com/certificates/CYB-QKF7AVYAT974"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Verify credential <i className="bi bi-box-arrow-up-right" aria-hidden="true"></i>
                </a>
              </div>
            </div>

            <div className="row credential-row">
              <div className="col">
                <i className="bi bi-award" aria-hidden="true"></i>
              </div>
              <div className="col">
                <h3 >National Youth Service Corps (NYSC) </h3>
                <p> 2025 </p>
              </div>
              <div className="col">
                <ul>
                  <li> Community Secondary Grammer School - Ibiaku Itam, Itu LGA, Akwa Ibom Nigeria.</li>
                  <li> Community Secondary Grammer School - Ikot Akpabio, Etinan LGA, Akwa Ibom Nigeria.</li>
                  <li> Community Secondary Grammer School - Ikot Itina, Etinan LGA, Akwa Ibom Nigeria.</li>

                </ul>
              </div>
            </div>

            <div className="row credential-row">
              <div className="col">
                <i className="bi bi-boxes" aria-hidden="true"></i>
              </div>
              <div className="col">
                <h3 > SolidWorks® </h3>
                <p> 2022 - till date </p>
              </div>
              <div className="col">
                <ul>
                  <li> Self-directed projects</li>
                  <li> Academic Course work </li>
                </ul>
              </div>
            </div>

            <div className="row credential-row">
              <div className="col">
                <i className="bi bi-phone" aria-hidden="true"></i>
              </div>
              <div className="col">
                <h3 > Mobile Development (Flutter-Dart) </h3>
                <p> 2024 - till date </p>
              </div>
              <div className="col">
                <ul>
                  <li> Self-directed projects & contributions</li>
                  <li> Hands-on experience building scalable mobile apps with Flutter, emphasizing modular design and
                    performance </li>
                </ul>
              </div>
            </div>

            <div className="row credential-row">
              <div className="col">
                <i className="bi bi-code-slash" aria-hidden="true"></i>
              </div>
              <div className="col">
                <h3 > React Development </h3>
                <p> 2025 - till date </p>
              </div>
              <div className="col">
                <ul>
                  <li> Self-directed projects & contributions</li>
                  <li> Built interactive, component-based web applications with React.js, focusing on state management and
                    reusable UI design. </li>
                </ul>
              </div>
            </div>

            <div className="row credential-row">
              <div className="col">
                <i className="bi bi-lightning-charge" aria-hidden="true"></i>
              </div>
              <div className="col">
                <h3 > Livewire (Laravel Framework) </h3>
                <p> 2025 - till date </p>
              </div>
              <div className="col">
                <ul>
                  <li> Self-directed projects & contributions</li>
                  <li> Developed dynamic, real-time web applications using Livewire, integrating seamlessly with Laravel
                    backends </li>
                </ul>
              </div>
            </div>

            <div className="row credential-row">
              <div className="col">
                <i className="bi bi-filetype-html" aria-hidden="true"></i>
              </div>
              <div className="col">
                <h3 > Front-End Web Development – Brainnest Consulting (Remote, Germany) </h3>
                <p> 2023 </p>
              </div>
              <div className="col">
                <ul>
                  <li>Focused on building responsive, accessible UIs with HTML, CSS, and JavaScript. </li>
                </ul>
              </div>
            </div>

          </div>
      </section>
    </div>
  )
};

export default About;