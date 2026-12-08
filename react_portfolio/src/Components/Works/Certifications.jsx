import { Container, Row, Col, Card, Spinner, Button } from "react-bootstrap";
import { useFetchList } from "../../hooks/useFetchList";
import "./Works.css";

export const Certifications = () => {
  const {
    data: certificationsData,
    loading,
    error,
    retry,
  } = useFetchList("/api/certifications");

  return (
    <section id="certifications" className="certifications-section py-5">
      <Container>
        <h2 className="text-center mb-4 text-white">
          My <span className="purple">Certifications</span>
        </h2>
        <p className="mb-4">Here are a few Certifications I&apos;ve earned recently.</p>

        {loading ? (
          <div className="py-5 text-white-50">
            <Spinner animation="border" size="sm" className="me-2" />
            Loading certifications...
          </div>
        ) : error && certificationsData.length === 0 ? (
          <div className="py-4">
            <p className="text-white-50 mb-3">{error}</p>
            <Button variant="outline-light" size="sm" onClick={retry}>
              Retry
            </Button>
          </div>
        ) : (
          <Row>
            {certificationsData.map((cert, index) => (
              <Col md={4} sm={6} xs={12} key={cert._id || index} className="mb-4">
                <Card className="cert-card h-100 text-white">
                  {cert.imageUrl && (
                    <div className="img-container">
                      <Card.Img
                        variant="top"
                        src={cert.imageUrl}
                        alt={`${cert.title} badge`}
                        loading="lazy"
                        className="cert-img"
                      />
                    </div>
                  )}
                  <Card.Body className="d-flex flex-column justify-content-between">
                    <div>
                      <Card.Title>{cert.title}</Card.Title>
                      <Card.Subtitle className="mb-2" style={{ color: "#c770f0" }}>
                        {cert.provider}
                      </Card.Subtitle>
                      <Card.Text className="text-white-50">Issued: {cert.issued}</Card.Text>
                    </div>
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-outline-light btn-sm mt-2"
                      >
                        View Certificate
                      </a>
                    )}
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </section>
  );
};
