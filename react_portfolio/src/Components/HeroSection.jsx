import { Container, Row, Col } from "react-bootstrap";
import { Suspense, lazy, useEffect, useState } from "react";
import axios from "axios";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaGithub } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { BACKEND_URL, RESUME_URL } from "../config/api";
import "./Hero.css";

const MobileMascot3D = lazy(() => import("./MobileMascot3D"));
const TITLES = ["MERN Developer", "Freelancer"];

export const HeroSection = () => {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    // Warm up Render backend on landing so Projects & Certifications load faster on scroll
    axios.get(`${BACKEND_URL}/getcontact`).catch((err) => console.log(err));
  }, []);

  useEffect(() => {
    if (!deleting && subIndex === TITLES[index].length + 1) {
      const pause = setTimeout(() => setDeleting(true), 1200);
      return () => clearTimeout(pause);
    }

    if (deleting && subIndex === 0) {
      setDeleting(false);
      setIndex((prev) => (prev + 1) % TITLES.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (deleting ? -1 : 1));
    }, deleting ? 45 : 95);

    return () => clearTimeout(timeout);
  }, [subIndex, deleting, index]);

  useEffect(() => {
    setText(TITLES[index].substring(0, subIndex));
  }, [subIndex, index]);

  return (
    <section id="home" className="hero-section">
      <Container>
        <Row className="align-items-center">
          <Col lg={6} md={12} className="text-center text-lg-start px-3 px-md-4">
            <div className="hero-status">
              <span className="hero-status-dot" aria-hidden="true" />
              <span>Available for freelance &amp; product roles</span>
            </div>

            <p className="hero-greeting">Hi, I&apos;m</p>
            <h1 className="hero-name">
              Yashodeep <span className="hero-name-accent">Joshi.</span>
            </h1>

            <div className="hero-role">
              <span>&gt; </span>
              <span className="typewriter-text">{text}</span>
            </div>

            <p className="hero-summary">
              I design and engineer responsive full-stack web applications with React,
              Node.js, Express, and MongoDB — focused on clean architecture and fast UX.
            </p>

            <div className="hero-actions">
              <a href="#works" className="hero-btn-primary">
                View Projects
              </a>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-btn-secondary"
              >
                Resume <FiArrowUpRight aria-hidden="true" />
              </a>
            </div>

            <div className="social-container">
              <a
                href="https://github.com/Yashodeepj7"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="social-icon"
              >
                <FaGithub aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/in/yashodeep-joshi-ba9295244/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="social-icon"
              >
                <FaLinkedinIn aria-hidden="true" />
              </a>
              <a
                href="https://www.instagram.com/mr_yasho_101/profilecard/?igsh=MnZoaWZrYWFxdzM1"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="social-icon"
              >
                <FaInstagram aria-hidden="true" />
              </a>
              <a
                href="https://www.facebook.com/yashodeep.joshi.7?rdid=Oein82x9kKXKGwDL&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2FQiXuBLm9qXQerrK4%2F#"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="social-icon"
              >
                <FaFacebookF aria-hidden="true" />
              </a>
            </div>
          </Col>

          <Col lg={6} md={12} className="d-flex justify-content-center mt-4 mt-lg-0">
            <div className="d-none d-lg-block hero-stage-spacer" />
            <div className="d-block d-lg-none w-100">
              <Suspense fallback={null}>
                <MobileMascot3D />
              </Suspense>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};
