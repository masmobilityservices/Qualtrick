import React from 'react';
import CountUp from "react-countup";
import "../Components/Qualwebpage.css";
import { FaBullhorn, FaFacebookF, FaHeadset, FaInstagram, FaLightbulb, FaLinkedinIn, FaMeta, FaXTwitter } from "react-icons/fa6";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";
import homeimg from "../images/image_6baec75d.png"
import logo from "../images/qualtricklogo.jpeg"
import tvklogo from "../images/tvkclientlogo.jpeg";
import mothertheresalogo from "../images/motherteresalogo.png";
import aruntrophylogo from "../images/aruntrophylogo.png";
import maslogo from "../images/MAS Logo Text.png"
import {
  FaLaptopCode,
  FaMobileAlt,
  FaCloud,
  FaShieldAlt,
  FaRobot,
  FaDatabase,
  FaPaintBrush,
} from "react-icons/fa";
const Qualwebpage = () => {
  return (
    <>
   <div className="navbarcontainer">

  <div className="logo">
    <img src={logo}  alt="Qualtricks Logo" />
    <h2>QUATRICKS</h2>
  </div>

  <div className="menucontainer">
    <ul>
       <li><a href="#home">Home</a></li>
  <li><a href="#about">About Us</a></li>
  <li><a href="#services">Services</a></li>
  <li><a href="#team">Team</a></li>
  <li><a href="#contact">Contact</a></li>
    </ul>
  </div>

</div>
      {/* Hero Section */}
  <section id="home" className="hero">
    <div className="hero-left">
                  <h1>
                      We provide <span>QUATRICKS</span><br />
                      for your business!
                  </h1>

                  <p>
                      We build modern, scalable, and user-friendly software solutions to help
                      businesses grow faster and improve productivity.
                  </p>

                  <div className="btns">
                      <button className="hero-btn">Get Started</button>
                      <button className="hero-btn secondary-btn">Our Services</button>
                  </div>
    </div>

    <div className="hero-right">
      <img
       src={homeimg}
        alt="Hero"
      />
    </div>
     {/* Bottom Wave */}
    {/* Bottom Curve */}
  <div className="hero-wave">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1440 320"
      preserveAspectRatio="none"
    >
      <path
        fill="#ffffff"
        d="M0,224L80,234.7C160,245,320,267,480,272C640,277,800,267,960,245.3C1120,224,1280,192,1360,176L1440,160L1440,320L0,320Z"
      ></path>
    </svg>
  </div>
  </section>

<section id="about" className="about-section">
<h2>About us</h2>
<br/>
<br/>
<br/>
  {/* Section 1 */}
  <div className="about-row fade-left">

    <div className="about-image">
      <img
        src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=900"
        alt="Why Choose Us"
      />
    </div>

    <div className="about-content">

    

      <h2>Why Choose Quatricks Tech Solutions?</h2>

      <p>
        At <strong>Quatricks Tech Solutions</strong>, we believe technology
        should create lasting business value. Every solution we build is
        designed with innovation, precision, and scalability in mind, helping
        organizations achieve sustainable growth through reliable digital
        transformation.
      </p>

      <p>
        Our commitment to quality, transparency, security, and continuous
        innovation allows us to deliver software that not only meets today's
        business needs but is also prepared for tomorrow's challenges. We focus
        on building long-term partnerships where trust, performance, and
        customer success remain our highest priorities.
      </p>

    </div>

  </div>

  {/* Section 2 */}

  <div className="about-row reverse fade-right">

    <div className="about-image">
      <img
        src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900"
        alt="Mission Vision"
      />
    </div>

    <div className="about-content">

     

      <h2>Driven by Purpose. Inspired by Innovation.</h2>

      <h3>Our Mission</h3>

      <p>
        To empower businesses through innovative technology, exceptional
        customer service, and digital transformation solutions that create
        measurable business value.
      </p>

      <h3>Our Vision</h3>

      <p>
        To become a globally trusted technology partner recognized for
        delivering innovative software solutions that inspire growth, improve
        efficiency, and transform industries.
      </p>

    </div>

  </div>

  {/* Section 3 */}

  <div className="about-row fade-left">

    <div className="about-image">
      <img
        src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900"
        alt="Innovation"
      />
    </div>

    <div className="about-content">

    

      <h2>Building Technology. Driving Innovation. Delivering Excellence.</h2>

      <p>
        Quatricks Tech Solutions partners with startups, enterprises, and
        organizations to build secure, scalable, and future-ready software
        products. From strategy and design to development and long-term support,
        we deliver solutions that solve real business challenges.
      </p>

      <p>
        Every project reflects our passion for innovation, engineering
        excellence, and customer satisfaction. Together, we create digital
        experiences that accelerate growth and unlock new opportunities.
      </p>

    </div>

  </div>

</section>

  <section id="team" className="team">
  <h2>Our Team</h2>
  <p>Meet the talented professionals driving innovation and delivering quality software solutions.</p>

 <div className="team-container">

  <div className="team-card">
    <h3>Mr. Aravindhan</h3>
    <span>CEO & Founder</span>
    <p>
      Leads the company with a clear vision, driving innovation, business
      growth, and delivering high-quality technology solutions for clients.
    </p>
  </div>

  <div className="team-card">
    <h3>Mr. Syed</h3>
    <span>Project Manager</span>
    <p>
      Manages project planning, team collaboration, and client communication
      to ensure every project is delivered on time with exceptional quality.
    </p>
  </div>

  <div className="team-card">
    <h3>Mr. Samir</h3>
    <span>Senior Software Engineer</span>
    <p>
      Develops scalable web applications, architects robust software solutions,
      and mentors the development team using modern technologies and best
      coding practices.
    </p>
  </div>

  <div className="team-card">
    <h3>Mr. Ghanzanfer</h3>
    <span>Android Developer</span>
    <p>
      Designs and develops high-performance Android applications with a focus
      on user experience, performance, and seamless mobile functionality.
    </p>
  </div>

  <div className="team-card">
    <h3>Mr. Alex</h3>
    <span>Test Engineer</span>
    <p>
      Ensures software quality through comprehensive testing, identifying
      defects, improving performance, and validating reliable product releases.
    </p>
  </div>

  <div className="team-card">
    <h3>Mr. Asif Basha</h3>
    <span>Test Engineer</span>
    <p>
      Performs manual and automated testing to verify application quality,
      enhance stability, and ensure a smooth user experience across platforms.
    </p>
  </div>

</div>
</section>

<section  className="teamprojects">
  <h2>Why Choose Us?</h2>

  <p>
    At Quatricks Tech Solutions, we combine innovation, quality, and expertise
    to deliver software solutions that empower businesses to grow with
    confidence.
  </p>

  <br />
  <br />

  <div className="teamproject-container">

    <div className="teamprojectcards">
      <div className="project-icon">
        <FaLightbulb />
      </div>

      <h3>Innovation First</h3>

      <p>
        We leverage modern technologies and creative thinking to build
        scalable, future-ready digital solutions that help businesses stay
        ahead of the competition.
      </p>

      <span className="readmore">Learn More →</span>
    </div>

    <div className="teamprojectcards">
      <div className="project-icon">
        <FaShieldAlt />
      </div>

      <h3>Quality & Security</h3>

      <p>
        Every solution is developed with industry best practices, ensuring
        reliability, security, and high performance across all platforms.
      </p>

      <span className="readmore">Learn More →</span>
    </div>

    <div className="teamprojectcards">
      <div className="project-icon">
        <FaHeadset />
      </div>

      <h3>Dedicated Support</h3>

      <p>
        From consultation to deployment and ongoing maintenance, our experts
        provide continuous support to ensure your long-term success.
      </p>

      <span className="readmore">Learn More →</span>
    </div>

  </div>

<section className="stats-section">
  <div className="stat-item">
    <h2>
      <CountUp end={50} duration={2} />+
    </h2>
    <p>Our Clients</p>
  </div>

  <div className="stat-item">
    <h2>
      <CountUp end={120} duration={2} />+
    </h2>
    <p>Projects Done</p>
  </div>

  <div className="stat-item">
    <h2>
      <CountUp end={10000} duration={2} separator="," />+
    </h2>
    <p>Hours of Support</p>
  </div>

  <div className="stat-item">
    <h2>
      <CountUp end={15} duration={2} />+
    </h2>
    <p>Hard Workers</p>
  </div>
</section>
</section>

<section id="services" className="team">
  <h2>Our Services</h2>
  <p>
    We deliver innovative technology solutions that empower businesses to grow
    faster and smarter.
  </p>

  <div className="team-container">

  <div className="team-card">
    <div className="team-icon">
      <FaLaptopCode />
    </div>
    <h3>Web Development</h3>
    <p>
      We build fast, responsive, and scalable websites and web applications
      tailored to your business needs.
    </p>
  </div>

  <div className="team-card">
    <div className="team-icon">
      <FaMobileAlt />
    </div>
    <h3>Mobile App Development</h3>
    <p>
      Create high-performance Android and iOS applications with intuitive
      designs and seamless user experiences.
    </p>
  </div>

  <div className="team-card">
    <div className="team-icon">
      <FaPaintBrush />
    </div>
    <h3>Logo & Brand Design</h3>
    <p>
      Design memorable logos and complete branding solutions that strengthen
      your company's identity.
    </p>
  </div>

  <div className="team-card">
    <div className="team-icon">
      <FaBullhorn />
    </div>
    <h3>Digital Marketing</h3>
    <p>
      Increase your online visibility with SEO, social media marketing,
      content strategies, and targeted campaigns.
    </p>
  </div>

  <div className="team-card">
    <div className="team-icon">
      <FaMeta />
    </div>
    <h3>Meta & Google Ads</h3>
    <p>
      Reach the right audience with optimized Meta, Instagram, Facebook, and
      Google advertising campaigns.
    </p>
  </div>

  <div className="team-card">
    <div className="team-icon">
      <FaCloud />
    </div>
    <h3>Cloud & IT Solutions</h3>
    <p>
      Secure cloud hosting, deployment, maintenance, backups, and IT support
      for businesses of all sizes.
    </p>
  </div>

</div>
</section>
<section className="clientsContainer">

    <h2>Our Clients</h2>

    <p>
        We proudly partner with businesses across various industries,
        delivering innovative technology solutions that drive growth,
        efficiency, and long-term success.
    </p>

    <div className="clients-grid">

        <img src={tvklogo} alt="Client 1" />
        <img src={mothertheresalogo} alt="Client 2" />
        <img src={aruntrophylogo} alt="Client 3" />
        <img src={maslogo} alt="Client 4" />
        

    </div>

</section>

<section id="contact" className="contact">

    <div className="contact-heading">
      
        <h2>Contact Us</h2>
      
    </div>

   

    <div className="contact-wrapper">

        <div className="map">
            <iframe
                src="https://www.google.com/maps?q=Chennai&output=embed"
                title="map"
            ></iframe>
        </div>

        <div className="form-card">

            <h3>Send us a Message</h3>

            <input type="text" placeholder="Your Name" />
            <input type="email" placeholder="Email Address" />
            <input type="text" placeholder="Subject" />
            <textarea rows="5" placeholder="Message"></textarea>

            <button>Send Message</button>

        </div>

    </div>

</section>
<footer className="footer">

  <div className="footer-container">

    {/* Company */}
    <div className="footer-box">
      <h2>Softtechpos</h2>
      <p>
        We provide innovative software solutions that help businesses
        grow through modern web applications, mobile apps, and digital
        transformation services.
      </p>

      <div className="social-icons">
        <a href="#"><FaFacebookF /></a>
        <a href="#"><FaInstagram /></a>
        <a href="#"><FaLinkedinIn /></a>
        <a href="#"><FaXTwitter /></a>
      </div>
    </div>

    {/* Quick Links */}
    <div className="footer-box">
      <h3>Quick Links</h3>

      <a href="#home">Home</a>
      <a href="#about">About Us</a>
      <a href="#services">Services</a>
      <a href="#team">Team</a>
      <a href="#contact">Contact</a>
    </div>

    {/* Services */}
    <div className="footer-box">
      <h3>Services</h3>

      <a href="#">Web Development</a>
      <a href="#">Mobile Apps</a>
      <a href="#">UI/UX Design</a>
      <a href="#">Cloud Solutions</a>
      <a href="#">Software Consulting</a>
    </div>

    {/* Contact */}
    <div className="footer-box">
      <h3>Contact Us</h3>

      <p><MdLocationOn /> Bangalore, India</p>
      <p><MdPhone /> +91 98765 43210</p>
      <p><MdEmail /> info@softtechpos.in</p>
    </div>

  </div>




</footer>
    </>
  )
}

export default Qualwebpage
