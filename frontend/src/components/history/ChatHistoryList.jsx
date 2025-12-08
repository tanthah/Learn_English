// frontend/src/components/history/ChatHistoryList.jsx
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Card, ListGroup, Badge, Button, Spinner } from "react-bootstrap";
import { FaComments, FaTrash, FaClock } from "react-icons/fa";
import { getChatHistory, deleteSession } from "../../redux/slices/chatSlice";
import { formatDate, truncateText } from "../../utils/helpers";
import { toast } from "react-toastify";

const ChatHistoryList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { sessions, loading } = useSelector((state) => state.chat);

  useEffect(() => {
    dispatch(getChatHistory({ page: 1, limit: 20 }));
  }, [dispatch]);

  const handleOpenSession = (sessionId) => {
    navigate(`/chat/${sessionId}`);
  };

  const handleDelete = async (e, sessionId) => {
    e.stopPropagation();
    
    if (!window.confirm("Are you sure you want to delete this conversation?")) {
      return;
    }

    const result = await dispatch(deleteSession(sessionId));
    
    if (result.type === "chat/deleteSession/fulfilled") {
      toast.success("Conversation deleted");
    } else {
      toast.error("Failed to delete conversation");
    }
  };

  if (loading) {
    return (
      <div className="text-center p-5">
        <Spinner animation="border" />
      </div>
    );
  }

  if (sessions.length === 0) {
    return (
      <Card>
        <Card.Body className="text-center p-5">
          <FaComments size={50} className="text-muted mb-3" />
          <h5>No chat history yet</h5>
          <p className="text-muted">Start a conversation to see it here</p>
          <Button variant="primary" onClick={() => navigate("/chat")}>
            Start Chatting
          </Button>
        </Card.Body>
      </Card>
    );
  }

  return (
    <Card>
      <Card.Header>
        <h5 className="mb-0">
          <FaComments className="me-2" />
          Chat History
        </h5>
      </Card.Header>
      <ListGroup variant="flush">
        {sessions.map((session) => (
          <ListGroup.Item
            key={session._id}
            action
            onClick={() => handleOpenSession(session._id)}
            className="history-item"
          >
            <div className="d-flex justify-content-between align-items-start">
              <div className="flex-grow-1">
                <h6 className="mb-1">{session.sessionName}</h6>
                <p className="mb-1 text-muted">
                  {session.messages.length > 0
                    ? truncateText(
                        session.messages[session.messages.length - 1].content,
                        80
                      )
                    : "No messages"}
                </p>
                <div>
                  {session.rolePlay && (
                    <Badge bg="info" className="me-2">
                      {session.rolePlay}
                    </Badge>
                  )}
                  <Badge bg="secondary">
                    {session.messages.length} messages
                  </Badge>
                </div>
              </div>
              
              <div className="d-flex flex-column align-items-end ms-3">
                <small className="text-muted mb-2">
                  <FaClock className="me-1" />
                  {formatDate(session.updatedAt)}
                </small>
                <Button
                  variant="outline-danger"
                  size="sm"
                  onClick={(e) => handleDelete(e, session._id)}
                >
                  <FaTrash />
                </Button>
              </div>
            </div>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </Card>
  );
};

export default ChatHistoryList;