import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";

// Pages
const Home = () => (
  <div className="page">
    <h1>Hi, I'm Madhusudan Tiwari</h1>
    <p className="subtitle">
      Senior Airtable Developer | Salesforce Certified (PD1 & Admin) | Former VBA Developer
    </p>
    <p>
      I specialize in building smart data workflows, automation, and integrations across Airtable,
      Salesforce, and Excel. My goal is to transform manual processes into efficient, scalable systems.
    </p>

    <div className="resume-section">
      <a href="/resume.pdf" download className="btn-resume">
        Download Resume
      </a>
    </div>
  </div>
);

const About = () => (
  <div className="page">
    <h2>About Me</h2>
    <p>
      I began my career as a <b>VBA Developer</b>, automating Excel workflows and business processes.
      Over time, I transitioned into <b>Airtable development</b>, where I’ve built complex automations,
      integrated external APIs, and created custom blocks.
    </p>
    <p>
      I’m also a <b>Salesforce Certified Platform Developer I</b> and <b>Administrator</b>, trained in
      Apex, Triggers, Flows, and Lightning development.
    </p>
    <p>
      My passion lies in combining <b>automation</b>, <b>data systems</b>, and <b>visualization</b> to
      deliver clean, powerful solutions.
    </p>
  </div>
);

const Skills = () => (
  <div className="page">
    <h2>Technical Skills</h2>
    <div className="skills-grid">
      <div>
        <h3>Airtable</h3>
        <ul>
          <li>Scripting, Automation & API Integration</li>
          <li>Custom Blocks & Interfaces</li>
          <li>Data Modeling & Workflow Design</li>
        </ul>
      </div>

      <div>
        <h3>Salesforce</h3>
        <ul>
          <li>Admin & PD1 Certified</li>
          <li>Apex, Triggers, Flows, CPQ Basics</li>
          <li>Integration with Airtable & REST APIs</li>
        </ul>
      </div>

      <div>
        <h3>VBA / Excel</h3>
        <ul>
          <li>Process Automation & Dashboards</li>
          <li>Data Cleansing & Reporting</li>
        </ul>
      </div>

      <div>
        <h3>Other</h3>
        <ul>
          <li>React, JavaScript, Python (Basics)</li>
          <li>Data Warehousing Concepts</li>
        </ul>
      </div>
    </div>
  </div>
);

const Projects = () => (
  <div className="page">
    <h2>Featured Projects</h2>
    <div className="projects">
      <div className="project-card">
        <h3>Airtable-Salesforce Integration</h3>
        <p>
          Built a real-time sync between Airtable and Salesforce using APIs, enabling seamless data
          flow and workflow automation.
        </p>
      </div>
      <div className="project-card">
        <h3>Automated Reporting System (VBA to Airtable)</h3>
        <p>
          Migrated an Excel-based reporting process into Airtable with automation scripts and
          dashboards.
        </p>
      </div>
      <div className="project-card">
        <h3>Custom Airtable Blocks for Workflow Visualization</h3>
        <p>
          Developed Airtable custom blocks to visualize campaign progress and item sourcing.
        </p>
      </div>
    </div>
  </div>
);

const Contact = () => (
  <div className="page">
    <h2>Get in Touch</h2>
    <p>I’m open to freelance, full-time, or collaboration opportunities.</p>
    <p>Let's connect and build something great together!</p>
    <div className="contact-links">
      <a href="mailto:yourname@email.com">Email</a>
      <a href="https://linkedin.com/in/your-linkedin" target="_blank" rel="noreferrer">
        LinkedIn
      </a>
      <a href="https://github.com/your-github" target="_blank" rel="noreferrer">
        GitHub
      </a>
    </div>
  </div>
);

// Navbar
const Navbar = () => (
  <nav className="navbar">
    <ul>
      <li><Link to="/">Home</Link></li>
      <li><Link to="/about">About</Link></li>
      <li><Link to="/skills">Skills</Link></li>
      <li><Link to="/projects">Projects</Link></li>
      <li><Link to="/contact">Contact</Link></li>
    </ul>
  </nav>
);

// Footer
const Footer = () => (
  <footer className="footer">
    <p>© {new Date().getFullYear()} Madhusudan Tiwari | Senior Airtable Developer</p>
  </footer>
);

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
