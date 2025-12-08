// frontend/src/pages/LoginPage.jsx
import { Container, Row, Col, Card } from "react-bootstrap";
import LoginForm from "../components/auth/LoginForm";

const LoginPage = () => {
  return (
    <div className="auth-page">
      <Container>
        <Row className="justify-content-center align-items-center min-vh-100">
          <Col md={6} lg={5}>
            <Card className="shadow-lg border-0">
              <Card.Body className="p-4">
                <LoginForm />
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default LoginPage;