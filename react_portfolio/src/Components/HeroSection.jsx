import { Container, Row, Col } from "react-bootstrap";
import { Suspense, lazy, useEffect, useState } from "react";
import axios from "axios";
import "./Hero.css"; // Make sure this CSS file exists
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaGithub } from "react-icons/fa";

import { BACKEND_URL } from "../config/api";

const MobileMascot3D = lazy(() => import("./MobileMascot3D"));
const TITLES = ["Freelancer", "MERN Developer", "Full-Stack Builder"];

export const HeroSection = () => {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0); // index in TITLES
  const [subIndex, setSubIndex] = useState(0); // index in current word
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    // Warm up Render backend on landing so Projects & Certifications load faster on scroll
    axios.get(`${BACKEND_URL}/getcontact`).catch((err) => console.log(err));
  }, []);

  useEffect(() => {
    if (!deleting && subIndex === TITLES[index].length + 1) {
      const pause = setTimeout(() => setDeleting(true), 1000);
      return () => clearTimeout(pause);
    }

    if (deleting && subIndex === 0) {
      setDeleting(false);
      setIndex((prev) => (prev + 1) % TITLES.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (deleting ? -1 : 1));
    }, deleting ? 70 : 150);

    return () => clearTimeout(timeout);
  }, [subIndex, deleting, index]);

  useEffect(() => {
    setText(TITLES[index].substring(0, subIndex));
  }, [subIndex, index]);

  return (
    <div
      id="home"
      className="hero-section text-white position-relative d-flex align-items-center py-5 py-lg-0"
      style={{
        minHeight: "100vh",
        width: "100%",
        overflowX: "hidden",
        backgroundColor: "#090909",
      }}
    >
      <Container>
        <Row className="align-items-center">
          {/* Left side text content */}
          <Col lg={6} md={12} className="text-center text-lg-start px-4 px-md-5 pt-5 pt-lg-0">
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              <span>&lt;/&gt; MERN &amp; Full-Stack Developer</span>
            </div>
            <h1 className="mb-3">
              Hi There! <span className="wave">👋</span>
            </h1>
            <h1 className="mb-3">
              I'M{" "}
              <span className="fw-bold" style={{ color: "#b84cff" }}>
                Yashodeep Joshi
              </span>
            </h1>
            <h1 className="mb-0">
              <span className="typewriter-text">{text}</span>
            </h1>
            <div className="social-container">
              <a href="https://www.facebook.com/yashodeep.joshi.7?rdid=Oein82x9kKXKGwDL&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2FQiXuBLm9qXQerrK4%2F#" target="_blank" className="social-icon">
                <FaFacebookF />
              </a>
              <a href="https://www.instagram.com/mr_yasho_101/profilecard/?igsh=MnZoaWZrYWFxdzM1" target="_blank" className="social-icon">
                <FaInstagram />
              </a>
              <a href="https://www.linkedin.com/in/yashodeep-joshi-ba9295244/" target="_blank" className="social-icon">
                <FaLinkedinIn />
              </a>
              <a href="https://github.com/Yashodeepj7" target="_blank" className="social-icon">
                <FaGithub />
              </a><br /><br />
              <a href="https://drive.google.com/file/d/1fBUx3Loq3flnM3qvSX31AN5IycpSWZxm/view?usp=drive_link" target="_blank" className="resume-btn">
                My Resume
              </a>
            </div>
          </Col>

          {/* Right side stage: desktop uses fixed ScrollMascot3D, mobile uses inline MobileMascot3D */}
          <Col lg={6} md={12} className="d-flex justify-content-center mt-4 mt-lg-0">
            <div className="d-none d-lg-block hero-stage-glow" />
            <div className="d-block d-lg-none w-100">
              <Suspense fallback={null}>
                <MobileMascot3D />
              </Suspense>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};
