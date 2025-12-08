// frontend/src/pages/HistoryPage.jsx
import { Container, Row, Col, Card, Tabs, Tab } from "react-bootstrap";
import ChatHistoryList from "../components/history/ChatHistoryList";

const HistoryPage = () => {
  return (
    <Container fluid className="history-page py-4">
      <Row className="mb-4">
        <Col>
          <h2>Learning History 📚</h2>
          <p className="text-muted">
            Review your past conversations and voice practice sessions
          </p>
        </Col>
      </Row>

      <Row>
        <Col>
          <Card>
            <Card.Body>
              <Tabs defaultActiveKey="chats" className="mb-3">
                <Tab eventKey="chats" title="💬 Chat History">
                  <ChatHistoryList />
                </Tab>
                <Tab eventKey="voice" title="🎤 Voice Sessions">
                  <div className="text-center p-5">
                    <p className="text-muted">Voice history coming soon...</p>
                  </div>
                </Tab>
                <Tab eventKey="vocabulary" title="📖 Vocabulary">
                  <div className="text-center p-5">
                    <p className="text-muted">Vocabulary history coming soon...</p>
                  </div>
                </Tab>
              </Tabs>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default HistoryPage;