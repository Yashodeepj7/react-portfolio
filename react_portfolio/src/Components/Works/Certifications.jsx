import { Row, Col, Spinner, Button } from "react-bootstrap";
import { FiExternalLink } from "react-icons/fi";
import { useFetchList } from "../../hooks/useFetchList";
import "./Works.css";

export const Certifications = () => {
  const {
    data: certificationsData,
    loading,
    error,
    retry,
  } = useFetchList("/api/certifications");

  if (loading) {
    return (
      <div className="py-5 text-center text-white-50">
        <Spinner animation="border" size="sm" className="me-2" />
        Loading certifications...
      </div>
    );
  }

  if (error && certificationsData.length === 0) {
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
      {certificationsData.map((cert, index) => (
        <Col lg={4} md={6} key={cert._id || index} className="d-flex">
          <article className="editorial-card">
            {cert.imageUrl && (
              <div className="editorial-card-media">
                <img
                  src={cert.imageUrl}
                  alt={`${cert.title} certificate by ${cert.provider || "issuer"}`}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            )}
            <div className="editorial-card-body">
              <div>
                <div className="editorial-card-meta">
                  <span className="editorial-provider">{cert.provider}</span>
                  <span className="editorial-date">{cert.issued}</span>
                </div>
                <h3 className="editorial-card-title">{cert.title}</h3>
              </div>

              <div className="editorial-card-links mt-3">
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link-btn"
                  >
                    <FiExternalLink aria-hidden="true" /> View Credential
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
