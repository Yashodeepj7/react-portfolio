import { Navbar, Nav } from "react-bootstrap";
import { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { RESUME_URL } from "../config/api";
import "./Navigation.css";

export const Navigation = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <header className="nav-wrapper">
      <Navbar expand="md" expanded={expanded} className="nav-container" aria-label="Primary navigation">
        <Navbar.Brand href="#home" className="nav-logo" onClick={() => setExpanded(false)}>
          YJ<span className="nav-logo-dot">.</span>
        </Navbar.Brand>

        <Navbar.Toggle
          aria-controls="basic-navbar-nav"
          onClick={() => setExpanded(expanded ? false : "expanded")}
        />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="nav-links ms-auto text-center">
            <Nav.Link href="#home" onClick={() => setExpanded(false)}>
              Home
            </Nav.Link>
            <Nav.Link href="#about" onClick={() => setExpanded(false)}>
              About
            </Nav.Link>
            <Nav.Link href="#works" onClick={() => setExpanded(false)}>
              Work
            </Nav.Link>
            <Nav.Link href="#contact" onClick={() => setExpanded(false)}>
              Contact
            </Nav.Link>
            <Nav.Link
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-resume-pill"
              onClick={() => setExpanded(false)}
            >
              Resume <FiArrowUpRight aria-hidden="true" />
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Navbar>
    </header>
  );
};
