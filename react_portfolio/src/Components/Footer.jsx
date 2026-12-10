import { Container } from "react-bootstrap";

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer
      style={{
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
        padding: "24px 0",
        color: "#6e6e85",
        fontSize: "0.85rem",
      }}
    >
      <Container className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
        <span>© {currentYear} Yashodeep Joshi. Built with React &amp; Three.js.</span>
        <div className="d-flex gap-3">
          <a
            href="https://github.com/Yashodeepj7"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#a1a1b5" }}
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/yashodeep-joshi-ba9295244/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#a1a1b5" }}
          >
            LinkedIn
          </a>
        </div>
      </Container>
    </footer>
  );
};
