import React from "react";
import { Row, Col, Button, Spinner } from "react-bootstrap";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { useFetchList } from "../hooks/useFetchList";

const Portfolio = () => {
  const { data: projects, loading, error, retry } = useFetchList("/getproject");
  const visibleProjects = projects.filter((project) => project.isVisible !== false);

  if (loading) {
    return (
      <div className="py-5 text-center text-white-50">
        <Spinner animation="border" size="sm" className="me-2" />
        Loading projects...
      </div>
    );
  }

  if (error && visibleProjects.length === 0) {
    return (
      <div className="py-5 text-center">
        <p className="text-white-50 mb-3">{error}</p>
        <Button variant="outline-light" size="sm" onClick={retry}>
          Retry
        </Button>
      </div>
    );
  }

  return (
    <Row className="g-4">
      {visibleProjects.map((project, index) => (
        <Col lg={4} md={6} key={project._id || index} className="d-flex">
          <article className="editorial-card">
            {project.image && (
              <div className="editorial-card-media">
                <img
                  src={project.image}
                  alt={project.projectName || "Project preview"}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            )}
            <div className="editorial-card-body">
              <div>
                <h3 className="editorial-card-title">
                  {project.projectName || "Untitled Project"}
                </h3>
                <p className="editorial-card-desc">
                  {project.projectDisc || "No description available."}
                </p>
              </div>

              <div className="editorial-card-links">
                {project.githubLink && (
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link-btn"
                  >
                    <FiGithub aria-hidden="true" /> Code
                  </a>
                )}
                {project.demoLink && (
                  <a
                    href={project.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link-btn primary"
                  >
                    <FiExternalLink aria-hidden="true" /> Live Demo
                  </a>
                )}
              </div>
            </div>
          </article>
        </Col>
      ))}
    </Row>
  );
};

export default Portfolio;
