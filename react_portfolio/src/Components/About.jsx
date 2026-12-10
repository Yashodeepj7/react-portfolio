import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Tilt from "react-parallax-tilt";
import myImg from "../assets/avatar.svg";
import Techstack from "./Techstack";
import "./About.css";

const PILLARS = [
  { label: "FRONTEND", value: "React, Next.js & UI" },
  { label: "BACKEND", value: "Node, Express & APIs" },
  { label: "DATABASE", value: "MongoDB & SQL" },
];

function About() {
  return (
    <div id="about">
      <section className="home-about-section">
        <Container>
          <Row className="align-items-center">
            <Col lg={7} md={12} className="px-3 px-md-4">
              <span className="section-eyebrow">01 / ABOUT</span>
              <h2 className="about-title">
                Building clean, scalable{" "}
                <span className="about-title-accent">web software.</span>
              </h2>

              <div className="home-about-body">
                <p>
                  I enjoy turning complex problems into fast, intuitive web experiences.
                  My core foundation spans{" "}
                  <strong>JavaScript, React, Next.js, HTML, and CSS</strong>, backed by
                  hands-on full-stack product development.
                </p>
                <p className="mb-0">
                  Most of my work revolves around the <strong>MERN Stack</strong> alongside
                  modern tooling like <strong>Tailwind CSS, Bootstrap, and Firebase</strong>
                  — focusing on clean interfaces, reliable REST APIs, and smooth user
                  interactions.
                </p>
              </div>

              <div className="about-pillars">
                {PILLARS.map((item) => (
                  <div className="about-pillar-card" key={item.label}>
                    <div className="about-pillar-label">{item.label}</div>
                    <div className="about-pillar-value">{item.value}</div>
                  </div>
                ))}
              </div>
            </Col>

            <Col lg={5} md={12} className="myAvtar">
              <div className="d-none d-lg-block" style={{ minHeight: "340px" }} />
              <div className="d-block d-lg-none">
                <Tilt>
                  <img
                    src={myImg}
                    className="img-fluid avatar-img"
                    alt="Yashodeep Joshi — Full Stack MERN Developer avatar"
                    loading="lazy"
                    decoding="async"
                  />
                </Tilt>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="techstack-section">
        <Container>
          <span className="section-eyebrow">02 / TECH STACK</span>
          <h2 className="techstack-heading">Tools &amp; Technologies</h2>
        </Container>
        <div className="scroll-fade-container">
          <div className="scroll-inner-center-wrapper">
            <div className="logo-row">
              <Techstack />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
