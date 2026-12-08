import { useState } from "react";
import { Container, Form } from "react-bootstrap";
import axios from "axios";
import { BACKEND_URL } from "../config/api";

export const ContactSection = () => {
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitStatus, setSubmitStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setNewUser({ ...newUser, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitStatus(null);
    try {
      await axios.post(`${BACKEND_URL}/register`, newUser);
      setNewUser({ name: "", email: "", message: "" });
      setSubmitStatus({ type: "success", text: "Message sent. I'll reply soon." });
    } catch (error) {
      console.error("Error adding user:", error);
      setSubmitStatus({
        type: "error",
        text: "Could not send right now. Please try again shortly.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputStyle = {
    backgroundColor: "#0a0a0f",
    color: "#f4f4f8",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    borderRadius: "10px",
    padding: "11px 14px",
    fontSize: "0.95rem",
  };

  return (
    <section
      id="contact"
      style={{
        padding: "84px 16px",
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
      }}
    >
      <Container style={{ maxWidth: "560px" }}>
        <div className="text-center mb-4">
          <span className="section-eyebrow">04 / CONTACT</span>
          <h2
            style={{
              fontSize: "clamp(1.9rem, 3.4vw, 2.5rem)",
              fontWeight: 700,
              color: "#f4f4f8",
              marginBottom: "8px",
            }}
          >
            Let&apos;s work together.
          </h2>
          <p style={{ color: "#a1a1b5", fontSize: "0.98rem", marginBottom: 0 }}>
            Have a product idea, freelance project, or role in mind? Drop a note below.
          </p>
        </div>

        <div
          style={{
            backgroundColor: "#101018",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            borderRadius: "18px",
            padding: "28px",
          }}
        >
          <Form onSubmit={handleSubmit}>
            <Form.Group controlId="formName">
              <Form.Label style={{ color: "#a1a1b5", fontSize: "0.86rem", fontWeight: 500 }}>
                Name
              </Form.Label>
              <Form.Control
                type="text"
                placeholder="Your name"
                name="name"
                value={newUser.name}
                onChange={handleChange}
                style={inputStyle}
                required
              />
            </Form.Group>

            <Form.Group controlId="formEmail" className="mt-3">
              <Form.Label style={{ color: "#a1a1b5", fontSize: "0.86rem", fontWeight: 500 }}>
                Email
              </Form.Label>
              <Form.Control
                type="email"
                placeholder="you@example.com"
                name="email"
                value={newUser.email}
                onChange={handleChange}
                style={inputStyle}
                required
              />
            </Form.Group>

            <Form.Group controlId="formMessage" className="mt-3">
              <Form.Label style={{ color: "#a1a1b5", fontSize: "0.86rem", fontWeight: 500 }}>
                Message
              </Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                placeholder="Tell me a little about your project..."
                name="message"
                value={newUser.message}
                onChange={handleChange}
                style={inputStyle}
                required
              />
            </Form.Group>

            {submitStatus && (
              <div
                className="mt-3"
                style={{
                  fontSize: "0.88rem",
                  color: submitStatus.type === "success" ? "#22d3ee" : "#fb7185",
                }}
              >
                {submitStatus.text}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-4"
              style={{
                width: "100%",
                borderRadius: "999px",
                padding: "11px 20px",
                fontWeight: 600,
                fontSize: "0.95rem",
                border: "none",
                backgroundColor: "#f4f4f8",
                color: "#08080c",
                cursor: submitting ? "wait" : "pointer",
                opacity: submitting ? 0.7 : 1,
                transition: "background-color 0.2s ease",
              }}
            >
              {submitting ? "Sending..." : "Send Message"}
            </button>
          </Form>
        </div>
      </Container>
    </section>
  );
};
