import React from "react";
import { Container, Row, Col, Card, Button, Spinner } from "react-bootstrap";
import { useFetchList } from "../hooks/useFetchList";

const Portfolio = () => {
  const { data: projects, loading, error, retry } = useFetchList("/getproject");

  return (
    <div className="div w-100">
      <Container fluid style={{ backgroundColor: "#0a0a0a" }} id="project">
        <Container className="text-center text-white py-1">
          <h2 className="text-center mb-4 text-white">
            My <span className="purple">Projects</span>
          </h2>

          <p className="mb-4">Here are a few projects I&apos;ve worked on recently.</p>

          {loading ? (
            <div className="py-5 text-white-50">
              <Spinner animation="border" size="sm" className="me-2" />
              Loading projects...
            </div>
          ) : error && projects.length === 0 ? (
            <div className="py-4">
              <p className="text-white-50 mb-3">{error}</p>
              <Button variant="outline-light" size="sm" onClick={retry}>
                Retry
              </Button>
            </div>
          ) : (
            <Row className="justify-content-center cards">
              {projects.map((project, index) => (
                <Col md={4} key={project._id || index} className="mb-4 d-flex">
                  <Card
                    className="text-white bg-dark border border-secondary w-100 shadow-lg"
                    style={{ minHeight: "400px" }}
                  >
                    {project.image && (
                      <Card.Img
                        variant="top"
                        src={project.image}
                        alt={project.projectName || "Project preview"}
                        loading="lazy"
                        style={{ height: "200px", objectFit: "cover" }}
                      />
                    )}
                    <Card.Body className="d-flex flex-column justify-content-between">
                      <div>
                        <Card.Title>{project.projectName || "Untitled Project"}</Card.Title>
                        <Card.Text className="text-white-50">
                          {project.projectDisc || "No description available."}
                        </Card.Text>
                      </div>
                      <div className="mt-3">
                        {project.githubLink && (
                          <Button
                            as="a"
                            href={project.githubLink}
                            target="_blank"
                            rel="noreferrer"
                            style={{ backgroundColor: "#6b46c1", border: "none" }}
                            className="me-2"
                          >
                            GitHub
                          </Button>
                        )}
                        {project.demoLink && (
                          <Button
                            as="a"
                            href={project.demoLink}
                            target="_blank"
                            rel="noreferrer"
                            style={{ backgroundColor: "#a855f7", border: "none" }}
                          >
                            Demo
                          </Button>
                        )}
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          )}
        </Container>
      </Container>
    </div>
  );
};

export default Portfolio;
