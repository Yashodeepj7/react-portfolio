import { useState } from "react";
import { Button, Container, Form } from "react-bootstrap";
import axios from "axios";
import { BACKEND_URL } from "../config/api";

export const ContactSection = () => {
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setNewUser({ ...newUser, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${BACKEND_URL}/register`, newUser);
      setNewUser({ name: "", email: "", message: "" });
      setSubmitStatus({ type: "success", text: "Message sent! I'll get back soon." });
    } catch (error) {
      console.error("Error adding user:", error);
      setSubmitStatus({ type: "error", text: "Could not send message. Try again later." });
    }
  };

  const inputStyle = {
    backgroundColor: "#131320",
    color: "#ffffff",
    border: "1px solid rgba(184, 76, 255, 0.35)",
    borderRadius: "10px",
    padding: "10px 14px",
  };

  return (
    <div
      className="contact-section"
      id="contact"
      style={{
        background: "linear-gradient(180deg, #0a0a0a 0%, #090909 100%)",
        padding: "70px 16px",
        textAlign: "center",
      }}
    >
      <Container>
        <h2 style={{ color: "white", marginBottom: "10px", fontWeight: 700 }}>
          Contact <span style={{ color: "#b84cff" }}>Me</span>
        </h2>
        <p style={{ color: "rgba(255,255,255,0.68)", marginBottom: "28px" }}>
          Have a project or opportunity in mind? Let&apos;s build something great.
        </p>

        <div
          className="contact-form"
          style={{
            backgroundColor: "rgba(18, 18, 30, 0.85)",
            border: "1.5px solid rgba(184, 76, 255, 0.4)",
            boxShadow: "0 10px 35px rgba(184, 76, 255, 0.12)",
            padding: "32px",
            borderRadius: "18px",
            maxWidth: "500px",
            margin: "0 auto",
            textAlign: "left",
          }}
        >
          <Form onSubmit={handleSubmit}>
            <Form.Group controlId="formName">
              <Form.Label style={{ color: "#e9d5ff", fontWeight: 500 }}>Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter your name"
                name="name"
                value={newUser.name}
                onChange={handleChange}
                style={inputStyle}
                required
              />
            </Form.Group>

            <Form.Group controlId="formEmail" className="mt-3">
              <Form.Label style={{ color: "#e9d5ff", fontWeight: 500 }}>Email</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter your email"
                name="email"
                value={newUser.email}
                onChange={handleChange}
                style={inputStyle}
              />
            </Form.Group>

            <Form.Group controlId="formMessage" className="mt-3">
              <Form.Label style={{ color: "#e9d5ff", fontWeight: 500 }}>Message</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                placeholder="Enter your message"
                name="message"
                value={newUser.message}
                onChange={handleChange}
                style={inputStyle}
              />
            </Form.Group>

            {submitStatus && (
              <div
                className="mt-3"
                style={{
                  fontSize: "0.9rem",
                  color: submitStatus.type === "success" ? "#00f6ff" : "#ff85a1",
                }}
              >
                {submitStatus.text}
              </div>
            )}

            <Button
              type="submit"
              className="mt-4"
              style={{
                width: "100%",
                borderRadius: "999px",
                padding: "10px 20px",
                fontWeight: 700,
                border: "none",
                background: "linear-gradient(90deg, #b84cff 0%, #600c73 100%)",
                boxShadow: "0 4px 18px rgba(184, 76, 255, 0.35)",
              }}
            >
              Send Message
            </Button>
          </Form>
        </div>
      </Container>
    </div>
  );
};
