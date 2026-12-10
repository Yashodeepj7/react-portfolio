import React, { useState } from "react";
import { Container } from "react-bootstrap";
import Portfolio from "../Portfolio";
import { Certifications } from "./Certifications";
import "./Works.css";

export const Works = () => {
  const [activeTab, setActiveTab] = useState("portfolio");

  return (
    <section id="works" className="works-section">
      <Container>
        <div className="works-header">
          <div>
            <span className="section-eyebrow">03 / SELECTED WORK</span>
            <h2 className="works-heading">
              {activeTab === "portfolio" ? "Featured Projects" : "Certifications"}
            </h2>
            <p className="works-subtitle">
              {activeTab === "portfolio"
                ? "Production full-stack builds and real-world applications."
                : "Verified courses and technical credentials."}
            </p>
          </div>

          <div className="works-tabs" role="tablist" aria-label="Work categories">
            <button
              id="tab-portfolio"
              type="button"
              role="tab"
              aria-selected={activeTab === "portfolio"}
              aria-controls="panel-portfolio"
              className={`works-tab-btn ${activeTab === "portfolio" ? "active" : ""}`}
              onClick={() => setActiveTab("portfolio")}
            >
              Projects
            </button>
            <button
              id="tab-certifications"
              type="button"
              role="tab"
              aria-selected={activeTab === "certifications"}
              aria-controls="panel-certifications"
              className={`works-tab-btn ${activeTab === "certifications" ? "active" : ""}`}
              onClick={() => setActiveTab("certifications")}
            >
              Certifications
            </button>
          </div>
        </div>

        <div
          id="panel-portfolio"
          role="tabpanel"
          aria-labelledby="tab-portfolio"
          hidden={activeTab !== "portfolio"}
        >
          <Portfolio />
        </div>
        <div
          id="panel-certifications"
          role="tabpanel"
          aria-labelledby="tab-certifications"
          hidden={activeTab !== "certifications"}
        >
          <Certifications />
        </div>
      </Container>
    </section>
  );
};
