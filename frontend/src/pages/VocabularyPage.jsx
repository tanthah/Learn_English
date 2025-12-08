// frontend/src/pages/VocabularyPage.jsx
import { useState } from "react";
import { Container, Row, Col, Card, Form, Button, Badge, ListGroup, InputGroup } from "react-bootstrap";
import { FaSearch, FaBook, FaVolumeUp, FaStar } from "react-icons/fa";
import { toast } from "react-toastify";

const VocabularyPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedWord, setSelectedWord] = useState(null);
  const [loading, setLoading] = useState(false);

  // Mock vocabulary data
  const [vocabularyList] = useState([
    {
      id: 1,
      word: "accomplishment",
      phonetic: "/əˈkɒmplɪʃmənt/",
      partOfSpeech: "noun",
      definition: "Something that has been achieved successfully",
      vietnamese: "Thành tựu, thành tích",
      examples: [
        "Getting this job was a great accomplishment.",
        "Her accomplishments in science are remarkable.",
      ],
      level: "intermediate",
      isFavorite: false,
    },
    {
      id: 2,
      word: "enthusiastic",
      phonetic: "/ɪnˌθjuːziˈæstɪk/",
      partOfSpeech: "adjective",
      definition: "Having or showing intense and eager enjoyment",
      vietnamese: "Nhiệt tình, hứng thú",
      examples: [
        "She was enthusiastic about the new project.",
        "The crowd gave an enthusiastic response.",
      ],
      level: "intermediate",
      isFavorite: true,
    },
    {
      id: 3,
      word: "perseverance",
      phonetic: "/ˌpɜːsɪˈvɪərəns/",
      partOfSpeech: "noun",
      definition: "Continued effort to do something despite difficulties",
      vietnamese: "Sự kiên trì, bền bỉ",
      examples: [
        "Success requires perseverance and hard work.",
        "Her perseverance paid off in the end.",
      ],
      level: "advanced",
      isFavorite: false,
    },
  ]);

  const filteredVocabulary = vocabularyList.filter((item) =>
    item.word.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleWordClick = (word) => {
    setSelectedWord(word);
  };

  const handlePronounce = (word) => {
    // Use Web Speech API
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.lang = "en-US";
      utterance.rate = 0.8;
      window.speechSynthesis.speak(utterance);
    } else {
      toast.warning("Text-to-speech not supported in this browser");
    }
  };

  const getLevelColor = (level) => {
    switch (level) {
      case "beginner":
        return "success";
      case "intermediate":
        return "warning";
      case "advanced":
        return "danger";
      default:
        return "secondary";
    }
  };

  return (
    <Container fluid className="vocabulary-page py-4">
      <Row className="mb-4">
        <Col>
          <h2>Vocabulary Learning 📚</h2>
          <p className="text-muted">
            Expand your English vocabulary with detailed explanations
          </p>
        </Col>
      </Row>

      <Row>
        {/* Vocabulary List */}
        <Col lg={5}>
          <Card className="mb-4">
            <Card.Header>
              <InputGroup>
                <InputGroup.Text>
                  <FaSearch />
                </InputGroup.Text>
                <Form.Control
                  type="text"
                  placeholder="Search vocabulary..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </InputGroup>
            </Card.Header>
            <ListGroup variant="flush" style={{ maxHeight: "600px", overflowY: "auto" }}>
              {filteredVocabulary.length === 0 ? (
                <ListGroup.Item className="text-center text-muted">
                  No words found
                </ListGroup.Item>
              ) : (
                filteredVocabulary.map((item) => (
                  <ListGroup.Item
                    key={item.id}
                    action
                    active={selectedWord?.id === item.id}
                    onClick={() => handleWordClick(item)}
                    className="vocab-item"
                  >
                    <div className="d-flex justify-content-between align-items-start">
                      <div>
                        <div className="d-flex align-items-center gap-2 mb-1">
                          <strong>{item.word}</strong>
                          {item.isFavorite && (
                            <FaStar className="text-warning" size={14} />
                          )}
                        </div>
                        <small className="text-muted d-block">
                          {item.phonetic}
                        </small>
                      </div>
                      <Badge bg={getLevelColor(item.level)}>
                        {item.level}
                      </Badge>
                    </div>
                  </ListGroup.Item>
                ))
              )}
            </ListGroup>
          </Card>
        </Col>

        {/* Word Details */}
        <Col lg={7}>
          {selectedWord ? (
            <Card>
              <Card.Header className="d-flex justify-content-between align-items-center">
                <div>
                  <h4 className="mb-1">{selectedWord.word}</h4>
                  <small className="text-muted">{selectedWord.phonetic}</small>
                </div>
                <div className="d-flex gap-2">
                  <Button
                    variant="outline-primary"
                    size="sm"
                    onClick={() => handlePronounce(selectedWord.word)}
                  >
                    <FaVolumeUp className="me-1" />
                    Pronounce
                  </Button>
                  <Button
                    variant={selectedWord.isFavorite ? "warning" : "outline-warning"}
                    size="sm"
                  >
                    <FaStar />
                  </Button>
                </div>
              </Card.Header>
              <Card.Body>
                <div className="mb-4">
                  <Badge bg="info" className="mb-2">
                    {selectedWord.partOfSpeech}
                  </Badge>
                  <h6 className="mt-3">Definition:</h6>
                  <p className="mb-2">{selectedWord.definition}</p>
                  <p className="text-muted">
                    <strong>Vietnamese:</strong> {selectedWord.vietnamese}
                  </p>
                </div>

                <div className="mb-4">
                  <h6>Examples:</h6>
                  <ul>
                    {selectedWord.examples.map((example, index) => (
                      <li key={index} className="mb-2">
                        {example}
                        <Button
                          variant="link"
                          size="sm"
                          onClick={() => handlePronounce(example)}
                        >
                          <FaVolumeUp size={12} />
                        </Button>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h6>Level:</h6>
                  <Badge bg={getLevelColor(selectedWord.level)} className="text-uppercase">
                    {selectedWord.level}
                  </Badge>
                </div>
              </Card.Body>
            </Card>
          ) : (
            <Card className="text-center p-5">
              <FaBook size={60} className="text-muted mb-3" />
              <h5>Select a word to view details</h5>
              <p className="text-muted">
                Choose a word from the list to see its definition, examples, and pronunciation
              </p>
            </Card>
          )}
        </Col>
      </Row>

      {/* Add New Word Section */}
      <Row className="mt-4">
        <Col>
          <Card>
            <Card.Header>
              <h6 className="mb-0">➕ Add New Word</h6>
            </Card.Header>
            <Card.Body>
              <Form>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Word</Form.Label>
                      <Form.Control type="text" placeholder="Enter word" />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Phonetic</Form.Label>
                      <Form.Control type="text" placeholder="/fəˈnetɪk/" />
                    </Form.Group>
                  </Col>
                </Row>
                <Form.Group className="mb-3">
                  <Form.Label>Definition</Form.Label>
                  <Form.Control as="textarea" rows={2} placeholder="Enter definition" />
                </Form.Group>
                <Button variant="primary">
                  Add to My Vocabulary
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default VocabularyPage;